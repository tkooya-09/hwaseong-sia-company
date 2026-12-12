import * as T from './game/three.module.js';
import {GLTFLoader} from './game/vendor/loaders/GLTFLoader.js';

export function companion(){
 const layer=new T.Scene(),sun=new T.DirectionalLight(0xfff1db,2);
 sun.position.set(-3,7,4);
 layer.add(new T.HemisphereLight(0xfff8ec,0xb6c6cf,1.9),sun);
 const shade=new T.Mesh(new T.CircleGeometry(.38,24),new T.MeshBasicMaterial({color:0x213431,transparent:true,opacity:.26}));
 shade.rotation.x=-Math.PI/2;layer.add(shade);
 let actor,limbs,phase=0,weight=0,direction,loading;
 function load(){
  loading??=new GLTFLoader().loadAsync('./assets/sportscar/sportscar.glb').then(({scene})=>{
   actor=scene.getObjectByName('Koriyo');
   actor.position.set(0,0,0);actor.rotation.set(0,0,0);actor.scale.setScalar(1);
   const bounds=new T.Box3().setFromObject(actor,true);
   actor.scale.setScalar(1.36/(bounds.max.y-bounds.min.y));
   const ground=-bounds.min.y*actor.scale.y;
   actor.userData.lift=ground;
   limbs=['Left_hip','Right_hip','Left_shoulder','Right_shoulder'].map(n=>actor.getObjectByName(n));
   layer.add(actor);
  }).catch(()=>{actor=null;loading=null;});
 }
 return {load,get ready(){return !!actor;},reset(){direction=null;phase=weight=0;},
 update(cam,p,dx,dz,dt){
  const distance=Math.hypot(dx,dz),floor=p.y-1.59;
  const target=distance>.00001?Math.atan2(dx,dz):Math.PI-p.yaw;
  direction??=target;
  direction+=Math.atan2(Math.sin(target-direction),Math.cos(target-direction))*(1-Math.exp(-dt*14));
  weight+=(Math.min(1,distance/Math.max(.001,dt)/1.5)-weight)*(1-Math.exp(-dt*14));
  phase+=distance*5.1;
  const swing=Math.sin(phase)*weight;
  limbs.forEach((joint,i)=>{if(joint)joint.rotation.x=swing*[.65,-.65,-.49,.49][i];});
  actor.position.set(p.x,floor+actor.userData.lift+.045*Math.abs(swing),p.z);
  actor.rotation.set(0,direction,.035*swing,'YXZ');
  shade.position.set(p.x,floor+.015,p.z);
  const d=cam.aspect<1?3.35:4.25;
  const h=2.5-Math.max(-.85,Math.min(.85,p.pitch-.12))*1.65;
  const s=Math.sin(p.yaw),c=Math.cos(p.yaw);
  cam.position.set(p.x-d*s,floor+h,p.z+d*c);
  cam.lookAt(p.x+s*1.45,floor+1.02,p.z-c*1.45);
 },
 // Separate depth keeps foreground foliage from hiding the walker.
 draw(renderer,cam){
  const clear=renderer.autoClear;
  renderer.autoClear=false;renderer.clearDepth();renderer.render(layer,cam);renderer.autoClear=clear;
 }};
}
