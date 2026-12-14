import * as T from './game/three.module.js'
import {bay} from './coast-map.js'
const path=r=>r.map(([x,z])=>new T.Vector2(x,-z))
export function shape([outer,...holes]){
 const s=new T.Shape(path(outer))
 s.holes=holes.map(h=>new T.Path(path(h)))
 return new T.ShapeGeometry(s)
}
export const inst=(parent,geo=new T.BoxGeometry())=>{
 const parts=[],o=new T.Object3D()
 return {
  add(c,x,y,z,w,h,d,yaw=0,roll=0,pitch=0){
   o.position.set(x,y,z);o.rotation.set(pitch,yaw,roll,'YXZ');o.scale.set(w,h,d);o.updateMatrix()
   parts.push([o.matrix.clone(),new T.Color(c)])
  },
  build(){
   const mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.76,flatShading:true}),parts.length)
   parts.forEach(([a,b],i)=>{mesh.setMatrixAt(i,a);mesh.setColorAt(i,b)})
   mesh.receiveShadow=true;parent.add(mesh);return mesh
  }
 }
}
function fishingFleet(root){
 const parts=inst(root),boxes=parts.add,boats=[]
 const hullGeo=new T.CylinderGeometry(1,.71,1,10)
 const pos=hullGeo.attributes.position
 for(let i=0;i<pos.count;i++){
  const z=pos.getZ(i)
  pos.setXYZ(i,pos.getX(i)*(1-.21*z),pos.getY(i)+.31*Math.max(0,z)**3,z)
 }
 hullGeo.computeVertexNormals()
 const hull=inst(root,hullGeo)
 for(const [i,[x,z,angle]] of bay.boats.entries()){
  const scale=.75+(i%5)*.085
  const c=[0x215d78,0x137c77,0x933c32,0x244a68][i%4]
  boats.push(i)
  const col=0xfaf4df
  const B=(color,u,y,v,w,h,d)=>boxes(color,x+(u*Math.cos(angle)+v*Math.sin(angle))*scale,y*scale,z+(v*Math.cos(angle)-u*Math.sin(angle))*scale,w*scale,h*scale,d*scale,angle)
  hull.add(c,x,.46*scale,z,1.85*scale,1.52*scale,6*scale,angle)
  hull.add(col,x,1.16*scale,z,1.86*scale,.21*scale,6.04*scale,angle)
  B(col,0,2.14,.68,2.5,1.9,2.79)
  B(c,0,3.17,.68,2.87,.18,3.07)
  B(0x294052,0,2.58,2.1,2.15,.73,.08)
  B(col,0,2.58,2.17,.09,.73,.1)
  B(0x313e47,0,4.62,.32,.095,3.03,.095)
  B(0xd2e2dd,0,5.12,.32,1.82,.1,.13)
  B(0xe3883b,.41,5.84,.32,.84,.41,.06)
  B(0x407f8b,0,1.48,-2.6,2.28,.55,1.91)
  for(const side of [-1,1]){
   B(0x284557,side*1.26,2.6,.74,.06,.67,1.83)
   B(col,side*1.28,2.6,.78,.08,.72,.1)
   B(col,side*1.54,1.73,-.7,.07,.08,4.7)
   for(let j=-3;j<=2;j+=2)B(0x1d3040,side*1.64,1.02,j,.26,.71,.46)
   B(0xee8438,side*1.33,1.96,-.34,.12,.61,.52)
   B(0x8996a1,side*1.18,2.62,-3.39,.1,2.79,.12)
  }
  B(0x87969f,0,3.96,-3.39,2.6,.12,.13)
 }
 const hulls=hull.build(),cabins=parts.build()
 const orig=[hulls,cabins].map(m=>m.instanceMatrix.array.slice())
 return t=>{
  for(const [k,mesh] of [hulls,cabins].entries()){
   const n=mesh.count/boats.length
   for(let i=0;i<mesh.count;i++)mesh.instanceMatrix.array[i*16+13]=orig[k][i*16+13]+.07*Math.sin(t*1.4+Math.floor(i/n)*3.1)
   mesh.instanceMatrix.needsUpdate=true
  }
 }
}
function cableway(root,add){
 const lines=[],points=bay.cable,heights=[13,38,49,52,44,35,14],cars=[]
 const point=(v,s)=>{
  const q=Math.min(points.length-1.00001,v),i=Math.floor(q),t=q-i,[x,z]=points[i],[u,b]=points[i+1]
  return new T.Vector3(x+(u-x)*t+s*1.65,heights[i]*(1-t)+heights[i+1]*t-18*t*(1-t),z+(b-z)*t+s*2.73)
 }
 for(let j=1;j<points.length-1;j++){
  const [x,z]=points[j],h=heights[j]
  add(0x486677,x,h/2,z,2.25,h,2.25)
  add(0xced9d5,x,2,z,5,4,5)
  add(0x496176,x,h-.48,z,9.4,.9,1.53,-1.03)
  for(let i=5;i<h;i+=6)add(0xdadfdb,x,i,z,2.36,.24,2.36)
 }
 for(const s of [-1,1]){
  for(let i=0;i<120;i++)lines.push(point(i/20,s),point((i+1)/20,s))
  for(let i=0;i<12;i++){
   const cabin=new T.Group(),build=inst(cabin),B=build.add
   B(0x223b47,0,-.82,0,.14,1.64,.14)
   B(0x24495a,0,-2.43,0,2.35,1.8,2.31)
   B(0xf1ebdd,0,-1.6,0,2.58,.2,2.49)
   B(i%2?0xd7543d:0x159693,0,-3.25,0,2.47,.62,2.41)
   for(const a of [-1,1])for(const b of [-1,1])B(0xbdd7da,a*1.16,-2.3,b*1.14,.08,1.35,.08)
   build.build();root.add(cabin);cabin.rotation.y=-1.03;cars.push([cabin,s,i])
  }
 }
 root.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(lines),new T.LineBasicMaterial({color:0x243b4a})))
 return t=>{
  const progress=root.parent?.userData.liftTrip
  for(const [cab,s,i] of cars){
   const coupled=progress!=null&&s===1
   cab.visible=!(coupled&&i===0)
   cab.position.copy(point(((i*.5+(coupled?progress*6:s*t*.012))%6+6)%6,s))
  }
 }
}
export function marine(root){
 const concrete=inst(root),add=concrete.add,columns=inst(root,new T.CylinderGeometry(.48,.5,1,18))
 function surface(p,y,mat){
  const mesh=new T.Mesh(shape(p),mat)
  mesh.rotation.x=-Math.PI/2;mesh.position.y=y;mesh.receiveShadow=true;root.add(mesh)
 }
 const mud=new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide})
 mud.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 mudXZ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n mudXZ=position.xy;')
  s.fragmentShader='varying vec2 mudXZ;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float r=mudXZ.x*.054+sin(mudXZ.y*.101)+.46*sin(mudXZ.x*.18+mudXZ.y*.15);
  float bands=smoothstep(.59,.92,sin(r+sin(3.*r)*.13));
  float fine=sin(mudXZ.y*1.7+sin(mudXZ.x*.41)*2.);
  float wet=.14*sin(mudXZ.y*.89+sin(mudXZ.x*1.17))+.24*fine+bands*.76;
  wet+=.4*pow(max(0.,cos(mudXZ.x*.29+sin(mudXZ.y*.24)*1.8)),6.);
  diffuseColor.rgb*=mix(vec3(.29,.215,.145),vec3(.13,.25,.29),clamp(wet,0.,1.));`)
 }
 for(const p of bay.mud)surface(p,.072,mud)
 const sand=new T.MeshLambertMaterial({color:0xe1c58d,side:T.DoubleSide})
 for(const r of bay.sand)surface([r],.076,sand)
 const paving=new T.MeshLambertMaterial({color:0xabb0aa,side:T.DoubleSide})
 for(const [kind,r] of bay.harbor){
  const wall=kind==='breakwater',closed=r.length>3&&String(r[0])===String(r.at(-1))
  const floating=kind==='pier'&&Math.hypot(r[0][0]+39420,r[0][1]-1350)<170
  if(closed)surface([r],floating?.64:.087,paving)
  for(let i=1;i<r.length;i++){
   const [x,z]=r[i-1],[u,v]=r[i],L=Math.hypot(u-x,v-z)
   if(L<.4)continue
   const a=Math.atan2(u-x,v-z)
   add(wall?0x79858b:0x9c9c92,(x+u)/2,wall?.59:.038,(z+v)/2,wall?2.8:closed?.7:2.36,wall?1.21:floating?1.16:.11,L+.14,a)
   if(wall)add(0xdcdad0,(x+u)/2,1.21,(z+v)/2,2.9,.19,L+.16,a)
   for(let j=4;j<L;j+=wall?7:14){
    const X=x+j*(u-x)/L,Z=z+j*(v-z)/L
    if(wall)add(0x7c8890,X+Math.cos(a)*1.7,.47,Z-Math.sin(a)*1.7,1.7,1.4,2.56,a+j,.45,.39)
    else columns.add(0x31414a,X,floating?.98:.31,Z,.42,.53,.42)
   }
  }
 }
 // The narrow lighthouse access pier is land in the coastline polygon.
 surface([[[-42128.8,2356.1],[-42099.4,2314.3],[-42083.9,2271.3],[-42071.3,2274.3],[-42069.4,2278.3],[-42095.5,2359.5]]],.09,paving)
 for(const [x,z,u,v] of [[-42095.5,2359.5,-42069.4,2278.3],[-42099.4,2314.3,-42083.9,2271.3],[-42083.9,2271.3,-42071.3,2274.3]]){
  const len=Math.hypot(u-x,v-z),a=Math.atan2(u-x,v-z)
  add(0x6a7478,(x+u)/2,.36,(z+v)/2,1.48,.94,len+.2,a)
  add(0xe1dfcd,(x+u)/2,.86,(z+v)/2,1.52,.17,len+.25,a)
  for(let i=0;i<len;i+=2.05){
   const b=x+(u-x)*i/len,c=z+(v-z)*i/len,s=x< -42099?-1:1
   add(0x869196,b+Math.cos(a)*s*1.22,.31,c-Math.sin(a)*s*1.22,1.9,1.36,1.88,a+i,.54,.64)
   add(0x536271,b,1.32,c,.08,.8,.08)
  }
  add(0x40535a,(x+u)/2,1.7,(z+v)/2,.11,.085,len,a)
 }
 for(const [i,[x,z]] of bay.lights.entries()){
  const red=i?0xf8f2db:0xd73927
  for(const [c,y,w,h] of [[0x89949c,.49,6,1],[red,5.7,3.2,9.6],[0xeae4ce,10.5,4.23,.4],[red,11,3.76,.61],[0xffe6af,12,2.13,1.59],[red,13,2.63,.5],[red,13.51,1.53,.6],[0x434d59,14.34,.11,1.28]])columns.add(c,x,y,z,w,h,w)
  for(let j=0;j<16;j++)columns.add(0x3d5058,x+1.91*Math.cos(j*Math.PI/8),11.09,z+1.91*Math.sin(j*Math.PI/8),.066,.92,.066)
  for(let j=0;j<3;j++)add(0x2a4250,x,2+j*2.7,z+1.58,.69,1,.09)
 }
 // Weathered rock skirts and isolated tide pools around the sea stacks.
 const rocks=inst(root,new T.DodecahedronGeometry(.5,0))
 for(let i=0;i<116;i++){
  const a=i*2.4,r=3+Math.sqrt(i)*2.95
  rocks.add([0x95725b,0x685b51,0x998471,0x816b52][i%4],-42441+Math.cos(a)*r,.12,4852+Math.sin(a)*r,4+i%8,1.2+i%4,5+i%7,a,.17,.14)
 }
 rocks.build()
 // Floating fingers run beside the mooring rows, clear of the hulls.
 for(const [x,z,len] of [[-41680,2537,136],[-41683,2495,74],[-39417,1360,72]]){
  add(0x546270,x,.32,z,len,.59,2.25)
  add(0xb69a76,x,.64,z,len,.13,2.12)
  for(let j=2;j<len;j+=6){
   add(0x7a6652,x-len/2+j,.72,z,.12,.05,2.1)
   columns.add(0xd9dfdc,x-len/2+j,.94,z+.9,.25,.57,.25)
  }
 }
 const sail=fishingFleet(root),lift=cableway(root,add)
 concrete.build();columns.build()
 return (x,z,t)=>{sail(t);if(Math.abs(x+40500)<4100&&Math.abs(z-2300)<3600)lift(t)}
}
