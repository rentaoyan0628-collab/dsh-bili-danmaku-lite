/**
 * lib/story.mjs —— 产品化体验层（开播开场草稿 / 下播战报 / 直播间记忆）
 * ============================================================================
 * 这一层不新增任何采集能力：弹幕、发送记录、下播事件本来就在 live-chat 和 logs 里，
 * 这里只做三件事——把已有数据变成人看得懂的东西、把动作交给人确认、把记忆留在本机。
 *
 * 🔴 红线：
 *   1. 任何弹幕都必须经人点「发送」或模型显式 confirm；这里绝不自动发。
 *   2. 战报 / 记忆只写本机文件，不上传；不显示观众昵称，只给数量。
 *   3. 数据不够就写「数据不足」，绝不编。
 * ============================================================================
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'

const nowIso = () => new Date().toISOString()
const pad = (n) => String(n).padStart(2, '0')

/** 本地时间 → "YYYY-MM-DD HH:MM:SS"（弹幕日志就是这种格式，直接字符串比较） */
function localText(ms) {
  const d = new Date(ms)
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
    + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
}
function hhmm(ms) {
  const d = new Date(ms)
  return pad(d.getHours()) + ':' + pad(d.getMinutes())
}
function ymd(ms) {
  const d = new Date(ms)
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
}
function humanDuration(ms) {
  const min = Math.max(0, Math.round(ms / 60000))
  const h = Math.floor(min / 60)
  const m = min % 60
  if (h && m) return h + ' 小时 ' + m + ' 分'
  if (h) return h + ' 小时'
  return m + ' 分钟'
}
function num(n) {
  return Number(n || 0).toLocaleString('en-US')
}
function shortQuote(t, max = 30) {
  const s = String(t || '').replace(/\s+/g, ' ').trim()
  return s.length > max ? s.slice(0, max) + '…' : s
}

