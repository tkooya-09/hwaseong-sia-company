// Shared surface patterns keep draw calls independent of the number of houses.
export function masonry(T,renderer){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=512
 const g=canvas.getContext('2d')
 g.fillStyle='#c5c4be';g.fillRect(0,0,512,512)
 let seed=153
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 for(let j=0;j<32;j++)for(let i=-1;i<12;i++){
  const x=(i+.5*(j%2))*512/12,y=16*j,v=220+Math.floor(35*rnd())
  g.fillStyle='rgb('+v+','+v+','+(v-2)+')';g.fillRect(x,y,41,14.5)
  g.fillStyle='#ffffff54';g.fillRect(x,y,41,1)
  g.fillStyle='#35211930';g.fillRect(x,y+13,41,1.6)
  for(let k=0;k<18;k++)g.fillRect(x+rnd()*39,y+rnd()*13,rnd()*2,.66)
 }
 const t=new T.CanvasTexture(canvas)
 t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping
 t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
 return t
}

// Avoid projecting mechanical rooms over recessed corners or open courtyards.
export function roofFits(center,axis,halfWidth,halfDepth,ring,holes=[]){
 const [u,v]=axis,[x,z]=center
 function inside(loop){
  let odd=false
  for(let i=0,j=loop.length-1;i<loop.length;j=i++){
   const [a,b]=loop[i],[p,q]=loop[j]
   if((b>z)!==(q>z)&&x<a+(p-a)*(z-b)/(q-b))odd=!odd
  }
  return odd
 }
 if(!inside(ring)||holes.some(inside))return false
 for(const loop of [ring,...holes]){
  for(let i=0;i<loop.length;i++){
   const [a,b]=loop[i],[p,q]=loop[(i+1)%loop.length]
   const X=a-x,Z=b-z,dx=p-a,dz=q-b
   // Segment vs oriented rectangle using the two box axes and segment normal.
   const A=X*u+Z*v,B=Z*u-X*v,D=dx*u+dz*v,E=dz*u-dx*v
   if(Math.abs(A+D*.5)>halfWidth+Math.abs(D*.5))continue
   if(Math.abs(B+E*.5)>halfDepth+Math.abs(E*.5))continue
   if(Math.abs(A*E-B*D)<=halfWidth*Math.abs(E)+halfDepth*Math.abs(D))return false
  }
 }
 return true
}

// Opaque returns give a shallow casing to name boards viewed at a grazing angle.
export function signCase(at,w,h,nx,nz,emit){
 const depth=Math.min(.135,h*.13)
 const back=(s,t)=>{const [x,y,z]=at(s,t);return [x-depth*nx,y,z-depth*nz]}
 for(const s of [-w,w])emit('#36434b',back(s,0),at(s,0),at(s,h),back(s,h))
 for(const t of [0,h])emit(t?'#c2ced1':'#26363e',at(-w,t),at(w,t),back(w,t),back(-w,t))
}
