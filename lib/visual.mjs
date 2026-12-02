import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, statSync } from 'node:fs'
import { join, basename } from 'node:path'
import { homedir } from 'node:os'

export function findFfmpeg(configured = '') {
  const candidates = [configured, process.env.DSH_BILI_LIVE_FFMPEG,
    join(homedir(), 'AppData/Local/Microsoft/WinGet/Links/ffmpeg.exe'),
    join(homedir(), '.dsh/tools/ffmpeg/bin/ffmpeg.exe')]
  return candidates.find(p => p && existsSync(p)) || 'ffmpeg'
}

export function normalizeVisual(raw = {}) {
  raw = raw && typeof raw === 'object' ? raw : {}
  const number = (value, fallback, min, max) => Number.isFinite(Number(value))
    ? Math.max(min, Math.min(max, Number(value))) : fallback
  return {
    // 默认关闭：抽帧会每 2 秒起一个 ffmpeg，必须在设置页显式打开才跑。
    enabled: raw.enabled === true,
    ffmpegPath: String(raw.ffmpegPath || '').trim(),
    intervalSec: number(raw.intervalSec, 2, 1, 30),
    threshold: number(raw.threshold, 12, 0, 255),
    bufferFrames: Math.round(number(raw.bufferFrames, 4, 2, 4)),
    maxAgeSec: number(raw.maxAgeSec, 30, 5, 120),
  }
}

/** Owns only its own children. Never kills a PID taken from mutable metadata. */
export class VisualManager {
  constructor({ root, script, env, log }) {
    this.root = root; this.script = script; this.env = env; this.log = log
    this.children = new Map(); this.retryAfter = new Map(); this.reason = ''
    this.closed = false
  }
  stop(room = '') {
    for (const [rid, entry] of this.children) {
      if (room && rid !== String(room)) continue
      try { writeFileSync(join(this.root, rid, 'visual.stop'), '') } catch { /* worker also watches parent */ }
      // Worker polls every second, then terminates and waits for ffmpeg itself.
      // Do not kill Python first: on Windows that could leave ffmpeg orphaned.
      entry.stopping = true
    }
  }
  dispose() { this.closed = true; this.stop() }
  reconcile(watching, cfg, python, allowed, reason = '') {
    this.reason = reason
    const wanted = new Map((this.closed || !cfg.enabled || reason ? [] : watching)
      .filter(w => /^\d+$/.test(String(w.room_id)) && allowed(String(w.room_id)))
      .map(w => [String(w.room_id), w]))
    const key = JSON.stringify([cfg, python])
    for (const [rid, entry] of this.children) {
      if (!wanted.has(rid) || entry.key !== key || entry.watchPid !== wanted.get(rid)?.pid) this.stop(rid)
    }
    for (const [rid, w] of wanted) {
      if (this.children.has(rid) || Date.now() < (this.retryAfter.get(rid) || 0)) continue
      const dir = join(this.root, rid)
      try {
        const previous = JSON.parse(readFileSync(join(dir, 'visual.json'), 'utf8'))
        if (previous.permissionEnded && previous.watchPid === w.pid) continue
        if (Number.isInteger(previous.pid) && previous.pid > 0) {
          let alive = false
          try { process.kill(previous.pid, 0); alive = true } catch (error) { alive = error?.code === 'EPERM' }
          if (alive) {
            // HMR: let the previous owner finish cleanup before reusing its stop file.
            writeFileSync(join(dir, 'visual.stop'), '')
            continue
          }
        }
      } catch { /* no previous run */ }
      mkdirSync(dir, { recursive: true })
      rmSync(join(dir, 'visual.stop'), { force: true })
      // Invalidate the previous run before the new worker starts.
      rmSync(join(dir, 'visual.json'), { force: true })
      const args = [this.script, '--room', rid, '--dir', dir,
        '--ffmpeg', findFfmpeg(cfg.ffmpegPath), '--interval', String(cfg.intervalSec),
        '--threshold', String(cfg.threshold), '--buffer', String(cfg.bufferFrames),
        '--max-age', String(cfg.maxAgeSec), '--parent-pid', String(process.pid),
        '--watch-pid', String(w.pid)]
      const child = spawn(python || 'python', args, {
        windowsHide: true, env: this.env(), stdio: ['ignore', 'ignore', 'pipe'],
      })
      const entry = { child, key, watchPid: w.pid, stopping: false }
      this.children.set(rid, entry)
      const exited = () => {
        if (this.children.get(rid) === entry) this.children.delete(rid)
        this.retryAfter.set(rid, Date.now() + 30000)
      }
      child.once('error', e => { this.log('视觉 worker 无法启动：' + e.message); exited() })
      child.once('exit', exited)
      child.stderr.on('data', data => this.log('视觉 ' + rid + ': ' + String(data).slice(-800)))
    }
  }
  snapshot(room, cfg) {
    const rid = String(room), entry = this.children.get(rid)
    const unavailable = reason => ({ ok: false, reason })
    if (!entry || entry.stopping) return unavailable(this.reason || '视觉采集未运行')
    try {
      const dir = join(this.root, rid)
      const meta = JSON.parse(readFileSync(join(dir, 'visual.json'), 'utf8'))
      const age = Date.now() - Number(meta.capturedAt)
      // Windows 的 venv python.exe 是 shim：它会再 exec 真正的解释器，worker 写进
      // metadata 的 os.getpid() 因此常常不等于 spawn 出来的 child.pid（父子两层）。
      // 只要这个宿主进程拉起的、且 runId 一致，就认为是同一个采集实例。
      if (meta.state !== 'running') return unavailable(meta.lastError || '视觉正在重连或停止')
      const sameOwner = meta.pid === entry.child.pid || meta.parentPid === process.pid
      if (!sameOwner) return unavailable('视觉正在重连或停止')
      if (entry.runId && meta.runId !== entry.runId) return unavailable('旧采集实例还在交接，稍等')
      if (!entry.runId) entry.runId = meta.runId
      if (!Number.isFinite(age) || age < -2000 || age > cfg.maxAgeSec * 1000) return unavailable('画面已过期，当前没有可用画面')
      if (typeof meta.runId !== 'string' || !Number.isInteger(meta.seq) || meta.seq < 1
        || !Array.isArray(meta.frames) || !meta.frames.length || meta.frames.length > 4) return unavailable('画面元数据无效')
      const stamps = meta.frames.map(f => Number(f.capturedAt))
      if (stamps.some((stamp, index) => !Number.isFinite(stamp) || stamp > meta.capturedAt
        || (index > 0 && stamp < stamps[index - 1]))) return unavailable('画面时间顺序无效')
      if (Date.now() - stamps[0] > cfg.maxAgeSec * 1000) return unavailable('拼图中有过期画面，降级纯文本')
      if (typeof meta.file !== 'string' || basename(meta.file) !== meta.file
        || !/^visual-[a-zA-Z0-9-]+-\d+\.jpg$/.test(meta.file)) return unavailable('画面文件名无效')
      const file = join(dir, meta.file), bytes = statSync(file).size
      if (bytes < 1 || bytes > 2 * 1024 * 1024) return unavailable('画面超过本地大小预算')
      return { ok: true, key: meta.runId + ':' + meta.seq, meta, file, room: rid, watchPid: entry.watchPid }
    } catch { return unavailable('暂无完整的新画面') }
  }
  read(frame) {
    const data = readFileSync(frame.file)
    if (data.length > 2 * 1024 * 1024) throw new Error('画面超过本地大小预算')
    return data
  }
}
