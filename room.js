import {visitorLayer} from './room-visitors.js'
import * as T from './src/game/three.module.js'
export function setup(canvas,visit){
 const renderer=new T.WebGLRenderer({canvas,antialias:true}),scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.1,80)
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 scene.background=new T.Color(0xfff2be)
 scene.add(new T.HemisphereLight(0xfffaff,0xffead2,2))
 const sun=new T.DirectionalLight(0xfff6e0,1.7);sun.position.set(-3,7,5);scene.add(sun)
 function shape(geo,color,x,y,z){
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.8}))
  mesh.position.set(x,y,z);scene.add(mesh);return mesh
 }
 const box=(x,y,z,w,h,d,c)=>shape(new T.BoxGeometry(w,h,d),c,x,y,z)
 function ball(x,y,z,w,h,d,c){let m=shape(new T.SphereGeometry(1,24,16),c,x,y,z);m.scale.set(w,h,d);return m}
 const teal=0x13584b,gold=0xffbf1c,wood=0xd59554,white=0xfff8ec
 box(0,2,-2.7,40,9,.2,0xffedca)
 for(let i=-14;i<=14;i++)for(let j=-2;j<11;j++)box(i,-.06,j,.99,.1,.99,(i+j)%2?0xe6ded0:0xeee7dc)
 for(let x of [-5,5]){
  box(x,2,-2.53,3,3,.1,0xabe6fb)
  for(let k of [-1.5,0,1.5])box(x+k,2,-2.4,.09,3,.12,white)
  box(x,1.9,-2.4,3,.09,.12,white)
  shape(new T.CylinderGeometry(.39,.26,.62,24),wood,x,.31,0)
  for(let j=-2;j<=2;j++)ball(x+j*.17,1.08,0,.19,.65-Math.abs(j)*.08,.16,j%2?teal:0x69af62).rotation.z=-j*.38
 }
 const signs=[],hits=[],mouths=[],eyes=[];let talking=-1,until=0
 for(let i=0;i<3;i++){
  const x=(i-1)*2.85,skin=[0xffcd9e,0xe9ac80,0xffd5a9][i],hair=[0x493027,0x252323,0x62382b][i]
  box(x,1.4,-2.45,2.66,3.9,.15,0xa7cebc)
  for(let j=-6;j<=6;j++)box(x+j*.2,1.4,-2.3,.05,3.9,.14,0x82b9a6)
  box(x,.46,.34,2.62,.92,1,teal);box(x,.97,.34,2.74,.14,1.12,wood)
  box(x,.49,.86,2.43,.61,.04,white)
  for(let k=-1;k<=1;k++)box(x+k*.21,.5,.9,.12,.12,.04,gold)
  ball(x,1.16,-.28,.46,.55,.32,[0x216891,teal,0xc46a52][i])
  ball(x,1.78,-.22,.41,.44,.4,skin);ball(x,1.93,-.31,.445,.41,.405,hair)
  ball(x-.15,2.04,.028,.29,.12,.14,hair).rotation.z=.32
  if(i!==1)ball(x+.27,2.2,-.41,.2,.19,.2,hair)
  for(let k of [-1,1]){
   eyes.push(ball(x+k*.145,1.8,.16,.033,.049,.025,0x221b18))
   ball(x+k*.236,1.69,.11,.066,.032,.024,0xf7967e)
   ball(x+k*.34,1.075,.21,.112,.09,.15,skin)
  }
  mouths.push(ball(x,1.631,.184,.065,.008,.02,0x81352d))
  shape(new T.TorusGeometry(.084,.014,8,20,Math.PI),0x88372b,x,1.68,.18).rotation.z=Math.PI
  box(x+.79,1.31,.28,.62,.4,.09,0x263e42);box(x+.79,1.12,.28,.08,.21,.1,0x263e42)
  const label=document.createElement('canvas');label.width=512;label.height=128
  const ctx=label.getContext('2d');ctx.fillStyle='#153c32';ctx.textAlign='center';ctx.font='bold 72px sans-serif';ctx.fillText(['01  등·초본','02  전입신고','03  복지 신청'][i],256,90)
  signs.push(box(x,2.8,-.35,2.55,.64,.12,white))
  const plane=new T.Mesh(new T.PlaneGeometry(2.55,.64),new T.MeshBasicMaterial({map:new T.CanvasTexture(label),transparent:true}))
  plane.position.set(x,2.8,-.28);scene.add(plane)
  const hit=box(x,1.6,.18,2.75,3.2,.01,white);hit.material.visible=false;hits.push(hit)
 }
 let index=-1,frame=0,visitors=null,inQueue=false,last=0
 const target=new T.Vector3(),aim=new T.Vector3(0,1.5,0)
 camera.position.set(0,3.6,10)
 function draw(){
  const ratio=camera.aspect,near=index>=0&&!inQueue,x=near?(index-1)*2.85:0
  target.set(x,near?2.3:3.55,near?Math.max(4.45,4.2/ratio):Math.max(5.9,14/ratio))
  if(inQueue)target.set(0,5.65,Math.max(8.55,16/ratio+1.55))
  const speed=matchMedia('(prefers-reduced-motion:reduce)').matches?1:.14
  camera.position.lerp(target,speed);aim.x+=(x-aim.x)*speed
  aim.z+=((inQueue?1.96:0)-aim.z)*speed;aim.y+=((inQueue?1.15:1.5)-aim.y)*speed
  const now=performance.now(),moving=visitors?.tick(Math.min(.05,(now-last)/1000),speed===1);last=now
  const live=now<until&&speed!==1&&!inQueue
  mouths.forEach((m,i)=>{
   const speaking=live&&talking===i
   m.scale.y=speaking?.014+.027*Math.abs(Math.sin(now*.018)):.008
   for(const eye of eyes.slice(i*2,i*2+2))eye.scale.y=speaking&&now%2900<105?.006:.049
  })
  camera.lookAt(aim);renderer.render(scene,camera)
  if(live||moving||camera.position.distanceTo(target)>.008)frame=requestAnimationFrame(draw)
 }
 function redraw(){cancelAnimationFrame(frame);draw()}
 new ResizeObserver(()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();redraw()}).observe(canvas)
 canvas.onclick=e=>{
  const b=canvas.getBoundingClientRect(),ray=new T.Raycaster()
  ray.setFromCamera(new T.Vector2(2*(e.clientX-b.left)/b.width-1,1-2*(e.clientY-b.top)/b.height),camera)
  const hit=ray.intersectObjects(hits)[0];if(hit)visit(hits.indexOf(hit.object))
 }
 const choose=i=>{index=i;signs.forEach((s,n)=>s.material.color.set(n===i?gold:white));redraw()}
 choose.people=(groups,chosen)=>{
  inQueue=!!groups
  if(inQueue&&!visitors)visitors=visitorLayer(scene)
  visitors?.update(groups,chosen)
  redraw()
 }
 choose.talk=(i,duration=2200)=>{talking=i;until=performance.now()+duration;redraw()}
 return choose
}