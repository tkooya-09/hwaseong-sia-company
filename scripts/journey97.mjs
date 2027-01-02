import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {RoadNetwork} from '../src/road-network.js'
import {DongtanCar} from '../src/dongtan-car.js'
import {repair} from '../src/road-repairs.js'
import {guardTour} from '../src/tour-clearance84.js'
import {approach,lengthOf} from '../src/field-route94.js'
import {places,courses,tourRoads} from '../src/coast97.js'
import {officeRoute} from '../src/office-start.js'
import assert from 'node:assert/strict'
const data=JSON.parse(gunzipSync(fs.readFileSync('data/hwaseong-roads.json.gz')))
const patches=repair(data,([x,y])=>[(x-127.097)*88600,(37.2-y)*111195])
const net=new RoadNetwork(data),mask=JSON.parse(fs.readFileSync('data/tour-area.json'))
assert.equal(mask.count,net.edges.length)
net.regional=true
net.tourExcluded=new Set(mask.blocked.map(i=>net.edges[i]))
guardTour(net)
const safe=tourRoads(net)
const home=safe.nearest([127.097,37.2],100)
let invalid=0
for(const e of net.edges){
 if(!Number.isFinite(e.length+e.heading)||e.length<=0||!((e.forward||e.backward)&&[e.a,e.b].every(n=>net.points[n].every(Number.isFinite))))invalid++
 for(const [a,b,d] of [[e.a,e.b,e.forward],[e.b,e.a,e.backward]])assert.equal(net.outgoing[a].some(o=>o.next===b&&o.edge===e),d)
}
console.log({patches:patches.length,invalid,edges:net.edges.length,excluded:net.tourExcluded.size})
assert.equal(invalid,0)
const stops=new Map()
for(const p of places){
 const end=approach(safe,home,p.coords,5000)
 if(!end||end.distance>120)console.log(p.label,Math.round(end?.distance),end&&net.point(end.edge,end.t))
 stops.set(p,end)
}
let count=0,total=0,used=new Set()
assert.equal(courses.length,25)
assert.equal(new Set(courses.map(c=>c.stops.map(p=>p.no).join(','))).size,courses.length)
for(const {title,id,stops:list,metres} of courses){
 const start=stops.get(list[0])
 const car=new DongtanCar(net.point(start.edge,start.t),null,net,0)
 const visited=new Set()
 let length=0,last
 for(const p of list.slice(1)){
  const end=approach(safe,car.position,p.coords,500)
  assert.ok(end,p.label)
  const route=officeRoute(safe,car,end)
  assert.ok(route,p.label)
  const d=lengthOf(car.position,route)
  for(const {edge,sign} of route){
   assert.ok(sign>0?edge.forward:edge.backward);used.add(edge)
   // The new rally courses may split a segment at a stop, but never double back.
   if(id>=16&&visited.has(edge))assert.ok(last.edge===edge&&last.sign===sign,title)
   visited.add(edge);last={edge,sign}
  }
  car.target=route;car.destinationDrive=true;car.destinationEnd=car.distance+d
  for(let i=0;i<100000&&car.target;i++){
   car.signalGap=car.destinationEnd-car.distance+.001
   car.pedals(.08,0,false,false,false,false,false)
  }
  assert.ok(!car.target&&Math.abs(car.distance-car.destinationEnd)<.2,p.label+' '+(car.destinationEnd-car.distance))
  count++;length+=d
 }
 assert.equal(Math.round(length),metres,title)
 console.log(title,Math.round(length));total+=length
}
console.log({count,total,used:used.size,blocked:[...used].filter(e=>net.tourExcluded.has(e)).length})
assert.equal([...used].filter(e=>net.tourExcluded.has(e)).length,0)
const probe=new DongtanCar(net.point(home.edge,home.t),null,net,0)
let tested=0
for(const edge of net.edges){
 const sign=edge.forward?1:-1,end=sign>0?1:0
 probe.position={edge,t:1-end};probe.sign=sign;probe.point=net.point(edge,1-end)
 probe.target=[{edge,sign,end}];probe.speed=60
 const d=probe.distance
 for(let i=0;i<5000&&probe.target;i++)probe.drive(.1)
 assert.ok(!probe.target&&Math.abs(probe.distance-d-edge.length)<.001&&probe.point.every(Number.isFinite),String(tested))
 tested++
}
console.log({tested})
import {model,dispose} from '../src/mini97.js'
import {Box3} from '../src/game/three.module.js'
import {mountPurposes} from '../src/drive-purpose93.js'
for(const p of places){
 assert.ok(stops.get(p)?.distance<=500,p.label)
 const group=model(p),bounds=new Box3().setFromObject(group)
 assert.ok(!bounds.isEmpty()&&Number.isFinite(bounds.max.x+bounds.max.y+bounds.min.z))
 dispose(group)
}
class Element{
 children=[]
 classList={contains:()=>false}
 set innerHTML(_){this.lastElementChild=new Element()}
 querySelector(){return new Element()}
 addEventListener(){}
 setAttribute(){}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 showModal(){this.open=true}
 close(){this.open=false}
}
globalThis.document={body:new Element(),createElement:()=>new Element(),getElementById:()=>null}
for(const c of courses){
 let active
 const driver={roads:net,point:c.stops[0].coords}
 const ui=mountPurposes({driver,query:new URLSearchParams('drive=1&journey='+c.id),civic:[],visits:[],local:new Map(),depart:(id,row)=>{active={id,...row}}})
 await Promise.resolve()
 const modal=document.body.children.at(-1)
 for(let i=1;i<c.stops.length;i++){
  assert.equal(active.no,c.stops[i].no)
  driver.point=active.coords;ui.arrive(active,driver.point)
  const children=modal.lastElementChild.children
  assert.ok(modal.open)
  if(i<c.stops.length-1)children.find(b=>b.textContent.startsWith('다음 출발')).onclick()
  else assert.match(children[0].textContent,/완주/)
 }
}
console.log('All models and course dialogs passed')
