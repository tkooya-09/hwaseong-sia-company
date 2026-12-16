// Walking on a game road graph. Road edges are not surveyed pedestrian paths.
import {guide} from './town-guide.js?v=school196'
import {driveSights} from './sights.js?v=atlas27'
export const stops=[...guide.map(g=>g.office),...driveSights]
export const localPoint=([lng,lat])=>[(lng-127.097)*88600,(37.2-lat)*111195]
const geo=(x,z)=>[127.097+x/88600,37.2-z/111195]
const index=new WeakMap()
function adj(roads){
 let graph=index.get(roads)
 if(!graph){
  graph=new Map()
  // Add only the missing reverse directions, without modifying car permissions.
  for(const e of roads.edges){
   if(e.forward&&e.backward)continue
   const i=e.forward?e.b:e.a
   if(!graph.has(i))graph.set(i,[])
   graph.get(i).push({edge:e,sign:e.forward?-1:1,next:e.forward?e.a:e.b})
  }
  index.set(roads,graph)
 }
 return graph
}
const allowed=(net,e)=>!net.tourExcluded?.has(e)&&(!net.tourArea||net.tourArea[e.a]&&net.tourArea[e.b])
const gap=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
// A small disconnected driveway is often closer to a front door than the street.
// Test reachability along directed edges before choosing the launch position.
export function connectedStart(net,edge){
 const queue=[edge.a,edge.b],seen=new Set(queue)
 for(const node of queue){
  for(const {next,edge:e} of net.outgoing[node]){
   if(seen.has(next)||!allowed(net,e))continue
   seen.add(next);queue.push(next)
   if(seen.size>=5)return true
  }
 }
 return false
}
export function origin(net,point){
 const safe=e=>allowed(net,e)&&!e.level&&e.length>2
 return net.nearest(point,1200,e=>safe(e)&&e.forward&&e.backward&&e.width>=5&&connectedStart(net,e))
  ||net.nearest(point,1500,safe)
}
// A free point may be trapped between the vehicle and a wall. Test the
// beginning of the walk on a disposable copy before choosing a door.
export function exitSpot(p,free,net,position,fit,probe=true){
 let fallback=null,best=0,tries=0
 const viable=(x,z)=>{
  if(tries>=12||!free(x,z))return null
  if(!net||!probe)return {x,z}
  tries++
  // Test the connected sidewalk in both directions before picking a side.
  // A short cul-de-sac or inaccessible frontage can terminate the first choice.
  for(const yaw of [p.yaw,p.yaw+Math.PI]){
   const trial=stroll(net,{x,z,yaw},free,{position,fit})
   if(!trial)continue
   let i=0
   while(i<8&&trial.move(10)==='out')i++
   if(i===8)return {x,z,yaw}
   if(i>best){fallback={x,z,yaw};best=i}
  }
  return null
 }
 // Start on the nearest pavement, even when the car is several lanes in.
 if(net&&position?.edge){
  const {edge,t}=position,[x,z]=localPoint(net.point(edge,t))
  const nx=Math.cos(edge.heading),nz=Math.sin(edge.heading)
  const side=(p.x-x)*nx+(p.z-z)*nz<0?-1:1
  for(const sign of [side,-side]){
   const sample={x,z,nx:nx*sign,nz:nz*sign,edge,t,radius:walkRadius(edge)}
   const c=!edge.level&&fit?fit(sample):sample
   for(const along of [0,1.2,-1.2,2.4,-2.4]){
    const u=c.x+c.nx*c.radius+along*nz,v=c.z+c.nz*c.radius-along*nx
    if(Math.hypot(u-p.x,v-p.z)>Math.max(6,walkRadius(edge)+1+Math.abs((p.x-x)*nx+(p.z-z)*nz)))continue
    const spot=viable(u,v)
    if(spot)return spot
   }
  }
 }
 const c=Math.cos(p.yaw),s=Math.sin(p.yaw)
 for(const d of [2.2,1.6,3,4,5,6,7,8]){
  for(const along of [0,1,-1,2,-2])for(const side of [1,-1]){
   const x=p.x+d*side*c+along*s,z=p.z+d*side*s-along*c
   const spot=viable(x,z)
   if(spot)return spot
  }
 }
 for(const d of [3,-3,4,-4,5,-5,6,-6]){
  const x=p.x+d*s,z=p.z-d*c
  const spot=viable(x,z)
  if(spot)return spot
 }
 return fallback
}
// Generate points just outside each road edge, choosing unvisited branches first.
// Keep map origins fixed across tile changes and never join disconnected streets.
function walkRadius(edge){
 const half=(edge.deckWidth||edge.width||7)/2
 return edge.level?Math.max(1,half-.72):half+.84
}
export function sidewalk(net,p,position){
 const start=position||net.nearest(geo(p.x,p.z),85,e=>allowed(net,e))
 if(!start)return null
 const reverse=adj(net),counts=new Map()
 let {edge,t}=start,sign=Math.cos(p.yaw-edge.heading)>=0?1:-1
 let heading=edge.heading+(sign<0?Math.PI:0)
 const center=localPoint(net.point(edge,t))
 let side=(p.x-center[0])*Math.cos(heading)+(p.z-center[1])*Math.sin(heading)<0?-1:1
 let plan
 function ahead(){
   const node=sign>0?edge.b:edge.a
   counts.set(edge,1+(counts.get(edge)||0))
   let best=null,score=Infinity
   for(const option of [...net.outgoing[node],...reverse.get(node)||[]]){
    const e=option.edge
    if(!allowed(net,e))continue
    const h=e.heading+(option.sign<0?Math.PI:0)
    const cost=(counts.get(e)||0)*3+1-Math.cos(h-heading)+(e===edge?8:0)+(e.level?5:0)
    if(cost<score){best=option;score=cost}
   }
   // Meet the two offset sidewalks at an inside corner. On the outside
   // walk an arc about the junction instead of cutting across the asphalt.
   const turn={best,trim:0,skip:0,arc:[]}
   if(!best||best.edge===edge||edge.level||best.edge.level)return turn
   const delta=best.edge.heading+(best.sign<0?Math.PI:0)-heading
   const sin=Math.sin(delta)*side,cos=Math.cos(delta)
   if(Math.abs(sin)<.08||cos<-.82)return turn
   const r=walkRadius(edge),s=walkRadius(best.edge)
   if(sin>0){
    const trim=(s-r*cos)/sin,skip=(r-s*cos)/sin
    const remaining=(sign>0?1-t:t)*edge.length
    if(trim>0&&skip>0&&trim<remaining&&skip<best.edge.length*.8){
     turn.trim=trim;turn.skip=skip
    }
   }else{
    const angle=Math.atan2(Math.sin(delta),cos)
    const steps=Math.ceil(Math.abs(angle)/.32)
    for(let k=1;k<=steps;k++)turn.arc.push(heading+angle*k/steps)
   }
   return turn
 }
 function next(){
  plan??=ahead()
  let end=(sign>0?1:0)-sign*plan.trim/edge.length
  if((end-t)*sign<1e-8){
   if(plan.arc.length){
    const h=plan.arc.shift(),[x,z]=localPoint(net.point(edge,t))
    return {x,z,nx:side*Math.cos(h),nz:side*Math.sin(h),radius:walkRadius(edge),edge,t,corner:true}
   }
   const {best,skip}=plan
   if(!best)return null
   if(best.edge===edge)side*=-1
   edge=best.edge;sign=best.sign;heading=edge.heading+(sign<0?Math.PI:0)
   t=(sign>0?0:1)+sign*skip/edge.length
   plan=ahead()
   end=(sign>0?1:0)-sign*plan.trim/edge.length
  }
  t+=sign*Math.min(4.5/edge.length,Math.abs(end-t))
  const [x,z]=localPoint(net.point(edge,t))
  const radius=walkRadius(edge)
  return {x,z,nx:side*Math.cos(heading),nz:side*Math.sin(heading),radius,edge,t}
 }
 return {next}
}
function direct(p,q,free){
 const n=Math.ceil(gap(p,q)/.17)
 for(let i=1;i<=n;i++)if(!free(p.x+(q.x-p.x)*i/n,p.z+(q.z-p.z)*i/n))return false
 return true
}
// Resolve short obstructions around the parked car or a building corner. Only
// accept a detour when both legs can be walked with the normal collision test.
function connect(p,q,free,via=()=>true){
 if(gap(p,q)>26)return null
 if(direct(p,q,free))return [q]
 for(const r of [1.6,3.3,5.5,8])for(let j=0;j<12;j++){
  const a=j*Math.PI/6,v={x:p.x+Math.cos(a)*r,z:p.z+Math.sin(a)*r}
  if(via(v)&&direct(p,v,free)&&direct(v,q,free))return [v,q]
 }
 return null
}
export function stroll(net,p,free,{position,limit=Infinity,fit,gate,elevation=()=>0,trace,returning=false}={}){
 const course=returning?null:sidewalk(net,p,position)
 if(!course&&!returning)return null
 const track=trace||[{x:p.x,z:p.z,y:p.rise??0}],queue=[]
 let past=null
 let distance=0,mode=returning?'back':'out',reason='',outbound=0
 function turn(message=''){
  if(mode!=='out')return
  mode='back';reason=message;queue.length=0
 }
 function target(){
  if(queue.length)return queue[0]
  if(mode==='back'){
   while(track.length&&gap(track.at(-1),p)<.001)track.pop()
   if(!track.length){mode='done';return}
   const path=connect(p,track.at(-1),free)
   if(!path){mode='blocked';return}
   queue.push(...path)
   return queue[0]
  }
  for(let i=0,n=past?15:6;i<n;i++){
   const sample=course.next()
   if(!sample)break
   const c=!sample.corner&&!sample.edge.level&&fit?fit(sample):sample
   // Stay inside the 1.6 m sidewalk. Never retry the road centre.
   const choices=[0,.36,-.33,.55,-.5].map(d=>c.radius+d)
   const via=v=>{
    const lateral=(v.x-c.x)*c.nx+(v.z-c.z)*c.nz
    return lateral>=c.radius-.54&&lateral<=c.radius+(c.edge.level ? .55 : 1.65)
   }
   for(const r of choices){
    const q={x:c.x+c.nx*r,z:c.z+c.nz*r,y:elevation(c.edge,c.t)}
    if(past&&!past(q))continue
    past=null
    if(gap(q,p)<.45)continue
    const path=connect(p,q,free,via)
    if(path){queue.push(...path);return queue[0]}
   }
  }
  turn('경로 끝');return target()
 }
 function move(metres){
  for(let k=0;k<128&&metres>.00001&&(mode==='out'||mode==='back');k++){
   const q=target()
   if(!q)break
   const d=gap(p,q),step=Math.min(d,metres,.17)
   if(d<.00001){queue.shift();continue}
   const x=p.x+(q.x-p.x)*step/d,z=p.z+(q.z-p.z)*step/d
   if(!free(x,z)){
    if(mode==='back'){mode='blocked';break}
    turn('장애물');continue
   }
   const action=gate?.(p,{x,z})
   if(action==='wait')break
   if(action){
    if(mode==='out'&&action.via&&!q.zebra){
     const [a,b]=action.via
     if(direct(p,a,free)&&direct(a,b,free)){
      past=action.past;queue.length=0;queue.push(a,b);continue
     }
    }
    if(mode==='back'){mode='blocked';break}
    turn('횡단보도 없음');continue
   }
   const yaw=Math.atan2(x-p.x,p.z-z)
   p.yaw+=Math.atan2(Math.sin(yaw-p.yaw),Math.cos(yaw-p.yaw))*Math.min(1,step*2.4)
   if(Number.isFinite(q.y))p.rise=(p.rise??0)+(q.y-(p.rise??0))*step/d
   p.x=x;p.z=z;distance+=step;metres-=step
   if(d-step<.00001)queue.shift()
   if(mode==='out'){
    outbound+=step
    if(d-step<.00001||!track.length||gap(p,track.at(-1))>1)track.push({x,z,y:p.rise??0})
    if(outbound>=limit||track.length>16000)turn()
   }
  }
  return mode
 }
 return {move,turn,get distance(){return distance},get mode(){return mode},get reason(){return reason},get next(){return queue[0]}}
}
