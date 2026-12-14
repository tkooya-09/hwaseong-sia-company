// Infer only compact, counterclockwise, single-direction loops from mapped roads.
// No new driveable edges are introduced.
export function junctions(net,points){
 const incident=new Map(),features=[],taken=new Set()
 for(const e of net.edges)if(e.forward!==e.backward&&!e.level){
  for(const id of [e.a,e.b]){
   if(!incident.has(id))incident.set(id,[])
   const next=e.a===id?e.b:e.a,[x,z]=points[id],[u,v]=points[next]
   incident.get(id).push({next,e,out:id===e.a?e.forward:e.backward,h:Math.atan2(v-z,u-x)})
  }
 }
 const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
 function loop(path,len,prev){
  const id=path.at(-1)
  if(path.length>58||len>208)return
  for(const leg of incident.get(id)||[]){
   if(!leg.out||leg.next<path[0]||leg.e.length>30)continue
   const turn=wrap(leg.h-prev)
   if(prev!=null&&(turn>.19||turn< -1.45))continue
   if(leg.next===path[0]){
    if(path.length<7||path.filter(i=>incident.get(i).length>=3||net.outgoing[i].length>1).length<3)continue
    const xs=path.map(i=>points[i][0]),zs=path.map(i=>points[i][1])
    const x=(Math.max(...xs)+Math.min(...xs))/2,z=(Math.max(...zs)+Math.min(...zs))/2
    const rs=path.map(i=>Math.hypot(points[i][0]-x,points[i][1]-z)),r=Math.min(...rs)
    if(r<5||Math.max(...rs)>r*1.24)continue
    let radius=r
    for(let i=0;i<path.length;i++){
     const edge=incident.get(path[i]).find(v=>v.next===path[(i+1)%path.length]).e
     radius=Math.min(radius,Math.sqrt(Math.max(0,r*r-edge.length**2/4))-(edge.width||8)/2-.65)
    }
    if(radius<1.4)continue
    for(const i of path)taken.add(i)
    features.push({x,z,radius,type:'ring'})
    return true
   }
   if(!path.includes(leg.next)&&loop([...path,leg.next],len+leg.e.length,leg.h))return true
  }
 }
 for(const [id] of incident)if(!taken.has(id))loop([id],0,null)
 for(const [id,legs] of incident){
  if(legs.length!==3||taken.has(id)||legs.some(l=>l.e.length<5))continue
  const exit=legs.filter(l=>l.out).length===2
  const stem=legs.find(l=>l.out!==exit)
  if(!stem||stem.e.width<6.5)continue
  const forks=legs.filter(l=>l.out===exit).sort((a,b)=>Math.abs(wrap(a.h-stem.h-Math.PI))-Math.abs(wrap(b.h-stem.h-Math.PI)))
  if(forks.length!==2)continue
  const [main,ramp]=forks,angle=wrap(ramp.h-main.h)
  if(Math.abs(wrap(main.h-stem.h-Math.PI))>.24||Math.abs(angle)<.12||Math.abs(angle)>.84)continue
  const [x,z]=points[id]
  features.push({type:exit?'exit':'merge',x,z,h:ramp.h,side:Math.sign(angle),width:ramp.e.width||6,length:Math.min(42,ramp.e.length*.9),angle,stem:stem.h,approach:Math.min(29,stem.e.length*.9),w:stem.e.width||7})
 }
 return features
}

// Taper the auxiliary lane into the existing paved width, leaving route topology intact.
export function lanePaint(f,add){
 const {x,z,h,side,width,length,angle,stem,approach,w}=f
 function stripe(yaw,d,offset,c,width,len,rot=0){
  const u=Math.cos(yaw),v=Math.sin(yaw)
  add(c,x+u*d-v*offset,.231,z+v*d+u*offset,width,.019,len,Math.cos(yaw+rot),Math.sin(yaw+rot),0)
 }
 for(let d=1;d<approach-1;d+=3.4){
  const q=side*w*(.14+.27*d/approach)
  stripe(stem,d,q,0xf6f4e9,.17,1.8,Math.atan(side*w*.27/approach))
 }
 const inset=Math.min(1.45,width*.27)
 for(let d=1;d<length-1;d+=2.3){
  const taper=Math.min(1,d*Math.sin(Math.abs(angle))/width)
  stripe(h,d,-side*(width/2-.3-inset*taper),0xf6f4e9,.18,2.36)
  if(taper>.35)stripe(h,d,-side*(width/2-.32-inset*taper/2),0xf6f4e9,.21,inset*taper*1.28,side*.88)
 }
 if(length>9){
  const dir=f.type==='exit'?1:-1,d=length*.59
  stripe(h,d,side*.5,0xf6f4e9,.22,3.6)
  for(const s of [-1,1])stripe(h,d+dir*1.26,side*.5+s*.31,0xf6f4e9,.22,1.24,-dir*s*.52)
 }
}
