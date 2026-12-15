import * as T from './game/three.module.js'
import {boxes,sign} from './workplace55.js'
import {companion} from './cast70.js?v=friends76'
export function motor(){
 const root=new T.Group(),b=boxes(root)
 for(const end of [-1,1]){
  const axle=new T.Group();axle.position.set(0,.335,end*.75)
  axle.name='axle'+end;axle.userData.radius=.335
  for(const [r,w,c] of [[.335,.16,0x171f2a],[.218,.18,0xb1b7ba],[.16,.2,0x273448],[.06,.22,0xff993d]]){
   const part=new T.Mesh(new T.CylinderGeometry(r,r,w,28),new T.MeshStandardMaterial({color:c}))
   part.rotation.z=Math.PI/2;axle.add(part)
  }
  root.add(axle)
  b(.118*end,.68,.74,.046,.72,.06,0xb6c8d4)
  b(.24*end,.52,-.48,.21,.37,.52,0x09616d)
  b(.32*end,1.06,.57,.16,.06,.09,0x23252f)
  b(.29*end,1.25,.58,.05,.31,.04,0x344359)
  b(.29*end,1.41,.58,.17,.1,.06,0x89b6ce)
 }
 b(0,.41,0,.41,.23,1.11,0x29394b)
 b(0,.63,-.21,.49,.24,1.12,0x14959a)
 b(0,.77,-.25,.46,.11,.9,0x252933)
 b(0,.81,.6,.43,.5,.23,0x0b8089)
 b(0,1.06,.58,.7,.06,.08,0x273440)
 b(0,.91,.735,.29,.17,.07,0xfff3c3)
 b(0,.7,-.8,.32,.09,.06,0xea463c)
 b.finish()
 return root
}
const clamp=t=>Math.max(0,Math.min(1,t))
export function rooms(){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(48,1,.05,120)
 const actor=companion(),sun=new T.DirectionalLight(0xffedd1,2)
 sun.position.set(3,6,5);scene.add(sun,new T.HemisphereLight(0xffffff,0xb3ced9,1.8))
 scene.background=new T.Color(0xcedfe6)
 const sets={}
 function set(id){
  const g=new T.Group(),b=boxes(g)
  sets[id]=g;scene.add(g)
  const job=id==='job'
  if(id!=='rail'){
   b(0,-.09,0,19,.18,16,job?0x9daeb4:0xc39368)
   b(0,2,-3,16,5,.16,job?0xc0d5db:0xffe6c4)
   for(let j=-7;j<=7;j++)b(j,.004,0,.012,.008,16,0x846f64)
   b(-1.64,2.4,-2.86,3.9,2.45,.12,0x58849c)
   for(let i=0;i<8;i++){
    const h=.6+Math.abs(Math.cos(i*4))*.85
    b(-3.25+i*.46,1.2+h/2,-2.78,.43,h,.06,0xa2bfcb)
   }
   for(let i=-1;i<=1;i++)b(-1.65+i*1.84,2.38,-2.65,.07,2.45,.12,0xf5f5e9)
   b(1.6,1.28,-2.43,1.74,2.56,.55,0x704e3a)
   for(let j=0;j<3;j++)for(let i=0;i<8;i++){
    const h=.34+(i+j)%3*.1
    b(.93+i*.19,.28+j*.76+h/2,-2.1,.15,h,.29,[0xdb8872,0xb0d3cc,0xf6ce78,0x518293][(i+j)%4])
   }
   sign(g,job?'SIA  ·  기획실':'우리 집',1.2,3,-2.65,1.86,.44)
   b(0,.014,.7,4,.022,2.6,job?0x497787:0xd98e64)
   if(job){
    b(-1,.85,-.85,2.6,.12,1,0xc29c6d)
    for(const s of [-2.1,.1])b(s,.4,-.85,.1,.8,.94,0x243848)
    b(-1,1.2,-1,.1,.6,.12,0x263948)
    b(-1,1.54,-1,1.47,.86,.1,0x172a43)
    for(let j=0;j<5;j++)b(-1.42+j*.21,1.28+j*.05,-.933,.13,.14+j*.1,.01,0x52d8ba)
    b(-1,.94,-.57,.88,.05,.29,0xf4eee4)
   }else{
    b(-1.8,.27,-.98,2.25,.51,2.9,0x855039)
    b(-1.8,.61,-.94,2.19,.27,2.79,0xf8f6df)
    b(-1.8,.78,-1.91,1.4,.24,.6,0xffffff)
    b(-1.8,.78,-.46,2.22,.18,1.92,0x3b999a)
   }
   b(2,.34,-.88,.6,.65,.6,0xe0b092)
   for(let j=-1;j<=1;j++)b(2+j*.17,1,-.88,.16,j===0?1.14:.84,.3,j===0?0x296448:0x559763)
  }else{
   b(0,-.14,3,100,.26,7,0xbac2ca)
   b(0,.01,1.93,100,.02,.17,0xf2bb35)
   b(0,1.7,-3,65,5,.2,0x1a2d44)
   b(0,.01,0,54,.16,3.25,0xf3f4f8)
   b(0,3,0,54,.29,3.32,0xc7d0dc)
   for(const side of [-1,1])b(side*14.1,.45,1.55,25.8,.73,.11,0x40569b)
   b(0,2.7,1.55,54,.27,.11,0x5c3a86)
   b(0,1.48,-1.55,54,2.87,.1,0xe6f1f7)
   for(let i=-9;i<=9;i++){
    b(i*2.6,1.72,-1.48,2.34,1.12,.07,0x193952)
    b(i*2.6,2.98,0,2.15,.17,.43,0xf7ffff)
    b(i*2.6,.53,-1,2.36,.26,.82,0x4753a3)
    b(i*2.6,1.02,-1.33,2.36,.82,.17,0x5e69b8)
    if(i)b(i*2.6,1.7,1.55,2.37,1.7,.1,0x21506a)
    b(i*2.6+1.3,1.6,1.55,.21,2.62,.14,0xd7e3ea)
   }
   sign(g,'GTX-A',2.6,2.54,1.68,1.8,.48)
   const door=new T.Group(),panel=boxes(door)
   panel(0,.55,1.64,1.18,1,.1,0xb6c7d8)
   panel(0,2.56,1.64,1.18,.27,.1,0xb6c7d8)
   for(const i of [-1,1])panel(i*.56,1.75,1.64,.06,1.42,.1,0xb6c7d8)
   panel(0,.45,1.71,1.15,.14,.02,0x434494)
   panel.finish()
   const glass=new T.Mesh(new T.BoxGeometry(1.1,1.4,.04),new T.MeshStandardMaterial({color:0x3a8397,opacity:.19,transparent:true}))
   glass.position.set(0,1.75,1.64);door.add(glass)
   g.userData.doors=[door,door.clone()];g.add(...g.userData.doors)
   const posts=new T.Group(),bars=boxes(posts)
   for(let i=-8;i<=8;i++){bars(i*5,1.72,-1.4,.15,1.1,.08,0x476376);bars(i*5,2,-1.38,.22,.17,.08,0xffe6b3)}
   bars.finish();g.add(posts);g.userData.posts=posts
  }
  b.finish()
 }
 return (renderer,id,t,phase)=>{
  if(!sets[id])set(id)
  for(const [key,g] of Object.entries(sets))g.visible=key===id
  const rail=id==='rail',g=sets[id]
  let z=.94,y=0,yaw=2.9
  if(rail){
   const {elapsed,moving,exit,progress}=phase
   const u=exit?1-clamp((elapsed-.5)/1.6):clamp(elapsed/1.5)
   const open=exit?clamp(elapsed*2):1-clamp((elapsed-1.5)*2)
   g.userData.doors.forEach((m,i)=>m.position.x=(i?1:-1)*(.6+open*1.14))
   g.userData.posts.position.x=-(progress*80)%5+2.5
   g.userData.posts.visible=moving
   z=3.25-u*3.2;y=.1*u;yaw=exit||u===1?Math.PI:0
  }
  const onboard=rail&&!phase.exit&&phase.elapsed>=2
  actor(scene,0,y,z,onboard?1.94:yaw,true)
  camera.aspect=renderer.domElement.clientWidth/renderer.domElement.clientHeight
  camera.position.set(rail?.83:2.3,rail?2.08:2.75,(rail?6.8:5.9)+Math.max(0,1-camera.aspect)*4)
  camera.lookAt(0,1.34,rail?1.26:0)
  if(onboard){
   camera.position.set(3.4,1.46,1.12)
   camera.lookAt(0,1.1,.02)
  }
  camera.updateProjectionMatrix()
  renderer.render(scene,camera)
 }
}
