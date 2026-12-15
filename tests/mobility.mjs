import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {towns,residents,demand,trafficProfile,leg} from '../src/mobility.js'
import {commutePose} from '../src/street-life.js'
import {profile} from '../src/travel-conditions.js'
const stops=JSON.parse(readFileSync('data/dongtan-boarding.json'))
const totals={}
assert.equal(towns.length,29)
for(const [x,z,name,gu] of towns){
 totals[gu]=(totals[gu]||0)+residents[name]
 assert.equal(demand(x,z,8).town,name)
 assert.ok(demand(x,z,8).walkers>demand(x,z,23).walkers)
 for(let h=0;h<24;h++){
  const m=demand(x,z,h,stops),p=trafficProfile(profile(h,'clear'),m)
  assert.ok(m.walkers>0&&m.walkers<=18&&p.capacity>0&&p.capacity<=35&&p.buses<=4)
 }
}
assert.deepEqual(totals,{만세구:287196,효행구:170534,병점구:180765,동탄구:435953})
const at=name=>demand(...towns.find(t=>t[2]===name).slice(0,2),8)
assert.ok(at('봉담읍').walkers>at('양감면').walkers)
assert.ok(at('향남읍').driving>at('서신면').driving)
assert.ok(demand(185,524,8,stops).express)
assert.ok(demand(-5500,-670,8).station.includes('병점역'))
assert.ok(demand(-13,-274,8).car>.9)
for(const h of [8,18]){
 const m=demand(-90,0,h)
 const p={x:-90,z:0,a:1,b:0,length:40,center:0,seed:1,at:u=>({x:u-90,z:0})}
 p.trip=leg(p,m)
 assert.equal(p.trip.mode,'rail')
 const delta=commutePose(p,9).x-commutePose(p,8).x
 assert.ok(h===8?delta>0:delta<0)
 for(let i=0;i<100;i++){
  const q=commutePose(p,i)
  if(q)assert.ok(q.x>=-110&&q.x<=-70)
 }
}
console.log('29 towns, 696 hourly cases, 4 district totals, bus, parking and rail commute directions passed')
