import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {centers,loop} from '../src/center-walk.js'
import {walker} from '../src/tour-walk.js'
import {plan,advance} from '../src/tour-routes.js'
const paths=JSON.parse(readFileSync('data/walk-local.json'))
assert.equal(centers.size,29)
assert(centers.has('gibae'))
let length=0
for(const id of centers){
 const w=walker(id)
 assert(paths[id]?.length,id)
 assert.deepEqual(w.route,loop)
 assert.equal(w.floor(10,27),null)
 assert.equal(w.floor(12,16),null)
 const route=plan(id,w)
 const p=w.pos
 let distance=0
 for(let n=0;n<100;n++){
  const next=advance(route,p,.05)
  if(!next)break
  const [x,z]=route.points[route.index]
  const d=Math.hypot(p.x-x,p.z-z)
  w.step(Math.sin(next.yaw),Math.cos(next.yaw),d/3.8)
  assert(Math.hypot(p.x-x,p.z-z)<.001,id)
  distance+=d
 }
 assert.equal(route.index,route.points.length)
 assert(Math.abs(p.x)<.001&&Math.abs(p.z-17)<.001)
 assert(distance>250)
 length=distance
 for(const point of [[56,26],[-56,26],[0,27],[5,10],[-34,33],[54,21]]){
  ;[p.x,p.z]=point
  assert(plan(id,w))
 }
}
console.log(centers.size,'centers, loop length',length,'m')
