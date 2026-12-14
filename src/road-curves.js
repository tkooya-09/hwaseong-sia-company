// Simulate in bounded intervals. Render the scene just once after all intervals.
export function simulationStep(dt,rate,paused=false){
 const factor=Math.max(1,Math.min(100,Number(rate)||1))
 const elapsed=Math.min(.1,Math.max(0,dt))*factor
 const steps=factor===1?1:Math.max(1,Math.ceil(elapsed/.08))
 return {steps:paused?0:steps,slice:elapsed/steps}
}
// Radius of the circle through the neighbouring map points, in metres.
export function curvePace(a,b,angle,ceiling){
 if(angle<.035)return ceiling
 const chord=Math.hypot(a+b*Math.cos(angle),b*Math.sin(angle))
 const radius=chord/(2*Math.sin(Math.min(angle,Math.PI/2)))
 return Math.max(4,Math.min(ceiling,Math.sqrt(2.6*radius)))
}
export function trimDistance(first,second,width,angle){
 const s=Math.sin(angle/2)
 return Math.min(.46*first,.46*second,width*2.5,22,width*.97/Math.max(.1,s))
}
// Only two-way geometry joins are rounded. Do not change the routing graph.
export function roadBends(data,levels){
 const ends=new Map(),bends=new Map()
 function add(id,other,width,excluded){
  if(!ends.has(id))ends.set(id,[])
  ends.get(id).push({other,width,excluded})
 }
 for(const road of data.roads){
  const [,nodes,width]=road
  for(let i=1;i<nodes.length;i++){
   const a=nodes[i-1],b=nodes[i],skip=!!road.bridgeSegments?.get(i-1)
   add(a,b,width,skip);add(b,a,width,skip)
  }
 }
 for(const [id,list] of ends){
  if(list.length!==2||list.some(e=>e.excluded)||list[0].width!==list[1].width)continue
  const c=data.points[id],w=list[0].width
  if(data.crossings?.has(c.join(','))||list.some(e=>levels?.hasSpan(c,data.points[e.other])))continue
  const rays=list.map(e=>{
   const q=data.points[e.other],x=q[0]-c[0],z=q[1]-c[1],l=Math.hypot(x,z)
   return {x:x/l,z:z/l,l,other:e.other}
  })
  const [u,v]=rays
  if(!(u.l>3&&v.l>3))continue
  const angle=Math.acos(Math.max(-1,Math.min(1,-u.x*v.x-u.z*v.z)))
  if(angle<.035||angle>1.94)continue
  const r=trimDistance(u.l,v.l,w,angle),s=Math.sin(angle/2)
  if(r<1.5||r*(1-s*s)<(w/2+2.5)*s*1.03)continue
  bends.set(id,{r,rays,steps:Math.max(2,Math.ceil(angle*6))})
 }
 return bends
}
// Each incident edge draws one half of a common quadratic. Offsets use its unit normal.
export function roundedFrame(base,points,i,j,bends){
 const left=bends?.get(i),right=bends?.get(j)
 if(!left&&!right)return base
 const a=points[i],b=points[j],L=Math.hypot(b[0]-a[0],b[1]-a[1]),cuts=[]
 function half(bend,near,c,other,sign){
  if(!bend)return
  const {r,rays,steps}=bend
  for(let m=0;m<=steps;m++)cuts.push(near+sign*r*m/steps)
  const v=rays.find(q=>q.other===other),u=rays.find(q=>q.other!==other)
  return (d,w,h)=>{
   const f=(1+d/r)/2,g=1-f,dx=f*v.x-g*u.x,dz=f*v.z-g*u.z,k=sign*w/Math.hypot(dx,dz)
   return [c[0]+r*(f*f*v.x+g*g*u.x)-dz*k,h,c[1]+r*(f*f*v.z+g*g*u.z)+dx*k]
  }
 }
 const start=half(left,0,a,j,1),end=half(right,L,b,i,-1)
 const frame=(t,w,h)=>start&&t<=left.r?start(t,w,h):end&&L-t<=right.r?end(L-t,w,h):base(t,w,h)
 frame.cuts=cuts.sort((x,y)=>x-y)
 return frame
}
export function sections(frame,start,end,draw){
 if(frame.cuts)for(const t of frame.cuts)if(t>start+.0001&&t<end-.0001){draw(start,t);start=t}
 if(end>start)draw(start,end)
}
