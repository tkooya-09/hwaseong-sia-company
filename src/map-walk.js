import {openView} from './sight-view.js';
import {visit,sights} from './sights.js';
import {addTripProgress} from './trip-progress.js';
import {addTripSpeed} from './trip-speed.js';
import {createEyeMap} from './eye-map.js';
import {PLACES} from './twin-data.js';
import {MapWalker,insideCity} from './map-motion.js';
import {MapDriver} from './map-drive.js';
import {RoadNetwork} from './road-network.js';
export {MapWalker,insideCity,offsetMetres} from './map-motion.js';
export function initMapWalk({getView,sight=null,driveStart=null,onStart=()=>{}}){
 const host=document.createElement('section');host.id='map-walk';host.setAttribute('aria-label','코리요 지도 산책');
 host.innerHTML=`<button id="walk-toggle" aria-expanded="false" disabled><img src="./assets/koriyo-sculpt/map-marker.png" alt="">코리요 산책 · 스포츠카</button><div id="walk-panel" hidden><div class="walk-title"><b>코리요와 화성 산책</b><span><button id="walk-compact" aria-label="조작창 접기" aria-pressed="false" hidden>−</button><button id="walk-stop" aria-label="산책 끝내기">×</button></span></div><p id="walk-message" role="status">지도를 준비하고 있어요.</p><div class="walk-actions"><button id="walk-focus">코리요 찾기</button><button id="walk-place">화면 중심으로</button><button id="walk-speed" aria-pressed="false">걷기</button></div><div class="walk-vehicle"><button id="walk-car" aria-pressed="false">🏎 스포츠카 타기</button><button id="walk-follow" aria-pressed="false">따라가기</button><button id="walk-eye" aria-pressed="false">코리요 눈높이</button></div><div id="walk-look" class="walk-actions" hidden><button data-look="-30,0" aria-label="왼쪽 보기">←</button><button data-look="30,0" aria-label="오른쪽 보기">→</button><button data-look="0,15" aria-label="위로 보기">↑</button><button data-look="0,-15" aria-label="아래로 보기">↓</button><button data-look="0,0">정면</button></div><div id="drive-dashboard" hidden><img src="./assets/sportscar/marker.png" alt="코리요 스포츠카"><div><b id="drive-speed">0</b><span>km/h · 게임 속도</span><button id="drive-turn" type="button">유턴</button><small id="drive-mode">SPORT · 최고 320</small></div></div><div class="walk-lower"><div class="walk-pad" aria-label="이동 방향"><button data-step="0,1" aria-label="앞으로 이동">▲</button><button data-step="-1,0" aria-label="왼쪽 이동">◀</button><button id="walk-pause" aria-label="이동 멈추기">■</button><button data-step="1,0" aria-label="오른쪽 이동">▶</button><button data-step="0,-1" aria-label="뒤로 이동">▼</button></div><p class="walk-help"><span id="walk-instruction">방향키·WASD 또는 버튼을 길게 누르세요.<br>지도에서 가까운 곳을 누르면 이동합니다.</span></p></div><output id="walk-position" aria-live="off"></output></div>`;
 document.body.append(host);const el=id=>host.querySelector('#'+id);let adapter=null,geometry=null,walker=null,active=false,fast=false,vehicle=false,follow=false,cameraTime=0,frame=0,last=0,keys=new Set(),pointer=null;
 const tripSpeed=addTripSpeed(el('drive-dashboard').querySelector('div'),480);
 const progress=addTripProgress(el('drive-dashboard').querySelector('div'));
 const mini=createEyeMap();
 let roadsPromise, eye=false, yaw=0, pitch=0, boarding=false, heldBearing=null;
 let pendingDrive=driveStart,sightRoute=null;
 if(sight){
  document.body.classList.add('sight-mode');
  host.querySelector('.walk-title b').textContent='화성 여행 · '+sight.name;
  const pause=document.createElement('button');pause.textContent='■ 정지';pause.id='sight-stop';
  host.querySelector('.walk-title span').prepend(pause);
  pause.onclick=()=>el('walk-pause').click();
  const preview=document.createElement('button');preview.id='sight-visit';preview.textContent='3D 보기';
  const launch=next=>{
   if(!next)return;
   const [lon,lat]=walker?.point||driveStart;
   location.assign('./twin.html?'+new URLSearchParams({sight:next.id,lon:lon.toFixed(6),lat:lat.toFixed(6),zoom:16}));
  };
  preview.onclick=()=>openView(sight,launch);document.body.append(preview);
  const back=document.createElement('select');back.id='sight-back';back.setAttribute('aria-label','관광지 선택 후 출발');
  back.add(new Option('관광지 선택',''));for(const s of sights)back.add(new Option(s.name+' 출발',s.id));
  back.add(new Option('동탄역으로 돌아가기','home'));
  back.onchange=()=>{const id=back.value;back.value='';if(id==='home')location.assign('./dongtan.html?travel=1');else launch(sights.find(s=>s.id===id));};
  document.body.append(back);
 }
 function startWhenReady(){
  if(!adapter||!geometry||!pendingDrive)return;
  const point=pendingDrive;pendingDrive=null;
  start(point);
  if(active)board(point);
 }
 fetch('./data/hwaseong-boundary.geojson').then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{geometry=data.geometry;if(!geometry||!['Polygon','MultiPolygon'].includes(geometry.type))throw Error();el('walk-toggle').disabled=!adapter;startWhenReady();}).catch(()=>{el('walk-toggle').disabled=true;el('walk-toggle').textContent='산책 경계를 불러오지 못했어요';});
 const say=text=>el('walk-message').textContent=text;
 function state(){return {point:walker.point,heading:walker.heading,moving:walker.moving,time:performance.now()/1000,vehicle:vehicle?'sportscar':null,speed:walker.speed||0,boost:vehicle&&(fast||keys.has('Shift'))};}
 function clearInput(halt=true){keys.clear();pointer=null;heldBearing=null;if(walker){walker.target=null;walker.moving=false;if(halt&&vehicle)walker.halt();} }
 function viewFocus(){if(eye){adapter.eye(state(),yaw,pitch);mini.update(state(),yaw);}else adapter.focus(walker.point,vehicle);}
 function compactPanel(compact){
  host.classList.toggle('eye-compact',compact);
  el('walk-compact').textContent=compact?'+':'−';
  el('walk-compact').setAttribute('aria-pressed',String(compact));
  el('walk-compact').setAttribute('aria-label',compact?'조작창 펼치기':'조작창 접기');
 }
 el('walk-compact').onclick=()=>compactPanel(!host.classList.contains('eye-compact'));
 function resetEye(){mini.hide();eye=false;heldBearing=null;compactPanel(false);el('walk-compact').hidden=!sight;yaw=0;pitch=0;el('walk-eye').textContent='코리요 눈높이';el('walk-eye').setAttribute('aria-pressed','false');el('walk-look').hidden=true;adapter?.exitEye?.();}
 el('walk-eye').onclick=()=>{if(!adapter.eye){say('코리요 눈높이는 3D 지도에서 볼 수 있어요.');return;}
  if(eye)resetEye();else{eye=true;el('walk-compact').hidden=false;el('walk-eye').textContent='위에서 보기';el('walk-eye').setAttribute('aria-pressed','true');el('walk-look').hidden=false;}
  viewFocus();paint();
 };
 for(const button of host.querySelectorAll('[data-look]'))button.onclick=()=>{
  const [dx,dy]=button.dataset.look.split(',').map(Number);
  yaw=dx||dy?(yaw+dx)%360:0;
  pitch=dx||dy?Math.max(-30,Math.min(15,pitch+dy)):0;
  viewFocus();
 };
 function paint(){progress(vehicle&&walker.target?walker.targetEnd:null,walker.distance,Number(tripSpeed.value));const s=state();
 const tracked=sight&&vehicle&&!eye&&follow&&s.moving&&adapter.track?.(s);
 adapter.update(s);if(vehicle){el('drive-speed').textContent=String(Math.round(s.speed*3.6));el('drive-mode').textContent=walker.target?'목적지 · 최고 '+tripSpeed.value:s.boost?'BOOST · 최고 480':'SPORT · 최고 320';host.classList.toggle('is-boosting',s.boost&&s.moving);}if(eye&&s.moving){mini.update(s,yaw);adapter.eye(s,yaw,pitch);}else if(!tracked&&!eye&&follow&&s.moving&&s.time-cameraTime>.1){adapter.follow?.(walker.point,vehicle);cameraTime=s.time;}el('walk-position').textContent=`${walker.point[1].toFixed(5)}° N · ${walker.point[0].toFixed(5)}° E · ${Math.round(walker.distance)} m ${vehicle?'주행':'산책'}`;}
 function movementBearing(){
  if(!eye)return adapter.bearing?.()||0;
  return heldBearing??(walker.heading*180/Math.PI+(vehicle?0:yaw));
 }
 function tick(t){if(!active)return;
 if(document.querySelector('#sight-view[open]')){last=t;frame=requestAnimationFrame(tick);return;}
 const modal=document.querySelector('dialog[open]');if(modal)clearInput();const input=modal?[0,0]:pointer||[(keys.has('ArrowRight')||keys.has('d')?1:0)-(keys.has('ArrowLeft')||keys.has('a')?1:0),(keys.has('ArrowUp')||keys.has('w')?1:0)-(keys.has('ArrowDown')||keys.has('s')?1:0)];
 if(eye&&(input[0]||input[1]))heldBearing??=movementBearing();else heldBearing=null;
 if(vehicle){
  const activeRoute=walker.target;const auto=Boolean(walker.target)&&!input.some(Boolean)&&!keys.has(' ');
  const limit=Number(tripSpeed.value);
  walker.drive((t-last)/1000,input,auto?limit>320:fast||keys.has('Shift'),movementBearing(),keys.has(' '),auto?{speedLimit:Math.min(limit/3.6,Math.sqrt(60*Math.max(.01,walker.targetEnd-walker.distance))),acceleration:52}:{});
  if(auto&&!walker.target){
   if(sightRoute&&walker.distance>=sightRoute.end-.1&&sightRoute.route===activeRoute){
    const preview=document.getElementById('sight-visit');preview.classList.add('ready');preview.textContent='도착 · 3D 보기';
    say(sight.name+' 인근 도착'+(visit(sight)?' · 방문 기록 완료':''));
   }else say('목적지에 도착했습니다.');
   sightRoute=null;
  }
 }else walker.step((t-last)/1000,input,fast?9:3,movementBearing());last=t;paint();frame=requestAnimationFrame(tick);}
 function stop(){active=false;cancelAnimationFrame(frame);clearInput();if(eye){resetEye();viewFocus();}adapter?.stop();host.classList.remove('is-active','is-boosting');document.body.classList.remove('map-walking');el('walk-panel').hidden=true;el('walk-toggle').setAttribute('aria-expanded','false');el('walk-toggle').hidden=false;}
 function start(center=getView().center){if(!adapter||!geometry)return;onStart();const start=insideCity(center,geometry)?center:PLACES.find(p=>p.id==='cityhall').center;walker=new MapWalker(start,geometry);vehicle=false;fast=false;follow=false;vehicleUI();active=true;host.classList.add('is-active');document.body.classList.add('map-walking');el('walk-panel').hidden=false;el('walk-toggle').hidden=true;el('walk-toggle').setAttribute('aria-expanded','true');try{adapter.start(state());viewFocus();paint();say('코리요가 도착했어요! 가까운 곳을 누르거나 방향 버튼으로 이동하세요.');last=performance.now();frame=requestAnimationFrame(tick);}catch{stop();el('walk-toggle').textContent='코리요 다시 불러오기';}}
 el('walk-toggle').onclick=()=>start();el('walk-stop').onclick=stop;
 el('walk-focus').onclick=()=>viewFocus();
 el('walk-place').onclick=()=>{clearInput();if(walker.place(getView().center)){paint();viewFocus();say('화면 중심에서 다시 산책합니다.');}else say(vehicle?'화면 중심에서 100m 안에 차도가 있어야 합니다.':'화성시 경계 안의 육지나 섬을 화면 중심에 놓아 주세요.');};
 function speedUI(){el('walk-speed').textContent=vehicle?(fast?'부스트 ON':'부스트'):(fast?'달리기':'걷기');el('walk-speed').setAttribute('aria-pressed',String(fast));}
 el('walk-speed').onclick=()=>{fast=!fast;speedUI();};
 el('walk-follow').onclick=()=>{follow=!follow;el('walk-follow').setAttribute('aria-pressed',String(follow));if(follow)viewFocus();};
 function vehicleUI(){
  el('walk-car').textContent=vehicle?'내려서 걷기':'🏎 스포츠카 타기';
  el('walk-car').setAttribute('aria-pressed',String(vehicle));
  el('walk-follow').setAttribute('aria-pressed',String(follow));
  el('drive-dashboard').hidden=!vehicle;
  el('walk-instruction').textContent=vehicle?'▲ 가속 · ◀ ▶ 교차로 조향 · ▼ 또는 Space 제동 · Shift 부스트':'방향키·WASD 또는 버튼을 길게 누르세요. 지도에서 가까운 곳을 누르면 이동합니다.';
  speedUI();
 }
 function loadRoads(){
  roadsPromise??=fetch('./data/hwaseong-roads.json.gz').then(response=>{
   if(!response.ok)throw Error('Road data unavailable');
   return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
  }).then(data=>new RoadNetwork(data)).catch(error=>{roadsPromise=null;throw error;});
  return roadsPromise;
 }
 el('walk-car').onclick=()=>board();
 async function board(departure){
  if(boarding)return;
  const old=walker;
  let next;
  if(!vehicle){
   boarding=true;el('walk-car').disabled=true;say('차도 지도를 불러오는 중이에요.');
   try {
    const roads=await loadRoads();
    if(!active||walker!==old)return;
    let nearby;
    if(departure){
      const cityHall=PLACES.find(p=>p.id==='cityhall');
      const hub=roads.nearest(cityHall.center,100);
      nearby=hub&&roads.nearest(departure,1500,roads.reachableFrom(hub));
      nearby??=roads.nearest(departure,1500);
    }
    const startPoint=nearby?roads.point(nearby.edge,nearby.t):old.point;
    next=new MapDriver(startPoint,geometry,roads,(adapter.bearing?.()||0)*Math.PI/180);
    if(!next.position){say('100m 안에 차도가 있어야 탑승할 수 있어요. 차도 가까이 이동해 주세요.');return;}
   }catch{if(active&&walker===old)say('차도 지도를 불러오지 못했어요. 스포츠카 버튼을 눌러 다시 시도해 주세요.');return;}
   finally{boarding=false;el('walk-car').disabled=false;}
  }else{
   next=new MapWalker(old.point,geometry);
   next.heading=old.heading;
  }
  clearInput();
  next.distance=old.distance;
  vehicle=!vehicle;fast=false;follow=vehicle;walker=next;
  adapter.start(state());viewFocus();vehicleUI();paint();
  if(vehicle&&departure&&sight){
   if(walker.targetAt(sight.point,750)){
    sightRoute={route:walker.target,end:walker.targetEnd};
    el('walk-compact').hidden=false;compactPanel(true);
    try{adapter.itinerary?.([walker.point,...walker.target.map(leg=>walker.roads.point(leg.edge,leg.end))],walker.roads);}catch(e){console.warn('관광 경로 표시',e);}
    say(sight.name+' 인근으로 자동 주행 중 · '+sight.description);
   }else say('이 도로에서 '+sight.name+'까지 연결되는 길을 찾지 못했어요.');
   return;
  }
  say(vehicle?'스포츠카 탑승! 연결된 차도에서 주행할 수 있어요.':'스포츠카에서 내렸어요.');
 };
 el('drive-turn').onclick=()=>{
  if(!vehicle)return;
  if(!walker.turnAround()){say('양방향 차도에서 완전히 멈춘 뒤 유턴하세요.');return;}
  viewFocus();paint();say('차량 방향을 돌렸어요.');
 };
 el('walk-pause').onclick=()=>{clearInput();say('잠시 쉬고 있어요.');};
 for(const button of host.querySelectorAll('[data-step]')){const vector=button.dataset.step.split(',').map(Number);button.addEventListener('pointerdown',e=>{e.preventDefault();clearInput(false);pointer=vector;button.setPointerCapture?.(e.pointerId);});for(const event of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(event,()=>{pointer=null;});button.addEventListener('click',e=>{if(e.detail===0){if(vehicle)walker.drive(.1,vector,fast,movementBearing());else walker.step(.1,vector,fast?9:3,movementBearing());paint();}});}
 const keyName=e=>e.key.length===1?e.key.toLowerCase():e.key;
 function keydown(e){const key=keyName(e);if(!active||document.querySelector('dialog[open]')||e.target.closest?.('input,select,textarea,[contenteditable=true]')||e.ctrlKey||e.altKey||e.metaKey)return;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d',...(vehicle?['Shift',' ']:[])].includes(key)){e.preventDefault();e.stopPropagation();keys.add(key);}}
 window.addEventListener('keydown',keydown,true);window.addEventListener('keyup',e=>keys.delete(keyName(e)),true);window.addEventListener('blur',()=>{if(!document.querySelector('#sight-view[open]'))clearInput();});document.addEventListener('visibilitychange',()=>{clearInput();last=performance.now();});
 return {get active(){return active;},setAdapter(next){const wasActive=active;if(active){cancelAnimationFrame(frame);clearInput();resetEye();adapter.stop();}adapter=next;el('walk-toggle').disabled=!adapter||!geometry;if(wasActive&&adapter){adapter.start(state());viewFocus();last=performance.now();frame=requestAnimationFrame(tick);}else if(wasActive)stop();startWhenReady();},pick(point){if(!active)return false;if(vehicle?walker.targetAt(point,120):walker.targetAt(point))say(vehicle?'목적지 주행 중 · 속력을 바꾸거나 ■ 버튼으로 멈출 수 있어요.':'선택한 곳으로 이동 중 · ■ 버튼으로 멈출 수 있어요.');else say(vehicle?'현재 위치에서 연결되는 차도 가까이를 선택하세요.':'코리요와 300 m 이내인 지점을 선택하세요.');return true;},place(point){if(!active)return;clearInput();if(walker.place(point)){paint();viewFocus();say('선택한 지역에서 산책을 이어갑니다.');}else say(vehicle?'선택한 지역의 100m 안에 차도가 없어요.':'가까운 화성시 지점을 선택하세요.');},stop};
}
