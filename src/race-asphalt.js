import * as T from './game/three.module.js'
import {canvasMap,noise} from './race-light.js'

// A repeating 16 x 32 metre slab with aggregate, broad patches, tyre wear,
// sealed seams, enamel lines and drop marks. UVs stay fixed in course metres.
export function asphalt(mode){
 const snow=mode==='snow',wet=mode==='rain'
 const map=canvasMap(768,1536,(g,w,h)=>{
  let seed=497
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const img=g.createImageData(w,h),data=img.data
  const layer=[8,20,48,128].map(n=>Float32Array.from({length:n*n*2},()=>rnd()-.5))
  for(let y=0,o=0;y<h;y++)for(let x=0;x<w;x++){
   const dx=x/w,dy=y/h
   let v=snow?207:wet?68:114
   for(let k=0;k<4;k++){
    const a=layer[k],n=Math.sqrt(a.length/2),u=n*dx,b=n*dy*2,i=u|0,j=b|0
    const f=u-i,t=b-j,l=j*n+i,r=j*n+(i+1)%n
    v+=((a[l]*(1-f)+a[r]*f)*(1-t)+(a[(l+n)%a.length]*(1-f)+a[(r+n)%a.length]*f)*t)*(k===0?21:13)
   }
   const offset=(dx-.5)*16
   const tracks=Math.cos(Math.PI*offset/1.84)**8
   v+=((rnd()+rnd()+rnd())-1.5)*29+(rnd()>.985?30:0)
   v-=tracks*(snow?38:9)+15*Math.max(0,Math.abs(offset)-6)
   data[o++]=v+(snow?-8:3);data[o++]=v;data[o++]=v+(snow?4:-3);data[o++]=255
  }
  g.putImageData(img,0,0)
  for(let j=0;j<16;j++){
   let x=rnd()*w,y=rnd()*h
   g.beginPath();g.moveTo(x,y)
   for(let k=0;k<22;k++)g.lineTo(x+=(rnd()-.51)*17,y+=rnd()*8)
   g.strokeStyle='rgba(29,28,26,.38)';g.lineWidth=1.15;g.stroke()
  }
  for(const x of [-7.27,-6.85,6.85,7.27,-5.52,5.52,-1.84,1.84]){
   g.fillStyle=Math.abs(x)===7.27?'#413f3c':Math.abs(x)===6.85?'#f0b943':'#eeeae1'
   for(let j=0;j<4;j++)g.fillRect(w/2+x*48-3,h/4*j,6,Math.abs(x)===1.84?159:h/4)
  }
  g.fillStyle='#e9ac35'
  for(const x of [-.115,.115])g.fillRect(w/2+x*48-3,0,6,h)
  for(let j=0;j<28000;j++){
   g.fillStyle=rnd()>.5?'#f4f2e405':'#15171a24'
   g.fillRect(rnd()*w,rnd()*h,1+rnd()*2,1+rnd()*3)
  }
 })
 map.wrapT=T.RepeatWrapping;map.anisotropy=8
 return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.022,roughness:wet?.23:snow?.89:.82,metalness:wet?.19:.02,envMapIntensity:wet?.95:.23})
}

export function pavement(){
 const map=canvasMap(512,512,(g,w,h)=>{
  g.fillStyle='#575759';g.fillRect(0,0,w,h)
  for(let j=0;j<16;j++)for(let i=-1;i<8;i++){
   const v=130+noise(i*15-j*87)*48
   g.fillStyle='rgb('+v+','+(v-2)+','+(v-6)+')'
   const x=i*64+(j%2)*32
   g.fillRect(x,j*32,63,31)
   g.fillStyle='#fff4';g.fillRect(x,j*32,62,1)
  }
  for(let i=0;i<25000;i++){
   g.fillStyle=i%2?'#fff1':'#0001'
   g.fillRect(noise(i)*w,noise(-i)*h,2,2)
  }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping
 return new T.MeshLambertMaterial({map})
}

// Independent ribbons allow the curb, gutter, shoulder and pavement to share
// the centreline on a pitch transition. No coplanar decals or per-frame meshes.
export function ribbon(scene,mat,left,right,y1=0,y2=y1,repeat=4,scale=1){
 const n=181,g=new T.BufferGeometry(),pos=new T.Float32BufferAttribute(new Float32Array(n*6),3),uv=new T.Float32BufferAttribute(new Float32Array(n*4),2)
 const triangles=[]
 for(let i=0;i<n-1;i++){
  const j=i*2;triangles.push(j,j+1,j+2,j+2,j+1,j+3)
 }
 g.setAttribute('position',pos);g.setAttribute('uv',uv);g.setIndex(triangles)
 const mesh=new T.Mesh(g,mat);mesh.receiveShadow=true;mesh.frustumCulled=false;scene.add(mesh)
 return (base,point)=>{
  for(let i=0;i<n;i++){
   const s=base-36+i*2,p=point(s,left),q=point(s,right)
   pos.setXYZ(i*2,p.x,p.y+y1,p.z);pos.setXYZ(i*2+1,q.x,q.y+y2,q.z)
   uv.setXY(i*2,0,s/repeat);uv.setXY(i*2+1,scale,s/repeat)
  }
  pos.needsUpdate=uv.needsUpdate=true;g.computeVertexNormals()
 }
}
