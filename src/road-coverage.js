// District exports have irregular borders and holes. A bounding rectangle is
// insufficient to select the active map, especially on the Gibae side.
export function coverage({points,roads}){
 const tile=64,cells=new Map()
 const key=(i,j)=>i*10000+j
 for(const [,ids,width] of roads)for(let k=1;k<ids.length;k++){
  const [a,b]=points[ids[k-1]],[x,z]=points[ids[k]]
  const dx=x-a,dz=z-b,r=(width||8)/2+15
  const edge={a,b,dx,dz,len:dx*dx+dz*dz||1,r}
  for(let i=Math.floor((Math.min(a,x)-r)/tile);i<=Math.floor((Math.max(a,x)+r)/tile);i++)
   for(let j=Math.floor((Math.min(b,z)-r)/tile);j<=Math.floor((Math.max(b,z)+r)/tile);j++){
    const id=key(i,j)
    if(!cells.has(id))cells.set(id,[])
    cells.get(id).push(edge)
   }
 }
 const covers=(x,z,active=false)=>{
  const items=cells.get(key(Math.floor(x/tile),Math.floor(z/tile)))
  if(!items)return false
  for(const {a,b,dx,dz,len,r} of items){
   const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/len))
   if((x-a-dx*t)**2+(z-b-dz*t)**2<=(r-(active?0:9))**2)return true
  }
  return false
 }

 // At overlap seams the regional and detailed carriageways may differ in
 // width or centre. Align a walk target only to a close, parallel segment.
 covers.fit=c=>{
  const {x,z,nx,nz}=c
  const items=cells.get(key(Math.floor(x/tile),Math.floor(z/tile)))
  let best=3.5,match
  for(const {a,b,dx,dz,len,r} of items||[]){
   if(Math.abs(dx*nx+dz*nz)>.28*Math.sqrt(len))continue
   const t=((x-a)*dx+(z-b)*dz)/len
   if(t<-.03||t>1.03)continue
   const u=a+t*dx,v=b+t*dz,d=Math.hypot(u-x,v-z)
   if(d>=best)continue
   best=d
   match={...c,x:u,z:v,radius:Math.min(16,r-15+.84)}
  }
  return match||c
 }
 return covers
}
