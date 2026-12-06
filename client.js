/**
 * dsh-bili-live —— 设置页（浏览器那半）
 * 在 设置 → 插件 →「B站直播」里出现。所有数据都从 /dsh-bili-live/* 拿。
 */
window.__ModuleLoader__.load({
  id: 'dsh-bili-danmaku-lite',
  factory: (require) => {
    const React = require('react')
    const h = React.createElement
    const { useState, useEffect, useCallback } = React
    const CSS = ".bl-wrap{display:flex;flex-direction:column;gap:14px;font-size:13px;color:var(--dsw-alias-label-primary,inherit)}.bl-card{border:1px solid var(--dsw-alias-bg-layer-3,rgba(127,127,127,.22));border-radius:12px;padding:14px 16px;background:var(--dsw-alias-bg-layer-1,rgba(127,127,127,.06))}.bl-h{font-weight:600;font-size:14px;margin:0 0 10px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}.bl-mut{color:var(--dsw-alias-label-tertiary,rgba(127,127,127,.92));font-size:12px;line-height:1.6}.bl-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:8px 0}.bl-row>label{min-width:96px;color:var(--dsw-alias-label-secondary,inherit)}.bl-in,.bl-sel{background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.1));border:1px solid var(--dsw-alias-bg-layer-4,rgba(127,127,127,.3));color:inherit;border-radius:8px;padding:6px 9px;font-size:13px;min-width:120px}.bl-in.bl-w{min-width:260px}.bl-btn{border:1px solid var(--dsw-alias-bg-layer-4,rgba(127,127,127,.32));background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.1));color:inherit;border-radius:8px;padding:6px 12px;font-size:13px;cursor:pointer}.bl-btn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.18))}.bl-btn.bl-primary{background:#3b82f6;border-color:#3b82f6;color:#fff}.bl-btn.bl-danger{background:rgba(239,68,68,.18);border-color:rgba(239,68,68,.5);color:#fca5a5}.bl-btn:disabled{opacity:.5;cursor:not-allowed}.bl-tag{font-size:11px;padding:2px 7px;border-radius:999px;border:1px solid var(--dsw-alias-bg-layer-4,rgba(127,127,127,.32))}.bl-ok{border-color:rgba(34,197,94,.5);color:#86efac}.bl-bad{border-color:rgba(239,68,68,.5);color:#fca5a5}.bl-list{display:flex;flex-direction:column;gap:6px}.bl-item{display:flex;gap:10px;align-items:center;justify-content:space-between;border:1px solid var(--dsw-alias-bg-layer-3,rgba(127,127,127,.22));border-radius:8px;padding:6px 10px}.bl-pre{font-family:ui-monospace,monospace;font-size:11.5px;line-height:1.5;white-space:pre-wrap;word-break:break-all;max-height:150px;overflow:auto;color:var(--dsw-alias-label-tertiary,rgba(127,127,127,.92));margin:0}.bl-sep{height:1px;background:var(--dsw-alias-bg-layer-3,rgba(127,127,127,.22));margin:12px 0}.bl-msg{border:1px solid var(--dsw-alias-bg-layer-4,rgba(127,127,127,.32));background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.1));border-radius:8px;padding:8px 12px;font-size:12.5px}.bl-msg-bad{border-color:rgba(239,68,68,.55);background:rgba(239,68,68,.12);color:#ef4444}.bl-tabs{display:flex;gap:6px;border-bottom:1px solid var(--dsw-alias-bg-layer-3,rgba(127,127,127,.22));padding-bottom:8px}.bl-tab{border:none;background:transparent;color:inherit;padding:6px 12px;border-radius:8px;font-size:13px;cursor:pointer;opacity:.72}.bl-tab:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12))}.bl-tab-on{background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.14));opacity:1;font-weight:600}.bl-draft{border:1px solid rgba(59,130,246,.45);background:rgba(59,130,246,.07)}.bl-draft-h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px}.bl-textarea{width:100%;box-sizing:border-box;background:var(--dsw-alias-bg-layer-2,rgba(127,127,127,.1));border:1px solid var(--dsw-alias-bg-layer-4,rgba(127,127,127,.3));color:inherit;border-radius:8px;padding:8px 10px;font-size:13px;line-height:1.6;resize:vertical;min-height:56px}.bl-mem{display:flex;flex-direction:column;gap:8px;border:1px solid var(--dsw-alias-bg-layer-3,rgba(127,127,127,.22));border-radius:10px;padding:10px 12px}.bl-mem-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.bl-mem-src{font-size:11px;padding:1px 7px;border-radius:999px;background:rgba(59,130,246,.16);border:1px solid rgba(59,130,246,.35)}.bl-mem-src.bl-s-manual{background:rgba(34,197,94,.16);border-color:rgba(34,197,94,.35)}.bl-mem-src.bl-s-report{background:rgba(168,85,247,.16);border-color:rgba(168,85,247,.35)}.bl-quote{border-left:3px solid rgba(127,127,127,.35);padding:4px 10px;margin:2px 0;color:var(--dsw-alias-label-secondary,inherit);font-size:12px;line-height:1.7;white-space:pre-wrap}.bl-warn{border:1px solid rgba(239,68,68,.5);background:rgba(239,68,68,.08);border-radius:8px;padding:8px 10px;font-size:12.5px;line-height:1.7}.bl-empty{padding:18px 8px;text-align:center;color:var(--dsw-alias-label-tertiary,rgba(127,127,127,.9));font-size:12.5px;line-height:1.8}.bl-sw{display:inline-flex;align-items:center;gap:8px;cursor:pointer;user-select:none;position:relative}.bl-sw input{position:absolute;opacity:0;width:0;height:0}.bl-sw-track{position:relative;flex:none;width:38px;height:21px;border-radius:999px;background:var(--dsw-alias-bg-layer-4,rgba(127,127,127,.35));transition:background .22s ease}.bl-sw-knob{position:absolute;top:2px;left:2px;width:17px;height:17px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.28);transition:transform .22s cubic-bezier(.4,0,.2,1)}.bl-sw input:checked+.bl-sw-track{background:var(--dsw-alias-brand-primary,#4f8cff)}.bl-sw input:checked+.bl-sw-track .bl-sw-knob{transform:translateX(17px)}.bl-sw input:focus-visible+.bl-sw-track{box-shadow:0 0 0 3px rgba(79,140,255,.35)}.bl-sw input:disabled+.bl-sw-track{opacity:.45;cursor:not-allowed}.bl-sw-txt{font-size:12px;color:var(--dsw-alias-label-secondary,inherit);line-height:1.4}"

    const api = async (path, body) => {
      const opt = body === undefined
        ? { headers: { accept: 'application/json' } }
        : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }
      const r = await fetch('/dsh-bili-live/' + path, opt)
      let data = null
      try { data = await r.json() } catch { data = { ok: false, error: 'HTTP ' + r.status } }
      return data || { ok: false, error: 'HTTP ' + r.status }
    }

    const Field = ({ label, children, hint }) => h('div', { className: 'bl-row' },
      h('label', null, label),
      children,
      hint ? h('span', { className: 'bl-mut' }, hint) : null,
    )

    const Tag = ({ ok, children }) => h('span', { className: 'bl-tag ' + (ok ? 'bl-ok' : 'bl-bad') }, children)
    // 左右滑动开关（纯 CSS，见 .dsh/ui-kit/switch）
    function Toggle({ on, onChange, disabled }) {
      return h('label', { className: 'bl-sw' },
        h('input', { type: 'checkbox', checked: !!on, disabled: !!disabled, onChange: (e) => onChange(e.target.checked) }),
        h('span', { className: 'bl-sw-track' }, h('span', { className: 'bl-sw-knob' })),
      )
    }

    function Panel() {
      const [st, setSt] = useState(null)
      const [models, setModels] = useState({ providers: [], available: false })
      const [busy, setBusy] = useState('')
      const [msg, setMsg] = useState('')
      const [draft, setDraft] = useState({ room_id: '', text: '' })
      const [watchForm, setWatchForm] = useState({ room_id: '', webhook: '' })
      const [audioForm, setAudioForm] = useState({ room_id: '', model: '', device: '', asrPython: '', quality: '' })
      const [reqRoom, setReqRoom] = useState('')
      const [cfg, setCfg] = useState(null)
      const [allowText, setAllowText] = useState('')
      const [tab, setTab] = useState('main')
      // 开场草稿：每个房间一份可编辑文本（没改过就用模型生成的那句）
      const [draftText, setDraftText] = useState({})
      // 直播间记忆
      const [memRoom, setMemRoom] = useState('')
      const [mem, setMem] = useState(null)
      const [memOpen, setMemOpen] = useState({})
      const [memDel, setMemDel] = useState('')
      const [memClear, setMemClear] = useState(false)
      const [memClearInput, setMemClearInput] = useState('')
      // 战报
      const [repRoom, setRepRoom] = useState('')
      const [reports, setReports] = useState([])
      const [repView, setRepView] = useState(null)
      // 开关的乐观状态：点下去立刻变，别等 worker / 转写进程拉起来（请求失败会弹回）
      const [pendingTog, setPendingTog] = useState({})
      const [togErr, setTogErr] = useState('')
      const runToggle = async (key, v, fn) => {
        setPendingTog((p) => ({ ...p, [key]: v }))
        try {
          const r = await fn()
          if (r && r.ok === false) setTogErr(key + '|' + (r.error || r.message || '启动失败'))
          else setTogErr('')
        } finally {
          setPendingTog((p) => { const n = { ...p }; delete n[key]; return n })
        }
      }

      const load = useCallback(async () => {
        setBusy('load')
        const s = await api('state')
        if (s.ok) {
          setSt(s); setCfg(s.config)
          setAllowText(((s.config && s.config.webhookAllowlist) || []).join('\n'))
        }
        else setMsg(s.error || '读取失败')
        setBusy('')
      }, [])

      useEffect(() => { void load() }, [load])
      useEffect(() => { void api('models').then((m) => { if (m.ok) setModels(m) }) }, [])

      const loadMem = useCallback(async (room) => {
        if (!room) { setMem(null); return }
        const r = await api('memory?room_id=' + encodeURIComponent(room))
        if (r.ok) setMem(r)
        else { setMem(null); setMsg(r.error || '读取记忆失败') }
      }, [])

      const loadReports = useCallback(async (room) => {
        if (!room) { setReports([]); return }
        const r = await api('report?room_id=' + encodeURIComponent(room))
        setReports(r.ok ? (r.reports || []) : [])
      }, [])

      // 打开「直播间记忆」时选一个房间：优先记过录的，其次放行名单里的
      useEffect(() => {
        if (tab !== 'memory' || !st) return
        const memo = ((st.story && st.story.memory && st.story.memory.rooms) || []).map((x) => String(x.room))
        const allowed = Object.keys((st.allow && st.allow.rooms) || {})
        const all = Array.from(new Set([...memo, ...allowed]))
        const pick = memRoom || all[0] || ''
        if (pick !== memRoom) { setMemRoom(pick); return }
        if (pick) void loadMem(pick)
      }, [tab, st, memRoom, loadMem])

      const saveCfg = async (patch) => {
        setBusy('save')
        const r = await api('config', patch)
        if (r.ok) { setCfg(r.config); setMsg('已保存') } else setMsg(r.error || '保存失败')
        setBusy('')
      }

      const saveAuto = async (patch) => {
        setBusy('autosave')
        const r = await api('autochat', patch)
        if (r.ok) {
          setCfg((c) => ({ ...(c || {}), autoChat: r.autoChat }))
          setSt((s) => (s ? { ...s, auto: { ...(s.auto || {}), ...r.autoChat } } : s))
          setMsg('自动陪聊已保存')
        } else setMsg(r.error || '保存失败')
        setBusy('')
      }

            const act = async (path, body, label) => {
        setBusy(label)
        try {
          const r = await api(path, body)
          setMsg(r && r.ok === false ? (r.error || r.message || '失败') : (label + '完成'))
          await load()
          return r
        } catch (e) {
          const t = String((e && e.message) || e)
          setMsg('请求失败：' + t)
          return { ok: false, error: t }
        } finally {
          setBusy('')
        }
      }

      if (!st) {
        return h('div', { className: 'bl-wrap' }, h('div', { className: 'bl-mut' }, busy ? '正在读取…' : (msg || '没有数据')))
      }

      const A = (cfg && cfg.autoChat) || {}
      const V = (cfg && cfg.visual) || {}
      const Vst = st.visual || {}
      const allow = st.allow || { enforce: true, rooms: {} }
      const rooms = Object.entries(allow.rooms || {})
      const reqs = st.requests || []
      const watching = st.watching || []
      const send = st.send || { total: 0, by_result: {}, recent: [] }
      const pyOk = Boolean(st.python && st.python.ok)

      const modelOptions = []
      for (const p of (models.providers || [])) {
        for (const m of (p.models || [])) modelOptions.push({ provider: p.id, model: m.id, label: p.name + ' / ' + m.name })
      }

      // 房间下拉：放行名单 + 已经记过录的房间
      const roomList = (() => {
        const a = Object.keys((allow && allow.rooms) || {})
        const m = ((st.story && st.story.memory && st.story.memory.rooms) || []).map((x) => String(x.room))
        return Array.from(new Set([...a, ...m]))
      })()
      const SRC = { summary: '对话摘要', manual: '主播手动', report: '战报' }
      const S = st.story || {}
      const draftList = S.drafts || []
      const reportCfg = (cfg && cfg.report) || {}
      const openLiveCfg = (cfg && cfg.openLive) || { enabled: false, intervalSec: 300 }
      const memoryGlobal = !(cfg && cfg.memory && cfg.memory.enabled === false)


      // ── 直播间记忆（子 Tab）──────────────────────────────
      const memoryView = () => [
        h('div', { className: 'bl-card', key: 'mem-main' },
          h('div', { className: 'bl-h' }, 'B站直播 › 直播间记忆',
            h('select', {
              className: 'bl-sel',
              value: memRoom,
              onChange: (e) => { setMemRoom(e.target.value); setMemOpen({}); setMemDel(''); setMemClear(false); setMemClearInput('') },
            }, roomList.length
              ? roomList.map((r) => h('option', { key: r, value: r }, '房间 ' + r))
              : h('option', { value: '' }, '（还没有放行的房间）')),
          ),
          h('div', { className: 'bl-mut' }, '它只记得这个直播间里发生的事，记在本机、不上传。点「看原句」才会把当时那几句取出来。'),
          mem
            ? h('div', { className: 'bl-row' },
                h('span', null, (mem.enabled && memoryGlobal) ? '● 已开启' : '○ 已停止记录'),
                h('button', {
                  className: 'bl-btn',
                  disabled: busy !== '' || !memoryGlobal,
                  title: memoryGlobal ? '' : '先打开下面的「记忆总开关」',
                  onClick: async () => {
                    await act('memory', { action: 'toggle', room_id: memRoom, enabled: !mem.enabled }, mem.enabled ? '关闭记忆' : '开启记忆')
                    await loadMem(memRoom)
                  },
                }, mem.enabled ? '关闭记忆' : '开启记忆'),
                (mem.enabled && memoryGlobal) ? null : h('span', { className: 'bl-mut' }, !memoryGlobal ? '全局开关关着，所有房间一起停。' : '停着的时候不自动写新记忆（战报、对话摘要），旧条目还在；你手动让它记的仍然记得住。'),
              )
            : null,
          h('div', { className: 'bl-sep' }),
          !mem
            ? h('div', { className: 'bl-empty' }, '先选一个房间。')
            : (!mem.entries || !mem.entries.length)
              ? h('div', { className: 'bl-empty' }, '它还没记住这个直播间。', h('br'), '多聊几场就会有了。')
              : h('div', { className: 'bl-list' }, mem.entries.map((e) => h('div', { className: 'bl-mem', key: e.id },
                  h('div', { className: 'bl-mem-top' },
                    h('span', { className: 'bl-mem-src bl-s-' + e.source }, SRC[e.source] || '记忆'),
                    h('span', { className: 'bl-mut' }, e.created_at ? new Date(e.created_at).toLocaleString() : ''),
                  ),
                  h('div', null, e.summary),
                  h('div', { className: 'bl-row', style: { margin: '2px 0 0' } },
                    e.has_sentences
                      ? h('button', {
                          className: 'bl-btn',
                          onClick: async () => {
                            if (memOpen[e.id]) { const n = { ...memOpen }; delete n[e.id]; setMemOpen(n); return }
                            const r = await api('memory', { action: 'sentences', room_id: memRoom, id: e.id })
                            if (r.ok) setMemOpen({ ...memOpen, [e.id]: (r.sentences && r.sentences.length) ? r.sentences : [r.note || '这条没保留原句'] })
                            else setMsg(r.error || '取原句失败')
                          },
                        }, memOpen[e.id] ? '收起' : '看原句')
                      : h('span', { className: 'bl-mut' }, '只存了摘要'),
                    h('button', { className: 'bl-btn bl-danger', onClick: () => setMemDel(e.id) }, '删除'),
                  ),
                  memOpen[e.id] ? h('div', { className: 'bl-quote' }, memOpen[e.id].map((s, i) => h('div', { key: i }, '「' + s + '」'))) : null,
                  memDel === e.id ? h('div', { className: 'bl-warn' },
                    '删掉后它不会再用这条，确定？',
                    h('div', { className: 'bl-row' },
                      h('button', {
                        className: 'bl-btn bl-danger',
                        disabled: busy !== '',
                        onClick: async () => {
                          await act('memory', { action: 'delete', room_id: memRoom, id: e.id }, '删除记忆')
                          setMemDel('')
                          await loadMem(memRoom)
                        },
                      }, '确定'),
                      h('button', { className: 'bl-btn', onClick: () => setMemDel('') }, '算了'),
                    ),
                  ) : null,
                ))),
          h('div', { className: 'bl-sep' }),
          !memClear
            ? h('div', { className: 'bl-row' },
                h('button', {
                  className: 'bl-btn bl-danger',
                  disabled: busy !== '' || !mem || !mem.entries || !mem.entries.length,
                  onClick: () => setMemClear(true),
                }, '清空全部记忆'),
                h('span', { className: 'bl-mut' }, '弹幕日志和战报文件不受影响。'),
              )
            : h('div', { className: 'bl-warn' },
                '清空房间 ' + memRoom + ' 的全部记忆？这个动作不能撤销。',
                h('div', { className: 'bl-row' },
                  h('input', {
                    className: 'bl-in',
                    placeholder: '输入房间号确认',
                    value: memClearInput,
                    onChange: (e) => setMemClearInput(e.target.value),
                  }),
                  h('button', {
                    className: 'bl-btn bl-danger',
                    disabled: busy !== '' || memClearInput.trim() !== String(memRoom),
                    onClick: async () => {
                      await act('memory', { action: 'clear', room_id: memRoom, confirm_room: memClearInput.trim() }, '清空记忆')
                      setMemClear(false); setMemClearInput('')
                      await loadMem(memRoom)
                    },
                  }, '确定清空'),
                  h('button', { className: 'bl-btn', onClick: () => { setMemClear(false); setMemClearInput('') } }, '取消'),
                ),
              ),
        ),
        h('div', { className: 'bl-card', key: 'mem-global' },
          h('div', { className: 'bl-h' }, '记忆总开关'),
          h(Field, { label: '记录记忆' },
            h(Toggle, {
              on: memoryGlobal,
              onChange: async (on) => {
                const r = await act('memory-config', { enabled: on }, '记忆总开关')
                if (r && r.ok) setCfg((c) => ({ ...(c || {}), memory: { ...((c || {}).memory || {}), enabled: on } }))
              },
            }),
            h('span', { className: 'bl-mut' }, '关掉后不再自动写新记忆（战报、对话摘要）；旧条目还在，标「已停止记录」。你手动让它记的仍然记得住。房间级的开关在上面。'),
          ),
        ),
      ]

      return h('div', { className: 'bl-wrap' },
        (msg || busy) ? h('div', { className: 'bl-msg' + ((msg && /失败|错|HTTP|缺|拒绝|超时|error/i.test(msg)) ? ' bl-msg-bad' : '') }, busy ? ('正在处理：' + busy + '…') : msg) : null,
        h('div', { className: 'bl-tabs' },
          h('button', { className: 'bl-tab' + (tab === 'main' ? ' bl-tab-on' : ''), onClick: () => setTab('main') }, '直播助手'),
          h('button', { className: 'bl-tab' + (tab === 'memory' ? ' bl-tab-on' : ''), onClick: () => setTab('memory') }, '直播间记忆'),
        ),
        tab === 'memory' ? h(React.Fragment, null, memoryView()) : h(React.Fragment, null,

        // ── 开场草稿（只在刚开播时出现；绝不自动发）
        draftList.map(({ room, draft, cooldown }) => {
          const key = 'draft-' + room
          const val = draftText[room] !== undefined ? draftText[room] : (draft.text || '')
          const cd = Number(cooldown) || 0
          const failed = draft.status === 'failed'
          return h('div', { className: 'bl-card bl-draft', key },
            h('div', { className: 'bl-draft-h' },
              h('div', { className: 'bl-h', style: { margin: 0 } }, '检测到开播 · ' + room),
              h('button', { className: 'bl-btn', disabled: busy !== '', onClick: () => act('draft', { action: 'ignore', room_id: room }, '忽略') }, '忽略'),
            ),
            h('div', { className: 'bl-mut' }, '开场草稿（可修改）—— 它不会自己发，点「发送」才发。'),
            failed ? h('div', { className: 'bl-mut', style: { color: '#fca5a5' } }, '这次没生成出来：' + (draft.error || '模型没返回可用的句子')) : null,
            h('textarea', {
              className: 'bl-textarea',
              rows: 2,
              maxLength: 60,
              value: val,
              placeholder: failed ? '可以自己写一句，或点「重新生成」' : '不超过 40 个字',
              onChange: (e) => setDraftText({ ...draftText, [room]: e.target.value }),
            }),
            h('div', { className: 'bl-row' },
              h('button', {
                className: 'bl-btn',
                disabled: busy !== '' || cd > 0,
                onClick: async () => {
                  const r = await act('draft', { action: 'gen', room_id: room }, '重新生成')
                  if (r && r.ok) setDraftText((d) => { const n = { ...d }; delete n[room]; return n })
                },
              }, '重新生成'),
              h('button', {
                className: 'bl-btn bl-primary',
                disabled: busy !== '' || cd > 0 || !String(val).trim(),
                onClick: async () => {
                  const r = await act('draft', { action: 'send', room_id: room, text: String(val).trim() }, '发送开场')
                  if (r && r.ok) setDraftText((d) => { const n = { ...d }; delete n[room]; return n })
                },
              }, cd > 0 ? ('冷却中 ' + cd + 's') : '发送'),
              h('span', { className: 'bl-mut' }, '发送后 60 秒内不可再次发送'),
            ),
          )
        }),

        // ── 环境
        h('div', { className: 'bl-card' },
          h('div', { className: 'bl-h' }, 'B站直播 · 环境',
            pyOk ? h(Tag, { ok: true }, 'Python 就绪') : h(Tag, { ok: false }, 'Python 没就绪'),
            st.has_credential ? h(Tag, { ok: true }, '已有 B站 凭证') : h(Tag, { ok: false }, '还没有 B站 凭证'),
          ),
          h('div', { className: 'bl-mut' }, '家目录：' + st.home + '（凭证、放行名单、弹幕日志都在这里，不进仓库）'),
          h(Field, { label: 'Python 路径' },
            h('input', {
              className: 'bl-in bl-w',
              value: cfg.pythonPath || '',
              placeholder: '留空=自动找（$DSH_HOME/bili-live/.venv → PATH）',
              onChange: (e) => setCfg({ ...cfg, pythonPath: e.target.value }),
            }),
            h('button', { className: 'bl-btn', disabled: busy !== '', onClick: () => saveCfg({ pythonPath: cfg.pythonPath }) }, '保存'),
            h('button', { className: 'bl-btn', disabled: busy !== '', onClick: () => act('doctor', {}, '环境自检') }, '重新自检'),
          ),
          h('div', { className: 'bl-mut' },
            '当前解释器：' + ((st.python && st.python.path) || '未找到') + (st.python && st.python.version ? ('　Python ' + st.python.version) : '')
            + '　｜　缺依赖时按 README 里那条 pip 命令装，或者把 .venv 放到家目录下。'),
        ),

        // ── 总开关
        h('div', { className: 'bl-card' },
          h('div', { className: 'bl-h' }, '发弹幕的总开关'),
          h(Field, { label: '允许发弹幕' },
            h(Toggle, { on: Boolean(cfg.sendEnabled), onChange: (on) => saveCfg({ sendEnabled: on }) }),
            h('span', { className: 'bl-mut' }, cfg.sendEnabled ? '开着：模型和这个页面都能发' : '关着：谁都发不出去（先看后发）'),
          ),
          h(Field, { label: '它在房里的名字' },
            h('input', {
              className: 'bl-in',
              value: cfg.botName || '',
              onChange: (e) => setCfg({ ...cfg, botName: e.target.value }),
              onBlur: () => saveCfg({ botName: cfg.botName }),
            }),
            h('span', { className: 'bl-mut' }, '用来判断「有人点名」；换人格时改这里'),
          ),
          h('div', { className: 'bl-mut' }, '同一房间 60 秒只能发 1 条（历史是 60 秒冷却，硬编码在 Python 里）。发出去删不掉 —— 每次都会写进 logs/danmaku.jsonl。'),
        ),

        // ── 挂机叫醒的白名单（0.4.1：只有人能加，模型不能）
        h('div', { className: 'bl-card' },
          h('div', { className: 'bl-h' }, '挂机叫醒 · webhook 白名单'),
          h('div', { className: 'bl-mut' }, '挂机 worker 够得着时只会 POST 到这里的地址；模型没法自己添新地址（添了也会被拒）。一行一个，留空=谁都不叫醒、只写 hint。'),
          h('textarea', {
            className: 'bl-in bl-w',
            rows: 4,
            value: allowText,
            placeholder: 'https://example.com/hook' + '\n' + 'https://bot.example.com/bili/wake',
            onChange: (e) => setAllowText(e.target.value),
          }),
          h('div', { className: 'bl-row' },
            h('button', {
              className: 'bl-btn',
              disabled: busy !== '',
              onClick: () => saveCfg({ webhookAllowlist: allowText.split('\n').map((x) => x.trim()).filter(Boolean) }),
            }, '保存白名单'),
            h('span', { className: 'bl-mut' }, '已放行：' + (((cfg && cfg.webhookAllowlist) || []).join('、') || '（空）')),
          ),
          h('div', { className: 'bl-mut' }, '只写了源（比如 https://bot.example.com）就放行那台机器的任意路径；写了路径就只放行那一条。不要放行内网/回环地址，除非你确实要这么做。'),
        ),
        // ── 放行名单
        h('div', { className: 'bl-card' },
          h('div', { className: 'bl-h' }, '放行名单 · 只有人能加'),
          h('div', { className: 'bl-mut' }, '模型只能「申请」，放行在这里点。名单为空 = 哪个房间都进不去。'),
          h('div', { className: 'bl-list' },
            rooms.length === 0
              ? h('div', { className: 'bl-mut' }, '（名单是空的）')
              : rooms.map(([rid, info]) => h('div', { className: 'bl-item', key: rid },
                h('span', null, '房间 ' + rid + (info && info.anchor ? ('　' + info.anchor) : '')),
                h('button', {
                  className: 'bl-btn bl-danger',
                  disabled: busy !== '',
                  onClick: () => act('allow', { room_id: rid, action: 'remove' }, '收回放行'),
                }, '收回'),
              )),
          ),
          h('div', { className: 'bl-sep' }),
          h('div', { className: 'bl-h' }, '待批申请（' + reqs.length + '）'),
          reqs.length === 0
            ? h('div', { className: 'bl-mut' }, '暂时没有待批的申请')
            : reqs.map((r, i) => h('div', { className: 'bl-item', key: (r.room_id || '') + i },
              h('span', null, '房间 ' + (r.room_id || '?') + (r.anchor ? ('　' + r.anchor) : '') + (r.reason ? ('　理由：' + r.reason) : '')),
              h('span', null,
                h('button', { className: 'bl-btn bl-primary', disabled: busy !== '', onClick: () => act('request', { room_id: r.room_id, action: 'approve' }, '放行') }, '放行'),
                ' ',
                h('button', { className: 'bl-btn', disabled: busy !== '', onClick: () => act('request', { room_id: r.room_id, action: 'dismiss' }, '忽略') }, '忽略'),
              ),
            )),
          h('div', { className: 'bl-sep' }),
          h(Field, { label: '手动放行' },
            h('input', {
              className: 'bl-in',
              placeholder: '房间号 / UP主昵称 / UID',
              value: reqRoom,
              onChange: (e) => setReqRoom(e.target.value),
            }),
            h('button', {
              className: 'bl-btn',
              disabled: busy !== '' || !reqRoom.trim(),
              onClick: async () => { await act('request', { room_id: reqRoom.trim(), action: 'approve' }, '放行'); setReqRoom('') },
            }, '放行'),
          ),
        ),

        // ── 挂着听
        h('div', { className: 'bl-card' },
          h('div', { className: 'bl-h' }, '挂着听（' + watching.length + ' 个房间）'),
          togErr.indexOf('w:') === 0 ? h('div', { className: 'bl-msg bl-msg-bad' }, '没开起来：' + togErr.slice(togErr.indexOf('|') + 1)) : null,
          h('div', { className: 'bl-mut' }, 'worker 在后台收弹幕、写 hint；够得着时 POST 到上面那个白名单里选中的地址（不选就只写 hint，不打扰任何人）。收工点「停」。'),
          h('div', { className: 'bl-list' },
            watching.length === 0
              ? h('div', { className: 'bl-mut' }, '（没有在挂的房间）')
              : watching.map((w) => h('div', { className: 'bl-item', key: String(w.room_id) },
                h('span', null,
                  '房间 ' + w.room_id + (w.anchor ? ('　' + w.anchor) : '')
                  + '　' + (w.alive ? 'worker 在跑' : 'worker 已经没了')
                  + '　弹幕 ' + w.danmaku_count + ' 条　发出 ' + w.sent_count + ' 条　叫醒 ' + w.wake_count + ' 次'
                  + (pendingTog['w:' + w.room_id] !== undefined ? '　（启动中…）' : ''),
                ),
                h(Toggle, {
                  on: pendingTog['w:' + w.room_id] !== undefined ? pendingTog['w:' + w.room_id] : Boolean(w.alive),
                  onChange: (v) => runToggle('w:' + w.room_id, v, () => v
                    ? act('watch', { action: 'start', room_id: String(w.room_id), webhook: '' }, '开始挂机')
                    : act('watch', { action: 'stop', room_id: String(w.room_id) }, '停')),
                }),
              )),
          ),
          h('div', { className: 'bl-sep' }),
          h(Field, { label: '房间' },
            h('input', { className: 'bl-in', placeholder: '房间号 / 昵称 / UID', value: watchForm.room_id, onChange: (e) => setWatchForm({ ...watchForm, room_id: e.target.value }) }),
            h('select', {
              className: 'bl-in bl-w',
              value: watchForm.webhook,
              onChange: (e) => setWatchForm({ ...watchForm, webhook: e.target.value }),
            },
              h('option', { value: '' }, '不叫醒任何人（只写 hint）'),
              ...(((cfg && cfg.webhookAllowlist) || []).map((u) => h('option', { key: u, value: u }, u))),
            ),
            h('button', {
              className: 'bl-btn bl-primary',
              disabled: busy !== '' || !watchForm.room_id.trim(),
              onClick: () => act('watch', { action: 'start', room_id: watchForm.room_id.trim(), webhook: watchForm.webhook.trim() }, '开始挂机'),
            }, '开始挂机'),
          ),
        ),

        // ── 听声音（v0.4.0：只转文字，不发弹幕）
        (() => {
          const AU = (cfg && cfg.audio) || { model: 'small', device: 'auto', window: 15, overlap: 2, keep: 300, asrPython: '', quality: 'low' }
          const list = st.audio || []
          const live = list.filter((a) => a.alive)
          const one = live[0] || list[0] || null
          const form = { room_id: audioForm.room_id, model: audioForm.model || AU.model, device: audioForm.device || AU.device, asrPython: audioForm.asrPython, quality: audioForm.quality || AU.quality || 'low' }
          return h('div', { className: 'bl-card' },
            h('div', { className: 'bl-h' }, '听声音（语音转写）',
              live.length ? h(Tag, { ok: true }, '在听 ' + live.length + ' 个房间') : h(Tag, { ok: false }, '没在听'),
              h('span', { className: 'bl-mut' }, '只转文字，不发任何弹幕'),
            ),
            togErr.indexOf('a:') === 0 ? h('div', { className: 'bl-msg bl-msg-bad' }, '没开起来：' + togErr.slice(togErr.indexOf('|') + 1)) : null,
            h('div', { className: 'bl-mut' },
              '后台拉流 → 每 ' + AU.window + ' 秒一段 → 语音识别。先试 GPU（AMD 卡会失败，原始报错会显示出来），不行自动退 CPU。'
              + '文本只留最近 ' + AU.keep + ' 秒，自动陪聊可以引用它。'),
            h('div', { className: 'bl-list' },
              list.length === 0
                ? h('div', { className: 'bl-mut' }, '（没有房间在听）')
                : list.map((a) => h('div', { className: 'bl-item', key: a.room_id },
                  h('span', null,
                    '房间 ' + a.room_id
                    + '　' + (a.alive ? '在跑' : '已停')
                    + '　' + (a.engine || '?') + ' / ' + (a.device || '?')
                    + '　已转 ' + a.segments + ' 段 / ' + a.chars + ' 字'
                    + (a.last_ok_at ? '　最近 ' + a.last_ok_at : '')
                    + (pendingTog['a:' + a.room_id] !== undefined ? '　（启动中…）' : '')),
                  h(Toggle, {
                    on: pendingTog['a:' + a.room_id] !== undefined ? pendingTog['a:' + a.room_id] : Boolean(a.alive),
                    onChange: (v) => runToggle('a:' + a.room_id, v, () => v
                      ? act('audio', { action: 'start', room_id: a.room_id, quality: form.quality, model: form.model || AU.model, device: form.device || AU.device, ...(form.asrPython !== '' ? { asrPython: form.asrPython.trim() } : {}) }, '开听觉')
                      : act('audio', { action: 'stop', room_id: a.room_id }, '关听觉')),
                  }),
                )),
            ),
            list.filter((a) => a.device_error).map((a) => h('div', { key: 'ge' + a.room_id, className: 'bl-mut' },
              'GPU 没成功（' + a.room_id + '），已退回 CPU：' + a.device_error)),
            h('div', { className: 'bl-sep' }),
            h(Field, { label: '房间' },
              h('input', { className: 'bl-in', placeholder: '房间号 / 昵称 / UID', value: form.room_id, onChange: (e) => setAudioForm({ ...form, room_id: e.target.value }) }),
              h(Toggle, {
                on: form.quality === 'high',
                onChange: (v) => setAudioForm({ ...form, quality: v ? 'high' : 'low' }),
              }),
              h('span', { className: 'bl-mut', style: { minWidth: 128 } }, form.quality === 'low' ? '质量：低 · CPU small（不占显卡）' : '质量：高 · GPU large'),
              h('select', {
                className: 'bl-sel',
                disabled: form.quality === 'low',
                value: form.model,
                onChange: (e) => setAudioForm({ ...form, model: e.target.value }),
              },
                ['tiny', 'base', 'small', 'medium'].map((m) => h('option', { key: m, value: m }, m)),
              ),
              h('select', {
                className: 'bl-sel',
                disabled: form.quality === 'low',
                value: form.device,
                onChange: (e) => setAudioForm({ ...form, device: e.target.value }),
              },
                h('option', { value: 'auto' }, 'GPU 优先（失败退 CPU）'),
                h('option', { value: 'cpu' }, '只用 CPU'),
                h('option', { value: 'cuda' }, '强要 CUDA'),
              ),
              h('button', {
                className: 'bl-btn bl-primary',
                disabled: busy !== '' || !form.room_id.trim(),
                onClick: () => act('audio', {
                  action: 'start',
                  room_id: form.room_id.trim(),
                  quality: form.quality,
                  model: form.model,
                  device: form.device,
                  ...(form.asrPython !== '' ? { asrPython: form.asrPython.trim() } : {}),
                }, '开听觉'),
              }, '开始听'),
            ),
            h(Field, { label: '转写解释器（可留空）' },
              h('input', {
                className: 'bl-in',
                placeholder: '留空 = 插件自己的 Python；要 GPU/别的 venv 才填，只接受 .dsh 下的路径',
                value: form.asrPython,
                onChange: (e) => setAudioForm({ ...form, asrPython: e.target.value }),
              }),
              h('span', { className: 'bl-mut' }, '现在生效的是：' + (AU.asrPython || '（跟插件一样）')),
            ),
            h('div', { className: 'bl-row' },
              h('button', {
                className: 'bl-btn',
                disabled: busy !== '',
                onClick: async () => {
                  setBusy('asr')
                  const r = await api('asr')
                  const p = (r && r.probe) || {}
                  if (!r.ok) setMsg(r.error || '自检失败')
                  else {
                    const bits = ['推荐 ' + (p.recommend || '?')]
                    if (p.gpu && p.gpu.error) bits.push('GPU 报错：' + p.gpu.error)
                    if (p.advice) bits.push(p.advice)
                    setMsg('转写自检：' + bits.join('；'))
                  }
                  setBusy('')
                },
              }, '转写自检'),
              h('span', { className: 'bl-mut' }, '会真去点一次 GPU，慢（几十秒），用来确认到底能不能用显卡'),
            ),
            one && one.recent && one.recent.length
              ? h('pre', { className: 'bl-pre' }, one.recent.map((r) => (r.ts || '') + '  ' + (r.text || '')).join('\n'))
              : null,
          )
        })(),

        // ── 手动发一条
        h('div', { className: 'bl-card' },
          h('div', { className: 'bl-h' }, '手动发一条'),
          h('div', { className: 'bl-mut' }, '今日已发 ' + send.total + ' 条'
            + (Object.keys(send.by_result || {}).length ? ('　（' + Object.entries(send.by_result).map(([k, v]) => k + ' ' + v).join('，') + '）') : '')),
          h(Field, { label: '房间' },
            h('input', { className: 'bl-in', placeholder: '房间号 / 昵称 / UID', value: draft.room_id, onChange: (e) => setDraft({ ...draft, room_id: e.target.value }) }),
          ),
          h(Field, { label: '内容' },
            h('input', { className: 'bl-in bl-w', placeholder: '不超过 40 字', value: draft.text, onChange: (e) => setDraft({ ...draft, text: e.target.value }) }),
            h('button', {
              className: 'bl-btn bl-primary',
              disabled: busy !== '' || !draft.room_id.trim() || !draft.text.trim(),
              onClick: async () => { await act('send', { room_id: draft.room_id.trim(), text: draft.text.trim() }, '发送'); setDraft({ ...draft, text: '' }) },
            }, '发送'),
          ),
          send.recent && send.recent.length
            ? h('pre', { className: 'bl-pre' }, send.recent.map((x) => (x.ts || '') + '  ' + (x.result || '?') + '  ' + (x.text || '')).join('\n'))
            : null,
        ),

        // ── 自动陪聊
        h('div', { className: 'bl-card' },
          h('div', { className: 'bl-h' }, '自动陪聊（可选）',
            A.enabled ? h(Tag, { ok: true }, '开着') : h(Tag, { ok: false }, '关着'),
            models.available ? null : h(Tag, { ok: false }, '这台宿主没有可用模型'),
          ),
          h('div', { className: 'bl-mut' }, '每 ' + (A.tickSec || 20) + ' 秒看一眼增量弹幕 → 调一次模型判断要不要接话 → 写进 queue，由 worker 按节流发。大多数时候它会选择沉默。'),
          h(Field, { label: '启用' },
            h(Toggle, { on: Boolean(A.enabled), onChange: (on) => saveAuto({ enabled: on }) }),
            h('span', { className: 'bl-mut' }, '还要「允许发弹幕」也开着才会真的发'),
          ),
          h(Field, { label: '模型' },
            h('select', {
              className: 'bl-sel',
              value: (A.provider || '') + '|' + (A.model || ''),
              onChange: (e) => {
                const v = e.target.value
                if (!v) return saveAuto({ provider: '', model: '' })
                const parts = v.split('|')
                saveAuto({ provider: parts[0], model: parts[1] })
              },
            },
              h('option', { value: '' }, '（没选）'),
              modelOptions.map((m) => h('option', { key: m.provider + '|' + m.model, value: m.provider + '|' + m.model }, m.label)),
            ),
          ),
          h(Field, { label: '人设' },
            h('input', {
              className: 'bl-in bl-w',
              value: A.persona || '',
              onChange: (e) => setCfg((c) => ({ ...(c || {}), autoChat: { ...((c && c.autoChat) || {}), persona: e.target.value } })),
              onBlur: () => saveAuto({ persona: (cfg.autoChat || {}).persona }),
            }),
          ),
          h(Field, { label: '节奏' },
            h('input', { className: 'bl-in', style: { minWidth: 70 }, type: 'number', value: A.tickSec || 20, onChange: (e) => setCfg((c) => ({ ...(c || {}), autoChat: { ...((c && c.autoChat) || {}), tickSec: Number(e.target.value) } })) }),
            h('span', { className: 'bl-mut' }, '秒看一次　'),
            h('input', { className: 'bl-in', style: { minWidth: 70 }, type: 'number', value: A.minGapSec || 240, onChange: (e) => setCfg((c) => ({ ...(c || {}), autoChat: { ...((c && c.autoChat) || {}), minGapSec: Number(e.target.value) } })) }),
            h('span', { className: 'bl-mut' }, '秒内不重复开口　每小时最多'),
            h('input', { className: 'bl-in', style: { minWidth: 60 }, type: 'number', value: A.perHour || 8, onChange: (e) => setCfg((c) => ({ ...(c || {}), autoChat: { ...((c && c.autoChat) || {}), perHour: Number(e.target.value) } })) }),
            h('span', { className: 'bl-mut' }, '句　最长'),
            h('input', { className: 'bl-in', style: { minWidth: 60 }, type: 'number', value: A.maxChars || 60, onChange: (e) => setCfg((c) => ({ ...(c || {}), autoChat: { ...((c && c.autoChat) || {}), maxChars: Number(e.target.value) } })) }),
            h('span', { className: 'bl-mut' }, '字'),
          ),
          h('div', { className: 'bl-row' },
            h('button', {
              className: 'bl-btn',
              disabled: busy !== '',
              onClick: () => saveAuto({
                tickSec: Number((cfg.autoChat || {}).tickSec) || 20,
                minGapSec: Number((cfg.autoChat || {}).minGapSec) || 240,
                perHour: Number((cfg.autoChat || {}).perHour) || 8,
                maxChars: Number((cfg.autoChat || {}).maxChars) || 60,
              }),
            }, '保存节奏'),
            h('button', { className: 'bl-btn', disabled: busy !== '', onClick: () => act('autochat', { runNow: true }, '试一次') }, '立刻试一次'),
            st.auto && st.auto.lastError ? h('span', { className: 'bl-mut' }, '上次出错：' + st.auto.lastError) : null,
          ),
        ),

        // ── 开播 / 下播（自动）
        (() => {
          const O = openLiveCfg
          const pl = (S.openLive && S.openLive.rooms) || []
          const seen = pl.filter((x) => x.presence)
          return h('div', { className: 'bl-card' },
            h('div', { className: 'bl-h' }, '开播 / 下播（自动）',
              O.enabled ? h(Tag, { ok: true }, '开着') : h(Tag, { ok: false }, '关着'),
            ),
            h('div', { className: 'bl-mut' }, '按间隔只读地查放行房间的公开开播状态（不登录、不碰页面）。一开播就准备一句开场草稿；一下播就把这一场写成战报。'),
            h(Field, { label: '启用' },
              h(Toggle, {
                on: Boolean(O.enabled),
                onChange: (on) => act('openlive', { enabled: on, intervalSec: O.intervalSec }, '开播检测'),
              }),
              h('span', { className: 'bl-mut' }, '房间要先在下面「放行名单」里放行'),
            ),
            h(Field, { label: '查询间隔' },
              h('input', {
                className: 'bl-in', type: 'number', min: 60, max: 1800,
                value: O.intervalSec,
                onChange: (e) => setCfg({ ...cfg, openLive: { ...O, intervalSec: Number(e.target.value) } }),
              }),
              h('span', { className: 'bl-mut' }, '秒（60–1800）'),
              h('button', { className: 'bl-btn', disabled: busy !== '', onClick: () => act('openlive', { enabled: O.enabled, intervalSec: Number(O.intervalSec) || 300 }, '保存间隔') }, '保存'),
            ),
            h('div', { className: 'bl-sep' }),
            h(Field, { label: '查一下' },
              h('input', { className: 'bl-in', placeholder: '房间号', value: repRoom, onChange: (e) => setRepRoom(e.target.value) }),
              h('button', {
                className: 'bl-btn', disabled: busy !== '' || !repRoom.trim(),
                onClick: async () => {
                  const r = await act('live-check', { room_id: repRoom.trim() }, '检查开播')
                  if (r && r.ok) setMsg('房间 ' + r.room + '：' + (r.live ? '正在播' : '没在播'))
                },
              }, '检查'),
            ),
            seen.length
              ? h('div', { className: 'bl-list' }, seen.map((x) => h('div', { className: 'bl-item', key: 'pl' + x.room },
                  h('span', null, '房间 ' + x.room + (x.presence.anchor ? ('　' + x.presence.anchor) : '') + '　' + (x.presence.live ? '正在播' : '没在播')),
                  h('span', { className: 'bl-mut' }, x.presence.checked_at ? ('上次检查 ' + new Date(x.presence.checked_at).toLocaleTimeString()) : '还没检查过'),
                )))
              : h('div', { className: 'bl-mut' }, '还没有检查记录 —— 打开开关，或上面手动查一次。'),
          )
        })(),

        // ── 下播战报
        (() => {
          const R = reportCfg
          const mode = R.notify || 'settings'
          return h('div', { className: 'bl-card' },
            h('div', { className: 'bl-h' }, '下播战报'),
            h('div', { className: 'bl-mut' }, '下播后自动写一份，存在本机：$DSH_HOME/bili-live/logs/reports/<房间号>/<日期>.md。弹幕太少或模型失败时只写基础版（时长 + 条数），不编内容。'),
            h(Field, { label: '写好后' },
              h('select', {
                className: 'bl-sel',
                value: mode,
                onChange: async (e) => {
                  const v = e.target.value
                  setCfg((c) => ({ ...(c || {}), report: { ...((c || {}).report || {}), notify: v } }))
                  await act('config', { report: { notify: v, notifyWebhook: R.notifyWebhook || '' } }, '通知方式')
                },
              },
                h('option', { value: 'settings' }, '只在设置页提示'),
                h('option', { value: 'qq' }, 'QQ 私聊通知（本机地址）'),
                h('option', { value: 'off' }, '不通知'),
              ),
            ),
            mode === 'qq' ? h(Field, { label: '通知地址' },
              h('input', {
                className: 'bl-in bl-w',
                placeholder: 'http://127.0.0.1:3100/api/socialV2/live-report',
                value: R.notifyWebhook || '',
                onChange: (e) => setCfg((c) => ({ ...(c || {}), report: { ...((c || {}).report || {}), notifyWebhook: e.target.value } })),
              }),
              h('button', {
                className: 'bl-btn', disabled: busy !== '',
                onClick: () => act('config', { report: { notify: 'qq', notifyWebhook: String(R.notifyWebhook || '').trim() } }, '保存通知地址'),
              }, '保存'),
              h('span', { className: 'bl-mut' }, '填本机 qq-bridge 的接收地址；填错只会在插件日志里报错，不影响战报文件。'),
            ) : null,
            h('div', { className: 'bl-sep' }),
            h(Field, { label: '手动' },
              h('input', { className: 'bl-in', placeholder: '房间号', value: repRoom, onChange: (e) => setRepRoom(e.target.value) }),
              h('button', {
                className: 'bl-btn', disabled: busy !== '' || !repRoom.trim(),
                onClick: async () => {
                  const r = await act('report', { room_id: repRoom.trim() }, '生成战报')
                  if (r && r.ok) { setMsg('战报写好了：' + (r.file || '')); await loadReports(repRoom.trim()) }
                },
              }, '用本场记录生成'),
              h('button', { className: 'bl-btn', disabled: busy !== '' || !repRoom.trim(), onClick: () => void loadReports(repRoom.trim()) }, '最近战报'),
            ),
            repView ? h('div', null,
              h('div', { className: 'bl-row' },
                h('strong', null, '战报 · ' + repView.room + ' · ' + repView.name),
                h('button', { className: 'bl-btn', onClick: () => setRepView(null) }, '收起'),
              ),
              h('pre', { className: 'bl-pre', style: { maxHeight: 320 } }, repView.text),
              h('div', { className: 'bl-row' },
                h('button', { className: 'bl-btn', onClick: () => { setTab('memory'); setMemRoom(String(repView.room)); setRepView(null) } }, '查看它记住了什么 →'),
              ),
            ) : null,
            reports.length
              ? h('div', { className: 'bl-list' }, reports.map((r) => h('div', { className: 'bl-item', key: r.date },
                  h('span', null, r.date),
                  h('button', {
                    className: 'bl-btn',
                    onClick: async () => {
                      const got = await api('report?room_id=' + encodeURIComponent(repRoom.trim()) + '&name=' + encodeURIComponent(r.date + '.md'))
                      if (got.ok) setRepView({ room: repRoom.trim(), name: r.date + '.md', text: got.text })
                      else setMsg(got.error || '读战报失败')
                    },
                  }, '查看'),
                )))
              : null,
          )
        })(),

        // ── 直播画面（独立抽帧）
        h('div', { className: 'bl-card' },
          h('div', { className: 'bl-h' }, '直播画面（独立抽帧）',
            V.enabled ? h(Tag, { ok: true }, '已开启') : h(Tag, { ok: false }, '已关闭'),
            Vst.reason ? h('span', { className: 'bl-mut' }, Vst.reason) : null,
          ),
          h(Field, { label: '让模型看画面' },
            h(Toggle, {
              on: Boolean(V.enabled),
              onChange: (on) => saveCfg({ visual: { ...V, enabled: on } }),
            }),
            h('span', { className: 'bl-mut' },
              '每个正在听的房间单独跑一个 ffmpeg：每 ' + (Number(V.intervalSec) || 2) + ' 秒一帧 640×360，只有画面真的变了才拼成一张图交给模型；和语音转写互不依赖，关掉它不影响听。'),
          ),
          h('div', { className: 'bl-mut' },
            '前提：自动陪聊的模型要能收图片，本机要有 ffmpeg；缺哪一样上面会写明原因，模型会自动退回只看弹幕和转写，不会瞎猜画面。'),
          Vst.deps ? h('div', { className: 'bl-mut' },
            '依赖：Pillow ' + (Vst.deps.pil ? ('✓ ' + (Vst.deps.pilVersion || '')) : ('✗ ' + (Vst.deps.pilError || '没装')))
            + '　｜　ffmpeg：' + (Vst.deps.ffmpegFound ? Vst.deps.ffmpeg : ('没找到固定安装，靠 PATH 里的 ' + Vst.deps.ffmpeg))) : null,
          (Vst.rooms || []).length
            ? h('div', { className: 'bl-list' }, (Vst.rooms || []).map((r) =>
                h('div', { className: 'bl-item', key: 'visual-' + r.room_id },
                  h('span', null, '房间 ' + r.room_id),
                  h('span', { className: 'bl-mut' },
                    r.available
                      ? ('有画面 · ' + (r.frameCount || 0) + ' 格 · ' + (r.capturedAt ? new Date(r.capturedAt).toLocaleTimeString() : '时间未知'))
                      : ('没有画面：' + (r.reason || '还没采到'))),
                ),
              ))
            : h('div', { className: 'bl-mut' }, '现在没有在听的直播间。'),
        ),

        // ── 日志
        h('div', { className: 'bl-card' },
          h('div', { className: 'bl-h' }, '插件日志（最近 25 行）'),
          h('pre', { className: 'bl-pre' }, (st.log_tail || []).join('\n') || '（还没有日志）'),
        ),
        ),
      )
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        const style = document.createElement('style')
        style.textContent = CSS
        document.head.appendChild(style)
        ctx.effect(() => () => style.remove(), 'dsh-bili-live-style')
        const slots = (typeof ctx.get === 'function' ? ctx.get('slots') : undefined) || ctx.slots
        if (!slots) return
        slots.inject('settings.section', () => slots.register({
          name: 'settings.section',
          id: 'bili-live',
          order: 45,
          label: 'B站直播',
        }, () => h(Panel)))
      },
    }
  },
})
