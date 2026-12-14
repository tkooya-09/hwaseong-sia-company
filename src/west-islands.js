import {bay} from './coast-map.js'
import * as T from './game/three.module.js'
import {islets} from './islet-data.js'
import {inst} from './harbors.js?v=voyage6'
const decode=(t,Type)=>new Type(Uint8Array.from(atob(t),c=>c.charCodeAt(0)).buffer)
export function islandDetails(parent){
 const areas=[],nightParts=[]
 const time={value:0}
 function beacon(root,x,y,z,r){
  const core=new T.Mesh(new T.SphereGeometry(r,10,7),new T.MeshBasicMaterial({color:0xfff0ab}))
  core.position.set(x,y,z);root.add(core)
  const glow=new T.Sprite(new T.SpriteMaterial({map:halo,blending:T.AdditiveBlending,transparent:true,depthWrite:false,color:0xffca78}))
  glow.position.copy(core.position);glow.scale.setScalar(r*13);root.add(glow)
  nightParts.push([core,glow])
 }
 const pixels=new Uint8Array(64*64*4)
 for(let i=0;i<4096;i++){
  const r=Math.hypot(i%64-31.5,Math.floor(i/64)-31.5)/32
  pixels.set([255,255,255,Math.round(255*Math.pow(Math.max(0,1-r),3))],i*4)
 }
 const halo=new T.DataTexture(pixels,64,64);halo.needsUpdate=true

 let seed=28973
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function cluster(x,z){
  const root=new T.Group();parent.add(root)
  const brick=inst(root),cone=inst(root,new T.ConeGeometry(.5,1,8)),round=inst(root,new T.CylinderGeometry(.45,.5,1,12)),rock=inst(root,new T.DodecahedronGeometry(.5))
  const parts=[brick,cone,round,rock]
  const B=brick.add,C=cone.add,R=round.add,D=rock.add
  areas.push({x,z,root})
  function pine(x,y,z,h){
   R(0x634b35,x,y+h*.28,z,h*.067,h*.57,h*.067)
   if(rand()<.61){
    const shade=[0x466843,0x5e824c,0x37583e,0x587847,0x708948][Math.floor(rand()*5)]
    D(shade,x,y+h*.63,z,h*.86,h*.8,h*.89,rand()*4)
    D(shade,x+h*.18,y+h*.83,z-h*.12,h*.61,h*.55,h*.56,rand()*5)
    return
   }
   const c=[0x345e42,0x507144,0x375d42,0x254e40,0x6c844c][Math.floor(rand()*5)]
   C(c,x,y+h*.55,z,h*.65,h*.66,h*.57,rand()*6)
   C(c,x,y+h*.84,z,h*.43,h*.58,h*.44,rand()*6)
  }
  function cabin(x,y,z,w,d,a){
   const box=(c,u,v,h,W,H,L,p=0)=>B(c,x+u*Math.cos(a)+v*Math.sin(a),y+h,z+v*Math.cos(a)-u*Math.sin(a),W,H,L,a,0,p)
   box(0xede5cc,0,0,1.83,w,3.76,d)
   const col=[0x35627b,0xba654c,0x487f77,0xa35539][Math.floor(rand()*4)]
   for(const k of [-1,1]){
    box(col,0,k*d*.25,4.18,w+.84,.24,d*.59,k*.3)
    box(0x365262,0,k*(d/2+.05),1.96,w*.71,1.45,.12)
    for(let j=-1;j<=1;j++)box(0xf1e1cb,j*w*.18,k*(d/2+.15),1.93,.14,1.53,.13)
    box(0x9c856c,k*w*.5,0,.31,.08,.7,d)
   }
  }
  function walk(x,z,u,v,w,y){
   const n=Math.ceil(Math.hypot(u-x,v-z)/4),a=Math.atan2(u-x,v-z),l=Math.hypot(u-x,v-z)/n
   for(let i=0;i<n;i++){
    const X=x+(u-x)*(i+.5)/n,Z=z+(v-z)*(i+.5)/n
    B(i%2?0x987554:0xac8560,X,y,Z,w,.32,l+.05,a)
    for(const s of [-1,1]){
     const q=X+s*Math.cos(a)*(w/2-.11),p=Z-s*Math.sin(a)*(w/2-.11)
     R(0x42525b,q,(y+1)/2,p,.18,y+1.38,.18)
     for(const h of [.54,1.1])B(0xe0d2b9,q,y+h,p,.1,.095,l+.1,a)
     if(i%3===0){R(0x364958,q,y/2,p,.61,y,.61);R(0xffd792,q,y+1.29,p,.25,.31,.25)}
    }
   }
  }
  return {B,C,D,R,cabin,pine,walk,root,finish(){for(const p of parts)p.build()}}
 }
 for(const [id,x,z,xyz,idx] of islets){
  const {root,pine,D,R,B,C,cabin,walk,finish}=cluster(x,z)
  const v=decode(xyz,Int16Array),positions=[],colors=[]
  for(let i=0;i<v.length;i+=3){
   const X=x+v[i]/10,Y=v[i+1]/10,Z=z+v[i+2]/10
   positions.push(X,Y+.11,Z)
   const color=new T.Color(Y<1?0xb6a483:Y<4?0x98855f:Y<10?0x7f9256:0x496a44).multiplyScalar(.85+rand()*.27)
   colors.push(color.r,color.g,color.b)
   if(Y>4&&rand()<.68)pine(X+(rand()-.5)*6,Y-.45,Z+(rand()-.5)*6,4+rand()*8)
   if(Y<.6)D(id===18?0x91533e:0x817a6d,X,.43,Z,4+rand()*8,1+rand()*4,4+rand()*5,rand()*4,.17,.12)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setIndex(new T.BufferAttribute(decode(idx,Uint16Array),1))
  g.computeVertexNormals()
  root.add(new T.Mesh(g,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})))
  if(id===18){
   for(let i=0;i<100;i++){
    const t=i/99,X=-49758+121*t,Z=9527+t*48+Math.sin(i*3.32)*9
    const h=6+Math.pow(Math.sin(t*7.5),2)*19+rand()*9
    D([0x873f2c,0xb5623d,0x94472e,0x6c453b][i%4],X,h*.4,Z,8+rand()*9,h,10+rand()*6,.51,.29,.11)
   }
   const X=-49404,Z=10171
   R(0xe5e5d9,X,91,Z,6,15,6);R(0x414f57,X,98,Z,7,.7,7)
   R(0xfdf0bd,X,99.8,Z,3.73,3,3.73);C(0xb44e32,X,102,Z,5.65,2.52,5.65)
   beacon(root,X,99.7,Z,2.26)
   B(0xf7f1da,X+6,86,Z,9,4.6,8)
  }
  if(id===21){
   for(let j=0;j<2;j++)for(let i=0;i<7;i++){
    const X=-47643-12*i,Z=15401+j*17
    B(0x9e947f,X,1.7,Z,12.2,3.45,17)
    cabin(X,3.4,Z,8.1,6.6,.19)
   }
   walk(-47622,15410,-47527,15455,6.8,2.6)
   for(let j=0;j<9;j++){
    const x=-47613+j*10,z=15414+j*4.73
    R(0x4a5359,x,3.83,z,.15,3.5,.15);beacon(root,x,5.65,z,.27)
   }
   for(let i=0;i<12;i++)pine(-47639-i*8,1,15433,4+rand()*4)
  }
  finish()
 }
 {
  const {root,walk,cabin,B,R,finish}=cluster(-37200,9450)
  walk(-37197,9398,-37199,9499,5,2.1)
  walk(-37199,9499,-37236,9513,4.6,2.1)
  walk(-37199,9499,-37162,9513,4.6,2.1)
  for(const z of [9426,9464]){
   B(0x6b4330,-37198,z===9426?5.3:5.2,z,7,.47,6)
   for(const i of [-1,1])for(const j of [-1,1])B(0x795634,-37198+i*2,3.71,z+j*2.3,.21,3.14,.21)
  }
  for(let j=0;j<7;j++){
   const z=9411+j*13
   R(0x42636a,-37196.8,3.4,z,.17,3.66,.17);beacon(root,-37196.8,5.27,z,.25)
  }
  for(let i=0;i<22;i++)R(0x343e47,-37235+i*3.32,1.2,9516-Math.sin(i/21*Math.PI)*14,.62,2.32,.62)
  finish()
 }
 {
  const {root,walk,B,R,D,cabin,pine,finish}=cluster(-37030,6530)
  const g=new T.PlaneGeometry(384,275,64,48);g.rotateX(-Math.PI/2)
  const p=g.attributes.position,c=[]
  for(let i=0;i<p.count;i++){
   const u=p.getX(i),v=p.getZ(i),r=(u/192)**2+(v/138)**2
   const water=Math.sin(u*.07+Math.sin(v*.056)*1.58)+.32*Math.sin(v*.14+u*.04)
   p.setY(i,Math.max(-1,1-r)*.48-.05+water*.145)
   c.push(...new T.Color(water<-.6?0x698a8b:0x9c856d).multiplyScalar(.82+rand()*.28).toArray())
  }
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals()
  const tidal=new T.MeshLambertMaterial({vertexColors:true})
  tidal.onBeforeCompile=s=>{
   s.uniforms.beachTime=time
   s.vertexShader='varying vec2 sandPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n sandPos=position.xz;')
   s.fragmentShader='uniform float beachTime;varying vec2 sandPos;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float groove=sin(sandPos.x*.48+3.*sin(sandPos.y*.11)+sin(.27*sandPos.x));
    float rip=sin(sandPos.x*3.1+sandPos.y*1.3+groove*3.);
    float wet=smoothstep(.66,.92,groove+.06*rip);
    diffuseColor.rgb=mix(diffuseColor.rgb*(.95+.075*rip),vec3(.13,.26,.29)+.03*sin(beachTime+sandPos.y*3.),wet*.71);`)
  }
  const mud=new T.Mesh(g,tidal);mud.position.set(-37107,.01,6492);root.add(mud)
  for(let i=0;i<125;i++){
   const x=-37240+rand()*221,z=6410+rand()*160
   if(Math.abs(z-6488)<5)continue
   D([0x80705e,0x58554b,0x9d8b6d][i%3],x,.28,z,.4+rand()*2,.38+rand()*.56,.9+rand()*1.2,rand()*5)
  }
  walk(-36932,6477,-37120,6540,3.6,1.8)
  for(let i=0;i<8;i++){
   const x=-37066-i*5,z=6557+i*1.8
   D([0xfbb339,0xdd6848,0x247d80][i%3],x,.72,z,1.18,.56,4.82,-.44)
   D(0x34404b,x,.93,z,.76,.26,1.61,-.44)
  }
  for(let j=0;j<3;j++)for(let i=0;i<15;i++){
   const x=-37172+i*8,z=6445+j*12
   R(0x70533a,x,.87,z,.17,2.8,.17);B(0xd5bb87,x+4,1.51,z,8,.054,.054);D(j%2?0xed7645:0xf4ede2,x,1.55,z,.5,.48,.5)
  }
  for(let i=0;i<7;i++){cabin(-36936,0,6413+i*13,10,8,-.26);pine(-36929,0,6419+i*13,8)}
  finish()
 }
 const rim=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0xc7e6d8,transparent:true,opacity:.49,depthWrite:false}),1400)
 const obj=new T.Object3D()
 let n=0
 for(const [index] of islets){
  const ring=bay.sea[index]
  for(let i=0;i<ring.length;i++){
   const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length],l=Math.hypot(u-x,v-z)
   if(!l)continue
   for(let k=0;k<l;k+=10){
    const f=(k+Math.min(5,(l-k)*.5))/l,side=2+rand()*2
    const X=x+(u-x)*f,Z=z+(v-z)*f
    if(n>=1400)break
    obj.position.set(X+(v-z)*side/l,.18,Z-(u-x)*side/l)
    obj.scale.set(.54+rand()*.72,Math.min(9,l-k),1);obj.rotation.set(-Math.PI/2,Math.atan2(u-x,v-z),0,'YXZ');obj.updateMatrix()
    rim.setMatrixAt(n++,obj.matrix)
   }
  }
 }
 rim.count=n;parent.add(rim)
 return (x,z)=>{
  time.value=performance.now()*.001
  const night=parent.parent?.backgroundIntensity<.5
  for(const [core,glow] of nightParts){core.visible=glow.visible=night}
  rim.visible=x< -44300;rim.material.opacity=.41+.15*Math.sin(time.value*1.3)
  for(const a of areas)a.root.visible=Math.hypot(x-a.x,z-a.z)<3450
 }
}
