import assert from 'node:assert/strict'
import {walker} from '../src/tour-walk.js'
import {plan,advance} from '../src/tour-routes.js'
import {galleries,galleryFloor} from '../src/gallery60.js'
import {driveSights} from '../src/sights.js'
assert.equal(galleries.size,15)
assert.equal(galleryFloor(0,0),null)
assert.equal(galleryFloor(6,0),null)
assert.equal(galleryFloor(8,6),null)
let total=0
for(const {id} of driveSights){
 assert(galleries.has(id))
 for(const room of [false,true]){
  const w=walker(id,room),p=w.pos,start=[p.x,p.z],track=plan(id,w)
  assert(track,id)
  let d=0
  for(let n=0;n<8000;n++){
   const next=advance(track,p,.05)
   if(!next)break
   const [a,b]=track.points[track.index],x=p.x,z=p.z,part=Math.min(.23,Math.hypot(a-x,b-z))
   w.step(Math.sin(next.yaw-p.yaw),Math.cos(next.yaw-p.yaw),part/3.8)
   const moved=Math.hypot(p.x-x,p.z-z)
   assert(w.floor(p.x,p.z)!=null&&moved>.00001&&moved<.231,id)
   d+=moved
  }
  assert.equal(track.index,track.points.length,id)
  assert(Math.hypot(p.x-start[0],p.z-start[1])<.03,id)
  if(room)assert(Math.abs(d-41.4)<.1)
  total+=d
  console.log(id,room?'inside':'outside',d.toFixed(2))
 }
}
console.log('15 outdoor and 15 indoor routes',total)
