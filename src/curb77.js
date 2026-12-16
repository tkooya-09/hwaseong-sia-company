// Sample the rendered curb, including rounded sections. Junction openings
// remain free. Only nearby runs enter the per-step collision check.
export function collectCurbs(paths,x,z,out){
 for(const path of paths||[]){
  const {a,b,length,depth,side}=path
  const dx=x-path.x,dz=z-path.z,along=a*dx+b*dz
  if(Math.abs(along)>length/2+22||Math.abs(a*dz-b*dx)>22)continue
  const lo=Math.max(-length/2,along-20),hi=Math.min(length/2,along+20)
  const point=t=>{const {x,z}=path.at(t,.26-depth*.61);return [x,z]}
  let [u,v]=point(lo)
  for(let t=lo;t<hi;){
   t=Math.min(hi,t+2)
   const [r,s]=point(t),d=Math.hypot(r-u,s-v)
   if(d>.01)out.push({u,v,a:(r-u)/d,b:(s-v)/d,d,side})
   u=r;v=s
  }
 }
}
// Remove only the inward component, retaining motion along the kerb.
export function guideStep(curbs,p,x,z){
 if(Math.abs(p.rise)>.25)return {x,z}
 for(const {u,v,a,b,d,side} of curbs){
  const t=(x-u)*a+(z-v)*b
  if(t<-.12||t>d+.12)continue
  const nx=-b*side,nz=a*side
  const old=(p.x-u)*nx+(p.z-v)*nz,next=(x-u)*nx+(z-v)*nz
  if(old<-.22||next>=0||next>=old)continue
  if(p.parked&&Math.hypot(x-p.px,z-p.pz)<6&&Math.hypot(x-p.px,z-p.pz)<Math.hypot(p.x-p.px,p.z-p.pz))continue
  const correction=Math.min(0,old)-next
  x+=correction*nx;z+=correction*nz
 }
 return {x,z}
}
// In a streamed district the detailed mesh may arrive after the walker.
export function regionalCurbs(index,x,z,out){
 if(!index||out.length)return
 const {tile,cells,key,points}=index,seen=new Set()
 for(let i=Math.floor((x-32)/tile);i<=Math.floor((x+32)/tile);i++)
 for(let j=Math.floor((z-32)/tile);j<=Math.floor((z+32)/tile);j++){
  for(const e of cells.get(key(i,j))||[]){
   if(seen.has(e)||e.level)continue
   seen.add(e)
   const [u,v]=points[e.a],[r,s]=points[e.b],len=Math.hypot(r-u,s-v)
   const half=(e.width||8)/2,trim=half+1
   if(len<2*trim+1)continue
   const a=(r-u)/len,b=(s-v)/len,t=(x-u)*a+(z-v)*b
   if(t< -15||t>len+15||Math.abs((z-v)*a-(x-u)*b)>half+15)continue
   for(const side of [-1,1]){
    const w=side*(half+.26)
    out.push({u:u+trim*a-w*b,v:v+trim*b+w*a,a,b,d:len-2*trim,side})
   }
  }
 }
}
