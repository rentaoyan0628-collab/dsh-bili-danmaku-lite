import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as fs from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import vm from 'node:vm'

const code=fs.readFileSync(new URL('../index.js',import.meta.url),'utf8')
function extract(start,end,bindings,expression) {
  const a=code.indexOf(start),b=code.indexOf(end,a+1)
  assert.ok(a>=0 && b>a)
  return vm.runInNewContext(code.slice(a,b)+'\n'+expression,{...fs,Buffer,join,...bindings})
}

test('environment probes coalesce, bypass TTL manually and invalidate on interpreter change',async()=>{
  let path='one',calls=0,now=0,fail=false
  const doctor=extract('let lastProbe','/* ──',{
    Date:{now:()=>now},pythonCandidates:()=>[path],
    probePython:async()=>{calls++;return {ok:!fail,python:path}}
  },'doctor')
  await Promise.all([doctor(),doctor(),doctor()])
  assert.equal(calls,1)
  await doctor();assert.equal(calls,1)
  await doctor(true);assert.equal(calls,2)
  path='two';assert.equal((await doctor()).python,'two')
  assert.equal(calls,3)
  now+=60001;fail=true;assert.equal((await doctor()).ok,false)
  assert.equal(calls,4)
  now+=3001;fail=false;assert.equal((await doctor()).ok,true)
  assert.equal(calls,5)
})

test('tail keeps full Unicode lines, blank lines, and long final records consistent with old reader',t=>{
  const tmp=fs.mkdtempSync(join(tmpdir(),'bl-tail-'))
  t.after(()=>fs.rmSync(tmp,{recursive:true,force:true}))
  const f=join(tmp,'demo.log')
  const tail=extract('function tailFile','function pidAlive',{},'tailFile')
  for(const body of ['','一\n二\n三','中文🫧'.repeat(10000)+'\n \n甲\r\n乙\n丙\n','  \nA\n'+'🐋'.repeat(12000)]){
    fs.writeFileSync(f,body)
    for(const n of [1,3,25])assert.deepEqual([...tail(f,n)],body.split('\n').filter(x=>x.trim()).slice(-n))
  }
})

test('background checks skip history reads; panel counts update after append, truncate and removal',t=>{
  const tmp=fs.mkdtempSync(join(tmpdir(),'bl-snap-'))
  t.after(()=>fs.rmSync(tmp,{recursive:true,force:true}))
  const file=join(tmp,'danmaku.jsonl')
  fs.writeFileSync(file,'a\nb\n')
  let reads=0
  const snapshot=extract('const countCache','function watchingList',{
    readJson:()=>({}),pidAlive:()=>false,tailFile:()=>[],readFileSync(...args){reads++;return fs.readFileSync(...args)}
  },'watchSnapshot')
  assert.equal(snapshot('123',tmp,true).alive,false)
  assert.equal(reads,0)
  assert.equal(snapshot('123',tmp).danmaku_count,2)
  assert.equal(snapshot('123',tmp).danmaku_count,2)
  assert.equal(reads,1)
  fs.appendFileSync(file,'c\n')
  assert.equal(snapshot('123',tmp).danmaku_count,3)
  fs.truncateSync(file)
  assert.equal(snapshot('123',tmp).danmaku_count,0)
  fs.unlinkSync(file)
  assert.equal(snapshot('123',tmp).danmaku_count,0)
})

