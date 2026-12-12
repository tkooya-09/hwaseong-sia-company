import {footMap} from './foot-map.js';
import * as T from './game/three.module.js';
import {cityData,cityLayer} from './walk-city.js?v=school196';
import {GLTFLoader} from './game/vendor/loaders/GLTFLoader.js';

export function nearbyWalk(canvas,walk,selector){
 const button=document.getElementById('cityWalk'),ui=document.getElementById('streetUI');
 const title=ui.querySelector('strong'),pause=ui.querySelector('#pauseStreet');
 const camera=new T.PerspectiveCamera(55,1,.05,175);
 const scene=new T.Scene();scene.background=new T.Color(0xbddff1);scene.fog=new T.Fog(0xd5e6e9,28,98);
 const sun=new T.DirectionalLight(0xffebd2,1.85);sun.position.set(-7,15,4);
 scene.add(sun,new T.HemisphereLight(0xf3faff,0xd4c0af,1.72));
 let active=false,hero,layer,lastId,loading,distance,orbit,paused,back,drag;
 function leave(){active=false;drag=null;document.body.classList.remove('street-on');}
 ui.querySelector('#streetExit').onclick=leave;
 pause.onclick=()=>{paused=!paused;pause.textContent=paused?'계속 걷기':'멈추기';};
 ui.querySelector('#reverseStreet').onclick=()=>{back=!back;orbit=0;};
 button.onclick=async()=>{
  walk.stop();active=true;document.body.classList.add('street-on');
  distance=orbit=0;paused=back=false;pause.textContent='멈추기';title.textContent='주변 거리 불러오는 중';
  const id=selector.value;
  try{
   loading??=new GLTFLoader().loadAsync('./assets/sportscar/sportscar.glb').then(r=>r.scene.getObjectByName('Koriyo'));
   const [[rows,paths,roads],model]=await Promise.all([cityData(),loading]);
   if(!active)return;
   if(!paths[id]){title.textContent='주변 보행로 미등록';return;}
   if(lastId!==id){
    if(layer){
     layer.group.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose();});
     layer.group.removeFromParent();
    }
    layer=cityLayer(scene,paths[id],rows,roads[id]);
    lastId=id;
   }
   hero=model;scene.add(hero);
  }catch{loading=null;title.textContent='거리 자료를 불러오지 못했어요';}
 };
 canvas.addEventListener('pointerdown',e=>{if(active){drag=e.clientX;canvas.setPointerCapture(e.pointerId);}},true);
 canvas.addEventListener('pointermove',e=>{if(active&&drag!=null){orbit+=(drag-e.clientX)*.012;drag=e.clientX;}},true);
 canvas.addEventListener('lostpointercapture',()=>drag=null);
 window.addEventListener('keydown',e=>{if(active&&e.key==='Escape'){e.stopImmediatePropagation();leave();}},true);
 return {get active(){return active;},draw(renderer,dt){
  if(!hero||!layer||lastId!==selector.value)return;
  const length=layer.path.length;
  if(!paused){
   distance+=dt*(back?-1:1)*3.3;
   if(distance>=length||distance<0){distance=Math.min(length,Math.max(0,distance));back=!back;orbit=0;}
  }
  camera.aspect=innerWidth/innerHeight;camera.fov=camera.aspect<1?70:55;camera.updateProjectionMatrix();
  layer.draw(distance/length,back,hero,camera,orbit);
  const [x,z]=layer.path.at(distance);
  footMap(layer,x,z,Math.PI-hero.rotation.y,layer.map);
  const swing=paused?0:.55*Math.sin(distance*4);
  ['Left_hip','Right_hip','Left_shoulder','Right_shoulder'].forEach((part,i)=>{hero.getObjectByName(part).rotation.x=swing*[1,-1,-1,1][i];});
  title.textContent=selector.selectedOptions[0].textContent+' 인근 · '+Math.round(distance)+' m';
  const hint=ui.querySelector('span');
  hint.textContent=(layer.nearest?'인근 · '+layer.nearest:'좌우로 밀어 둘러보기')+' · © OpenStreetMap 기여자';
  renderer.render(scene,camera);
 }};
}
