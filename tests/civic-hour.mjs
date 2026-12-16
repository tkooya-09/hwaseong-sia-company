// Run with Node 24 from the repository root: node tests/civic-hour.mjs
import {projection,dispatch,reportCsv} from '../mayor-model.js'
import {answerFor} from '../civic-guide.js'
import {readTeams,packedTeams,population} from '../civic-towns.js'
import {fresh,simulateMonth,projectBudget,families} from '../city-engine.js'
import assert from 'node:assert/strict'
import {stats,towns,parseVisit} from '../civic-towns.js'
import {run,forecast,best,minutes} from '../civic-model.js'
import {ticketDay,close,snapshot,stateOf,stamp} from '../civic-tickets.js'
assert.equal(stamp(0),'09:00')
assert.equal(stamp(540),'18:00')
assert.deepEqual(parseVisit(new URLSearchParams('area=fake&load=4&team=0,1,1&month=-9')),{town:'동탄4동',load:1,team:[2,1,1],month:1})
let count=0,visits=0
for(let town of towns)for(let month=1;month<=12;month++)for(let factor of [1,1.5,2]){
 const volumes=forecast(stats[town],month,factor)
 for(let staff=3;staff<=12;staff++){
  const plan=best(volumes,staff)
  assert.equal(plan.reduce((a,b)=>a+b),staff)
  for(let team of [plan,[staff-2,1,1]]){
   const hour=run(volumes,team),list=ticketDay(volumes,team)
   const lanes={},last=[0,0,0]
   assert.equal(list.length,hour.total)
   assert.equal(new Set(list.map(t=>t.code)).size,list.length)
   for(let t of list){
    assert(t.issued>=0&&t.issued<close)
    if(t.start==null){assert.equal(stateOf(t,close),'carry');continue}
    assert(t.start>=t.issued&&t.finish<=close&&t.start>=last[t.desk])
    last[t.desk]=t.start
    assert.equal(t.finish-t.start,minutes[t.desk])
    const key=t.desk+'-'+t.lane
    assert(t.start>=(lanes[key]||0))
    lanes[key]=t.finish
   }
   for(let i=0;i<9;i++){
    const end=60*(i+1)
    assert.equal(list.filter(t=>t.issued<end&&(t.finish==null||t.finish>end)).length,hour.curve[i])
   }
   let end=snapshot(list,close)
   assert.equal(end.carry.length,hour.left)
   assert.equal(end.done.length,hour.done)
   count++;visits+=list.length
  }
 }
}
console.log({count,visits})
assert.equal(readTeams('000').size,0)
const normal=new Map([['봉담읍',[10,1,1]],['동탄4동',[1,1,2]]])
const restored=readTeams(packedTeams(normal))
assert.equal(restored.size,29)
assert.deepEqual(restored.get('봉담읍'),[10,1,1])
assert.deepEqual(restored.get('동탄4동'),[1,1,2])
assert.equal(answerFor('이사했어요').index,1)
assert.equal(answerFor('등본과 보육료').index,-1)
assert.equal(answerFor('보육료').index,2)
assert.equal(answerFor('준비물은요?',2).index,2)
assert(!answerFor('연락처 000000').message.includes('000000'))
assert(answerFor('신청됐나요?',1).message.includes('실제 신청'))
const people=population(),homes=families(people)
assert.equal(people.length,10000)
const initial=fresh()
assert.deepEqual(simulateMonth(initial,1,people,homes).rows.map(r=>[r.pop,r.score,r.traffic,r.sales]),[
 [2334,52,75,187662],[1611,58,49,114065],[1752,58,52,129763],[4303,59,49,306878]
])
const unmodified=JSON.stringify(initial)
const projected=projection(initial)
assert.equal(projected.test(0,0).cash,28092)
assert.equal(JSON.stringify(initial),unmodified)
for(let step=0;step<12;step++){
 const trial=projection(initial)
 const g=step%4,k=Math.floor(step/4)
 const actual=simulateMonth(initial,initial.m||1,people,homes)
 if(initial.m)initial.open80=Object.fromEntries([...actual.books].map(([id,h])=>[id,h.end]))
 const outcome=trial.test(g,k)
 if(!outcome.reason){initial.pol[g][k]++;initial.cash-=[2500,2000,3000,1900][k]}
 initial.m++
 const expected=outcome.reason?trial.base:outcome
 const closing=simulateMonth(initial,initial.m,people,homes)
 assert.deepEqual(closing.rows,expected.rows)
 initial.cash=projectBudget(initial,closing.rows).cash
 assert.equal(initial.cash,expected.cash)
}
assert(projection(initial).test(0,0).reason)
let runs=0
for(const month of [1,2,3,6,12])for(const factor of [1,1.5,2])for(const g of [-1,0,1,2,3]){
 let prev=Infinity
 for(let extra=0;extra<=12;extra++){
  const a=dispatch(month,factor,extra,g)
  assert(a.left<=prev&&a.improved>=0&&a.used<=extra)
  assert.equal(a.rows.reduce((v,r)=>v+r.team.reduce((a,b)=>a+b,0)-4,0),a.used)
  assert.equal(reportCsv(a.rows,month,factor).trim().split('\n').length,a.rows.length+1)
  prev=a.left;runs++
 }
}
console.log('Dispatch cases',runs)