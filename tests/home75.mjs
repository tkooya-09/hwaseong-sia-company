import assert from 'node:assert/strict'
import {room} from '../src/home-scenes75.js'
import {plans} from '../src/households69.js'
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})}
const places={flat:[[3.65,2.4],[.35,2.5],[-4.34,-.76],[.15,-.81],[5,-2.45],[0,5.36]],yard:[[0,-10],[0,-14.7],[-32,4.7],[18.2,-2.8],[-2.3,11.1],[-8,2.35]],hall:[[0,3.75],[0,-.58],[3.4,-.47]]}
let routes=0
for(const [kind,points] of Object.entries(places)){
 for(const garage of [0,1]){
  const {nav,root}=room(kind,{garage,floors:25},false)
  root.traverse(o=>{
   if(o.geometry)assert.ok(o.geometry.attributes.position.array.every(Number.isFinite))
   if(o.instanceMatrix)assert.ok(o.instanceMatrix.array.every(Number.isFinite))
  })
  for(const a of points)for(const b of points){
   if(a===b)continue
   assert.ok(nav.valid(...a))
   const path=nav.route(...a,...b)
   for(const pt of path)assert.ok(nav.valid(...pt))
   const [x,z]=path.at(-1)
   assert.ok(Math.hypot(b[0]-x,b[1]-z)<.35)
   routes++
  }
 }
}
const sites=plans.flatMap(p=>p.sites).filter(s=>s.units)
assert.equal(sites.length,477)
assert.ok(sites.every(s=>Number.isInteger(s.floors)&&s.floors>=2))
console.log('PASS',routes,'routes,',sites.length,'floor ranges')
