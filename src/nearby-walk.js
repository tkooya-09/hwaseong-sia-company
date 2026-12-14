import {skies} from './park-nature.js?v=light1';
import {footMap} from './foot-map.js';
import * as T from './game/three.module.js';
import {cityData,cityLayer} from './walk-city.js?v=pace30';
import {GLTFLoader} from './game/vendor/loaders/GLTFLoader.js';
import {guide} from './town-guide.js?v=school196';
import {publicPlaces} from './arrival-places.js?v=school196';
import {sights} from './sights.js?v=walk3';

export function nearbyWalk(canvas,walk,selector){
 const fromTravel=parent!==window&&new URLSearchParams(location.search).has('fromTravel');
 const el=id=>document.getElementById(id),ui=el('streetUI'),title=ui.querySelector('strong'),pause=el('pauseStreet');
 const picker=el('area29'),places=el('places29'),meter=el('move29'),info=el('read29'),hint=ui.querySelector('span');
 const camera=new T.PerspectiveCamera(55,1,.05,410),scene=new T.Scene();
 scene.background=new T.Color(0xbadff6);scene.fog=new T.Fog(0xdbe8e9,48,191);
 const sky=[];skies(scene,false,false,sky);
 const sun=new T.DirectionalLight(0xffebd2,1.85);sun.position.set(-7,15,4);
 scene.add(sun,new T.HemisphereLight(0xe2f1ff,0xe4caa6,1.36));
 let active=false,hero,layer,loading,distance=0,orbit=0,paused=false,back=false,drag=null,assets,all,current,view=0,clock=0,phase=0,last='',epoch=0;
 let auto=true,forward=0,finished=false;
 const catalog=new Map([...sights,...publicPlaces].map(p=>[p.id,p]));
 const near=(a,b)=>Math.hypot((a[0]-b[0])*88600,(a[1]-b[1])*111195);
 const towns=[...guide].sort((a,b)=>(a.office.gu+a.town).localeCompare(b.office.gu+b.town,'ko',{numeric:true}));
 function list(paths,env){
  const groups=new Map();
  for(const g of towns){
   if(!groups.has(g.office.gu)){
    const group=document.createElement('optgroup');group.label=g.office.gu;
    groups.set(g.office.gu,group);picker.append(group);
   }
   groups.get(g.office.gu).append(new Option(g.town,g.town));
  }
  const rows=Object.keys(paths).map(id=>{
   const s=catalog.get(id);
   const g=towns.find(t=>t.office.id===id||t.spot.id===id)||towns.reduce((a,b)=>near(a.office.point,s.point)<near(b.office.point,s.point)?a:b);
   return {id,name:s.name,town:g.town,i:env[id].i,priority:id==='cityhall'?-1:g.office.id===id?0:g.spot.id===id?1:2};
  });
  return rows.sort((a,b)=>a.priority-b.priority||a.town.localeCompare(b.town,'ko',{numeric:true})||a.name.localeCompare(b.name,'ko'));
 }
 function choices(){
  const rows=all.filter(r=>!picker.value||r.town===picker.value);
  places.replaceChildren(...rows.map(r=>new Option(r.name,r.id)));
  return rows;
 }
 function stop(value){paused=value;pause.textContent=value?'계속 걷기':'멈춤'}
 function leave(){
  active=false;epoch++;drag=null;forward=0;
  if(parent===window){const url=new URL(location.href);url.searchParams.delete('street');history.replaceState(null,'',url)}document.body.classList.remove('street-on');
  el('pano29').hidden=true;el('streetExit').blur();
  if(fromTravel)parent.postMessage('sia-close-view',location.origin);
 }
 function activate(item){
  const [rows,paths,roads,env]=assets,id=item.id,context=env[id];
  if(current?.id!==id){
   const next=cityLayer(scene,context.patch||paths[id],rows,context.extra||roads[id],context);
   layer?.dispose();layer=next;current=item;epoch++;
  }
  distance=orbit=phase=clock=0;back=finished=false;last='';stop(false);
  meter.max=layer.path.length;meter.value=0;
  places.value=id;
  title.textContent=item.name;
  el('pano29').hidden=true;
  ui.dataset.route=id;ui.dataset.routeIndex=context.i;
  if(parent===window){
   const url=new URL(location.href);url.searchParams.set('street',id);history.replaceState(null,'',url);
  }
 }
 function next(step=1){
  if(!current)return;
  const seen=new Set(),pool=all.filter(r=>!picker.value||r.town===picker.value).filter(r=>!seen.has(r.i)&&seen.add(r.i));
  if(pool.length<2){back=!back;orbit=0;stop(false);return}
  const index=pool.findIndex(r=>r.i===current.i);
  activate(pool[(index+step+pool.length)%pool.length]);
 }
 async function open(id){
  const ticket=++epoch;
  walk.stop();active=true;document.body.classList.add('street-on');
  el('streetExit').textContent=fromTravel?'여행 목록':walk.active?'산책로 복귀':'3D 전경';
  title.textContent='거리 불러오는 중';hint.textContent='지도와 건물 준비 중';
  ui.classList.add('loading');ui.removeAttribute('data-route');
  try{
   loading??=new GLTFLoader().loadAsync('./assets/sportscar/sportscar.glb').then(r=>r.scene.getObjectByName('Koriyo'));
   const [data,model]=await Promise.all([cityData(),loading]);
   if(!active||ticket!==epoch)return;
   assets=data;
   if(!all)all=list(data[1],data[3]);
   hero=model;scene.add(hero);picker.value='';choices();
   const item=all.find(r=>r.id===id)||all.find(r=>r.id==='cityhall');
   activate(item);ui.classList.remove('loading');
  }catch(e){loading=null;title.textContent='거리 자료 연결 실패';hint.textContent='전경으로 돌아간 뒤 다시 시도해 주세요.';console.error(e)}
 }
 el('cityWalk').onclick=el('allWalk29').onclick=()=>open(selector.value);
 el('streetExit').onclick=leave;
 picker.onchange=()=>activate(choices()[0]);
 places.onchange=()=>activate(all.find(r=>r.id===places.value));
 el('next29').onclick=()=>next();
 el('prev29').onclick=()=>next(-1);
 pause.onclick=()=>stop(!paused);
 el('reverseStreet').onclick=()=>{back=!back;orbit=0;finished=false;stop(false)};
 el('view29').onclick=()=>{view=(view+1)%3;orbit=0;el('view29').textContent=['눈높이','위에서','코리요'][view]};
 el('auto29').onclick=()=>{auto=!auto;finished=false;clock=0;el('auto29').textContent=auto?'연속 탐방':'구간 왕복';el('auto29').setAttribute('aria-pressed',String(auto))};
 meter.oninput=()=>{distance=+meter.value;finished=false;stop(true)};
 canvas.addEventListener('pointerdown',e=>{if(active){drag=e.clientX;canvas.setPointerCapture(e.pointerId)}},true);
 canvas.addEventListener('pointermove',e=>{if(active&&drag!=null){orbit+=(drag-e.clientX)*.012;drag=e.clientX}},true);
 canvas.addEventListener('lostpointercapture',()=>drag=null);
 window.addEventListener('keydown',e=>{
  if(!active)return;
  e.stopImmediatePropagation();
  if(e.key==='Escape'){leave();return}
  if(e.target.matches('select,input')||e.key===' '&&e.target.matches('button,a'))return;
  if(e.key===' ')pause.click();
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){forward=1;finished=false;stop(true);back=e.key==='ArrowDown'}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')orbit+=e.key==='ArrowLeft'?-.13:.13;
 },true);
 window.addEventListener('keyup',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown')forward=0});
 window.addEventListener('blur',()=>{forward=0;drag=null});
 let pano,client,sdk,loc,pan;
 function maps(key){
  if(window.kakao?.maps?.Roadview)return Promise.resolve(window.kakao.maps);
  return sdk??=new Promise((resolve,reject)=>{
   const s=document.createElement('script');
   const timer=setTimeout(reject,12000);
   s.onload=()=>window.kakao?.maps?.load(()=>{clearTimeout(timer);resolve(window.kakao.maps)});
   s.onerror=reject;s.src='https://dapi.kakao.com/v2/maps/sdk.js?autoload=false&appkey='+encodeURIComponent(key);
   document.head.append(s);
  });
 }
 el('road29').onclick=async e=>{
  stop(true);
  let key;try{key=localStorage.getItem('dongtan-kakao-js-key')}catch{}
  if(!key)return;
  e.preventDefault();
  const frame=el('pano29');frame.hidden=!frame.hidden;
  if(frame.hidden)return;
  const token=++epoch,notice=el('status29');
  notice.textContent='로드뷰 연결 중';el('pair29').style.visibility='hidden';
  try{
   const api=await maps(key);
   if(!active||token!==epoch||frame.hidden)return;
   client??=new api.RoadviewClient();
   const point=new api.LatLng(...loc);
   client.getNearestPanoId(point,55,id=>{
    if(!active||token!==epoch||frame.hidden)return;
    if(!id){notice.textContent='인근 영상 없음';return}
    el('pair29').style.visibility='visible';
    pano??=new api.Roadview(el('pair29'));pano.relayout();pano.setPanoId(id,point);
    pano.setViewpoint({pan,tilt:0,zoom:0});notice.textContent='카카오맵 · 인근 촬영 지점';
   });
  }catch{sdk=null;notice.textContent='로드뷰 연결 불가 · 외부 지도 이용'}
 };
 el('close29').onclick=()=>{el('pano29').hidden=true;epoch++};
 function update(){
  const [x,z]=layer.path.at(distance),env=assets[3][current.id],m=Math.round(distance);
  meter.value=distance;
  loc=[37.2-z/111195,127+x/88600];pan=(180-(hero.rotation.y+orbit)*180/Math.PI+3600)%360;
  const key=current.id+':'+m+':'+back+':'+finished;
  if(key===last)return;last=key;
  const coord=loc.map(x=>x.toFixed(6)).join(',');
  el('road29').href='https://map.kakao.com/link/roadview/'+coord;
  el('external29').href=el('road29').href;
  el('map29').href='https://map.kakao.com/link/map/'+encodeURIComponent('코리요 탐방 지점')+','+coord;
  const closest=env.roads.reduce((best,r)=>!best||Math.hypot(x-r[1],z-r[2])<Math.hypot(x-best[1],z-best[2])?r:best,null);
  const stopName=layer.terrain.labels.find(s=>Math.hypot(x-s.x,z-s.z)<24);
  const height=env.profile[Math.round(distance/layer.path.length*40)];
  info.textContent=(closest?'주변 '+closest[0]+' · ':'')+m+' / '+Math.round(layer.path.length)+' m · 표고 약 '+height+' m';
  hint.textContent=finished?'구간 종료 · 다음 장소로 이동':stopName?'정류장 · '+stopName.name:layer.nearest?'인근 · '+layer.nearest:env.patch?'보행 위치 조정 · 게임용 재구성':'좌우로 밀어 둘러보기';
 }
 return {open,get active(){return active},draw(renderer,dt){
  if(!hero||!layer||!ui.dataset.route)return;
  const length=layer.path.length,speed=Number(el('speed29').value),previous=distance;
  if(!paused||forward){
   if(finished&&auto&&!forward){
    clock+=dt;
    if(clock>Math.max(.32,1.5/Math.sqrt(speed/1.45))){finished=false;next();return}
   }else{
    distance+=dt*(back?-1:1)*speed;
    if(distance>=length||distance<0){
     const excess=distance<0?-distance:distance-length;
     distance=Math.min(length,Math.max(0,distance));
     if(auto&&!forward){clock=0;finished=true}
     else if(!forward){
      back=!back;orbit=0;
      if(Math.floor(excess/length)%2)back=!back;
      distance=back?length-excess%length:excess%length;
     }
    }
   }
  }
  camera.aspect=innerWidth/innerHeight;camera.fov=camera.aspect<1?68:55;
  if(view===0&&camera.aspect<1)camera.setViewOffset(innerWidth,innerHeight,0,Math.round(innerHeight*.065),innerWidth,innerHeight);
  else if(camera.view?.enabled)camera.clearViewOffset();
  camera.updateProjectionMatrix();
  layer.draw(distance/length,back,hero,camera,orbit,view,dt,speed);
  const [x,z]=layer.path.at(distance);footMap(layer,x,z,Math.PI-hero.rotation.y-orbit,layer.map);
  const moving=previous!==distance&&!finished;
  if(moving)phase+=dt*Math.min(speed*5.3,14);
  const swing=moving?(speed>=3?.73:.51)*Math.sin(phase):0;
  ['Left_hip','Right_hip','Left_shoulder','Right_shoulder'].forEach((part,i)=>{hero.getObjectByName(part).rotation.x=swing*[1,-1,-.81,.81][i]});
  hero.position.y+=Math.abs(swing)*.075;update();
  sky[0](performance.now()/1000);renderer.render(scene,camera);
 }};
}
