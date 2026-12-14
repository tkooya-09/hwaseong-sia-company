import assert from 'node:assert/strict'
import {laneStep,lanes} from '../src/lane-change.js'
import {routine} from '../src/commute.js'
for(const student of [true,false]){
 const r={student}
 assert.deepEqual([0,1,2,3].map(p=>routine(r,0,p,20).label),student?['등교 중','수업 중','하교 중','집에서 휴식']:['출근 중','근무 중','퇴근 중','집에서 휴식'])
 assert.deepEqual([0,1,2,3].map(p=>routine(r,1,p,59).f),[1,1,0,0])
}
for(const width of [7,14]){
 const e={length:400,width,forward:true,backward:width===14}
 const {right,pitch}=lanes(e)
 const v={e,s:1,d:15,x:right,z:-15,h:0,side:right,speed:13,limit:14}
 const p={...v,d:35,z:-35,speed:8}
 const block={...v,x:right-pitch,side:right-pitch}
 assert.equal(laneStep(v,[v,p,block],.05),right)
 assert(!v.change)
 const signals=new Set()
 for(let i=0;i<270;i++){
  const side=laneStep(v,[p,v],.05)
  if(i<10)assert.equal(side,right)
  if(Math.abs(v.d-p.d)<6)assert(right-side>2.7)
  assert(Math.abs(v.side-side)<.16)
  v.side=v.x=side
  signals.add(v.indicator)
  for(const q of [v,p]){q.d+=q.speed*.05;q.z=-q.d}
 }
 assert(signals.has(-1)&&signals.has(1)&&v.d>p.d&&v.side===right)
 assert(!lanes({...e,level:1}))
}
assert(!lanes({width:7,forward:true,backward:true}))
console.log('Daily routines, indicators, blocked lanes, passing, return passed')