export function createStory(deps) {
  const {
    HOME, LOG_DIR, WATCH_ROOT, ALLOW_FILE, log, readJson, writeJson, call, askText,
    getCfg, persistCfg, loadAllow, watchingList,
  } = deps

  const PRESENCE_FILE = join(HOME, 'state', 'live-presence.json')
  const DRAFT_DIR = join(HOME, 'drafts')
  const REPORT_DIR = join(LOG_DIR, 'reports')
  const MEMORY_DIR = join(HOME, 'memory')
  const SEND_COOLDOWN_MS = 60 * 1000

  /* ───────────── 在场状态（开播检测） ───────────── */

  function loadPresence() {
    const p = readJson(PRESENCE_FILE, null)
    if (p && typeof p === 'object' && p.rooms && typeof p.rooms === 'object') return p
    return { rooms: {} }
  }
  function savePresence(p) { writeJson(PRESENCE_FILE, p) }

  /** 放行名单里的房间（开播检测只查这些 —— 没放行的房间永远不碰） */
  function allowedRooms() {
    const allow = loadAllow()
    return Object.keys(allow.rooms || {}).filter((k) => {
      const e = allow.rooms[k]
      return e && typeof e === 'object' && !(e.expires_at && Date.parse(e.expires_at) <= Date.now())
    })
  }

  function presenceOf(room) {
    const p = loadPresence()
    return p.rooms[String(room)] || null
  }

  function patchPresence(room, patch) {
    const p = loadPresence()
    const k = String(room)
    p.rooms[k] = { ...(p.rooms[k] || {}), ...patch }
    savePresence(p)
    return p.rooms[k]
  }

  /* ───────────── 开场草稿 ───────────── */

  function draftFile(room) { return join(DRAFT_DIR, String(room) + '.json') }
  function loadDraft(room) { return readJson(draftFile(room), null) }

  /** 找到这个房间当前那场直播的开场草稿（没开播过就返回 null） */
  function currentDraft(room) {
    const d = loadDraft(room)
    if (!d || !d.id) return null
    const pres = presenceOf(room)
    if (pres && pres.live_since && d.for_session && d.for_session !== pres.live_since) return null
    return d
  }

  async function genDraft(room, { manual = false } = {}) {
    const k = String(room)
    const cfg = getCfg()
    if (!manual) {
      const pres = presenceOf(k)
      if (!pres || !pres.live) return { ok: false, error: '这个房间现在没在播' }
      if (pres.ignored_for && pres.ignored_for === pres.live_since) return { ok: false, skipped: 'ignored' }
      if (pres.draft_for && pres.draft_for === pres.live_since) return { ok: false, error: '本场已经生成过草稿了' }
    }
    const prev = loadDraft(k)
    const lastGen = prev && prev.generated_at ? Date.parse(prev.generated_at) : 0
    const left = lastGen + SEND_COOLDOWN_MS - Date.now()
    if (left > 0) return { ok: false, error: '60 秒内不重复生成', retry_in: Math.ceil(left / 1000) }
    const persona = String(cfg.autoChat?.persona || '').trim()
    const sys = [
      '你是 B站 直播间里的一个普通老观众，不是主播、不是助理、不是客服。',
      '主播刚开播。写一句自然的开场问候：像真的来看直播的人，短、口语、有人味。',
      '不超过 40 个字，只回这一句；不要引号、不要话题标签、不要自我介绍、不要问"需要我做什么"。',
    ].join('\n')
    const user = '主播：' + String(cfg.botName || '主播')
      + (persona ? '\n你在这个直播间的人设：' + persona : '')
      + '\n只回开场那一句。'
    const r = await askText(sys, user, 120)
    const text = r.ok ? String(r.text || '').trim().replace(/^["'「『]|["'」』]$/g, '').slice(0, 60) : ''
    const draft = {
      id: randomUUID(),
      room: k,
      text,
      status: text ? 'pending' : 'failed',
      error: text ? '' : (r.error || '模型没有返回可用的句子'),
      generated_at: nowIso(),
      created_at: nowIso(),
      sent_at: null,
      for_session: (presenceOf(k) || {}).live_since || null,
      manual: Boolean(manual),
    }
    writeJson(draftFile(k), draft)
    if (!manual) patchPresence(k, { draft_for: (presenceOf(k) || {}).live_since || null })
    log('开场草稿：房间 ' + k + (text ? ' 已生成「' + text + '」' : ' 生成失败：' + draft.error))
    return { ok: Boolean(text), draft }
  }

  function draftCooldown(room) {
    const d = loadDraft(room)
    const at = d && d.sent_at ? Date.parse(d.sent_at) : 0
    const left = at + SEND_COOLDOWN_MS - Date.now()
    return left > 0 ? Math.ceil(left / 1000) : 0
  }

  async function sendDraft(room, text) {
    const k = String(room)
    const cfg = getCfg()
    if (!cfg.sendEnabled) return { ok: false, error: '发弹幕总开关关着：先去设置页打开它' }
    const left = draftCooldown(k)
    if (left > 0) return { ok: false, error: '冷却中', retry_in: left }
    const say = String(text || '').trim().slice(0, 60)
    if (!say) return { ok: false, error: '草稿是空的' }
    const r = await call('bili_live_send', { room_id: Number(k) || k, text: say, confirm: true }, { timeoutMs: 40000 })
    const res = typeof r === 'string' ? (() => { try { return JSON.parse(r) } catch { return { ok: false, raw: r } } })() : (r || {})
    if (res.ok === false) {
      const d = loadDraft(k) || {}
      writeJson(draftFile(k), { ...d, last_error: String(res.error || res.status || '发送失败'), last_try_at: nowIso() })
      log('开场草稿发送失败：房间 ' + k + ' → ' + String(res.error || res.status))
      return { ok: false, error: String(res.error || '发送失败'), status: res.status }
    }
    const d = loadDraft(k) || {}
    writeJson(draftFile(k), { ...d, status: 'sent', sent_at: nowIso(), text: say })
    log('开场草稿已发送：房间 ' + k + ' 「' + say + '」')
    return { ok: true, draft: loadDraft(k) }
  }

  function ignoreDraft(room) {
    const k = String(room)
    const d = loadDraft(k)
    if (d) writeJson(draftFile(k), { ...d, status: 'ignored', ignored_at: nowIso() })
    const pres = presenceOf(k)
    patchPresence(k, { ignored_for: (pres && pres.live_since) || null })
    log('开场草稿：房间 ' + k + ' 本场忽略')
    return { ok: true }
  }

  /* ───────────── 记忆 ───────────── */

  function memoryFile(room) { return join(MEMORY_DIR, String(room) + '.json') }
  function loadMemory(room) {
    const m = readJson(memoryFile(room), null)
    if (m && typeof m === 'object' && Array.isArray(m.entries)) return m
    return { version: 1, room: String(room), enabled: true, entries: [] }
  }
  function saveMemory(room, m) { writeJson(memoryFile(room), m) }

  function memoryEnabled(room) {
    const cfg = getCfg()
    if (cfg.memory && cfg.memory.enabled === false) return false
    return loadMemory(room).enabled !== false
  }

  // 默认不把原句送到页面：只有人点「看原句」时才单独取（REQ-03）。这里给 has_sentences 让按钮能置灰。
  function memoryList(room) {
    const m = loadMemory(room)
    return {
      ok: true,
      room: String(room),
      enabled: memoryEnabled(room),
      // Stable sort keeps insertion order on equal timestamps. Show the last
      // appended entry first even if several writes share a millisecond.
      entries: m.entries.slice().reverse()
        .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))
        .map((e) => {
          const sentences = Array.isArray(e.sentences) ? e.sentences : []
          return {
            id: e.id,
            summary: e.summary,
            source: e.source,
            created_at: e.created_at,
            has_sentences: sentences.length > 0,
            sentences_count: sentences.length,
          }
        }),
    }
  }

  function memorySentences(room, id) {
    const k = String(room)
    const m = loadMemory(k)
    const e = m.entries.find((x) => x.id === id)
    if (!e) return { ok: false, error: '没找到这条记忆' }
    const sentences = Array.isArray(e.sentences) ? e.sentences : []
    return { ok: true, id, sentences, note: sentences.length ? '' : '这条只存了摘要，没有保留原句' }
  }

  function memoryAdd(room, { summary, source = 'manual', sentences = [] }) {
    const k = String(room)
    const text = String(summary || '').trim().slice(0, 300)
    if (!text) return { ok: false, error: '摘要不能为空' }
    if (source !== 'manual' && !memoryEnabled(k)) return { ok: false, error: '这个房间的记忆关着，不写新条目' }
    const m = loadMemory(k)
    const entry = {
      id: randomUUID(),
      summary: text,
      source: ['summary', 'manual', 'report'].includes(source) ? source : 'manual',
      created_at: nowIso(),
      sentences: (Array.isArray(sentences) ? sentences : []).map((s) => String(s || '').slice(0, 200)).filter(Boolean).slice(0, 12),
    }
    m.entries.push(entry)
    // 单房间最多 500 条，旧的丢了（本机文件不无限长）
    if (m.entries.length > 500) m.entries = m.entries.slice(-500)
    saveMemory(k, m)
    log('记忆：房间 ' + k + ' 新增一条（' + entry.source + '）' + text.slice(0, 40))
    return { ok: true, entry }
  }

  function memoryDelete(room, id) {
    const k = String(room)
    const m = loadMemory(k)
    const before = m.entries.length
    m.entries = m.entries.filter((e) => e.id !== id)
    if (m.entries.length === before) return { ok: false, error: '没找到这条记忆' }
    saveMemory(k, m)
    log('记忆：房间 ' + k + ' 删掉一条 ' + id)
    return { ok: true, remaining: m.entries.length }
  }

  function memoryClear(room, confirmRoom) {
    const k = String(room)
    if (String(confirmRoom || '') !== k) return { ok: false, error: '要输入房间号确认' }
    const m = loadMemory(k)
    const n = m.entries.length
    m.entries = []
    saveMemory(k, m)
    log('记忆：房间 ' + k + ' 清空（' + n + ' 条）')
    return { ok: true, removed: n }
  }

  function memoryToggle(room, enabled) {
    const k = String(room)
    const m = loadMemory(k)
    m.enabled = Boolean(enabled)
    saveMemory(k, m)
    log('记忆：房间 ' + k + (m.enabled ? ' 开启' : ' 停止记录'))
    return { ok: true, enabled: m.enabled }
  }

  function memoryRooms() {
    try {
      return readdirSync(MEMORY_DIR).filter((f) => f.endsWith('.json'))
        .map((f) => f.replace(/\.json$/, ''))
        .map((room) => {
          const m = loadMemory(room)
          return { room, enabled: m.enabled !== false, count: m.entries.length, updated_at: m.entries.length ? m.entries[m.entries.length - 1].created_at : null }
        })
    } catch { return [] }
  }

  /* ───────────── 战报 ───────────── */

  function reportFile(room, ms) { return join(REPORT_DIR, String(room), ymd(ms) + '.md') }

  function recentReports(room, limit = 8) {
    try {
      const dir = join(REPORT_DIR, String(room))
      return readdirSync(dir).filter((f) => f.endsWith('.md')).sort().reverse().slice(0, limit)
        .map((f) => ({ date: f.replace(/\.md$/, ''), path: join(dir, f) }))
    } catch { return [] }
  }

  function reportText({ room, from, to, durationMs, stats, topics, next, degraded, reason }) {
    const lines = []
    lines.push('# 本场直播战报 · ' + room)
    lines.push('')
    if (degraded) {
      lines.push('**时间**：' + hhmm(from) + ' – ' + hhmm(to) + '（共 ' + humanDuration(durationMs) + '）')
      lines.push('**弹幕**：' + num(stats.total) + ' 条｜独立观众 ' + num(stats.unique) + ' 位')
      lines.push('**本场助手发言**：' + num(stats.assistant.sent + stats.assistant.blocked) + ' 条（采纳 ' + num(stats.assistant.sent) + ' / 拦截 ' + num(stats.assistant.blocked) + '）')
      lines.push('')
      lines.push('## 聊得最多的三件事')
      // 没弹幕 ≠ 总结没做成：前者写「本场无弹幕」，后者写「数据不足」。两种情况都绝不编话题。
      lines.push(stats.total < 10 ? '本场无弹幕。' : '数据不足（本场没做成话题总结，这里不编）。')
      lines.push('')
      lines.push('## 常来的人')
      lines.push(stats.total < 10 ? '数据不足。' : '数据不足（本场没做成话题总结，这里不编）。')
      lines.push('')
      lines.push('## 下一场可以接的话题')
      lines.push('数据不足。')
    } else {
      lines.push('**时间**：' + hhmm(from) + ' – ' + hhmm(to) + '（共 ' + humanDuration(durationMs) + '）')
      lines.push('**弹幕**：' + num(stats.total) + ' 条｜独立观众 ' + num(stats.unique) + ' 位')
      lines.push('**本场助手发言**：' + num(stats.assistant.sent + stats.assistant.blocked) + ' 条（采纳 ' + num(stats.assistant.sent) + ' / 拦截 ' + num(stats.assistant.blocked) + '）')
      lines.push('')
      lines.push('## 聊得最多的三件事')
      if (topics.length) {
        topics.slice(0, 3).forEach((t, i) => {
          lines.push((i + 1) + '. **' + String(t.title || '（这一条没起标题）').slice(0, 40) + '** — ' + shortQuote(t.quote, 30))
        })
      } else lines.push('本场无弹幕。')
      lines.push('')
      lines.push('## 常来的人')
      lines.push(stats.regulars > 0 ? ('本场有 ' + stats.regulars + ' 位观众出现 3 次以上。') : '本场没有反复出现的观众。')
      lines.push('')
      lines.push('## 下一场可以接的话题')
      if (next.length) next.slice(0, 2).forEach((n) => lines.push('- ' + String(n).slice(0, 60)))
      else lines.push('（本场没留下够具体的话题，下一场看现场。）')
    }
    lines.push('')
    lines.push('查看它记住了什么 → 设置 → 插件 → B站直播 → 直播间记忆')
    lines.push('')
    lines.push('> 由 dsh-bili-danmaku-lite 生成本地文件，未上传任何服务器。')
    return lines.join('\n') + '\n'
  }

  async function reportBuild(room, { manual = false } = {}) {
    const k = String(room)
    const pres = presenceOf(k) || {}
    const to = pres.live_until ? Date.parse(pres.live_until) : Date.now()
    const from = pres.live_since ? Date.parse(pres.live_since) : (to - 3 * 3600 * 1000)
    const durationMs = Math.max(0, to - from)
    let stats = null
    try {
      const raw = await call('bili_live_report_stats', {
        room_id: Number(k) || k,
        since: localText(from),
        until: localText(to),
      }, { timeoutMs: 30000 })
      stats = typeof raw === 'string' ? JSON.parse(raw || '{}') : raw
    } catch (e) {
      stats = null
      log('战报统计失败：房间 ' + k + ' → ' + String(e?.message ?? e))
    }
    if (!stats || stats.ok === false) {
      return { ok: false, error: '统计失败：' + String((stats && stats.error) || '拿不到本机弹幕记录') }
    }
    // Python 侧字段名 → 这里用的短名（danmaku_count/unique_viewers/samples）
    const rawStats = stats
    stats = {
      total: Number(rawStats.danmaku_count ?? rawStats.total ?? 0) || 0,
      unique: Number(rawStats.unique_viewers ?? rawStats.unique ?? 0) || 0,
      regulars: Number(rawStats.regulars ?? 0) || 0,
      assistant: rawStats.assistant && typeof rawStats.assistant === 'object'
        ? { sent: Number(rawStats.assistant.sent) || 0, blocked: Number(rawStats.assistant.blocked) || 0 }
        : { sent: 0, blocked: 0 },
      samples: Array.isArray(rawStats.samples) ? rawStats.samples : (Array.isArray(rawStats.sample) ? rawStats.sample : []),
    }
    const lowVolume = Number(stats.total) < 10
    let modelFailed = false
    let topics = []
    let next = []
    if (!lowVolume) {
      const sys = [
        '你在给一场 B站 直播写「下播战报」里的话题总结，只依据给你的弹幕样本。',
        '规则：① 不出现任何观众昵称，只描述大家在聊什么；② 没在样本里出现的不要编；③ 代表弹幕必须是样本里的原句，可截到 30 字以内。',
        '只回 JSON：{"topics":[{"title":"话题名(<=12字)","quote":"样本原句"}],"next":["下一场可接的话题1","下一场可接的话题2"]}',
      ].join('\n')
      const user = '弹幕样本（从旧到新，无昵称）：\n' + (stats.samples || []).map((s) => '· ' + s).join('\n')
        + '\n\n本场助手发言：采纳 ' + stats.assistant.sent + ' 条 / 拦截 ' + stats.assistant.blocked + ' 条。'
      const r = await askText(sys, user, 500)
      if (r.ok) {
        try {
          const j = JSON.parse(String(r.text || '').replace(/^\x60\x60\x60(?:json)?/i, '').replace(/\x60\x60\x60$/, '').trim())
          topics = (Array.isArray(j.topics) ? j.topics : []).filter((t) => t && t.title).slice(0, 3)
          next = (Array.isArray(j.next) ? j.next : []).map((x) => String(x || '')).filter(Boolean).slice(0, 2)
        } catch { modelFailed = true; log('战报：模型没回合法 JSON，降级基础版') }
      } else { modelFailed = true; log('战报：模型失败（' + r.error + '），降级基础版') }
    }
    // PRD：弹幕太少、或模型超时/失败，都只出基础版（时长+条数），话题区写「数据不足」，不编。
    const degraded = lowVolume || modelFailed
    const file = reportFile(k, to)
    try {
      mkdirSync(join(REPORT_DIR, k), { recursive: true })
      writeFileSync(file, reportText({ room: k, from, to, durationMs, stats, topics, next, degraded, modelFailed }), 'utf8')
    } catch (e) {
      return { ok: false, error: '写战报失败：' + String(e?.message ?? e) }
    }
    patchPresence(k, { report_for: pres.live_since || null, last_report_at: nowIso(), last_report_path: file })
    // 战报本身也是这个房间的一段记忆（记忆开着才写）
    if (memoryEnabled(k) && stats.total > 0) {
      const top = topics.map((t) => t.title).filter(Boolean)
      const summary = '本场直播 ' + humanDuration(durationMs) + '，弹幕 ' + num(stats.total) + ' 条、独立观众 ' + num(stats.unique) + ' 位'
        + (top.length ? '；大家主要在聊：' + top.join('、') : '') + '。'
      memoryAdd(k, { summary, source: 'report', sentences: stats.samples.slice(0, 2) })
    }
    log('战报：房间 ' + k + ' → ' + file + (degraded ? '（基础版）' : ''))
    if (!manual) {
      void notify('本场直播战报好了 · ' + k,
        '共 ' + humanDuration(durationMs) + '，弹幕 ' + num(stats.total) + ' 条。设置页「B站直播」里能看全文。',
        { kind: 'live_report', room: k, report: file })
    }
    return { ok: true, path: file, degraded, stats: { total: stats.total, unique: stats.unique, regulars: stats.regulars }, topics, next }
  }

  /* ───────────── 战报通知：默认只在设置页提示，可选走本机 webhook（QQ 私聊） ───────────── */

  // 2026-12-02 作者确认：这里的「额外通知」指的是 QQ 私聊，不是 Windows 桌面弹窗。
  // 所以这里只做一件事：把消息 POST 到本机 qq-bridge 的通知地址（设置页里由人填），
  // 由 qq-bridge 私聊给管理员；插件自己绝不直接碰 QQ。
  async function notify(title, body, extra = {}) {
    const r = getCfg().report || {}
    const mode = String(r.notify || 'settings')
    if (mode === 'off') return { ok: true, skipped: 'off' }
    if (mode !== 'qq') return { ok: true, skipped: 'settings' }
    const url = String(r.notifyWebhook || '').trim()
    if (!url) {
      log('战报通知：选了 QQ 通知但没填通知地址（设置页 →「战报通知」）')
      return { ok: false, error: '没填通知地址' }
    }
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(new Error('通知超时')), 8000)
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-live-wake': '1' },
        body: JSON.stringify({ ...extra, title, text: body, at: nowIso() }),
        signal: ctrl.signal,
      })
      const text = await res.text().catch(() => '')
      if (!res.ok) log('战报通知失败：' + res.status + ' ' + String(text).slice(0, 200))
      else log('战报通知：已发（qq）')
      return { ok: res.ok, status: res.status, body: String(text).slice(0, 300) }
    } catch (e) {
      log('战报通知失败：' + String(e?.message ?? e))
      return { ok: false, error: String(e?.message ?? e) }
    } finally { clearTimeout(timer) }
  }

  /* ───────────── 开播检测 ───────────── */

  let timer = null
  let ticking = false

  async function checkRoom(room, { manual = false } = {}) {
    const k = String(room)
    let info = null
    try {
      const raw = await call('bili_live_info', { room_id: Number(k) || k, history_size: 1 }, { timeoutMs: 20000 })
      const j = typeof raw === 'string' ? JSON.parse(raw || '{}') : (raw || {})
      info = j && j.info ? j.info : null
      if (!j.ok || !info) return { ok: false, error: String((j && j.error) || '拿不到开播状态'), room: k }
    } catch (e) {
      return { ok: false, error: String(e?.message ?? e), room: k }
    }
    const live = Boolean(info.live)
    const before = presenceOf(k) || {}
    const wasLive = Boolean(before.live)
    const patch = { live, checked_at: nowIso(), anchor: (info.anchor && info.anchor.uname) || before.anchor || null }
    if (live && !wasLive) {
      patch.live_since = nowIso()
      patch.live_until = null
      patch.draft_for = null
      patch.ignored_for = null
      patch.report_for = null
    }
    if (!live && wasLive) {
      patch.live_until = nowIso()
      patch.live_since = before.live_since || null
    }
    if (live && !before.live_since) patch.live_since = nowIso()
    const next = patchPresence(k, patch)
    const out = { ok: true, room: k, live, changed: live !== wasLive, presence: next }
    if (!manual && live && !wasLive) {
      out.draft = await genDraft(k).catch((e) => ({ ok: false, error: String(e?.message ?? e) }))
    }
    if (!manual && !live && wasLive) {
      out.report = await reportBuild(k).catch((e) => ({ ok: false, error: String(e?.message ?? e) }))
    }
    return out
  }

  async function tick() {
    if (ticking) return
    const cfg = getCfg()
    const o = cfg.openLive || {}
    if (!o.enabled || disposed) return
    ticking = true
    try {
      for (const room of allowedRooms()) {
        try { await checkRoom(room) } catch (e) { log('开播检测失败：房间 ' + room + ' → ' + String(e?.message ?? e)) }
      }
    } finally { ticking = false }
  }

  let disposed = false

  function start() {
    stop()
    const cfg = getCfg()
    const o = cfg.openLive || {}
    if (!o.enabled) return
    const sec = Math.max(60, Math.min(Number(o.intervalSec) || 300, 1800))
    // 开启时先查一次，之后按间隔慢慢查（别一开就猛打接口）
    setTimeout(() => { void tick() }, 1500)
    timer = setInterval(() => { void tick() }, sec * 1000)
    if (timer.unref) timer.unref()
    log('开播检测：已开启，每 ' + sec + ' 秒查一次（' + allowedRooms().length + ' 个放行房间）')
  }

  function stop() {
    if (timer) { clearInterval(timer); timer = null }
  }

  function dispose() { disposed = true; stop() }

  /* ───────────── 设置页状态 ───────────── */

  function state() {
    const pres = loadPresence()
    const rooms = allowedRooms()
    return {
      openLive: {
        enabled: Boolean((getCfg().openLive || {}).enabled),
        intervalSec: Number((getCfg().openLive || {}).intervalSec) || 300,
        rooms: rooms.map((r) => ({ room: r, presence: pres.rooms[r] || null })),
      },
      report: {
        notify: String((getCfg().report || {}).notify || 'settings'),
        hasNotifyWebhook: Boolean(String((getCfg().report || {}).notifyWebhook || '').trim()),
      },
      drafts: rooms
        .map((r) => ({ room: r, draft: currentDraft(r), cooldown: draftCooldown(r) }))
        .filter((x) => x.draft && ['pending', 'failed'].includes(String(x.draft.status))),
      memory: {
        global: Boolean((getCfg().memory || {}).enabled !== false),
        rooms: memoryRooms(),
      },
    }
  }

  return {
    state, start, stop, dispose, tick,
    checkRoom, genDraft, sendDraft, ignoreDraft, currentDraft, draftCooldown,
    reportBuild, recentReports,
    memoryList, memorySentences, memoryAdd, memoryDelete, memoryClear, memoryToggle, memoryRooms, memoryEnabled,
    notify,
  }
}
