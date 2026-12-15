import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {railTrip,stations,vehicles,fresh,activity,routesAt} from '../src/life57.js'
const data=JSON.parse(readFileSync(new URL('../data/transit55.json',import.meta.url)))
for(const p of [{x:-67,z:358},{x:-81,z:46},{x:-23661,z:-56}]){
 const list=routesAt(data,p)
 assert.ok(list.length)
 for(const [i,o] of list.entries()){
  assert.ok(o.d<=2500&&(!i||o.d>=list[i-1].d))
  assert.ok(o.j+1<o.count)
  assert.ok(data.st[o.seq[o.start+o.j+1]])
 }
}
for(let from=0;from<stations.length;from++)for(let to=0;to<stations.length;to++){
 if(from===to)continue
 const t=Math.abs(from-to)*6+2
 assert.equal(railTrip(from,to,0).index,from)
 let prev=0
 for(let j=0;j<t*10;j++){
  const a=railTrip(from,to,j/10)
  assert.ok(!a.arrived&&a.progress>=prev&&stations[a.next])
  prev=a.progress
 }
 const a=railTrip(from,to,t)
 assert.ok(a.arrived&&a.index===to&&a.progress===1)
}
const state=fresh({x:0,z:0,rise:0})
activity(state,'job');activity(state,'job')
assert.equal(state.coins,100)
assert.equal(state.energy,60)
activity(state,'home')
assert.equal(state.day,2)
assert.equal(state.energy,100)
activity(state,'job')
assert.equal(state.coins,200)
assert.equal(vehicles.length,3)
console.log('3 locations, 12 rail trips, daily rewards and fleet passed')
