import assert from 'node:assert/strict'
import {crossingGuard,light,stripes,citizenStep} from '../src/ped78.js'
import {RoadNetwork} from '../src/road-network.js'
import {stroll} from '../src/roam.js'
const road={x:0,z:0,dx:1,dz:0,width:8,half:60}
const site={...road,span:1,rule:{axis:0,offset:0},signal:true}
function guard(marks=[site]){
 const g=crossingGuard()
 g.scan({traverseVisible:f=>f({userData:{pedRoads:[road],pedStripes:marks}})},{x:0,z:5})
 return g
}
assert.deepEqual(stripes([{...site,signal:false,x:2},site]),[site])
for(const sign of [-1,1])for(const axis of [0,1])for(let offset=0;offset<13;offset++)
for(let tick=0;tick<260;tick++){
 const clock=tick/10,rule={axis,offset},phase=(clock+axis*13+offset)%26
 const g=guard([{...site,rule}])
 const p={x:0,z:sign*4.2},q={x:0,z:sign*4.06}
 assert.equal(g.check({...p,x:3},{...q,x:3},clock),'stop')
 const ok=phase>=12&&phase<25
 assert.equal(g.check(p,q,clock),ok?undefined:'wait')
 if(ok){
  assert.equal(g.check({x:0,z:0},{x:0,z:.1},26-offset-axis*13),undefined)
  assert.equal(g.check({x:.96,z:0},{x:1.04,z:0},clock),'stop')
 }
}
console.log('13,520 signal, entry and mid-block checks passed')
const geo=([x,z])=>[127.097+x/88600,37.2-z/111195]
for(const x of [0,6,-9]){
 const net=new RoadNetwork({points:[[x-4.84,35],[x-4.84,-80]].map(geo),ways:[[0,[0,1]]]})
 const edge=net.edges[0];edge.width=8
 const g=guard(),p={x,z:10,yaw:0}
 let clock=0,wait=0
 const route=stroll(net,p,()=>true,{position:{edge,t:25/115},gate:(u,v)=>g.check(u,v,clock,true),limit:46})
 for(let i=0;i<2000&&route.mode!=='done';i++){
  clock=i/20
  const prev=p.z
  route.move(.12)
  if(Math.abs(p.z)<4)assert.ok(Math.abs(p.x)<=1)
  if(prev>=4.14&&p.z<4.14)assert.ok(light(clock,site.rule).green)
  if(prev===p.z&&g.status(p,clock).includes('빨간불'))wait++
 }
 console.log(x,route.mode,route.distance,p.x,p.z,wait)
 assert.ok(wait>0&&route.distance>91&&route.mode==='done'&&Math.hypot(p.x-x,p.z-10)<.01)
}
for(const x of [0,5,-5]){
 const paths={roads:[road],stripes:[site]},state={}
 let p={x,z:7},goal={x,z:-7},waiting=false
 citizenStep(state,p,p,0,paths)
 for(let i=1;i<=650;i++){
  p=citizenStep(state,p,goal,i/20,paths)
  if(Math.abs(p.z)<4)assert.ok(Math.abs(p.x)<=1)
  waiting||=p.waiting
 }
 assert.ok(waiting&&p.z<=-6.99)
}
console.log('Resident and auto walk signal waits, detours and returns passed')
for(let degrees=0;degrees<360;degrees+=5){
 const theta=degrees*Math.PI/180,dx=Math.cos(theta),dz=Math.sin(theta)
 const r={...road,dx,dz}
 const point=(u,v)=>({x:dx*u-dz*v,z:dz*u+dx*v})
 const g=crossingGuard()
 g.load([r],[{...site,dx,dz}])
 assert.equal(g.check(point(5,4.22),point(5,4.09),14),'stop')
 assert.equal(g.check(point(0,4.22),point(0,4.09),0),'wait')
 assert.equal(g.check(point(0,4.22),point(0,4.09),14),undefined)
 assert.equal(g.check(point(0,-4.25),point(0,-4.09),0),'wait')
}
console.log('72 rotated crossings passed')
