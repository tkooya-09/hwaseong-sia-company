import {fitting} from './traffic-detail.js?v=41'
import {tripWorld,ticket} from './parking-trip.js?v=street6';
import {buildLevels,rampPose,walker} from './garage-walk.js?v=trip4';
import * as T from './game/three.module.js';
import {GLTFLoader} from './game/vendor/loaders/GLTFLoader.js';
const clamp=t=>Math.min(1,Math.max(0,t));
const smooth=t=>clamp(t)**2*(3-2*clamp(t));
// Rear axle follows a quarter-circle then straightens; body centre leads it.
export function pose(t){
 const roll=smooth(t/5),back=smooth((t-5.55)/6.3)*10.95;
 const a=Math.min(Math.PI/2,back/5),extra=Math.max(0,back-5*Math.PI/2);
 return {x:5*(1-Math.cos(a))+extra-1.3*Math.sin(a),z:18*(1-roll)-5+5*Math.sin(a)-1.3*Math.cos(a),yaw:Math.PI+a,
 gear:t<5.25?'D':t<11.85?'R':'P'};
}
export function parkScene(host,lot,done,floor=2){
 const renderer=new T.WebGLRenderer({antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
 host.append(renderer.domElement);
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(49,1,.08,150);
 const indoor=/지하|타워/.test(lot.name);
 scene.background=new T.Color(indoor?0x374657:0xb6dbed);
 scene.fog=new T.Fog(scene.background,26,65);
 scene.add(new T.HemisphereLight(0xf5fbff,0xcfbfad,indoor?2.1:1.7));
 const sun=new T.DirectionalLight(0xffecd4,2.1);sun.position.set(-10,18,6);scene.add(sun);
 const cube=new T.BoxGeometry(),materials=new Map();
 function box(color,x,y,z,w,h,d,parent=scene){
  if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.74}));
  const o=new T.Mesh(cube,materials.get(color));o.scale.set(w,h,d);o.position.set(x,y,z);parent.add(o);return o;
 }
 const white=0xf7fcff,yellow=0xffb52e;
 box(0x495465,0,-.11,0,52,.2,56);
 for(const side of [-1,1]){
  box(0xaebabe,side*10.5,.1,0,.6,.2,43);
  for(let i=-5;i<=5;i++){
   const z=i*3.4,x=side*7;
   box(white,x,.008,z-1.7,6,.02,.105);
   box(white,x,.008,z+1.7,6,.02,.105);
   box(0x242e37,side*9.2,.09,z,.2,.18,1.65);
   for(const k of [-1,1])box(yellow,side*9.2,.19,z+k*.54,.21,.03,.42);
   if(side===1&&i===0){
    box(0x198974,x,.011,z,5.93,.02,3.24);
    for(const k of [-1,1])box(0x72ffcc,x,.028,k*1.61,6,.02,.09);
    continue;
   }
   if((i*side+lot.spaces)%5===0)continue;
   const paint=[0xdbe3e6,0x335671,0xebe6d8,0x6f869e,0x192a3c][(i+6+side+lot.spaces)%5];
   box(0x333c47,x,.022,z,4.65,.025,2.08);
   box(paint,x,.68,z,4.45,.78,1.91);
   box(0x1a303e,x,.66+ .5,z,2.75,.65,1.75);
   box(paint,x,1.52,z,2.5,.1,1.74);
   for(const k of [-1,1]){
    box(white,x-side*2.24,.78,z+k*.63,.05,.15,.46);
    box(paint,x,1.22,z+k*.885,.12,.6,.04);
    for(const j of [-1,1])box(0x151b23,x+j*1.44,.35,z+k*.9,.68,.64,.19);
   }
  }
  for(let i=-3;i<=3;i++){
   const z=i*6.8-1.7;
   if(indoor){
    box(0xd5ddd9,side*9.9,2.3,z,.66,4.6,.66);
    box(0x168982,side*9.9,1.7,z,.69,1.4,.69);
    box(0xd0d7d9,side*10.5,4.52,z,3,.32,.36);
    box(white,side*9.8,4.27,z,3.2,.09,.22);
   }else{
    box(0x68513b,side*12,1.7,z,.48,3.4,.48);
    const crown=new T.Mesh(new T.DodecahedronGeometry(2.35,1),new T.MeshStandardMaterial({color:i%2?0x568943:0x80a44e}));
    crown.position.set(side*12,4,z);scene.add(crown);
    box(0xabbccc,side*19,4,z,6,12+i,6);
   }
  }
 }
 if(indoor){
  for(const side of [-1,1])box(0x687584,side*12,4.95,0,5,.3,48);
  for(const x of [-8,8])box(0xabb6bc,x,2,-21,8,5,.3);
  for(const x of [-10,10])box(0xa93a35,x,4.15,0,.12,.13,43);
 }
 for(let z=-17;z<16;z+=6){
  box(white,0,.01,z,.22,.025,1.75);
  for(const k of [-1,1])box(white,k*.31,.012,z-.61,.2,.026,1).rotation.y=k*.77;
 }
 const floors=/지하/.test(lot.name)?floor:0;
 const approach=floors?floors*4+1:0;
 if(floors)buildLevels(scene,box,floors);
 const arm=new T.Group();arm.position.set(-2.7,1,8);scene.add(arm);
 for(const [c,x,y,z,w,h,d] of fitting(19)){
  const moving=x>0&&y>=.94
  if(moving)box('#'+c,x*5/3,y-1,z,w*5/3,h,d,arm)
  else box('#'+c,-2.7+x*5/3,y,8+z,w,h,d)
 }
 // Batch fixed geometry by material for mobile GPUs.
 for(const material of materials.values()){
  const group=scene.children.filter(o=>o.material===material);
  if(group.length<3)continue;
  const batch=new T.InstancedMesh(cube,material,group.length);
  group.forEach((o,i)=>{o.updateMatrix();batch.setMatrixAt(i,o.matrix);scene.remove(o);});scene.add(batch);
 }
 const car=new T.Group();scene.add(car);
 box(0x283540,0,.043,0,2.04,.03,4.6,car);
 const model=new T.Group();car.add(model);
 box(0xcb1737,0,.69,0,1.93,.86,4.42,model);box(0x1e3445,0,1.22,0,1.72,.54,2.6,model);
 function dispose(root){
  const resources=new Set();
  root.traverse(o=>{if(o.geometry)resources.add(o.geometry);if(o.material){resources.add(o.material);if(o.material.map)resources.add(o.material.map);}});
  resources.forEach(r=>r.dispose());
 }
 let trip,last,parkedAt,fast=false;
 let dead=false,frame,start,ended=false,actor,walking;
 new GLTFLoader().load('./assets/sportscar/sportscar.glb',({scene:body})=>{
  if(dead){dispose(body);return;}
  model.visible=false;body.position.y=.23;car.add(body);actor=body.getObjectByName("Koriyo");
 },undefined,()=>{});
 const status=host.querySelector('output');
 function draw(now){
  start??=now;
  if(fast&&actor&&!walking){
   start=now-(approach+13.4)*1000;
   fast=false;
  }
  const t=(now-start)/1000-approach,p=pose(t),w=host.clientWidth,h=host.clientHeight;
  if(!w||!h){frame=requestAnimationFrame(draw);return;}
  const dt=Math.min(.12,(now-(last??now))/1000);last=now;
  if(trip?.active){
   if(trip.paused){frame=requestAnimationFrame(draw);return;}
   camera.aspect=w/h;camera.fov=w<h?62:50;camera.updateProjectionMatrix();
   walking.shadow.visible=false;
   trip.animate(dt);
   if(!dead){renderer.render(scene,camera);frame=requestAnimationFrame(draw);}
   return;
  }
  arm.rotation.z=ended?0:smooth(t/1.7)*1.48;
  const ramp=t<0?rampPose(t+approach,floors):null;
  car.position.set(p.x,ramp?.y||0,ramp?.z??p.z);car.rotation.set(ramp?.pitch||0,p.yaw,0,'YXZ');
  const overhead=smooth((t-3)/3);
  camera.aspect=w/h;camera.fov=49+Math.max(0,1-camera.aspect)*35;camera.updateProjectionMatrix();
  camera.position.set(p.x-2.7*overhead,4+9*overhead,p.z+7-4*overhead);
  camera.lookAt(p.x+.6*overhead,.2,p.z-2.6*(1-overhead));
  if(ramp){
   camera.position.set(0,ramp.y+4,ramp.z+7);
   camera.lookAt(0,ramp.y+.2,ramp.z-2.6);
  }
  const elapsed=t-12;
  if(elapsed>=0&&actor){
   if(!walking){scene.attach(actor);walking=walker(actor,renderer.domElement,camera);}
   walking.step(elapsed);
  }
  renderer.render(scene,camera);
  status.textContent=p.gear==='D'?'D  ·  주차장 진입':p.gear==='R'?'R  ·  자동 후진 주차':'P  ·  주차 완료';
  if(floors)status.textContent=ramp?ramp.level+' · 진입 경사로':'B'+floors+' · '+status.textContent;
  if(walking)status.textContent=elapsed<1.35?'코리요 하차 중':'코리요 · 걷기';
  if(elapsed>=4.3&&!ended){
   ended=true;parkedAt=Date.now();
   if(walking){
    const seat=car.localToWorld(new T.Vector3(-.4,.95,-.1));
    trip=tripWorld({scene,box,actor,car,camera,arm,floors,pose,status,seat});
    arm.rotation.z=0;
   }
   done(trip,()=>ticket((Date.now()-parkedAt)/1000));
  }

  if(!dead)frame=requestAnimationFrame(draw);
 }
 function resize(){renderer.setSize(host.clientWidth,host.clientHeight,false);}
 const observer=new ResizeObserver(resize);observer.observe(host);resize();frame=requestAnimationFrame(draw);
 const stop=()=>{dead=true;walking?.dispose();observer.disconnect();cancelAnimationFrame(frame);dispose(scene);renderer.dispose();renderer.forceContextLoss();};
 stop.fast=()=>{if(!walking)fast=true;};
 return stop;
}
