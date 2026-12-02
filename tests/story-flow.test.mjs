/**
 * tests/story-flow.test.mjs —— 产品化体验层的离线验收（不联网、不碰真机）
 * ============================================================================
 * 用假的 MCP 调用和假的模型，把「开播 → 草稿 → 发送冷却 → 下播 → 战报 → 记忆」
 * 整条链跑一遍。验收 PRD 的 AC-01/02/03/04，不需要 B站账号，也不需要启动 DSH。
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { createStory } from '../lib/story.mjs'

const ROOM = '23333333'

function makeHarness({ live = false, stats = null, modelText = '来啦来啦，今天播点什么', modelFail = false } = {}) {
  const HOME = mkdtempSync(join(tmpdir(), 'bl-home-'))
  const LOG_DIR = mkdtempSync(join(tmpdir(), 'bl-log-'))
  const logs = []
  const sent = []
  const state = { live, modelText, modelFail }
  const cfg = {
    sendEnabled: true,
    botName: '主播',
    autoChat: { persona: '是个老观众' },
    openLive: { enabled: false, intervalSec: 300 },
    report: { notify: 'off', notifyWebhook: '' },
    memory: { enabled: true },
  }
  const readJson = (p, fallback) => {
    try { return JSON.parse(readFileSync(p, 'utf8')) } catch { return fallback }
  }
  const writeJson = (p, obj) => {
    mkdirSync(dirname(p), { recursive: true })
    writeFileSync(p, JSON.stringify(obj, null, 2), 'utf8')
  }
  const call = async (name, args) => {
    if (name === 'bili_live_info') {
      return { ok: true, info: { live: state.live, anchor: { uname: '某个主播' } }, room_id: args.room_id }
    }
    if (name === 'bili_live_send') {
      sent.push({ ...args, at: Date.now() })
      return { ok: true, status: 'sent', text: args.text }
    }
    if (name === 'bili_live_report_stats') {
      return stats || { ok: true, danmaku_count: 0, unique_viewers: 0, regulars: 0, assistant: { sent: 0, blocked: 0 }, samples: [] }
    }
    throw new Error('意外的 MCP 调用：' + name)
  }
  const askText = async () => (state.modelFail ? { ok: false, error: '模型超时' } : { ok: true, text: state.modelText })
  const story = createStory({
    HOME,
    LOG_DIR,
    WATCH_ROOT: join(HOME, 'watch'),
    ALLOW_FILE: join(HOME, 'allow.json'),
    log: (m) => logs.push(String(m)),
    readJson,
    writeJson,
    call,
    askText,
    getCfg: () => cfg,
    persistCfg: () => {},
    loadAllow: () => ({ rooms: { [ROOM]: { added_at: new Date().toISOString() } } }),
    watchingList: () => [],
  })
  return { story, cfg, state, sent, logs, HOME, LOG_DIR }
}

const REPORT_DIR = (h) => join(h.LOG_DIR, 'reports', ROOM)

test('AC-01 开播后自动出一张草稿，且绝不自动发弹幕', async () => {
  const h = makeHarness({ live: false })
  await h.story.checkRoom(ROOM)                 // 第一次：未开播
  assert.equal(h.sent.length, 0)

  h.state.live = true
  const r = await h.story.checkRoom(ROOM)       // 第二次：开播 → 自动生成草稿
  assert.equal(r.ok, true)
  assert.equal(r.changed, true)
  assert.ok(r.draft && r.draft.ok, '应该生成草稿')
  assert.match(r.draft.draft.text, /来啦/)
  assert.equal(h.sent.length, 0, '开播草稿绝不能自动发出去')

  const cur = h.story.currentDraft(ROOM)
  assert.equal(cur.status, 'pending')
  assert.equal(h.story.draftCooldown(ROOM), 0)
})

test('AC-01 60 秒内不重复生成；发送后按钮进冷却', async () => {
  const h = makeHarness({ live: true })
  await h.story.checkRoom(ROOM)
  const again = await h.story.genDraft(ROOM)
  assert.equal(again.ok, false)
  assert.match(again.error, /60 秒|已经生成过/)

  const ok = await h.story.sendDraft(ROOM, '来啦来啦，今天播点什么')
  assert.equal(ok.ok, true)
  assert.equal(h.sent.length, 1)
  assert.equal(h.sent[0].confirm, true, '发送必须显式 confirm=true')
  assert.ok(h.story.draftCooldown(ROOM) > 50, '发送后应进 60 秒冷却')

  const blocked = await h.story.sendDraft(ROOM, '再来一条')
  assert.equal(blocked.ok, false)
  assert.match(blocked.error, /冷却/)
  assert.equal(h.sent.length, 1, '冷却期内不能再发')
})

test('发送总开关关着时，草稿发不出去', async () => {
  const h = makeHarness({ live: true })
  await h.story.checkRoom(ROOM)
  h.cfg.sendEnabled = false
  const r = await h.story.sendDraft(ROOM, '在吗')
  assert.equal(r.ok, false)
  assert.equal(h.sent.length, 0)
})

test('AC-02 下播自动出战报：字段齐全、无昵称、末行固定', async () => {
  const h = makeHarness({
    live: true,
    stats: {
      ok: true,
      danmaku_count: 42,
      unique_viewers: 11,
      regulars: 3,
      assistant: { sent: 5, blocked: 2 },
      samples: ['今天怎么这么晚', '这首歌好听', '主播在吗'],
    },
  })
  await h.story.checkRoom(ROOM)   // 开播
  h.state.modelText = JSON.stringify({
    topics: [{ title: '开播时间', quote: '今天怎么这么晚' }, { title: '点歌', quote: '这首歌好听' }],
    next: ['问问大家想听什么歌', '聊聊最近在玩的游戏'],
  })
  h.state.live = false
  const r = await h.story.checkRoom(ROOM)
  assert.equal(r.ok, true)
  assert.ok(r.report && r.report.ok, '下播应该生成战报：' + JSON.stringify(r.report))

  const dir = REPORT_DIR(h)
  const files = existsSync(dir) ? readdir(dir) : []
  assert.equal(files.length, 1)
  const text = readFileSync(join(dir, files[0]), 'utf8')

  assert.match(text, /^# 本场直播战报 · 23333333/)
  assert.match(text, /\*\*时间\*\*：\d{2}:\d{2} – \d{2}:\d{2}（共 /)
  assert.match(text, /\*\*弹幕\*\*：42 条｜独立观众 11 位/)
  assert.match(text, /\*\*本场助手发言\*\*：7 条（采纳 5 \/ 拦截 2）/)
  assert.match(text, /## 聊得最多的三件事/)
  assert.match(text, /1\. \*\*开播时间\*\* — 今天怎么这么晚/)
  assert.match(text, /## 常来的人/)
  assert.match(text, /3 位观众出现 3 次以上/)
  assert.match(text, /## 下一场可以接的话题/)
  assert.match(text, /查看它记住了什么 →/)
  assert.match(text, /> 由 dsh-bili-danmaku-lite 生成本地文件，未上传任何服务器。\n$/)
  assert.ok(!/某个主播/.test(text), '战报里不能出现昵称')
  assert.ok(!/uname|uid/i.test(text), '战报里不能出现 uid')
})

test('AC-02 弹幕不足 10 条走基础版，不编造', async () => {
  const h = makeHarness({ live: true, stats: { ok: true, danmaku_count: 3, unique_viewers: 2, regulars: 0, assistant: { sent: 0, blocked: 0 }, samples: ['a'] } })
  await h.story.checkRoom(ROOM)
  h.state.live = false
  await h.story.checkRoom(ROOM)
  const dir = REPORT_DIR(h)
  const files = readdir(dir)
  const text = readFileSync(join(dir, files[0]), 'utf8')
  assert.match(text, /\*\*弹幕\*\*：3 条｜独立观众 2 位/)
  assert.match(text, /本场无弹幕。/)
  assert.match(text, /## 下一场可以接的话题\n数据不足。/)
})

test('AC-02 模型失败也降级基础版，不写假话题', async () => {
  const h = makeHarness({ live: true, modelFail: true, stats: { ok: true, danmaku_count: 30, unique_viewers: 9, regulars: 1, assistant: { sent: 1, blocked: 0 }, samples: ['x', 'y'] } })
  await h.story.checkRoom(ROOM)
  h.state.live = false
  await h.story.checkRoom(ROOM)
  const dir = REPORT_DIR(h)
  const text = readFileSync(join(dir, readdir(dir)[0]), 'utf8')
  assert.match(text, /数据不足（本场没做成话题总结，这里不编）。/)
  assert.match(text, /## 下一场可以接的话题\n数据不足。/)
  assert.ok(!text.includes('**点歌**'), '模型失败时不能出现编造的话题')
})

test('AC-03/04 记忆：列表默认不带原句、看原句才展开、删除是真的删', async () => {
  const h = makeHarness()
  const a = await h.story.memoryAdd(ROOM, { summary: '聊了很久的编曲', source: 'manual', sentences: ['这句话是原句'] })
  assert.equal(a.ok, true)
  await h.story.memoryAdd(ROOM, { summary: '战报摘要', source: 'report' })

  const list = h.story.memoryList(ROOM)
  assert.equal(list.entries.length, 2)
  const first = list.entries[0]
  assert.equal(first.summary, '战报摘要', '按时间倒序')
  assert.equal(first.sentences, undefined, '列表不能带原句')
  assert.equal(first.has_sentences, false)
  assert.ok(first.created_at)

  const quoted = h.story.memorySentences(ROOM, a.entry.id)
  assert.deepEqual(quoted.sentences, ['这句话是原句'])

  const noQuote = h.story.memorySentences(ROOM, list.entries[0].id)
  assert.deepEqual(noQuote.sentences, [])
  assert.match(noQuote.note, /没有保留原句/)

  const del = h.story.memoryDelete(ROOM, a.entry.id)
  assert.equal(del.ok, true)
  const after = h.story.memoryList(ROOM).entries.map((e) => e.summary)
  assert.deepEqual(after, ['战报摘要'])
  const onDisk = readFileSync(join(h.HOME, 'memory', ROOM + '.json'), 'utf8')
  assert.ok(!onDisk.includes('聊了很久的编曲'), '删除必须落到文件，不能只是隐藏')
})

test('AC-04 清空全部必须输入房间号；清完后文件里真的没有条目', async () => {
  const h = makeHarness()
  await h.story.memoryAdd(ROOM, { summary: '一', source: 'manual' })
  await h.story.memoryAdd(ROOM, { summary: '二', source: 'manual' })
  const bad = h.story.memoryClear(ROOM, '')
  assert.equal(bad.ok, false)
  const wrong = h.story.memoryClear(ROOM, '99999')
  assert.equal(wrong.ok, false)
  const good = h.story.memoryClear(ROOM, ROOM)
  assert.equal(good.ok, true)
  assert.equal(good.removed, 2)
  assert.equal(h.story.memoryList(ROOM).entries.length, 0)
})

test('REQ-05 记忆开关关掉后不写新条目，旧条目保留', async () => {
  const h = makeHarness()
  await h.story.memoryAdd(ROOM, { summary: '旧的一条', source: 'manual' })
  const off = h.story.memoryToggle(ROOM, false)
  assert.equal(off.ok, true)
  assert.equal(off.enabled, false)
  const blocked = await h.story.memoryAdd(ROOM, { summary: '新的一条', source: 'summary' })
  assert.equal(blocked.ok, false)
  assert.equal(h.story.memoryList(ROOM).entries.length, 2 - 1)
  const manualStill = await h.story.memoryAdd(ROOM, { summary: '主播手动仍可记', source: 'manual' })
  assert.equal(manualStill.ok, true, '主播手动记一笔不受总开关限制')
  const on = h.story.memoryToggle(ROOM, true)
  assert.equal(on.enabled, true)
})

test('忽略草稿后本场不再提示', async () => {
  const h = makeHarness({ live: true })
  await h.story.checkRoom(ROOM)
  h.story.ignoreDraft(ROOM)
  const again = await h.story.genDraft(ROOM)
  assert.equal(again.ok, false)
  assert.ok(again.skipped === 'ignored' || /已经生成过/.test(String(again.error)))
})

function readdir(dir) {
  try { return readdirSync(dir) } catch { return [] }
}
