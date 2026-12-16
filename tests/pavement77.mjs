import assert from 'node:assert/strict'
import {RoadNetwork} from '../src/road-network.js'
import {exitSpot,stroll} from '../src/roam.js'
import {collectCurbs,regionalCurbs,guideStep} from '../src/curb77.js'
const geo=([x,z])=>[127.097+x/88600,37.2-z/111195]
for(const width of [5,8,14,24,36])for(const side of [-1,1]){
 const points=[[0,50],[0,-100]],net=new RoadNetwork({points:points.map(geo),ways:[[0,[0,1]]]})
 const edge=net.edges[0];edge.width=width
 const position={edge,t:1/3},car={x:side*1.4,z:0,yaw:0}
 const free=(x,z)=>Math.abs(z+12)>.5||Math.abs(x)>=width/2+1.09
 const p={...car,...exitSpot(car,free,net,position)}
 assert.ok(Math.abs(side*p.x-width/2-.84)<.01)
 const route=stroll(net,p,free,{position,limit:40})
 for(let j=0;j<90;j++){
  route.move(1)
  assert.ok(side*p.x>width/2+.2)
 }
 assert.equal(route.mode,'done')
 assert.ok(route.distance>=80)
 p.yaw=0
 const blocked=stroll(net,p,(x,z)=>z> -5||Math.abs(x)<width/2,{position})
 blocked.move(15)
 assert.equal(blocked.mode,'done')
 assert.ok(blocked.distance<11)
 const paths=[{a:0,b:-1,side,depth:1.6,x:side*(width/2+.976),z:0,length:30,
  at:(t,d)=>({x:side*(width/2+.976+d),z:-t})}]
 const runs=[],fallback=[]
 collectCurbs(paths,p.x,0,runs)
 regionalCurbs({tile:240,key:()=>0,points,cells:new Map([[0,[edge]]])},p.x,0,fallback)
 for(const walls of [runs,fallback]){
  let q={x:side*(width/2+.84),z:0}
  for(let i=0;i<60;i++)q=guideStep(walls,q,q.x-side*.1,q.z-.1)
  assert.ok(Math.abs(side*q.x-width/2-.26)<1e-6)
  assert.ok(Math.abs(q.z+6)<1e-6)
  assert.ok(side*guideStep(walls,q,q.x+side*.1,q.z).x>side*q.x)
 }
}
console.log('Exit, pavement detour, blocked turnback, return and steering passed on both sides of five road widths')
for(const side of [-1,1])for(const turn of [-1,1]){
 const net=new RoadNetwork({points:[[0,35],[0,0],[40*turn,0]].map(geo),ways:[[0,[0,1,2]]]})
 for(const e of net.edges)e.width=10
 const p={x:side*5.84,z:30,yaw:0}
 const route=stroll(net,p,()=>true,{position:{edge:net.edges[0],t:5/35}})
 for(let i=0;i<500;i++){
  route.move(.1)
  assert.ok(Math.hypot(p.x,Math.min(0,p.z))>5.3)
  assert.ok(Math.hypot(Math.min(0,p.x*turn),p.z)>5.3)
 }
 assert.ok(p.x*turn>10)
}
console.log('Left and right inside and outside bends passed')
