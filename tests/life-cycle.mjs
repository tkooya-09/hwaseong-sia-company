import assert from 'node:assert/strict'
import {dailyCycle,ageBand} from '../src/life-cycle.js'
import {residents,demand,leg,towns} from '../src/mobility.js'
import {schools} from '../src/schools.js'
let jobs=0,pop=0
for(const [x,z,town] of towns){
 const c=dailyCycle(town)
 assert.equal(c.ages.length,9)
 assert.ok(c.total<=residents[town])
 jobs+=c.jobs;pop+=c.total
 assert.ok(Math.abs(c.hours.reduce((a,b)=>a+b.index,0)/24-100)<.5)
 for(let h=0;h<24;h++){
  const m=demand(x,z,h)
  assert.equal(m.row,c.hours[h])
  assert.ok(m.row.active.every(n=>n>=0&&Number.isFinite(n)))
  assert.ok(m.driving>0&&m.buses<=4&&m.walkers>0&&m.walkers<=18)
  const band=ageBand(3351,m.row)
  assert.ok(band>=0&&band<=8)
 }
}
assert.equal(jobs,618410)
assert.equal(pop,1002350)
assert.equal(dailyCycle('반월동').jobs,67985)
assert.equal(dailyCycle('정남면').region,2)
assert.equal(dailyCycle('새솔동').region,1)
const [lon,lat]=schools[0].point,x=(lon-127.097)*88600,z=(37.2-lat)*111195
const p={age:1,x:x-30,z,a:1,b:0,seed:11,length:18}
for(const [h,d] of [[8,1],[15,-1]]){
 const trip=leg(p,demand(x,z,h))
 assert.equal(trip.mode,'school');assert.equal(trip.sign,d)
}
p.age=5
for(const h of [8,18]){
 const trip=leg(p,demand(x,z,h),[x,z])
 assert.equal(trip.mode,'work');assert.equal(trip.sign,h===8?1:-1)
}
console.log('29 communities × 24 hours · age and employment totals, school and work directions passed')
