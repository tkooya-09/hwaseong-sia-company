import {offsetMetres} from './map-motion.js'
const local=([a,b])=>[(a-127.097)*88600,(37.2-b)*111195]
function pose(net,edge,sign,t){
 const yaw=edge.heading+(sign<0?Math.PI:0)
 const offset=edge.driveLines?.[sign>0?0:1]??0
 const [x,z]=local(offsetMetres(net.point(edge,t),offset*Math.cos(yaw),-offset*Math.sin(yaw)))
 return {x,z,yaw,edge,sign,t}
}
// Only simulate the final approach of a dispatched vehicle. Work backwards
// from the pickup lane, respecting the legal direction of each incoming edge.
export function dispatch(net,p,elevation){
 const point=[127.097+p.x/88600,37.2-p.z/111195]
 const tried=new Set()
 for(let i=0;i<4;i++){
  const pos=net.nearest(point,i?5.5:65,e=>!tried.has(e)&&!net.tourExcluded?.has(e)&&Math.abs(elevation(e,.5)-p.rise)<2.2)
  if(!pos)return null
  const car=approachLane(net,p,elevation,pos)
  if(car&&(!i||Math.hypot(car.goal.x-p.x,car.goal.z-p.z)<=5.5))return car
  // At the entry of a one-way street there may be no incoming link.
  // Stop a few metres along that same street, within boarding distance.
  const {edge,t}=pos
  const sign=edge.forward&&!edge.backward?1:edge.backward&&!edge.forward?-1:0
  if(sign&&(sign>0?t:1-t)*edge.length<.01){
   const shift=Math.min(1,3.2/edge.length)
   const next=approachLane(net,p,elevation,{edge,t:sign>0?shift:1-shift})
   if(next&&Math.hypot(next.goal.x-p.x,next.goal.z-p.z)<=5.5)return next
  }
  tried.add(pos.edge)
 }
 return null
}
// Retain edge order for ties. Index incoming links once per map.
const links=new WeakMap()
function incoming(net,node){
 if(!net.points||net.edges.length<500)return net.edges
 let cached=links.get(net)
 if(!cached||cached.count!==net.edges.length||cached.edges!==net.edges){
  const head=new Int32Array(net.points.length),next=new Int32Array(net.edges.length*2)
  for(let i=net.edges.length-1;i>=0;i--){
   const e=net.edges[i]
   if(e.forward){next[2*i]=head[e.b];head[e.b]=2*i+1}
   if(e.backward){next[2*i+1]=head[e.a];head[e.a]=2*i+2}
  }
  cached={edges:net.edges,count:net.edges.length,head,next}
  links.set(net,cached)
 }
 const result=[]
 for(let n=cached.head[node];n;n=cached.next[n-1])result.push(net.edges[(n-1)>>1])
 return result
}
function approachLane(net,p,elevation,pos){
 const choices=[]
 for(const sign of [1,-1]){
  let {edge,t}=pos
  if(!(sign>0?edge.forward:edge.backward))continue
  const at=pose(net,edge,sign,t)
  const gap=Math.hypot(at.x-p.x,at.z-p.z)
  if(gap<3.5)t=Math.max(0,Math.min(1,t-sign*Math.sqrt(3.6**2-gap**2)/edge.length))
  const goal=pose(net,edge,sign,t)
  const d=Math.hypot(goal.x-p.x,goal.z-p.z)
  if(d<2.8||Math.abs(elevation(edge,t)-p.rise)>2.2)continue
  let dir=sign,total=0
  const legs=[],seen=new Set()
  while(total<26&&legs.length<12){
   seen.add(edge)
   const length=Math.min(26-total,edge.length*(dir>0?t:1-t))
   if(length>0)legs.push({edge,dir,t,length,start:total})
   total+=length
   if(total>=25.99)break
   const node=dir>0?edge.a:edge.b
   let best=null,score=-2
   const yaw=edge.heading+(dir<0?Math.PI:0)
   for(const e of incoming(net,node)){
    if(seen.has(e)||net.tourExcluded?.has(e))continue
    const s=e.b===node&&e.forward?1:e.a===node&&e.backward?-1:0
    if(!s)continue
    const dot=Math.cos(yaw-e.heading-(s<0?Math.PI:0))
    if(dot>score){best={e,s};score=dot}
   }
   if(!best)break
   edge=best.e;dir=best.s;t=dir>0?1:0
  }
  if(!legs.length||total<.01)continue
  choices.push({net,goal,score:d+Math.max(0,16-total),duration:Math.max(1.6,total/7),
   sample(u){
    const remaining=total*(1-Math.min(1,Math.max(0,u)))**1.45
    if(remaining===0)return {...goal,remaining}
    const l=legs.findLast(v=>v.start<=remaining)??legs[0]
    return {...pose(net,l.edge,l.dir,l.t-l.dir*(remaining-l.start)/l.edge.length),remaining}
   }})
 }
 return choices.sort((a,b)=>a.score-b.score)[0]
}
export function canBoard(p){
 return p.parked&&Math.abs(p.rise-p.level)<2.2&&Math.hypot(p.x-p.px,p.z-p.pz)<=5.5
}
