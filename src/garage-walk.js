import * as T from './game/three.module.js';
const ease=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t);};
export function height(z){
 const u=Math.max(0,Math.min(30,z-16));
 return 4*(Math.min(1,u/24));
}
export function rampPose(t,floors){
 const z=11.7+(floors*30+5)*ease(1-t/(floors*4+1));
 const road=q=>height(q)+(floors===2?height(q-30):0);
 const y=road(z);
 const slope=(road(z+1)-road(z-1))/2;
 return {x:0,z,y,pitch:-Math.atan(slope),level:floors===2&&z>43?'B1':'B'+floors};
}
export function label(scene,text,x,y,z,color){
 const c=document.createElement('canvas');c.width=512;c.height=144;
 const g=c.getContext('2d');g.fillStyle=color;g.fillRect(0,0,512,144);
 g.fillStyle='#fff';g.font='bold 82px system-ui';g.textAlign='center';g.fillText(text,256,101,490);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 const sign=new T.Mesh(new T.PlaneGeometry(3.6,1),new T.MeshBasicMaterial({map}));
 sign.position.set(x,y,z);scene.add(sign);
}
export function buildLevels(scene,box,floors){
 const color=floors===1?'#086c62':'#2151a2';
 for(let n=0;n<floors;n++){
  const h=n*4,z=16+n*30,level=floors-n;
  const pitch=Math.atan2(4,24);
  box(0x4e5868,0,h+1.88,z+12,8,.24,Math.hypot(24,4)).rotation.x=-pitch;
  box(0x515965,0,h+3.88,z+27,9,.24,6);
  for(const side of [-1,1]){
   box(0xb4c2cd,side*4,h+2.75,z+12,.32,1.6,Math.hypot(24,4)).rotation.x=-pitch;
   box(0xffba31,side*3.5,h+2.02,z+12,.12,.025,Math.hypot(24,4)).rotation.x=-pitch;
   for(let i=0;i<8;i++)box(0xd7e2e9,side*3.84,h+1.1+i*.5,z+1.5+i*3,.06,.19,1.3).rotation.x=-pitch;
   if(n===0&&floors===2){
    box(0x465464,side*9,3.86,z+27,9,.26,10);
    for(let k=0;k<3;k++){
     box(0xf6fbfb,side*8,4.01,z+24+3*k,6,.02,.1);
     box(k===1?0xe3e6ea:0x293952,side*8,4.66,z+25.5+3*k,4.4,1.1,1.9);
     box(0x162835,side*8,5.4,z+25.5+3*k,2.6,.6,1.7);
    }
   }
  }
  box(0x637887,-4,h+1.65,z+1,.12,3.3,.12);
  label(scene,'B'+level+'  ↓',-4,h+3.1,z+1.08,level===1?'#086c62':'#2151a2');
 }
 box(0x586575,0,floors*4-.13,16+floors*30+6,12,.24,12);
 for(const i of [-2,2])label(scene,'B'+floors+'   P',i*4.1,2,-20.82,color);
}
export function walker(actor,canvas,camera){
 const left=actor.getObjectByName('Left_hip'),right=actor.getObjectByName('Right_hip');
 const arms=['Left_shoulder','Right_shoulder'].map(n=>actor.getObjectByName(n));
 const ray=new T.Raycaster(),floor=new T.Plane(new T.Vector3(0,1,0),-.04);
 const shadow=new T.Mesh(new T.CircleGeometry(.32,24),new T.MeshBasicMaterial({color:0x111821,transparent:true,opacity:.34}));
 shadow.rotation.x=-Math.PI/2;actor.parent.add(shadow);
 const aim=new T.Vector3(2,.04,-1.48),start=actor.position.clone();
 let previous=0,stride=0;
 function tap(e){
  if(previous<4.2)return;
  const r=canvas.getBoundingClientRect(),p=new T.Vector3();
  ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},camera);
  if(ray.ray.intersectPlane(floor,p))aim.set(T.MathUtils.clamp(p.x,-3.3,3.3),.04,T.MathUtils.clamp(p.z,-15,5.9));
 }
 canvas.addEventListener('pointerdown',tap);
 function step(t){
  const dt=Math.min(.1,Math.max(0,t-previous));previous=t;
  const jump=ease(t/1.35);
  let speed=0;
  if(t<1.35){
   actor.position.lerpVectors(start,new T.Vector3(6.9,.04,-1.56),jump);
   actor.position.y+=Math.sin(Math.PI*jump)*1.15;
   actor.rotation.y=-Math.PI/2;
  }else{
   const diff=aim.clone().sub(actor.position);diff.y=0;
   const d=Math.min(diff.length(),dt*1.95);
   if(d>.0001){
    actor.rotation.y=Math.atan2(diff.x,diff.z);
    actor.position.addScaledVector(diff.normalize(),d);stride+=d*7;speed=1;
   }else actor.rotation.y+=Math.atan2(Math.sin(-.5-actor.rotation.y),Math.cos(-.5-actor.rotation.y))*Math.min(1,dt*6);
   actor.position.y=.04+.047*speed*Math.abs(Math.sin(stride));
  }
  shadow.position.set(actor.position.x,.039,actor.position.z);shadow.visible=t>1.25;
  const swing=.61*speed*Math.sin(stride);
  [left,right,...arms].forEach((joint,i)=>{if(joint)joint.rotation.x=[1,-1,-1,1][i]*swing;});
  const k=ease(t/1.6),v=actor.position;
  camera.position.lerpVectors(new T.Vector3(4.1,13,3),new T.Vector3(v.x-2.5,v.y+2.65,v.z+4.2),k);
  camera.lookAt(v.x,v.y+.58,v.z);
 }
 return {step,shadow,dispose:()=>canvas.removeEventListener('pointerdown',tap)};
}
