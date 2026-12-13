import * as T from '../src/game/three.module.js'

// Triangle depth pass, shared by the ambient bake and the WebGL-free preview.
function raster(p,idx,N,depth,pixels,light,tint){
 for(let i=0;i<(idx?idx.length:p.length/3);i+=3){
  const a=3*(idx?idx[i]:i),b=3*(idx?idx[i+1]:i+1),c=3*(idx?idx[i+2]:i+2)
  const x=p[a],y=p[a+1],u=p[b],v=p[b+1],s=p[c],t=p[c+1]
  const det=(u-x)*(t-y)-(v-y)*(s-x)
  if(Math.abs(det)<1e-7)continue
  const x0=Math.max(0,Math.ceil(Math.min(x,u,s))),x1=Math.min(N-1,Math.floor(Math.max(x,u,s)))
  const y0=Math.max(0,Math.ceil(Math.min(y,v,t))),y1=Math.min(N-1,Math.floor(Math.max(y,v,t)))
  for(let j=y0;j<=y1;j++)for(let l=x0;l<=x1;l++){
   const r=((l-x)*(t-y)-(j-y)*(s-x))/det,q=((j-y)*(u-x)-(l-x)*(v-y))/det,w=1-r-q
   if(r<-.00001||q<-.00001||w<-.00001)continue
   const z=p[a+2]*w+p[b+2]*r+p[c+2]*q,h=j*N+l
   if(z<=depth[h])continue
   depth[h]=z
   if(pixels){
    const power=Math.sqrt(Math.max(0,light[a/3]*w+light[b/3]*r+light[c/3]*q))
    for(let d=0;d<3;d++)pixels[4*h+d]=tint[d]*power
    pixels[4*h+3]=255
   }
  }
 }
}

// Studio generators batch vertices in one coordinate system before joint assignment.
export function finishModel(root,opt){
 if(opt.hd===false)return root
 const k=opt.k,plants=k>=65&&k<90,ground=k>=110&&k<120
 const bounds=new T.Box3().setFromObject(root),center=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3())
 const N=144,scale=(N-6)/Math.max(.001,size.x,size.y,size.z)
 const depth=new Float32Array(N*N),origin=center.toArray()
 const parts=root.children.map(({geometry:g,material:m})=>{
  const p=g.attributes.position.array,n=g.attributes.normal.array,col=new Float32Array(p.length)
  const c=m.color.getHexString()
  if(['687886','afb9bc','83959d','a9b2b4','36434e'].includes(c)){m.metalness=.59;m.roughness=.34}
  if(['6295a5','39677d','82b7c9','49798e'].includes(c)){m.metalness=.38;m.roughness=.14}
  if(plants)m.roughness=.67
  for(let i=0;i<p.length;i+=3){
   const y=(p[i+1]-bounds.min.y)/(size.y||1)
   const warmth=plants?.12*y:0
   const f=(plants?.77+.22*y:ground?.94+.055*Math.sin(p[i]*36+p[i+2]*23):.92+.08*y)
   col[i]=f*(1+warmth);col[i+1]=f;col[i+2]=f*(1-.78*warmth)
  }
  g.setAttribute('color',new T.BufferAttribute(col,3));m.vertexColors=true
  return {p,n,col,idx:g.index.array,v:new Float32Array(p.length)}
 })
 for(let d=0;d<3;d++)for(const sign of [-1,1]){
  if(d===1&&sign<0)continue
  const a=(d+1)%3,b=(d+2)%3
  depth.fill(-Infinity)
  for(const {p,idx,v} of parts){
   for(let i=0;i<p.length;i+=3){
    v[i]=(p[i+a]-origin[a])*scale+N/2
    v[i+1]=(p[i+b]-origin[b])*scale+N/2
    v[i+2]=sign*(p[i+d]-origin[d])*scale
   }
   raster(v,idx,N,depth)
  }
  for(const {v,n,col} of parts)for(let i=0;i<v.length;i+=3){
   const normal=n[i+d]*sign
   if(normal<-.15)continue
   const h=Math.round(v[i])+N*Math.round(v[i+1]),z=v[i+2]+1.2
   const cover=(depth[h]>z)+(depth[h+1]>z)+(depth[h-1]>z)+(depth[h-N]>z)+(depth[h+N]>z)
   const f=1-cover*(.012+.021*Math.max(0,normal))*(d===1?1.3:1)
   col[i]*=f;col[i+1]*=f;col[i+2]*=.14+.86*f
  }
 }
 return root
}

// Render actual model geometry on devices without WebGL. Orthographic projection.
export function renderCPU(obj,yaw,pitch,zoom,N=640){
 obj.updateMatrixWorld(true)
 const bounds=new T.Box3().setFromObject(obj),center=bounds.getCenter(new T.Vector3())
 const turn=new T.Matrix4().makeRotationX(pitch).multiply(new T.Matrix4().makeRotationY(-yaw))
 turn.multiply(new T.Matrix4().makeTranslation(-center.x,-center.y,-center.z))
 const scale=.84*N*zoom/bounds.getSize(new T.Vector3()).length()
 const depth=new Float32Array(N*N).fill(-Infinity),pixels=new Uint8ClampedArray(N*N*4)
 const vec=new T.Vector3()
 obj.traverse(o=>{
  if(!o.isMesh)return
  const m=o.material,g=o.geometry,{position:p,normal:n,color}=g.attributes
  const matrix=turn.clone().multiply(o.matrixWorld),norm=new T.Matrix3().getNormalMatrix(matrix)
  const v=new Float32Array(p.count*3),light=new Float32Array(p.count)
  for(let i=0;i<p.count;i++){
   vec.fromBufferAttribute(p,i).applyMatrix4(matrix)
   v[3*i]=N*.5+vec.x*scale;v[3*i+1]=N*.51-vec.y*scale;v[3*i+2]=vec.z
   if(n)vec.fromBufferAttribute(n,i).applyNormalMatrix(norm)
   else vec.set(0,1,0)
   if(vec.z<0&&m.side===T.DoubleSide)vec.negate()
   const lum=.49+.65*Math.max(0,-.47*vec.x+.74*vec.y+.48*vec.z)+.16*vec.y
   light[i]=lum*(color?color.getY(i):1)
  }
  const tint=m.color.clone().convertLinearToSRGB().toArray().map(x=>255*x)
  raster(v,g.index?.array,N,depth,pixels,light,tint)
 })
 return pixels
}
