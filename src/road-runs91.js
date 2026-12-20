// Map-derived estimates only. Projected lengths keep the dash phase aligned with the mesh.
const key=e=>e.a*1e6+e.b
function continuation(e,v,incident){
 const atStart=e.a===v,arcs=incident[v]
 let best=null,angle=Infinity,second=Infinity
 for(const c of arcs){
  if(c===e||c.name!==e.name||c.forward!==e.forward||c.backward!==e.backward)continue
  if(atStart?c.b!==v:c.a!==v)continue
  const a=Math.abs(Math.atan2(Math.sin(c.heading-e.heading),Math.cos(c.heading-e.heading)))
  if(a<angle){second=angle;angle=a;best=c}else if(a<second)second=a
 }
 if(arcs.length>2&&!e.name)return null
 return angle<(arcs.length===2 ? .78 : .42)&&second-angle>.28?best:null
}
export function alignRuns(roads,points,widths,estimate=true){
 const incident=points.map(()=>[])
 for(const e of roads.edges){incident[e.a].push(e);incident[e.b].push(e)}
 const next=new Map(),prev=new Set()
 for(const e of roads.edges){
  const f=continuation(e,e.b,incident)
  if(f&&continuation(f,f.a,incident)===e){next.set(e,f);prev.add(f)}
 }
 const seen=new Set(),pending=[]
 let aligned=0
 function trace(first){
  let phase=0;const chain=[]
  for(let e=first;e&&!seen.has(e);e=next.get(e)){
   seen.add(e)
   const p=points[e.a],q=points[e.b],len=Math.hypot(q[0]-p[0],q[1]-p[1])
   e.paintPhase=phase
   if(e!==first)aligned++
   phase=(phase+len)%10
   chain.push(e)
  }
  if(!estimate||chain.length<3)return
  const source=i=>chain[i]&&widths.get(key(chain[i]))
  const same=(a,b)=>a&&b&&a[0]===b[0]&&a[1]===b[1]
  for(let i=0;i<chain.length;){
   if(source(i)){i++;continue}
   const start=i
   let distance=0
   while(i<chain.length&&!source(i))distance+=chain[i++].length
   const named=!!chain[start].name,left=source(start-1),right=source(i)
   // Use equal measurements on both sides or three consecutive matching neighbours.
   // Stop at contradictory evidence, forks, direction changes or a new street name.
   const bracket=same(left,right)&&distance<=(named?650:160)
   if(left&&right&&!bracket)continue
   const width=left||right
   if(!width)continue
   if(!bracket){
    const step=left?-1:1,k=left?start-1:i
    if(!same(width,source(k+step))||!same(width,source(k+step*2)))continue
    if(distance>(named?380:95))continue
   }
   for(let j=start;j<i;j++)pending.push([chain[j],width])
  }
 }
 
 for(const e of roads.edges)if(!prev.has(e))trace(e)
 for(const e of roads.edges)if(!seen.has(e))trace(e)
 for(const [e,w] of pending){widths.set(key(e),w);e.widthEstimated=true}
 return {aligned,estimated:pending.length}
}

// Clip each nearby wall to the longitudinal extent of the sidewalk. A building
// beyond an intersection must not narrow the path on the preceding street.
export function sidewalkSpace(buildings){
 const walls=[]
 for(const [ring] of buildings){
  for(let i=0;i<ring.length;i++){
   const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length]
   walls.push([x,z,u,v,Math.min(x,u),Math.max(x,u),Math.min(z,v),Math.max(z,v)])
  }
 }
 return (a,b,side,width,depth,start,end)=>{
  const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
  if(length<.01||end<=start)return 0
  const x=dx/length,z=dz/length,limit=width/2+depth+.12
  const left=Math.min(a[0],b[0])-limit,right=Math.max(a[0],b[0])+limit
  const near=Math.min(a[1],b[1])-limit,far=Math.max(a[1],b[1])+limit
  for(const w of walls){
   if(w[4]>right||w[5]<left||w[6]>far||w[7]<near)continue
   const px=w[0]-a[0],pz=w[1]-a[1],ux=w[2]-w[0],uz=w[3]-w[1]
   const l=px*x+pz*z,span=ux*x+uz*z
   if(Math.max(l,l+span)<start||Math.min(l,l+span)>end)continue
   const t0=Math.abs(span)<1e-8?0:Math.max(0,((span>0?start:end)-l)/span)
   const t1=Math.abs(span)<1e-8?1:Math.min(1,((span>0?end:start)-l)/span)
   const q=side*(pz*x-px*z),d=side*(uz*x-ux*z)
   const offset=Math.min(q+t0*d,q+t1*d)
   if(offset<width/2-.1)continue
   depth=Math.min(depth,offset-width/2-.12)
  }
  return depth<.36?0:depth
 }
}
