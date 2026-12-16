// Signal phases share the game's 26 second vehicle cycle.
export function light(clock,rule){
 const t=(clock+rule.offset+rule.axis*13)%26
 return {green:t>=12&&t<25,seconds:Math.ceil(t<12?12-t:t<25?25-t:38-t)}
}
export function stripes(items){
 const list=[]
 for(const c of items.filter(c=>!c.edge?.level).sort((a,b)=>Number(!!b.signal)-Number(!!a.signal))){
  const near=list.find(s=>Math.abs(c.dx*s.dx+c.dz*s.dz)>.92&&Math.hypot(c.x-s.x,c.z-s.z)<6)
  if(!near)list.push(c)
 }
 return list
}
const along=(c,p)=>(p.x-c.x)*c.dx+(p.z-c.z)*c.dz
const side=(c,p)=>(p.z-c.z)*c.dx-(p.x-c.x)*c.dz
const gap=(c,p)=>Math.hypot(side(c,p),Math.max(0,Math.abs(along(c,p))-c.half))-c.width/2
export function crossingGuard(){
 let roads=[],sites=[],active=null,notice='',until=0
 function scan(scene,p){
  const raw=[]
  roads=[]
  scene.traverseVisible(o=>{
   for(const r of o.userData.pedRoads||[])if(gap(r,p)<23)roads.push(r)
   for(const c of o.userData.pedStripes||[])if(Math.hypot(c.x-p.x,c.z-p.z)<44)raw.push(c)
  })
  sites=stripes(raw)
 }
 function check(p,q,clock,auto=false){
  if(Math.abs(p.rise||0)>.25)return
  if(active){
   if(Math.abs(side(active,p))>active.width/2+.21||Math.abs(along(active,p))>2.2)active=null
   else{
    if(Math.abs(along(active,q))>active.span&&Math.abs(along(active,q))>Math.abs(along(active,p)))return 'stop'
    return
   }
  }
  const road=roads.find(r=>gap(r,q)<.14&&gap(r,p)>=-.08&&gap(r,q)<gap(r,p)-1e-6)
  if(!road)return
  let best=Infinity,site
  for(const c of sites){
   if(Math.abs(c.dx*road.dx+c.dz*road.dz)<.84||Math.abs(side(road,c))>1.8)continue
   const d=Math.abs(along(c,q))
   if(d<best&&Math.abs(Math.abs(side(c,p))-c.width/2)<1.65){site=c;best=d}
  }
  until=clock+1.25
  if(!site||best>site.span){
   notice='횡단보도로 이동해요'
   if(auto&&site&&best<14){
    const s=Math.sign(side(site,p))||1,r=site.width/2+.75
    const point=k=>({x:site.x-site.dz*k,z:site.z+site.dx*k,y:p.rise,zebra:true})
    return {via:[point(s*r),point(-s*r)],past:v=>s*side(site,v)<-site.width/2-.18}
   }
   return 'stop'
  }
  const signal=light(clock,site.rule)
  if(!signal.green){notice='빨간불 · '+signal.seconds+'초 대기';return 'wait'}
  active=site;notice='초록불 · 횡단 중'
 }
 function status(p,clock){
  if(active&&Math.abs(side(active,p))<=active.width/2+.21&&Math.abs(along(active,p))<2.2)return '횡단 중'
  if(clock<until)return notice
  const c=sites.find(c=>Math.abs(along(c,p))<2.1&&Math.abs(Math.abs(side(c,p))-c.width/2)<2.2)
  if(!c)return ''
  const s=light(clock,c.rule)
  return (s.green?'초록불 · ':'빨간불 · ')+s.seconds+'초'
 }
 return {scan,check,status,load(lines,marks){roads=lines;sites=marks},reset(){active=null;until=0;roads=[];sites=[]},
  atStripe(p){return sites.some(c=>Math.abs(along(c,p))<=c.span&&Math.abs(side(c,p))<=c.width/2+1.2)}}
}

// Advance only the nearby 3D actor. The household simulation keeps its own
// timetable and may move much faster than a pedestrian in the street scene.
export function citizenStep(state,p,goal,clock,paths){
 if(state.last==null||clock-state.last>.5||clock<state.last){
  state.guard=crossingGuard();state.queue=[];state.paths=null;state.last=clock
  return goal
 }
 if(state.paths!==paths){
  state.paths=paths
  state.guard.load(paths.roads.filter(r=>gap(r,p)<55),paths.stripes)
 }
 const elapsed=Math.max(0,clock-state.last)
 state.last=clock
 const q=state.queue[0]||goal
 const d=Math.hypot(q.x-p.x,q.z-p.z)
 const f=Math.min(1,elapsed*1.55/(d||1))
 const step={x:p.x+(q.x-p.x)*f,z:p.z+(q.z-p.z)*f,yaw:d>.04?Math.atan2(q.x-p.x,q.z-p.z):goal.yaw}
 const action=state.guard.check(p,step,clock,true)
 if(action){
  if(action.via&&!state.queue.length)state.queue=action.via
  return {x:p.x,z:p.z,yaw:step.yaw,waiting:true}
 }
 if(d<=.001||f===1)state.queue.shift()
 return step
}
