import assert from 'node:assert/strict'
import {walker} from '../src/tour-walk.js'
import {plan,advance} from '../src/tour-routes.js'
import {exhibits} from '../src/landmark-tour.js'
import {sights,driveSights} from '../src/sights.js'
import {visits} from '../src/town-guide.js'
const ids=new Set([...sights,...exhibits,...visits].map(s=>s.id))
for(const {id} of driveSights)assert(ids.has(id),id)
let distance=0
for(const id of ids){
 const w=walker(id),p=w.pos
 const {x,z}=p
 for(let lap=0;lap<2;lap++){
  const track=plan(id,w)
  assert(track,id)
  const start=distance
  for(let i=0;i<5000;i++){
   const next=advance(track,p,.05)
   if(!next)break
   const [a,b]=track.points[track.index],d=Math.min(.54,Math.hypot(a-p.x,b-p.z))
   const ox=p.x,oz=p.z
   w.step(Math.sin(next.yaw-p.yaw),Math.cos(next.yaw-p.yaw),d/3.8)
   assert(Math.hypot(ox-p.x,oz-p.z)>.0001,id+' stuck '+[p.x,p.z])
   assert(w.floor(p.x,p.z)!=null,id)
   distance+=Math.hypot(ox-p.x,oz-p.z)
  }
  assert.equal(track.index,track.points.length,id)
  assert(distance-start>40,id)
  assert(Math.hypot(x-p.x,z-p.z)<.04,id)
 }
}
console.log(ids.size,'sites, two laps,',Math.round(distance),'model metres')
