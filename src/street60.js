// A crossing is mapped. A signal inferred from the nearby road network is a
// gameplay aid, not a statement about a physical traffic controller.
import {signals60} from './matched60.js?v=visit60'
import * as T from './game/three.module.js'
import {stationTraffic} from './station-traffic.js?v=studio72'
export function crossingsAt(a,b,lo,hi){
 const result=[]
 if(!a&&!b||hi-lo<1.5)return result
 const span=a&&b&&hi-lo>=6?Math.min(2.7,(hi-lo-1)/2):Math.min(2.7,hi-lo)
 if(a)result.push([lo,lo+span,true])
 if(b&&(!a||hi-lo>=6))result.push([hi-span,hi,false])
 return result
}
export function planting(lo,hi,width,startCross,endCross){
 const start=lo+(startCross?10:6),end=hi-(endCross?10:6)
 if(end<start||width<6.5)return []
 const count=Math.min(24,1+Math.floor((end-start)/(width>=10?18:23)))
 return Array.from({length:count},(_,i)=>start+(i+.5)*(end-start)/count)
}
// The street index references the same nodes as the OSM-derived crossing file.
export function junctionsAround(net,x,z,radius=360){
 const {streetIndex:{tile,points,cells,key}}=net
 const edges=new Set(),nodes=new Set(),candidates=[]
 for(let i=Math.floor((x-radius)/tile);i<=Math.floor((x+radius)/tile);i++)
  for(let j=Math.floor((z-radius)/tile);j<=Math.floor((z+radius)/tile);j++)
   for(const e of cells.get(key(i,j))||[]){
    if(e.level||net.tourExcluded?.has(e))continue
    edges.add(e);nodes.add(e.a);nodes.add(e.b)
   }
 for(const id of nodes){
  const p=points[id],d=Math.hypot(p[0]-x,p[1]-z)
  if(d>radius)continue
  const exits=net.outgoing[id].filter(o=>edges.has(o.edge))
  if(exits.length<3||!exits.some(o=>o.edge.width>=7))continue
  const marked=net.crossings.has(id)||exits.some(o=>o.edge.length<30&&net.crossings.has(o.next))
  const signal=signals60.some(([a,b])=>(p[0]-a)**2+(p[1]-b)**2<=15**2)
  if(signal||marked||exits.some(o=>o.edge.width>=10))candidates.push({id,p,marked,signal,d})
 }
 candidates.sort((a,b)=>Number(b.signal)-Number(a.signal)||Number(b.marked)-Number(a.marked)||a.id-b.id)
 const sites=[]
 for(const c of candidates)if(!sites.some(r=>Math.hypot(c.p[0]-r.p[0],c.p[1]-r.p[1])<35))sites.push(c)
 return {edges,sites:sites.sort((a,b)=>a.d-b.d).slice(0,20)}
}
// Rebuild on moving between neighbourhoods. Keep the previous group alive
// until its rule references have been removed from the graph.
export function followingLights(){
 let live=null
 function remove(){
  if(!live)return
  const {group,previous}=live
  for(const [edge,rules] of previous){
   if(rules)edge.signalRules=rules
   else delete edge.signalRules
  }
  group.removeFromParent()
  group.traverse(m=>{if(m.isMesh){m.dispose?.();m.geometry.dispose();m.material.dispose()}})
  live=null
 }
 function update(scene,net,x,z){
  if(!scene||!net?.streetIndex){remove();return}
  if(live?.net===net&&live.group.parent===scene&&Math.hypot(live.x-x,live.z-z)<110)return
  remove()
  const {edges,sites}=junctionsAround(net,x,z)
  const ids=new Set(sites.map(s=>s.id))
  const subset=[...edges].filter(e=>ids.has(e.a)||ids.has(e.b))
  const previous=subset.map(e=>[e,e.signalRules])
  const group=new T.Group()
  group.name='교차로 모의 신호'
  const rules=stationTraffic(group,net,net.streetIndex.points,{signals:[],nodes:ids,subset},null,[x,z])
  scene.add(group)
  live={x,z,group,net,previous,rules}
 }
 return {update,remove,read:(time,car,render)=>live?.net===car.roads?live.rules(time,car,render):null,get active(){return !!live}}
}
