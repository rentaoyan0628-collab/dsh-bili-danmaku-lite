// Standalone DSH settings section. React belongs to the host, never bundle a second copy.
window.__ModuleLoader__.load({
  id: 'dsh-bili-danmaku-lite',
  factory: (require) => {
    const React = require('react')
    const { useState, useEffect, useRef, useCallback } = React
    const css = /* PANEL_CSS */""
    const paths = {
      radio:'M9 8a5 5 0 0 0 0 8m6-8a5 5 0 0 1 0 8M6 4a10 10 0 0 0 0 16M18 4a10 10 0 0 1 0 16M12 10a2 2 0 1 0 .01 4 2 2 0 1 0-.01-4',
      home:'M3 4h7v7H3zM14 4h7v4h-7zM3 15h7v5H3zM14 12h7v8h-7z',
      rooms:'M3 5h18v14H3zM7 9h2m-2 5h2m4-5h4m-4 5h4',
      wave:'M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-9v4',
      chat:'M20 15a3 3 0 0 1-3 3H9l-5 3V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3zM8 9h8m-8 4h5',
      book:'M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
      settings:'M4 7h4m4 0h8M4 17h9m4 0h3M8 4v6h4V4zm5 10v6h4v-6z',
      reload:'M20 10a8 8 0 1 0-.6 6M20 4v6h-6',
      chevron:'m9 6 6 6-6 6', down:'m6 9 6 6 6-6', close:'m6 6 12 12M6 18 18 6',
      video:'M3 5h13v14H3zM16 10l5-3v10l-5-3z',
      check:'m5 12 4 4L19 6', send:'m3 4 18 8-18 8 3-8-3-8zM6 12h9',
      time:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 7v5l4 2',
      mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4m-3 0h6',
      shield:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM8 12l3 3 5-6',
      note:'M5 3h10l4 4v14H5zM9 11h6m-6 4h5M14 3v5h5',
      alert:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 7v6m0 3v.1',
      link:'M9 15l6-6m-5-2 2-2a5 5 0 0 1 7 7l-2 2m-3 3-2 2a5 5 0 0 1-7-7l2-2',
      plus:'M12 5v14M5 12h14', terminal:'M4 6l6 6-6 6m9-1h7',
    }
    function Icon({name,size=17}) {
      return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>
    }
    function Btn({children,icon,tone='',...props}) {
      return <button type="button" className={'btn '+tone} {...props}>{icon && <Icon name={icon} size={15}/>}{children}</button>
    }
    function Switch({label,on,change,disabled}) {
      return <button type="button" role="switch" className="sw" aria-label={label} aria-checked={!!on} onClick={()=>change(!on)} disabled={disabled}><i/></button>
    }
    function Box({title,icon,action,children}) {
      return <section className="box"><div className="boxhead"><Icon name={icon}/><h3>{title}</h3>{action}</div>{children}</section>
    }
    function Line({title,hint,children}) {
      return <div className="line"><div className="grow"><strong>{title}</strong>{hint && <p>{hint}</p>}</div>{children}</div>
    }
    function Flag({children,tone=''}) {return <span className={'flag '+tone}>{children}</span>}
    function Empty({children}) {return <div className="empty">{children}</div>}
    const nav=[['desk','home','工作台'],['rooms','rooms','房间管理'],['media','wave','视听'],['chat','chat','自动陪聊'],['archive','book','记忆与战报'],['system','settings','设置']]
    const time=t=>t && !Number.isNaN(+new Date(t)) ? new Date(t).toLocaleTimeString('zh-CN',{hour12:false}) : ''
    const joinRooms=(...lists)=>[...new Set(lists.flat().map(String).filter(Boolean))]
    const roomKey=r=>encodeURIComponent(r.trim())
    const queryRoom=(name,room)=>name+'?room_id='+roomKey(room)
    async function api(path,body) {
      const ctrl=new AbortController()
      const timer=setTimeout(()=>ctrl.abort(),path==='asr'?215000:path==='audio'?80000:40000)
      try{
        const res=await fetch('/dsh-bili-live/'+path,{
          signal:ctrl.signal, cache:'no-store', credentials:'same-origin',
          ...(body===undefined?{headers:{accept:'application/json'}}:{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})
        })
        const data=await res.json().catch(()=>null)
        if(!res.ok || !data || data.ok===false) return {...data,ok:false,error:data?.error||data?.message||data?.hint||'HTTP '+res.status}
        return data
      }catch(e){return {ok:false,error:e.name==='AbortError'?'请求超时，请刷新确认结果。':'无法连接 DSH，请检查插件状态。'}}
      finally{clearTimeout(timer)}
    }

    function Panel(){
      const [tab,setTab]=useState('desk'), [archive,setArchive]=useState('memory')
      const [st,setSt]=useState(null), [error,setError]=useState(''), [stamp,setStamp]=useState(0)
      const [py,setPy]=useState(null), [models,setModels]=useState(null)
      const [working,mark]=useState(''), lock=useRef(false)
      const [notice,tell]=useState(null), [refreshing,setRefreshing]=useState(false)
      const [edit,setEdit]=useState({}), [text,setText]=useState('')
      const [memRoom,chooseMem]=useState(''), [repRoom,chooseRep]=useState('')
      const [mem,setMem]=useState(null), [quotes,setQuotes]=useState({}), [confirm,ask]=useState('')
      const [reports,setReports]=useState(null), [report,setReport]=useState(null), [probe,setProbe]=useState('')
      const root=useRef(), generation=useRef(0), pyGen=useRef(0), repGen=useRef(0), memGen=useRef(0)
      const [dark,setDark]=useState(false)
      const [tick,setTick]=useState(Date.now)
      const modify=(key,value)=>setEdit(prev=>({...prev,[key]:value}))
      const discard=(...keys)=>setEdit(prev=>{const v={...prev};for(const k of keys)delete v[k];return v})
      const fail=message=>tell({message,bad:true})
      const load=useCallback(async()=>{
        const token=++generation.current
        setRefreshing(true)
        const data=await api('state?quick=1')
        if(token!==generation.current)return
        setRefreshing(false)
        if(!data.ok){setError(data.error||'状态读取失败');return false}
        setError('');setSt(data);setStamp(Date.now());setTick(Date.now());return true
      },[])
      const checkPython=useCallback(async(force=false)=>{
        const token=++pyGen.current
        setPy(null)
        const d=await api('doctor',force?{}:undefined)
        if(token===pyGen.current)setPy(d)
        return d
      },[])
      useEffect(()=>{
        const start=setTimeout(()=>{void load();void checkPython()},0)
        return ()=>{clearTimeout(start);generation.current++;pyGen.current++}
      },[load,checkPython])
      useEffect(()=>{
        const parent=root.current?.parentElement
        if(!parent)return
        const check=()=>{
          const rgb=getComputedStyle(parent).color.match(/\d+/g)?.slice(0,3).map(Number)
          setDark(rgb?.length===3 ? rgb[0]*.3+rgb[1]*.59+rgb[2]*.11>145 : matchMedia('(prefers-color-scheme:dark)').matches)
        }
        check()
        const observer=new MutationObserver(check)
        for(let el=parent;el;el=el.parentElement)observer.observe(el,{attributes:true,attributeFilter:['class','style','data-theme','data-mode']})
        const pref=matchMedia('(prefers-color-scheme:dark)')
        pref.addEventListener('change',check)
        return ()=>{observer.disconnect();pref.removeEventListener('change',check)}
      },[])
      useEffect(()=>{
        if(!notice||notice.bad)return
        const t=setTimeout(()=>tell(null),4000);return ()=>clearTimeout(t)
      },[notice])
      useEffect(()=>{
        if(tab!=='chat'||models)return
        let active=true
        api('models').then(data=>{if(active)setModels(data)})
        return ()=>{active=false}
      },[tab,models])
      useEffect(()=>{
        if(tab!=='desk'||!st?.story?.drafts?.some(d=>d.cooldown>0))return
        const end=stamp+1000*Math.max(...st.story.drafts.map(d=>Number(d.cooldown)||0))
        setTick(Date.now())
        const timer=setInterval(()=>{setTick(Date.now());if(Date.now()>=end)clearInterval(timer)},1000)
        return ()=>clearInterval(timer)
      },[tab,stamp,st])
      const resetMem=room=>{
        ++memGen.current;chooseMem(room);setMem(null);setQuotes({});ask('');setText('')
      }
      const resetRep=room=>{++repGen.current;chooseRep(room);setReports(null);setReport(null)}
      useEffect(()=>{
        if(tab!=='archive'||archive!=='memory'||!st)return
        const id=memRoom||String(st.story?.memory?.rooms?.[0]?.room||Object.keys(st.allow?.rooms||{})[0]||'')
        if(id!==memRoom){resetMem(id);return}
        if(!id)return
        const gen=++memGen.current
        api(queryRoom('memory',id)).then(data=>{
          if(memGen.current!==gen)return
          setMem(data)
        })
        return ()=>{memGen.current++}
      },[tab,archive,memRoom,st])
      async function transact(label,task){
        if(lock.current)return
        lock.current=true;mark(label);tell(null)
        try{
          const data=await task()
          if(!data || data.ok===false){fail(data?.error||'操作失败');return}
          tell({message:data.feedback||label+'完成'})
          return data
        }catch(e){fail(e?.message||'操作失败')}
        finally{mark('');lock.current=false}
      }
      const run=(label,path,body,after)=>transact(label,async()=>{
        const data=await api(path,body)
        if(data.ok===false)return data
        const feedback=after?.(data)
        if(path==='config'&&data.config)setSt(old=>({...old,config:data.config}))
        if(path==='autochat'&&data.autoChat)setSt(old=>({...old,config:{...old.config,autoChat:data.autoChat}}))
        await load()
        return {ok:true,feedback:typeof feedback==='string'?feedback:undefined}
      })
      const save=(patch,keys=[])=>run('保存设置','config',patch,()=>{discard(...keys);if('pythonPath' in patch)void checkPython();return '设置已保存'})
      const saveChat=(patch,keys=[])=>run('保存陪聊设置','autochat',patch,()=>{discard(...keys);return '陪聊设置已保存'})
      const go=(id,sub)=>{
        if(sub)setArchive(sub)
        if(tab!==id){setTab(id);ask('');setText('');setQuotes({})}
        const top=root.current?.getBoundingClientRect().top
        if(top<0)root.current.scrollIntoView({block:'start'})
      }
      const theme='bl-studio'+(dark?' night':'')
      if(!st)return <div ref={root} className={theme}>
        <div className="splash" role="status"><Icon name={error?'alert':'radio'} size={26}/>
          <strong>{error||'正在读取直播间状态…'}</strong>
          {error&&<Btn onClick={()=>{void load();void checkPython()}} disabled={refreshing} icon="reload">重新加载</Btn>}
        </div>
      </div>
      const cfg=st.config||{}, A=cfg.autoChat||{}, O=cfg.openLive||{}, V=cfg.visual||{}, R=cfg.report||{}, AU=cfg.audio||{}
      const rooms=st.allow?.rooms||{}, ids=Object.keys(rooms), requests=st.requests||[], watchers=st.watching||[], audio=st.audio||[]
      const live=watchers.filter(w=>w.alive), idle=watchers.filter(w=>!w.alive), listening=audio.filter(a=>a.alive)
      const drafts=st.story?.drafts||[], presence=st.story?.openLive?.rooms||[], history=st.story?.memory?.rooms||[]
      const send=st.send||{}, blocked=!cfg.sendEnabled, memoryOn=cfg.memory?.enabled!==false
      const pending=!!working||refreshing
      const field=(k,fallback='')=>({value:edit[k]??fallback,onChange:e=>modify(k,e.target.value)})
      const val=(k,fallback='')=>String(edit[k]??fallback).trim()
      const roomIds=joinRooms(ids,watchers.map(w=>w.room_id),history.map(m=>m.room))
      const roomInput=(key,label,options={})=><input aria-label={label} list="bl-room-suggestions" placeholder="房间号、昵称或 UID" {...field(key)} {...options}/>
      const switcher=(label,on,change,extra=false)=><Switch label={label} on={on} change={change} disabled={pending||extra}/>
      const name=id=>rooms[id]?.anchor||watchers.find(w=>String(w.room_id)===String(id))?.anchor||'房间 '+id
      const sendGate=()=> <Line title="允许发弹幕" hint={blocked?'手动发送和自动陪聊都已暂停，仍可监听。':'手动和自动发送均受房间授权及 60 秒冷却限制。'}>
        {switcher('允许发弹幕',!blocked,on=>save({sendEnabled:on}))}</Line>

      function watchLine(w){
        const id=String(w.room_id)
        return <div className="roomline" key={id}>
          <div className={'roomicon '+(w.alive?'on':'')}><Icon name="radio" size={20}/></div>
          <div className="grow">
            <div className="inline"><strong>{w.anchor||name(id)}</strong>{(w.anchor||name(id)!=='房间 '+id)&&<span className="mono">#{id}</span>}</div>
            <p>{w.alive?'监听中':'已停止'} · 收到 {w.danmaku_count||0} 条 · 发出 {w.sent_count||0} 条 · 唤醒 {w.wake_count||0} 次</p>
          </div>
          {switcher('监听房间 '+id,w.alive,on=>run(on?'开始监听':'停止监听','watch',on?{action:'start',room_id:id,webhook:''}:{action:'stop',room_id:id}))}
        </div>
      }
      function desk(){
        const picks=[
          ['rooms','授权房间',ids.length,'rooms'],['radio','监听中',live.length,'desk'],
          ['mic','转写中',listening.length,'media'],['send','今日发送记录',send.total||0,'desk']
        ]
        return <>
          <div className="summary">
            {picks.map(([icon,label,count,dest],i)=><button type="button" key={label} onClick={()=>dest!=='desk'?go(dest):root.current.querySelector(i===1?'#bl-watch':'#bl-send')?.scrollIntoView({block:'nearest'})}>
              <span><Icon name={icon} size={16}/>{label}</span><b>{count}</b><Icon name="chevron" size={14}/>
            </button>)}
          </div>
          {requests.length>0 && <button type="button" className="inbox" onClick={()=>go('rooms')}><Icon name="shield"/><strong>{requests.length} 条房间申请待处理</strong><span>查看申请</span><Icon name="chevron"/></button>}
          {drafts.map(({room,draft,cooldown})=>{
            const key='draft-'+room, value=edit[key]??draft.text??''
            const wait=Math.max(0,Math.ceil((stamp+Number(cooldown||0)*1000-tick)/1000))
            return <Box key={key} title={'开场草稿 · '+name(room)} icon="note" action={<Btn disabled={pending} onClick={()=>run('忽略草稿','draft',{action:'ignore',room_id:room},()=>discard(key))}>忽略</Btn>}>
              <p>{draft.status==='failed'?'生成失败，'+(draft.error||'可以手动填写'):'请先审阅草稿，确认后才会发送。'}</p>
              <textarea aria-label={'开场草稿 '+room} rows={2} maxLength={60} placeholder="写一句开场白，发送上限 40 字" {...field(key,draft.text||'')}/>
              <div className="row"><small>{Array.from(value.trim()).length}/40 · 发送间隔 60 秒</small><span className="spacer"/>
                <Btn disabled={pending||wait>0} onClick={()=>run('重新生成','draft',{action:'gen',room_id:room},()=>discard(key))}>重新生成</Btn>
                <Btn tone="primary" disabled={pending||blocked||wait>0||!value.trim()||Array.from(value.trim()).length>40} onClick={()=>run('发送开场','draft',{action:'send',room_id:room,text:value.trim()},()=>discard(key))}>{wait?'冷却 '+wait+' 秒':blocked?'发送已关闭':'发送开场'}</Btn>
              </div>
            </Box>
          })}
          <div className="deskgrid">
            <div id="bl-watch"><Box title="弹幕监听" icon="radio" action={<Btn tone="link" icon="rooms" onClick={()=>go('rooms')}>管理房间</Btn>}>
              {live.length?live.map(watchLine):<Empty>{ids.length?'暂无监听中的房间，从已授权房间开始。':'尚未授权房间，请先在「房间管理」中放行。'}</Empty>}
              {!!idle.length&&<details><summary>已停止的房间 <span className="count">{idle.length}</span></summary>{idle.map(watchLine)}</details>}
              <div className="formblock">
                <label>开始监听</label>
                <div className="row">
                  {roomInput('watch','监听房间')}
                  <Btn tone="primary" icon="radio" disabled={pending||!val('watch')} onClick={()=>run('启动监听','watch',{action:'start',room_id:val('watch'),webhook:val('hook')})}>开始监听</Btn>
                </div>
                <select aria-label="唤醒地址" {...field('hook')}>
                  <option value="">只记录弹幕，不发送唤醒通知</option>
                  {(cfg.webhookAllowlist||[]).map(u=><option key={u}>{u}</option>)}
                </select>
                <p>唤醒地址可在「设置」中管理。监听本身不会发送弹幕。</p>
              </div>
            </Box></div>
            <div id="bl-send"><Box title="发送弹幕" icon="send" action={<Flag tone={blocked?'':'green'}>{blocked?'只读':'允许发送'}</Flag>}>
              {sendGate()}
              <div className="formblock">
                <label>目标房间</label>{roomInput('sendRoom','发送房间')}
                <div className="compose">
                  <textarea aria-label="弹幕内容" rows={2} placeholder="写一条弹幕…" {...field('message')}/>
                  <div className="row"><small className={Array.from(val('message')).length>40?'warn':''}>{Array.from(val('message')).length} / 40</small>
                    <span className="spacer"/><Btn tone="primary" icon="send" disabled={pending||blocked||!val('sendRoom')||!val('message')||Array.from(val('message')).length>40}
                      onClick={()=>run('发送弹幕','send',{room_id:val('sendRoom'),text:val('message')},()=>discard('message'))}>发送</Btn></div>
                </div>
              </div>
              <details><summary>最近发送 <span className="count">{send.recent?.length||0}</span></summary>
                <p>今日记录 {send.total||0} 条 {Object.entries(send.by_result||{}).map(([k,v])=>' · '+k+' '+v)}</p>
                {send.recent?.length?send.recent.map((s,i)=><Line key={i} title={s.text} hint={[s.ts,s.result].filter(Boolean).join(' · ')}/>):<Empty>还没有发送记录</Empty>}
              </details>
            </Box></div>
          </div>
        </>
      }

      function manage(){
        const interval=Number(edit.interval??O.intervalSec??300)
        const invalid=interval<60||interval>1800||!Number.isInteger(interval)
        return <>
          {!!requests.length&&<Box title="待批申请" icon="shield" action={<Flag tone="amber">{requests.length} 条</Flag>}>
            {requests.map((r,i)=><Line key={i} title={(r.anchor?r.anchor+' · ':'')+'房间 '+r.room_id} hint={r.reason}>
              <Btn disabled={pending} onClick={()=>run('忽略申请','request',{room_id:r.room_id,action:'dismiss'})}>忽略</Btn>
              <Btn tone="primary" disabled={pending} onClick={()=>run('放行房间','request',{room_id:r.room_id,action:'approve'})}>放行本场</Btn>
            </Line>)}
          </Box>}
          <Box icon="rooms" title="房间授权" action={<Flag>{ids.length} 个已放行</Flag>}>
            <p>只有你能批准申请。新授权仅限本场直播，检测到下播后会收回。</p>
            <div className="row">{roomInput('allow','手动放行')}
              <Btn tone="primary" icon="plus" disabled={pending||!val('allow')} onClick={()=>run('放行房间','request',{room_id:val('allow'),action:'approve'},()=>discard('allow'))}>放行本场</Btn></div>
            {ids.length?ids.map(id=><Line key={id} title={name(id)} hint={'#'+id+(rooms[id]?.until_offline?' · 仅本场':'')}>
              {confirm==='revoke'+id?<><Btn onClick={()=>ask('')}>取消</Btn><Btn tone="danger" disabled={pending} onClick={()=>run('收回授权','allow',{room_id:id,action:'remove'},()=>ask(''))}>确认收回</Btn></>:<>
                <Btn onClick={()=>{modify('watch',id);go('desk')}}>去监听</Btn>
                <Btn tone="danger" onClick={()=>ask('revoke'+id)}>收回</Btn></>}
            </Line>):<Empty>暂无授权房间</Empty>}
            {!requests.length&&<p>没有待处理的申请。</p>}
          </Box>
          <Box title="开播与下播检测" icon="time">
            <Line title="自动检查开播状态" hint="仅检查已授权房间。开播时准备草稿，下播后生成战报。">
              {switcher('自动检查开播状态',O.enabled,on=>run('更新检测设置','openlive',{enabled:on}))}
            </Line>
            <div className="row"><label htmlFor="bl-cycle">查询间隔</label>
              <input id="bl-cycle" type="number" min={60} max={1800} {...field('interval',O.intervalSec??300)}/>
              <small>秒 · 60–1800</small>
              <Btn disabled={pending||invalid} onClick={()=>run('保存间隔','openlive',{enabled:!!O.enabled,intervalSec:interval},()=>discard('interval'))}>保存间隔</Btn>
            </div>
            <div className="row">{roomInput('check','检查房间',{placeholder:'房间号',inputMode:'numeric'})}
              <Btn disabled={pending||!val('check')} onClick={()=>run('检查开播','live-check',{room_id:val('check')},r=>'房间 '+r.room+(r.live?' 正在直播':' 当前未开播'))}>立即检查</Btn></div>
            {presence.some(r=>r.presence)?presence.filter(r=>r.presence).map(({room,presence:p})=>
              <Line key={room} title={p.anchor||name(room)} hint={'#'+room+' · '+(p.checked_at?'检查于 '+time(p.checked_at):'未检查')}><Flag tone={p.live?'green':''}>{p.live?'直播中':'未开播'}</Flag></Line>):<p>尚未检查过直播状态。</p>}
          </Box>
        </>
      }

      function media(){
        const quality=edit.quality??AU.quality??'low'
        const start=id=>run('开始转写','audio',{action:'start',room_id:id,quality,model:edit.model||AU.model||'small',device:edit.device||AU.device||'auto',...(val('asr')?{asrPython:val('asr')}:{})})
        const recent=listening[0]||audio[0]
        return <>
          <Box title="语音转写" icon="mic" action={<Flag tone={listening.length?'green':''}>{listening.length} 个房间转写中</Flag>}>
            <p>每 {AU.window||15} 秒识别一次，保留最近 {AU.keep||300} 秒文字，供陪聊参考。转写不会发送弹幕。</p>
            {listening.map(audioLine)}
            {audio.some(a=>!a.alive)&&<details><summary>已停止转写 <span className="count">{audio.length-listening.length}</span></summary>{audio.filter(a=>!a.alive).map(audioLine)}</details>}
            <div className="formblock">
              <div className="options" role="group" aria-label="转写质量">
                {[['low','低占用','CPU · small'],['high','高质量','优先 GPU · large-v3-turbo']].map(([key,label,hint])=>
                  <button key={key} type="button" aria-pressed={quality===key} onClick={()=>modify('quality',key)}><strong>{label}</strong><small>{hint}</small>{quality===key&&<Icon name="check"/>}</button>)}
              </div>
              <div className="row">{roomInput('audio','转写房间')}<Btn tone="primary" icon="mic" disabled={pending||!val('audio')} onClick={()=>start(val('audio'))}>开始转写</Btn></div>
            </div>
            <details><summary>模型、设备与转写自检</summary>
              <div className="pair">
                <label>识别模型<select aria-label="识别模型" disabled={quality==='low'} {...field('model',AU.model||'small')}>{['tiny','base','small','medium','large-v3-turbo'].map(m=><option key={m}>{m}</option>)}</select></label>
                <label>设备<select aria-label="设备" disabled={quality==='low'} {...field('device',AU.device||'auto')}><option value="auto">自动选择</option><option value="cpu">CPU</option><option value="cuda">CUDA</option></select></label>
              </div>
              <p>质量预设优先于模型与设备偏好。低占用模式固定使用 CPU。</p>
              <label>转写解释器<input placeholder="留空沿用当前解释器" {...field('asr')}/></label>
              <p>当前使用 {AU.asrPython||'插件默认 Python'}。仅允许本地已信任的解释器。</p>
              <div className="row"><Btn disabled={pending} onClick={()=>transact('转写自检',async()=>{
                const res=await api('asr'), p=res.probe||{}
                const description=[p.recommend&&'推荐 '+p.recommend,p.gpu?.error,p.error,p.advice].filter(Boolean).join(' · ')
                setProbe(description||res.error||'检测结束')
                return p.ok===false?{ok:false,error:description||'转写自检失败'}:res
              })}>转写自检</Btn><small>测试会调用 GPU，可能需要几分钟。</small></div>
              {probe&&<pre>{probe}</pre>}
            </details>
            {recent?.recent?.length>0&&<details><summary>最近转写 · {name(recent.room_id)}</summary><pre>{recent.recent.map(x=>[x.ts,x.text].filter(Boolean).join('  ')).join('\n')}</pre></details>}
          </Box>
          <Box title="直播画面" icon="video">
            <Line title="让陪聊模型参考画面" hint={'每 '+(V.intervalSec||2)+' 秒抽取一帧 640 × 360 画面，画面改变时再提交。与语音转写相互独立。'}>
              {switcher('参考直播画面',V.enabled,on=>save({visual:{...V,enabled:on}}))}
            </Line>
            <p>{st.visual?.reason||'需要支持图片的模型与 ffmpeg。不可用时只参考弹幕与转写。'}</p>
            {(st.visual?.rooms||[]).map(r=><Line key={r.room_id} title={name(r.room_id)} hint={r.available?(r.frameCount||0)+' 帧 · '+time(r.capturedAt):r.reason||'等待画面'}><Flag tone={r.available?'green':''}>{r.available?'有画面':'无画面'}</Flag></Line>)}
            {!st.visual?.rooms?.length&&<Empty>开始监听后可查看画面状态</Empty>}
            {st.visual?.deps&&<details><summary>画面依赖</summary><p>Pillow · {st.visual.deps.pil?st.visual.deps.pilVersion||'正常':st.visual.deps.pilError||'未安装'}</p><p>ffmpeg · {st.visual.deps.ffmpegFound?'':'使用系统路径 '}{st.visual.deps.ffmpeg}</p></details>}
          </Box>
        </>
        function audioLine(a){
          return <div key={a.room_id}><Line title={name(a.room_id)} hint={[a.alive?'转写中':'已停止',a.engine,a.device,(a.segments||0)+' 段 / '+(a.chars||0)+' 字',a.last_ok_at].filter(Boolean).join(' · ')}>
            {switcher('转写房间 '+a.room_id,a.alive,on=>on?start(a.room_id):run('停止转写','audio',{action:'stop',room_id:a.room_id}))}
          </Line>{a.device_error&&<p className="warn">设备提示 · {a.device_error}</p>}{a.last_error&&<p className="warn">{a.last_error}</p>}</div>
        }
      }

      function chat(){
        const rhythm=[['tickSec','检查间隔','秒',10,600,20],['minGapSec','最短发言间隔','秒',60,7200,240],['perHour','每小时上限','条',1,60,8],['maxChars','单条长度','字',10,40,40]]
        const values=Object.fromEntries(rhythm.map(([k,,,,,fallback])=>[k,Number(edit[k]??A[k]??fallback)]))
        const invalid=rhythm.some(([k,,,min,max])=>!Number.isInteger(values[k])||values[k]<min||values[k]>max)
        const current=A.provider&&A.model?JSON.stringify([A.provider,A.model]):''
        const options=(models?.providers||[]).flatMap(p=>(p.models||[]).map(m=>({key:JSON.stringify([p.id,m.id]),label:(p.name||p.id)+' / '+(m.name||m.id)})))
        return <>
          <Box title="自动陪聊" icon="chat" action={<Flag tone={!A.enabled?'':blocked?'amber':'green'}>{A.enabled?(blocked?'发送暂停':'已启用'):'未开启'}</Flag>}>
            <Line title="启用自动陪聊" hint="监听期间，模型会根据新弹幕、可用的转写和画面决定是否接话。">
              {switcher('启用自动陪聊',A.enabled,on=>saveChat({enabled:on}))}
            </Line>
            {sendGate()}
            <div className="formblock">
              <label>陪聊模型<select aria-label="陪聊模型" disabled={pending||!models?.ok} value={current} onChange={e=>{
                const [provider,model]=e.target.value?JSON.parse(e.target.value):['',''];void saveChat({provider,model})
              }}>
                <option value="">{models?'未选择模型':'正在读取模型…'}</option>
                {current&&!options.some(o=>o.key===current)&&<option value={current}>{A.provider} / {A.model}（已保存）</option>}
                {options.map(o=><option key={o.key} value={o.key}>{o.label}</option>)}
              </select></label>
              {models&&!options.length&&<div className="row"><p>{models.error||'当前没有可用模型。'}</p><Btn onClick={()=>setModels(null)}>重新读取</Btn></div>}
              <label>房间昵称<input aria-label="房间昵称" maxLength={20} {...field('bot',cfg.botName||'')} placeholder="用于识别弹幕中的点名" onBlur={()=>{if(edit.bot!==undefined&&val('bot')!==cfg.botName)void save({botName:val('bot')},['bot'])}}/></label>
              <label>陪聊人设<textarea aria-label="陪聊人设" rows={3} maxLength={400} {...field('persona',A.persona||'')} onBlur={()=>{if(edit.persona!==undefined&&val('persona')!==A.persona)void saveChat({persona:val('persona')},['persona'])}}/></label>
              <small>昵称用于识别点名。昵称和人设在离开输入框后保存。</small>
            </div>
          </Box>
          <Box title="发言节奏" icon="time">
            <div className="pair">{rhythm.map(([k,label,unit,min,max,fallback])=><label key={k}>{label}<div className="amount"><input aria-label={label} type="number" min={min} max={max} {...field(k,A[k]??fallback)}/><small>{unit}</small></div><small>{min} – {max} {unit}</small></label>)}</div>
            <div className="row"><Btn tone="primary" disabled={pending||invalid} onClick={()=>saveChat(values,Object.keys(values))}>保存节奏</Btn>
              <Btn disabled={pending} onClick={()=>run('触发陪聊检查','autochat',{runNow:true},()=>A.enabled&&!blocked?'已提交陪聊检查':'陪聊或发送未开启，本次不会发送')}>立即检查一次</Btn>
            </div>
            <p>{invalid?'请在标注的范围内填写整数。':'检查使用已保存的参数。开启陪聊和发送后，检查可能产生真实弹幕。'}</p>
            {st.auto?.lastError&&<p className="warn">上次检查异常 · {st.auto.lastError}</p>}
          </Box>
        </>
      }
      function memory(){
        const roomsWithMem=joinRooms(history.map(m=>m.room),ids,memRoom?[memRoom]:[])
        const rows=mem?.entries||[]
        const on=memoryOn&&mem?.enabled
        const remove=(action,id)=>run(action==='clear'?'清空记忆':'删除记忆','memory',
          {action,room_id:memRoom,...(action==='clear'?{confirm_room:text.trim()}:{id})},
          ()=>{ask('');setText('');setQuotes({})})
        return <>
          <Box title="记忆设置" icon="settings">
            <Line title="自动记录记忆" hint="关闭时停止所有房间的自动记录，保留旧记忆和手动记录能力。">
              {switcher('记忆总开关',memoryOn,on=>run('更新记忆设置','memory-config',{enabled:on}))}
            </Line>
          </Box>
          <Box title="直播间记忆" icon="book" action={<Flag>{rows.length} 条</Flag>}>
            <div className="row">
              <select aria-label="记忆房间" disabled={!roomsWithMem.length||pending} value={memRoom} onChange={e=>resetMem(e.target.value)}>
                {!roomsWithMem.length?<option value="">暂无房间</option>:roomsWithMem.map(r=><option key={r} value={r}>{name(r)}{name(r)!=='房间 '+r?' · '+r:''}</option>)}
              </select>
              {mem?.ok&&switcher('记录本房间记忆',on,v=>run('更新房间记忆','memory',{action:'toggle',room_id:memRoom,enabled:v}),!memoryOn)}
              <small>{!memoryOn?'总开关已关闭':!memRoom?'':!mem?.ok?'':on?'本房间自动记录':'本房间暂停记录'}</small>
            </div>
            <p>按房间保存在本机。默认只显示摘要，展开时才读取原句。</p>
            {!memRoom?<Empty>授权房间或产生记忆后，可在这里查看。</Empty>:!mem?<Empty>读取中…</Empty>:!mem.ok?
              <div className="row"><p className="warn">{mem.error||'读取失败'}</p><Btn onClick={load}>重试</Btn></div>:!rows.length?<Empty>这个房间还没有记忆。</Empty>:
              rows.map(e=><article key={e.id} className="entry">
                <div className="row"><Flag>{{summary:'对话摘要',manual:'手动记录',report:'战报'}[e.source]||'记忆'}</Flag>
                  <small>{e.created_at?new Date(e.created_at).toLocaleString('zh-CN',{hour12:false}):''}</small><span className="spacer"/>
                  {e.has_sentences?<Btn tone="link" disabled={pending} onClick={async()=>{
                    if(quotes[e.id]){setQuotes(prev=>({...prev,[e.id]:null}));return}
                    const current=memGen.current
                    const data=await api('memory',{action:'sentences',room_id:memRoom,id:e.id})
                    if(current!==memGen.current)return
                    if(data.ok)setQuotes(prev=>({...prev,[e.id]:data.sentences?.length?data.sentences:[data.note||'未保存原句']}))
                    else fail(data.error)
                  }}>{quotes[e.id]?'收起':'看原句'}</Btn>:<small>仅摘要</small>}
                  <Btn tone="link danger" disabled={pending} onClick={()=>ask('del'+e.id)}>删除</Btn>
                </div>
                <div className="prose">{e.summary}</div>
                {quotes[e.id]&&<blockquote>{quotes[e.id].map((s,i)=><div key={i}>{s}</div>)}</blockquote>}
                {confirm==='del'+e.id&&<div className="row"><strong>确定删除这条记忆？</strong><Btn onClick={()=>ask('')}>取消</Btn><Btn tone="danger" disabled={pending} onClick={()=>remove('delete',e.id)}>确认删除</Btn></div>}
              </article>)}
            {rows.length>0&&(confirm!=='clear'?<div className="row"><Btn tone="danger" disabled={pending} onClick={()=>{ask('clear');setText('')}}>清空本房间记忆</Btn><small>弹幕日志和战报不受影响。</small></div>:
              <div className="formblock"><strong className="warn">将清空房间 {memRoom} 的全部记忆，无法撤销。</strong><div className="row">
                <input placeholder="输入房间号确认" aria-label="清空确认" value={text} onChange={e=>setText(e.target.value)}/>
                <Btn onClick={()=>{ask('');setText('')}}>取消</Btn>
                <Btn disabled={pending||!memRoom||text.trim()!==memRoom} tone="danger" onClick={()=>remove('clear')}>确认清空</Btn>
              </div></div>)}
          </Box>
        </>
      }
      async function listReports(id){
        const token=++repGen.current
        const data=await api(queryRoom('report',id))
        if(token===repGen.current){
          if(data.ok)setReports(data.reports||[])
          else fail(data.error)
        }
      }
      function review(){
        const mode=R.notify||'settings', room=repRoom.trim(), valid=/^\d+$/.test(room)
        return <>
          <Box title="下播战报" icon="note">
            <p>启用开播检测后，下播时会自动生成战报。弹幕不足或模型不可用时只统计时长与条数。</p>
            <div className="row">
              <input list="bl-room-suggestions" inputMode="numeric" placeholder="房间号" aria-label="战报房间" value={repRoom} onChange={e=>resetRep(e.target.value)} disabled={pending}/>
              <Btn disabled={!valid||pending} onClick={()=>void listReports(room)}>最近战报</Btn>
              <Btn tone="primary" disabled={!valid||pending} onClick={()=>run('生成战报','report',{room_id:room},r=>{void listReports(room);return '已生成战报 '+(r.file||'')})}>用本场记录生成</Btn>
            </div>
            <small>保存在 $DSH_HOME/bili-live/logs/reports/房间号/日期.md</small>
            {reports?.length===0&&<Empty>暂无战报</Empty>}
            {reports?.map(r=><Line key={r.date} title={r.date}><Btn onClick={async()=>{
              const token=++repGen.current
              const data=await api(queryRoom('report',room)+'&name='+encodeURIComponent(r.date+'.md'))
              if(token!==repGen.current)return
              if(data.ok)setReport({room,date:r.date,text:data.text});else fail(data.error)
            }}>查看</Btn></Line>)}
            {report&&<article className="entry">
              <Line title={'房间 '+report.room+' · '+report.date}><Btn onClick={()=>setReport(null)}>收起</Btn></Line>
              <pre className="report">{report.text}</pre>
              <Btn tone="link" icon="book" onClick={()=>{resetMem(report.room);setArchive('memory')}}>查看本房间记忆</Btn>
            </article>}
          </Box>
          <Box title="战报通知" icon="link">
            <select aria-label="通知方式" value={mode} disabled={pending} onChange={e=>save({report:{notify:e.target.value}})}>
              <option value="settings">仅在设置页提示</option><option value="qq">QQ 私聊通知</option><option value="off">不通知</option>
            </select>
            {mode==='qq'&&<><div className="row"><input aria-label="通知地址" placeholder="http://127.0.0.1:3100/api/socialV2/live-report" {...field('reportHook',R.notifyWebhook||'')}/>
              <Btn disabled={pending} onClick={()=>save({report:{notify:'qq',notifyWebhook:val('reportHook',R.notifyWebhook)}},['reportHook'])}>保存地址</Btn></div>
              <p>填写本机 QQ 桥的接收地址。通知失败不影响本地战报。</p></>}
          </Box>
        </>
      }
      function system(){
        const hooks=cfg.webhookAllowlist||[]
        return <>
          <Box title="运行环境" icon="settings" action={<Flag tone={py?.ok?'green':py?'amber':''}>{py?.ok?'Python '+py.version:py?'待检查':'检测中'}</Flag>}>
            <Line title="B 站凭证" hint="这里只检查本机凭证文件是否存在。"><Flag tone={st.has_credential?'green':'amber'}>{st.has_credential?'已保存':'未找到'}</Flag></Line>
            <div className="formblock">
              <label>Python 路径<input aria-label="Python 路径" placeholder="留空自动查找插件虚拟环境与系统路径" {...field('python',cfg.pythonPath||'')}/></label>
              <div className="row">
                <Btn tone="primary" disabled={pending} onClick={()=>save({pythonPath:val('python',cfg.pythonPath)},['python'])}>保存路径</Btn>
                <Btn icon="reload" disabled={pending||!py} onClick={()=>transact('环境自检',()=>checkPython(true))}>重新自检</Btn>
              </div>
              <p>数据目录 · {st.home}</p><p>当前解释器 · {py?.python||(py?'未找到':'正在检查…')}</p>
              {py&&!py.ok&&<><p className="warn">{py.error}</p>{py.tried?.map((item,i)=><p key={i}>{item.python} · {item.missing?.join('、')||item.stderr||'不可用'}</p>)}</>}
            </div>
          </Box>
          <Box title="唤醒通知白名单" icon="link">
            <p>监听时只能向这里指定的地址发送通知。每行一个地址，留空则只记录提示。</p>
            <textarea rows={4} aria-label="Webhook 白名单" placeholder="https://example.com/bili/wake" {...field('allowlist',hooks.join('\n'))}/>
            <p>仅填写域名会允许该域名下的所有路径。建议指定完整路径，并确认地址可信。</p>
            <div className="row"><Btn disabled={pending} tone="primary" onClick={()=>save({webhookAllowlist:val('allowlist',hooks.join('\n')).split('\n').map(s=>s.trim()).filter(Boolean)},['allowlist','hook'])}>保存白名单</Btn><small>已保存 {hooks.length} 个地址</small></div>
            {!!hooks.length&&<details><summary>已保存的地址</summary><pre>{hooks.join('\n')}</pre></details>}
          </Box>
          <Box title="插件日志" icon="terminal" action={<small>最近 25 行</small>}><pre>{st.log_tail?.join('\n')||'暂无日志'}</pre></Box>
        </>
      }
      const refresh=()=>{tell(null);void load();void checkPython();setModels(null);if(tab==='archive'&&archive==='reports'&&reports!==null&&repRoom)void listReports(repRoom)}
      const sections={desk,rooms:manage,media,chat,archive:()=> <>
        <div className="segment">{[['memory','直播间记忆'],['reports','下播战报']].map(([k,v])=>
          <button type="button" key={k} aria-pressed={archive===k} onClick={()=>{setArchive(k);ask('');setText('');setQuotes({})}}>{v}</button>)}</div>
        {archive==='memory'?memory():review()}</>,system}
      return <div ref={root} className={theme}>
        <datalist id="bl-room-suggestions">{roomIds.map(id=><option key={id} value={id}>{name(id)}</option>)}</datalist>
        <header className="mast">
          <svg className="lines" aria-hidden="true" viewBox="0 0 360 106" preserveAspectRatio="none">
            {Array.from({length:19},(_,i)=><path key={i} d={'M-5 '+(101-i*2)+' C 70 '+(128-i*3)+' 100 '+(12+i*3)+' 161 '+(44+i*2)+' S 249 '+(128-i*4)+' 365 '+(3+i*2)} stroke="currentColor" strokeWidth=".85" fill="none"/>)}
          </svg>
          <div className="brand"><Icon name="radio" size={26}/></div>
          <div className="grow"><h2>直播工作台</h2><div className="facts">
            <button type="button" onClick={()=>go('system')}><i className={!py?'':py.ok?'good':'caution'}/>{py?.ok?'Python 就绪':!py?'检测环境中':'环境待检查'}</button>
            <button type="button" onClick={()=>go('system')}><i className={st.has_credential?'good':'caution'}/>{st.has_credential?'凭证已保存':'缺少凭证'}</button>
          </div></div>
          <div className="refresh"><Btn icon="reload" disabled={pending} onClick={refresh} aria-label="刷新状态">{refreshing?'刷新中':'刷新'}</Btn><small>{time(stamp)} 更新</small></div>
        </header>
        <div className="dock">
          <nav aria-label="直播插件分区">
            {nav.map(([key,icon,title])=><button key={key} type="button" aria-current={key===tab?'page':undefined} onClick={()=>go(key)}>
              <Icon name={icon} size={16}/>{title}{key==='rooms'&&!!requests.length&&<b>{requests.length}</b>}</button>)}
          </nav>
          {(working||error||notice)&&<div className={'notice '+(!working&&(error||notice?.bad)?'bad':'')} role={error||notice?.bad?'alert':'status'}>
            <Icon name={working?'time':(error||notice?.bad)?'alert':'check'}/><span className="grow">{working?working+'…':error||notice?.message}</span>
            {!working&&(error?<Btn disabled={refreshing} onClick={refresh}>重试</Btn>:<Btn icon="close" tone="link" aria-label="关闭提示" onClick={()=>tell(null)}/>)}
          </div>}
        </div>
        <div className="page" key={tab} aria-label={nav.find(x=>x[0]===tab)[2]}>{sections[tab]()}</div>
      </div>
    }
    return {
      inject:['slots'],
      apply(ctx){
        const style=document.createElement('style')
        style.textContent=css
        document.head.appendChild(style)
        ctx.effect(()=>()=>style.remove(),'dsh-bili-live-style')
        const slots=(typeof ctx.get==='function'?ctx.get('slots'):undefined)||ctx.slots
        if(slots)slots.inject('settings.section',()=>slots.register({name:'settings.section',id:'bili-live',order:45,label:'B站直播'},()=> <Panel/>))
      }
    }
  },
})

