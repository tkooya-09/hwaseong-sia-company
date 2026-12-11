import {buildingRecord} from './digital-building.js';
import {createCutaway,CUTAWAY_GAP} from './cutaway.js';
import {FLOOR_PITCH,floorViewport} from './floor-view.js';
import {EYE_HEIGHT,CORRIDOR_SPAWN,stairRoute,ROOMS_PER_ZONE} from './interior-layout.js';
import {icon} from './ui-icons.js';
import * as T from './game/three.module.js';
import {createLandscape} from './game/landscape.js';
import {createCharacter} from './game/characters.js';
import {MAP,toMap,WORLD_EXPANSION,OUTDOOR_BUILDING_SCALE} from './game/layout.js';
import {moveOnGround} from './game/dongtan-streets.js';
import {createViewControls} from './game/view-controls.js';
import {placeLabels} from './game/scene-labels.js';
import {createInterior,FLOOR_GAP} from './interior.js';
import {BUILDINGS,roomsFor,zoneRooms,zonesFor,buildingFor,floorLabel,TOTAL_ROOMS,OFFICIAL_DEPARTMENT_COUNT,SOURCES,ALL_DOCUMENTS,SAVE_KEY,loadProgress,collect,floorRoom} from './company-data.js';
import {GEO_LOCATIONS} from './game/geo-locations.js';
import {findIndoorPath} from './indoor-navigation.js';
const $=id=>document.getElementById(id),escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// All persistent action icons use the same visual weight.
$('menu').innerHTML=icon('menu');$('zoom-in').innerHTML=icon('plus');$('zoom-out').innerHTML=icon('minus');
$('view-toggle').innerHTML=icon('settings')+'<span>화면</span>';
$('interact').innerHTML='<span>'+icon('search')+'</span><b>살펴보기</b>';
$('collection').innerHTML='<span>'+icon('archive')+'</span><b>문서함</b>';
$('collection-top').querySelector('span').innerHTML=icon('archive');
$('exit').innerHTML=icon('back')+'<span>밖으로</span>';
document.body.classList.add('welcome');$('reload').onclick=()=>location.reload();
try{init()}catch(error){$('welcome').hidden=true;$('error').hidden=false;$('error-text').textContent=error.message;console.error(error)}
// Soft office light box for reflections on glass, metal and polished floors. Generated once on the GPU.
function officeEnvironment(renderer){try{const s=new T.Scene(),geo=new T.BoxGeometry(1,1,1),room=new T.Mesh(geo,new T.MeshStandardMaterial({side:T.BackSide,color:'#d9ded6',roughness:1}));room.scale.set(40,16,40);room.position.y=8;s.add(room);s.add(new T.AmbientLight('#ffffff',1.1));
 const glow=(x,y,z,w,h,d,k,c='#fff6e6')=>{const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k)}));m.position.set(x,y,z);m.scale.set(w,h,d);s.add(m)};
 for(const x of [-10,0,10])for(const z of [-10,0,10])glow(x,15.8,z,5,.2,1.6,4.5);glow(-19.8,7,0,.2,7,26,2.6,'#eaf4ff');glow(19.8,7,0,.2,7,26,1.8,'#eaf4ff');glow(0,2,19.8,30,4,.2,.55,'#cfe0d2');
 const pm=new T.PMREMGenerator(renderer),tex=pm.fromScene(s,.035).texture;pm.dispose();s.traverse(o=>o.material?.dispose());geo.dispose();return tex}catch(e){console.warn('environment light skipped:',e.message);return null}}
function init(){
 let storage;try{storage=localStorage}catch{storage={getItem:()=>null,setItem:()=>{throw Error('Storage unavailable')}}}
 const progress=loadProgress(storage),outside=new T.Scene(),inside=new T.Scene(),camera=new T.PerspectiveCamera(47,1,.1,1800);outside.name='hwaseong-outdoors';inside.name='sia-interior';outside.background=new T.Color('#c5e2df');outside.fog=new T.FogExp2('#d3e5d9',.0011/WORLD_EXPANSION);inside.background=new T.Color('#dbe4d7');
 let renderer;try{renderer=new T.WebGLRenderer({canvas:$('world'),antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false}catch(e){renderer=null;console.warn('2D fallback:',e.message)}
 function lighting(scene,room){const ibl=room&&renderer?officeEnvironment(renderer):null;if(ibl)scene.environment=ibl;scene.add(new T.HemisphereLight(room?'#fffdf2':'#fff5db','#a0b298',room?(ibl?1.05:2.1):2));const sun=new T.DirectionalLight('#fff5dc',room?(ibl?1.55:1.9):2);sun.position.set(-40,80,60);if(!room)sun.position.multiplyScalar(WORLD_EXPANSION);sun.castShadow=!!renderer;sun.shadow.mapSize.setScalar(room&&Math.min(innerWidth,innerHeight)>700?2048:1024);sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;Object.assign(sun.shadow.camera,{left:room?-35:-140*WORLD_EXPANSION,right:room?35:140*WORLD_EXPANSION,top:room?35:130*WORLD_EXPANSION,bottom:room?-35:-130*WORLD_EXPANSION,near:1,far:300*WORLD_EXPANSION});scene.add(sun)}lighting(outside,false);lighting(inside,true);
 const world=createLandscape(outside,storage),hero=createCharacter('koriyo');let interior=createInterior(inside),cutaway=null,cutawayFlat=null;let selectedZones={};hero.root.scale.setScalar(.65);outside.add(hero.root);const pos=hero.root.position,buildings=BUILDINGS.map(b=>{const point=world.doors.find(d=>d.key===b.key);if(!point)throw Error('건물 입구 누락: '+b.name);return {...b,point}});
 const start=world.safeSpawn({x:buildings[0].point.x+3,z:buildings[0].point.z+3});pos.set(start.x,0,start.z);
 let building=null,floor=0,zone=0,started=false,modal=false,dollhouse=false,immersive=false,firstPerson=false,lookPitch=0,wide=false,distance=31,yaw=.12,pitch=.95,phase=0,time=0,last=0,checkAt=0,saveAt=0,contextLost=false,nearest=null,route=[],routeTarget=null,currentRoom=null,flat=null,toastTimer=0,warned=false,stairsLockedUntil=0;
 let outsideReturn={x:pos.x,z:pos.z},outsideDistance=31;const mapCenter=new T.Vector3(0,0,-3),keys=new Set(),joy={x:0,y:0},panel=$('panel'),body=$('panel-body'),raycaster=new T.Raycaster(),pointer=new T.Vector2(),projection=new T.Vector3();
 let orbitView=null;
 const buildingLabels=buildings.map(b=>label(b.name,'building-label',()=>buildingInfo(b)));
 let docLabels=[],roomLabels=[],stairLabels=[],overviewLabels=[],cutawayLabels=[];
 const activeRooms=()=>roomsFor(building?.id||'gibae');
 const roomById=id=>activeRooms().find(r=>r.id===id);
 const currentZone=f=>selectedZones[f]??0;
 function syncInteriorLabels(){
  [...docLabels,...roomLabels,...stairLabels,...overviewLabels,...cutawayLabels].forEach(b=>b.remove());
  docLabels=interior.targets.map(t=>label('▤ '+roomById(t.room).docs[t.index][0],'document-label',()=>walkToDocument(t)));
  roomLabels=interior.roomDoors.map(d=>label(roomById(d.room).name,'room-label',()=>walkToRoom(d.room)));
  overviewLabels=interior.officeSlots.map(r=>{const b=label(r.name,'room-label overview-room-label',()=>{if(!r.vacant)walkToRoom(r.id)});b.disabled=!!r.vacant;return b});
  cutawayLabels=building?building.levels.map((name,f)=>label(name,'cutaway-floor-label',()=>changeFloor(f))):[];
  stairLabels=interior.stairTargets.map(t=>label(t.label+' 계단','stair-label',()=>walkToStairs(t.direction)));
 }
 function rebuildInterior(){interior.dispose();cutaway?.dispose();cutaway=building?createCutaway(inside,building.id,selectedZones):null;interior=createInterior(inside,building?.id||'gibae',selectedZones);interior.setBuilding(building?.id||'gibae',progress.found);interior.setFloor(floor,dollhouse);syncInteriorLabels();if(renderer)renderer.shadowMap.needsUpdate=true}
 syncInteriorLabels();

 function label(text,cls,click){const b=document.createElement('button');b.className='scene-label '+cls;b.textContent=text;b.onclick=click;b.hidden=true;$('labels').append(b);return b}
 function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3300)}
 function persist(){progress.layoutVersion=3;progress.building=building?.id||null;progress.floor=floor;progress.zone=zone;try{storage.setItem(SAVE_KEY,JSON.stringify(progress))}catch{if(!warned){warned=true;toast('이 브라우저에서는 진행 기록을 저장할 수 없어요.')}}}
 function release(){keys.clear();joy.x=joy.y=0;$('stick').style.transform='';controls?.release()}
 function refresh(){const n=progress.found.length;$('task-compact').textContent=n+' / '+ALL_DOCUMENTS.length;$('count').textContent=n;$('progress').style.width=(n/ALL_DOCUMENTS.length*100)+'%';if(building){interior.setBuilding(building.id,progress.found);const bdocs=ALL_DOCUMENTS.filter(d=>d.building===building.id),done=bdocs.filter(d=>progress.found.includes(d.id)).length;$('task-compact').textContent=done+' / '+bdocs.length;$('progress').style.width=(done/bdocs.length*100)+'%';$('task-title').textContent=done===bdocs.length?'이 건물의 문서를 모두 찾았어요!':building.short+' 문서 '+done+' / '+bdocs.length;$('task-detail').textContent=dollhouse?'층이나 사무실을 누르면 안으로 들어갑니다.':routeTarget?'코리요가 선택한 장소로 이동 중이에요.':'빛나는 문서를 누르거나 가까이에서 E를 눌러요.'}else{$('task-title').textContent=n===ALL_DOCUMENTS.length?'SIA 문서 탐험을 완성했어요!':'건물 안의 이야기를 찾아보세요';$('task-detail').textContent='건물 이름을 누르거나 입구에서 들어가세요.'}}
 function setLocation(){if(building){currentRoom=floorRoom(pos.x,pos.z,floor,building.id,zone);$('location').textContent=building.name;$('room-name').textContent=dollhouse?'건물 단면 · 층을 눌러 들어가기':floorLabel(building.id,floor)+' · '+(currentRoom?.name||(Math.abs(pos.x)<2.3&&Math.abs(pos.z)<6?'중앙 계단':'연결 복도'));$('zone-tools').querySelectorAll('[data-room-shortcut]').forEach(b=>b.setAttribute('aria-current',b.dataset.roomShortcut===currentRoom?.id?'location':'false'))}else{$('location').textContent='화성시 지도';$('room-name').textContent=world.region(pos.x,pos.z).split(' · ')[0]}}
 function openPanel(title,kicker='SIA COMPANY'){closeSceneTools();release();route=[];routeTarget=null;modal=true;$('panel-title').textContent=title;$('panel-kicker').textContent=kicker;body.replaceChildren();if(!panel.open)panel.showModal()}
 function closePanel(){panel.close();modal=false;release()}
 $('panel-close').onclick=closePanel;panel.addEventListener('close',()=>{modal=false;release()});panel.addEventListener('click',e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel()}});
 function setFirstPerson(enabled){
  if(enabled&&(!building||!renderer))return;
  if(enabled===firstPerson)return;
  release();route=[];routeTarget=null;
  if(enabled){
   if(dollhouse)changeFloor(floor);
   orbitView={distance,yaw,pitch,immersive,wide};
   firstPerson=true;lookPitch=.04;wide=false;immersive=false;
  }else{
   firstPerson=false;
   if(orbitView)({distance,yaw,pitch,immersive,wide}=orbitView);
   orbitView=null;
  }
  updateTools();
  if(enabled)toast('1인칭 · 화면을 드래그해 둘러보고, 조작판으로 걸어보세요.');
 }
 function closeSceneTools(){
  document.body.classList.remove('floor-picker-open','view-tools-open');
  $('floor-picker').setAttribute('aria-expanded','false');$('view-toggle').setAttribute('aria-expanded','false');
  labelBoundsAt=-Infinity;
 }
 function toggleSceneTools(kind){
  release();
  const show=!document.body.classList.contains(kind);closeSceneTools();
  if(show){document.body.classList.add(kind);$(kind==='floor-picker-open'?'floor-picker':'view-toggle').setAttribute('aria-expanded','true')}
 }
 $('floor-picker').onclick=()=>toggleSceneTools('floor-picker-open');
 $('view-toggle').onclick=()=>toggleSceneTools('view-tools-open');
 $('detail-view').onclick=()=>$('room-view').click();
 document.addEventListener('pointerdown',e=>{if(!e.target.closest?.('#scene-tools,#floor-tools,#view-tools'))closeSceneTools()});
 window.addEventListener('keydown',e=>{if(e.key==='Escape'){const hadFloor=$('floor-picker').getAttribute('aria-expanded')==='true',hadView=$('view-toggle').getAttribute('aria-expanded')==='true';closeSceneTools();if(hadFloor)$('floor-picker').focus();else if(hadView)$('view-toggle').focus()}});
 function updateTools(){
  closeSceneTools();
  $('floor-picker').hidden=!building;
  $('floor-picker').innerHTML=(building?(dollhouse?'층':floorLabel(building.id,floor)):'층')+icon('down');
  $('floor-picker').setAttribute('aria-label',building?(dollhouse?'층 선택 열기':floorLabel(building.id,floor)+' · 층 선택 열기'):'층 선택 열기');
  $('detail-view').hidden=!building;
  $('detail-view').disabled=firstPerson;
  $('detail-view').textContent=immersive?'넓게':'가까이';
  $('detail-view').setAttribute('aria-pressed',String(immersive));
  labelBoundsAt=-Infinity;
  document.body.classList.toggle('first-person',firstPerson);
  document.body.classList.toggle('floor-overview',!!building&&wide&&!dollhouse&&!firstPerson);
  interior.setOverview(!!building&&(dollhouse||wide||building.id==='cityhall')&&!firstPerson);
  if(renderer)renderer.shadowMap.needsUpdate=true;
  $('floor-overview').setAttribute('aria-pressed',String(dollhouse));
  interior.root.visible=!dollhouse;if(cutaway)cutaway.root.visible=dollhouse;
  $('camera-tools').hidden=!building;
  $('city-walk').hidden=building?.id!=='cityhall'||firstPerson||(!dollhouse&&!wide);interior.setFirstPersonDetail?.(firstPerson);
  document.body.classList.toggle('city-office',building?.id==='cityhall');
  $('first-person').disabled=!renderer;
  $('first-person').title=renderer?'코리요의 눈높이로 둘러보기':'1인칭은 3D 화면에서 사용할 수 있어요';
  $('first-person').innerHTML=icon(firstPerson?'overview':'eye')+'<span>'+(firstPerson?'위에서 보기':'1인칭')+'</span>';
  $('first-person').setAttribute('aria-label',firstPerson?'위에서 보는 시점으로 전환':'1인칭 시점으로 전환');
  $('first-person').setAttribute('aria-pressed',String(firstPerson));
  $('crosshair').hidden=!firstPerson;
  $('room-view').disabled=firstPerson;
  hero.root.visible=!firstPerson&&!dollhouse;
  camera.fov=firstPerson?72:47;
  camera.near=firstPerson ? .06 : .1;
  camera.updateProjectionMatrix();
  $('room-view').hidden=!building;$('room-view').setAttribute('aria-pressed',String(immersive));$('room-view').textContent=immersive?'넓게 보기':'가까이 보기';
  $('floor-tools').hidden=$('exit').hidden=$('zone-tools').hidden=!building;
  $('explore').innerHTML='<span>'+icon('building')+'</span><b>'+(building?'부서 찾기':'건물 찾기')+'</b>';
  $('view').textContent=building?(wide?'가까이':'한 층'):wide?'복귀':'전체';$('view').setAttribute('aria-pressed',String(wide));document.body.classList.toggle('dollhouse',dollhouse);document.body.classList.toggle('indoors',!!building);
  if(building){
   $('floor-tools').innerHTML=building.levels.map((name,f)=>`<button data-floor="${f}" aria-pressed="${!dollhouse&&f===floor}">${name}</button>`).reverse().join('')+'<button id="all-floors" aria-pressed="'+dollhouse+'" aria-label="건물 정면 단면 보기">▥</button>';
   const activeFloor=$('floor-tools').querySelector('[aria-pressed="true"]');if(activeFloor)$('floor-tools').scrollTop=Math.max(0,activeFloor.offsetTop-($('floor-tools').clientHeight-activeFloor.offsetHeight)/2);
   document.querySelectorAll('[data-floor]').forEach(b=>b.onclick=()=>changeFloor(Number(b.dataset.floor)));$('all-floors').onclick=toggleAllFloors;
   const available=zonesFor(building.id,floor),visibleRooms=zoneRooms(building.id,floor,zone);
   $('zone-tools').innerHTML='<div class="zone-heading"><button id="zone-prev" aria-label="이전 부서 구역" '+(zone===available[0]?'disabled':'')+'>'+icon('chevron')+'</button><span>'+floorLabel(building.id,floor)+' · '+(zone+1)+' / '+available.length+' 구역</span><button id="zone-next" aria-label="다음 부서 구역" '+(zone===available.at(-1)?'disabled':'')+'>'+icon('chevron')+'</button></div><div class="room-directory">'+[0,2,4,1,3,5].map(slot=>{const r=visibleRooms.find(r=>r.slot===slot),tag=(slot%2?'오른쪽':'왼쪽')+' '+(Math.floor(slot/2)+1);return r?'<button data-room-shortcut="'+r.id+'"><small>'+tag+'</small><b>'+escape(r.name)+'</b></button>':'<span class="vacant-room"><small>'+tag+'</small>공용 사무실</span>'}).join('')+'</div>';
   $('zone-tools').classList.add('six-rooms');
   $('zone-prev').onclick=()=>changeZone(zone-1);$('zone-next').onclick=()=>changeZone(zone+1);$('zone-tools').hidden=dollhouse;
   $('zone-tools').querySelectorAll('[data-room-shortcut]').forEach(b=>b.onclick=()=>walkToRoom(b.dataset.roomShortcut));

  }
  $('stairs-up').hidden=$('stairs-down').hidden=!building;
  if(building){$('stairs-up').disabled=floor>=building.levels.length-1;$('stairs-down').disabled=floor===0;$('stairs-up').textContent=floor<building.levels.length-1?'↑ '+floorLabel(building.id,floor+1)+' 계단':'최상층';$('stairs-down').textContent=floor>0?'↓ '+floorLabel(building.id,floor-1)+' 계단':'최하층'}
  $('context-action').hidden=true;refresh();setLocation();
 }

 function enterBuilding(b){closePanel();setFirstPerson(false);release();route=[];routeTarget=null;outsideReturn={x:b.point.x,z:b.point.z};if(!building)outsideDistance=Math.min(distance,45);building=b;floor=b.entryFloor;zone=0;selectedZones={};dollhouse=false;immersive=false;wide=true;rebuildInterior();inside.add(hero.root);hero.root.scale.setScalar(.45);pos.set(interior.spawn.x,0,interior.spawn.z);yaw=0;pitch=FLOOR_PITCH;distance=interiorViewDistance();hero.root.visible=true;updateTools();persist();if(renderer)renderer.shadowMap.needsUpdate=true;if(b.id==='cityhall'){showCityWalk();toast('코리요와 시청 탐험 · 왼쪽 조작판으로 걷고 부서 이름을 눌러 이동해요.')}else{showBuildingCutaway();toast('사진처럼 열린 건물 · 층이나 사무실을 눌러 들어가세요.')}}
 function exitBuilding(){if(!building)return;setFirstPerson(false);release();route=[];routeTarget=null;outside.add(hero.root);hero.root.scale.setScalar(.65);const p=world.safeSpawn(outsideReturn);pos.set(p.x,0,p.z);building=null;dollhouse=false;wide=false;hero.root.visible=true;distance=outsideDistance;yaw=.12;pitch=.95;updateTools();persist();if(renderer)renderer.shadowMap.needsUpdate=true}
 function changeFloor(f,stairs=0){if(!building||f<0||f>=building.levels.length)return;release();route=[];routeTarget=null;floor=f;zone=currentZone(f);dollhouse=false;wide=!firstPerson&&!immersive;interior.setFloor(f);hero.root.visible=!firstPerson;
  if(stairs){pos.set(stairs>0?1.15:-1.15,0,stairs>0?-5.8:5.8);yaw=stairs>0?0:Math.PI;stairsLockedUntil=time+.8}else{pos.set(interior.corridorSpawn.x,0,interior.corridorSpawn.z);yaw=0}
  if(wide)yaw=0;pitch=immersive?.62:FLOOR_PITCH;distance=wide?interiorViewDistance():immersive?20:42;updateTools();persist();if(renderer)renderer.shadowMap.needsUpdate=true;
  if(stairs)toast(floorLabel(building.id,floor)+'에 도착했어요.');
 }
 function changeZone(z){if(!building||!zonesFor(building.id,floor).includes(z))return;release();route=[];routeTarget=null;zone=z;selectedZones[floor]=z;dollhouse=false;wide=!firstPerson&&!immersive;rebuildInterior();hero.root.visible=!firstPerson;pos.set(interior.corridorSpawn.x,0,interior.corridorSpawn.z);yaw=0;pitch=immersive?.62:FLOOR_PITCH;distance=wide?interiorViewDistance():immersive?20:42;updateTools();persist()}
 function showBuildingCutaway(){if(!building)return;setFirstPerson(false);release();route=[];routeTarget=null;dollhouse=true;immersive=false;wide=false;interior.setFloor(floor,true);yaw=-.10;pitch=.12;distance=overviewDistance();updateTools()}
 function toggleAllFloors(){if(!building)return;if(dollhouse)changeFloor(floor);else showBuildingCutaway()}

 function interiorViewDistance(all=false){
  const bounds=cutaway?.bounds,top=all?bounds.y:6,cy=all?top/2:0,aspect=innerWidth/innerHeight,tan=Math.tan(camera.fov*Math.PI/360),mobile=innerWidth<=700&&innerHeight>540;
  const vp=floorViewport(innerWidth,innerHeight),fy=vp.height/innerHeight*.92,fx=vp.width/innerWidth*(all?.82:.92);let fit=50;
  for(const x of (all?[-bounds.x,bounds.x]:[-interior.bounds.x,interior.bounds.x]))for(const z of (all?[-bounds.z,bounds.z]:[-interior.bounds.z,interior.bounds.z]))for(const y of [all?-.5:-4.5,top]){
   const yy=y-cy,h=Math.cos(yaw)*x-Math.sin(yaw)*z,v=-Math.sin(yaw)*Math.sin(pitch)*x+Math.cos(pitch)*yy-Math.cos(yaw)*Math.sin(pitch)*z,d=Math.sin(yaw)*Math.cos(pitch)*x+Math.sin(pitch)*yy+Math.cos(yaw)*Math.cos(pitch)*z;
   fit=Math.max(fit,d+Math.abs(h)/(tan*aspect*fx),d+Math.abs(v)/(tan*fy));
  }
  return fit;
 }
 function overviewDistance(){return interiorViewDistance(true)}

 function outdoorOverviewDistance(){
  if(!renderer)return 310*WORLD_EXPANSION;
  const tangent=Math.tan(camera.fov*Math.PI/360),aspect=innerWidth/innerHeight,halfW=MAP.width*MAP.scale/2,halfH=MAP.height*MAP.scale/2;
  return Math.max(halfW/(tangent*aspect)+halfH*Math.cos(1.2),halfH*Math.sin(1.2)/tangent+halfH*Math.cos(1.2))*1.25;
 }
 function outdoorZoomLimit(){return Math.max(600,outdoorOverviewDistance()*1.4)}
 function buildingInfo(b){if(!started)return;const geo=GEO_LOCATIONS[b.id],record=buildingRecord(b.id);openPanel(b.name,'VISIT · '+b.subtitle);const count=progress.found.filter(id=>id.startsWith(b.id+':')).length;body.innerHTML=`<div class="completion"><strong>${b.icon} ${count}<small> / ${roomsFor(b.id).length*2}</small></strong><p>${b.levels.length}개 층, ${roomsFor(b.id).length}개 부서·업무방에 문서가 놓여 있어요.</p></div><p class="place-address">⌖ ${geo.address}<br><a href="${geo.source}" target="_blank" rel="noopener">실제 위치 확인 ↗</a></p><details class="building-record"><summary>건물 정보 · 층별 인테리어</summary><p>공개 주소를 연결한 체험 모델 · 실측 도면과 실시간 데이터는 아직 연결되지 않았습니다.</p><div class="floor-style-list">${record.floors.map(f=>`<span><b>${f.label}</b> ${f.style} <small>${f.zoneCount}개 구역</small></span>`).join('')}</div><p class="notice">위치 ${geo.lat.toFixed(5)}, ${geo.lon.toFixed(5)} · 모델 ${record.id}</p></details><p class="intro-text">${b.id==='cityhall'?'코리요와 직원 사무실·회의실을 직접 돌아다녀 보세요. 건물 전체 버튼으로 5층 단면을 볼 수 있습니다.':'문을 열면 건물의 단면을 한눈에 볼 수 있습니다.'} 코리요를 움직여 책상과 책장을 살펴보고, 빛나는 문서를 찾아보세요.</p><div class="button-row"><button class="primary" id="enter-building">건물 들어가기</button><button class="secondary" id="go-entrance">입구로 이동</button></div><p class="notice">주요 4개 건물의 방향과 거리는 공개 주소 좌표를 기준으로 보정했습니다. 시청과 AI혁신센터 사이 간격은 출입을 위해 확대했습니다. 외관은 제공된 사진을 반영했습니다. 부서명은 공식 안내를 참고했습니다. 시청 내부는 지상 1~5층 체험 모델이며 실제 층수·도면과 다릅니다. 한 구역은 왼쪽 3개 방, 중앙 계단, 오른쪽 3개 방으로 구성됩니다.</p>`;$('enter-building').onclick=()=>enterBuilding(b);$('go-entrance').onclick=()=>{closePanel();if(building)exitBuilding();const p=world.safeSpawn(b.point);pos.set(p.x,0,p.z);wide=false;distance=30;updateTools();toast(b.name+' 입구 · 들어가기 버튼을 눌러보세요.')}}
 function buildingList(){openPanel('어느 건물로 갈까요?','HWASEONG · 4 BUILDINGS');body.innerHTML=buildings.map(b=>`<button class="building-card" data-building="${b.id}"><span class="building-icon">${b.icon}</span><span class="building-copy"><b>${b.name}</b><small>${b.subtitle}</small></span><em>${progress.found.filter(id=>id.startsWith(b.id+':')).length} / ${roomsFor(b.id).length*2}</em></button>`).join('')+'<p class="notice">시청·AI혁신센터·기배동·종합경기타운의 위치를 공개 주소 좌표 기준으로 보정했습니다. 북쪽이 지도 위쪽입니다. 인접 건물 간격, 도로와 나머지 배경 시설은 게임에 맞게 조정했습니다.</p>';body.querySelectorAll('[data-building]').forEach(b=>b.onclick=()=>buildingInfo(buildings.find(p=>p.id===b.dataset.building)))}
 function rooms(){
  if(!building)return buildingList();openPanel(building.short+' · 부서·방 찾기',roomsFor(building.id).length+' ROOMS');
  body.innerHTML='<label class="search-label" for="room-search">부서·방 검색</label><input id="room-search" type="search" placeholder="부서 이름을 입력하세요" autocomplete="off"><div class="tabs" id="room-filters"><button data-room-floor="all" class="active">모든 층</button>'+building.levels.map((name,f)=>`<button data-room-floor="${f}">${name}</button>`).join('')+'</div><p id="room-results" role="status"></p><div id="room-list"></div><p class="notice">공식 부서명과 청사 안내를 참고했습니다. 방·구역은 탐험을 위한 가상 배치이며 외부 소재 부서는 교류 공간으로 표시합니다. 이름을 누르면 해당 구역의 복도에서 출발해 문으로 걸어갑니다.</p><p class="source-links"><a href="'+SOURCES.floors+'" target="_blank" rel="noopener">공식 청사 안내</a> · <a href="'+SOURCES.organization+'" target="_blank" rel="noopener">공식 조직도</a></p>';
  let ff='all';function render(){const q=$('room-search').value.replace(/\s/g,'').toLowerCase(),list=activeRooms().filter(r=>(ff==='all'||r.floor===Number(ff))&&(r.name+r.group).replace(/\s/g,'').toLowerCase().includes(q));
   $('room-results').textContent=list.length+'개 부서·업무방';$('room-list').innerHTML=list.map(r=>{const n=progress.found.filter(id=>id.startsWith(building.id+':'+r.id+':')).length;return `<button class="room-card" data-room="${r.id}"><span>${r.icon}</span><div><b>${floorLabel(building.id,r.floor)} · ${r.name}</b><small>${r.group} · ${r.zone+1}구역<br>${r.location}</small></div><em>${n} / 2</em></button>`}).join('')||'<p class="empty-result">검색된 부서가 없어요. 다른 이름을 입력해 주세요.</p>';
   body.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{const id=b.dataset.room;closePanel();walkToRoom(id)})}
  $('room-search').oninput=render;body.querySelectorAll('[data-room-floor]').forEach(b=>b.onclick=()=>{ff=b.dataset.roomFloor;body.querySelectorAll('[data-room-floor]').forEach(x=>x.classList.toggle('active',x===b));render()});render();
 }

 function walkToStairs(direction){
  if(!started||!building||modal||floor+direction<0||floor+direction>=building.levels.length)return;
  if(dollhouse)changeFloor(floor);
  const {entry,end}=stairRoute(direction),path=findIndoorPath(pos,entry,interior.obstacles[floor]);
  if(!path.length&&Math.hypot(pos.x-entry.x,pos.z-entry.z)>1)return toast('복도에서 계단을 다시 선택해 주세요.');
  route=[...path,entry,end];routeTarget={type:'stairs',direction};if(!firstPerson&&!wide)distance=immersive?20:34;closeSceneTools();refresh();
 }
 function nearStairs(){return building?interior.stairTargets.find(t=>t.floor===floor&&Math.hypot(pos.x-t.x,pos.z-t.z)<1.8):null}
 $('stairs-up').onclick=()=>walkToStairs(1);$('stairs-down').onclick=()=>walkToStairs(-1);
 function walkToRoom(id){const r=activeRooms().find(r=>r.id===id);if(!building||!r||modal)return;if(dollhouse||r.floor!==floor)changeFloor(r.floor);if(r.zone!==zone)changeZone(r.zone);const d=interior.roomDoors.find(p=>p.room===id),path=findIndoorPath(pos,d.target,interior.obstacles[floor]);if(!path.length&&Math.hypot(pos.x-d.target.x,pos.z-d.target.z)>.8)return toast('이동 공간을 조금 확보한 뒤 다시 눌러주세요.');route=path;routeTarget={type:'room',id};if(!firstPerson&&!wide)distance=immersive?20:34;refresh()}
 function walkToDocument(t){if(!started||!building||modal||progress.found.includes(t.id)||t.floor!==floor||dollhouse)return;if(Math.hypot(pos.x-t.approach.x,pos.z-t.approach.z)<2)return takeDocument(t);const path=findIndoorPath(pos,t.approach,interior.obstacles[floor]);if(!path.length)return toast('책상 안쪽 통로로 조금 이동한 뒤 다시 눌러보세요.');route=path;routeTarget={type:'document',id:t.id};if(!firstPerson&&!wide)distance=immersive?20:33;refresh()}
 function documentView(d,newly=false){openPanel(newly?'새 문서를 찾았어요!':'수집한 문서','DOCUMENT ARCHIVE');body.innerHTML=`<div class="doc-cover"><small>HWASEONG SIA COMPANY</small><h3>${escape(d.title)}</h3><p>${d.buildingName} · ${floorLabel(d.building,d.floor)} ${d.roomName}</p></div><div class="doc-detail"><p>${escape(d.intro)}</p><ul>${d.steps.map(t=>'<li>'+escape(t)+'</li>').join('')}</ul></div><div class="button-row"><button id="continue" class="primary">${newly?'계속 찾아보기':'탐험으로 돌아가기'}</button><button id="archive-back" class="secondary">문서함</button></div><p class="notice">게임을 위한 가상 문서입니다. 실제 행정 문서나 비공개 업무 자료가 아닙니다.</p>`;$('continue').onclick=closePanel;$('archive-back').onclick=archive}
 function takeDocument(t){if(!building||dollhouse||t.floor!==floor||Math.hypot(pos.x-t.approach.x,pos.z-t.approach.z)>2.3)return false;if(!collect(progress,t.id))return false;route=[];routeTarget=null;t.mesh.visible=false;refresh();persist();documentView(ALL_DOCUMENTS.find(d=>d.id===t.id),true);return true}
 function archive(){openPanel('SIA 문서함','YOUR DOCUMENT COLLECTION');let filter='all';body.innerHTML=`<div class="completion"><strong>${progress.found.length}<small> / ${ALL_DOCUMENTS.length}</small></strong><p>${progress.found.length===ALL_DOCUMENTS.length?'모든 문서를 모았어요. SIA 기록 탐험가가 되었어요!':'찾은 문서는 언제든 다시 펼쳐볼 수 있어요.'}</p></div><div class="tabs"><button class="active" data-filter="all">전체</button>${BUILDINGS.map(b=>`<button data-filter="${b.id}">${b.short}</button>`).join('')}</div><div id="archive-list"></div><p class="notice">진행 기록은 현재 브라우저에 자동 저장됩니다.</p>`;function render(){const docs=ALL_DOCUMENTS.filter(d=>filter==='all'||d.building===filter);$('archive-list').innerHTML=docs.map(d=>{const owned=progress.found.includes(d.id);return `<button class="doc-card ${owned?'':'locked'}" data-document="${d.id}"><span class="doc-icon">${owned?'▤':'◇'}</span><span><b>${escape(d.title)}</b><small>${d.buildingName} · ${floorLabel(d.building,d.floor)} ${d.roomName} · ${owned?'수집 완료':'아직 찾지 못했어요'}</small></span></button>`}).join('');body.querySelectorAll('[data-document]').forEach(b=>b.onclick=()=>{const d=ALL_DOCUMENTS.find(d=>d.id===b.dataset.document);if(progress.found.includes(d.id))documentView(d);else toast(d.buildingName+' '+floorLabel(d.building,d.floor)+' '+d.roomName+'에서 찾아보세요.')})}body.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;body.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));render()});render()}
 function menu(){openPanel('나의 SIA 탐험','MENU & CONTROLS');body.innerHTML='<p><a class="primary" href="./twin.html">실제 도시 지도 · 디지털트윈 기반 ↗</a></p><div class="button-row"><button id="menu-buildings" class="primary">건물 찾기</button><button id="menu-archive" class="secondary">문서함</button></div>'+[['이동','조작판 · WASD · 방향키'],['달리기','Shift 키'],['입장·문서 수집','살펴보기 · E 키'],['문서로 걸어가기','빛나는 문서나 이름 클릭'],['방으로 이동','방 둘러보기 · 문 이름 클릭'],['층 이동','중앙 계단 · 층 버튼 · 숫자 키'],['중앙 계단','계단 안내를 누르거나 직접 걸어서 이동'],['부서 구역','아래 이전·다음 구역 · 부서 검색'],['유리 자동문','가까이 가면 문이 열려요'],['실내 시점','1인칭 / 위에서 보기 · V 키'],['1인칭 둘러보기','화면 드래그 · 조작판으로 걷기'],['실내 가까이 보기','가까이 보기 버튼 · 드래그로 회전'],['건물 전체 보기','오른쪽 ▥ 버튼'],['바깥으로 나가기','↗ 밖으로 버튼'],['카메라','드래그 회전 · 두 손가락 / 휠 확대']].map(([a,b])=>`<div class="help-row"><b>${a}</b><span>${b}</span></div>`).join('')+(!renderer?'<p class="reduced-notice">현재 환경에서는 2D 화면으로 실행 중입니다. 이동과 문서 수집은 그대로 이용할 수 있어요.</p>':'')+'<p class="notice">화성 SIA 컴퍼니는 가상의 문서 탐험 게임입니다. 실제 인물이나 비공개 문서를 사용하지 않습니다.</p><p><a href="https://tkooya-09.github.io/#game">AI 작업실로 돌아가기 ↗</a></p>';$('menu-buildings').onclick=buildingList;$('menu-archive').onclick=archive}
 function interaction(){if(!started||modal)return;if(dollhouse){changeFloor(floor);return}if(!building){const b=buildings.reduce((a,b)=>Math.hypot(a.point.x-pos.x,a.point.z-pos.z)<Math.hypot(b.point.x-pos.x,b.point.z-pos.z)?a:b);if(Math.hypot(pos.x-b.point.x,pos.z-b.point.z)<4)enterBuilding(b);else buildingList();return}const stair=nearStairs();if(stair){walkToStairs(stair.direction);return}if(pos.z>interior.gateZ-1.5&&Math.abs(pos.x)>1&&Math.abs(pos.x)<3.5&&zonesFor(building.id,floor).length>1){changeZone(zone+(pos.x<0?-1:1));return}const docs=interior.targets.filter(t=>t.floor===floor&&!progress.found.includes(t.id));if(!docs.length){toast('이 구역의 문서를 모두 찾았어요. 다음 구역이나 다른 층을 둘러보세요.');return}const t=docs.reduce((a,b)=>Math.hypot(a.approach.x-pos.x,a.approach.z-pos.z)<Math.hypot(b.approach.x-pos.x,b.approach.z-pos.z)?a:b);walkToDocument(t)}
 $('explore').onclick=()=>building?rooms():buildingList();$('interact').onclick=$('context-action').onclick=interaction;$('collection').onclick=$('collection-top').onclick=archive;$('menu').onclick=menu;$('exit').onclick=()=>{if(new URLSearchParams(location.search).get('from')==='twin'){persist();location.assign('./twin.html?place='+encodeURIComponent(building?.id||'cityhall'))}else exitBuilding()};
 $('first-person').onclick=()=>{if(firstPerson)showFloorOverview();else setFirstPerson(true)};
 function showFloorOverview(){if(!building)return;setFirstPerson(false);if(dollhouse)changeFloor(floor);wide=true;immersive=false;yaw=0;pitch=FLOOR_PITCH;distance=interiorViewDistance();updateTools()}
 function showCityWalk(){if(building?.id!=='cityhall')return;setFirstPerson(false);if(dollhouse)changeFloor(floor);dollhouse=false;wide=false;immersive=false;yaw=0;pitch=.95;distance=30;updateTools()}
 $('city-walk').onclick=showCityWalk;
 $('floor-overview').onclick=showBuildingCutaway;
 $('room-view').onclick=()=>{if(!building||firstPerson)return;if(dollhouse)changeFloor(floor);if(immersive)return showFloorOverview();immersive=true;wide=false;distance=20;pitch=.62;updateTools()};
 $('view').onclick=()=>{if(building){if(wide&&!dollhouse){immersive=true;wide=false;distance=20;pitch=.62;updateTools()}else showFloorOverview();return}setFirstPerson(false);if(dollhouse)return changeFloor(floor);wide=!wide;if(wide){if(building)immersive=false;yaw=0;pitch=1.2;distance=building?interiorViewDistance():outdoorOverviewDistance();mapCenter.set(0,0,-3)}else{distance=building?33:31;pitch=.95}updateTools()};$('zoom-in').onclick=()=>distance=Math.max(building?17:15,distance*.8);$('zoom-out').onclick=()=>distance=Math.min(building?Math.max(180,interiorViewDistance(true)*1.2):outdoorZoomLimit(),distance*1.25);
 const controls=createViewControls({canvas:$('world'),isBlocked:()=>!started||modal,onRotate:(dx,dy)=>{if(building&&(wide||dollhouse))return;yaw-=dx*.004;if(firstPerson)lookPitch=Math.max(-1.05,Math.min(1.05,lookPitch+dy*.003));else pitch=Math.max(.45,Math.min(1.4,pitch+dy*.003))},isOverview:()=>wide&&!building,onPan:(dx,dy)=>{mapCenter.x=Math.max(world.bounds.minX,Math.min(world.bounds.maxX,mapCenter.x-dx*distance/innerHeight));mapCenter.z=Math.max(world.bounds.minZ,Math.min(world.bounds.maxZ,mapCenter.z-dy*distance/innerHeight))},getDistance:()=>distance,setDistance:v=>{if(!firstPerson)distance=Math.max(building?17:15,Math.min(building?Math.max(180,interiorViewDistance(true)*1.2):outdoorZoomLimit(),v))}});
 let down=null;$('world').addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,moved:false}});$('world').addEventListener('pointermove',e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>7)down.moved=true});$('world').addEventListener('pointerup',e=>{if(!down||down.moved||controls.suppressClick||modal||!started)return;down=null;if(dollhouse){pickCutaway(e.clientX,e.clientY);return}if(!renderer){if(building&&flat){const x=(e.clientX-flat.ox)/flat.s,z=(e.clientY-flat.oy)/flat.s;const t=interior.targets.find(t=>t.floor===floor&&!progress.found.includes(t.id)&&Math.hypot(x-t.x,z-t.z)<2.5);if(t)walkToDocument(t)}return}pointer.set(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1);raycaster.setFromCamera(pointer,camera);for(const hit of raycaster.intersectObjects((building?inside:outside).children,true)){const doc=hit.object.userData.documentId,door=hit.object.userData.roomDoor,key=hit.object.userData.entryKeys?.[hit.instanceId]||hit.object.userData.entryKey;if(building&&hit.object.userData.stairDirection){walkToStairs(hit.object.userData.stairDirection);break}if(building&&doc){const t=interior.targets.find(t=>t.id===doc);if(t){walkToDocument(t);break}}if(building&&door){walkToRoom(door);break}if(!building&&key){const b=buildings.find(b=>b.key===key);if(b){buildingInfo(b);break}}}});
 function pickCutaway(x,y){
  let f,rx;if(renderer){pointer.set(x/innerWidth*2-1,-y/innerHeight*2+1);raycaster.setFromCamera(pointer,camera);for(const hit of raycaster.intersectObjects(cutaway.root.children,true)){let o=hit.object;while(o&&!Number.isInteger(o.userData.floor))o=o.parent;if(o){f=o.userData.floor;rx=hit.point.x;break}}}else if(cutawayFlat){f=Math.floor((cutawayFlat.base-y)/cutawayFlat.scale/CUTAWAY_GAP);rx=(x-cutawayFlat.cx)/cutawayFlat.scale}
  if(!Number.isInteger(f)||f<0||f>=building.levels.length)return;const room=cutaway.rooms.find(r=>r.floor===f&&!r.vacant&&Math.abs(r.x-rx)<r.halfWidth);if(room)walkToRoom(room.id);else changeFloor(f);
 }
 let padPointer=null;function joyMove(e){const r=$('pad').getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,limit=r.width*.33,l=Math.hypot(x,y),scale=Math.min(1,limit/(l||1));joy.x=x*scale/limit;joy.y=y*scale/limit;$('stick').style.transform=`translate(${x*scale}px,${y*scale}px)`;route=[];routeTarget=null}
 $('pad').onpointerdown=e=>{if(!started||modal||dollhouse)return;padPointer=e.pointerId;$('pad').setPointerCapture(e.pointerId);joyMove(e)};$('pad').onpointermove=e=>{if(e.pointerId===padPointer)joyMove(e)};function joyEnd(){padPointer=null;joy.x=joy.y=0;$('stick').style.transform=''}$('pad').onpointerup=$('pad').onpointercancel=$('pad').onlostpointercapture=joyEnd;
 document.querySelectorAll('[data-move]').forEach(b=>{b.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();keys.add('arrow'+b.dataset.move)}};b.onkeyup=b.onblur=()=>keys.delete('arrow'+b.dataset.move)});
 window.addEventListener('keydown',e=>{if(modal||!started||e.target?.matches?.('input,textarea,select'))return;const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();keys.add(k);if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){route=[];routeTarget=null}if(!e.repeat){if(k==='e')interaction();if(k==='m')$('view').click();if(k==='v'&&building)setFirstPerson(!firstPerson);if(/^[1-6]$/.test(k)&&building)changeFloor(Number(k)-1)}});window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',release);document.addEventListener('visibilitychange',()=>{release();last=0;if(started)persist()});window.addEventListener('pagehide',()=>{if(started)persist()});
 $('start').onclick=()=>{started=true;$('welcome').hidden=true;document.body.classList.remove('welcome');const requested=buildings.find(b=>b.id===new URLSearchParams(location.search).get('building'));const saved=requested||buildings.find(b=>b.id===progress.building),savedFloor=requested?requested.entryFloor:progress.floor,savedZone=requested?0:progress.zone;if(saved){enterBuilding(saved);changeFloor(savedFloor);if(zonesFor(saved.id,savedFloor).includes(savedZone))changeZone(savedZone);if(saved.id==='cityhall')showCityWalk();else showBuildingCutaway()}else if(!renderer){wide=true;distance=outdoorOverviewDistance();updateTools()}if(!renderer)toast('이 환경에서는 2D 화면으로 탐험을 시작해요.')};
 function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();if(dollhouse&&building)distance=overviewDistance();else if(wide)distance=building?interiorViewDistance():outdoorOverviewDistance();if(renderer)renderer.setSize(innerWidth,innerHeight,false);else{$('world').width=innerWidth;$('world').height=innerHeight}}window.addEventListener('resize',resize);resize();$('world').addEventListener('webglcontextlost',e=>{e.preventDefault();contextLost=true;release();toast('화면을 복구하고 있어요. 진행 기록은 유지됩니다.')});$('world').addEventListener('webglcontextrestored',()=>{contextLost=false;last=0;if(renderer)renderer.shadowMap.needsUpdate=true});
 const labelLines=document.createElementNS('http://www.w3.org/2000/svg','svg');labelLines.id='label-lines';labelLines.setAttribute('aria-hidden','true');$('labels').prepend(labelLines);const labelMeasure=document.createElement('canvas').getContext('2d');let labelExclusions=[],labelBoundsAt=-Infinity;
 function labelPass(){labelLines.replaceChildren();[...buildingLabels,...docLabels,...roomLabels,...stairLabels,...overviewLabels,...cutawayLabels].forEach(b=>b.hidden=true);if(!started||modal)return;if(dollhouse){cutawayLabelPass();return}if(building&&wide&&!dollhouse&&!firstPerson){overviewLabelPass();return}const candidates=[];function add(button,text,x,y,z,priority){let px,py;if(renderer){projection.set(x,y,z).project(camera);if(projection.z< -1||projection.z>1)return;px=(projection.x+1)*innerWidth/2;py=(1-projection.y)*innerHeight/2}else if(flat){if(!building){const p=toMap(x,z);px=flat.ox+p.x*flat.s;py=flat.oy+p.y*flat.s}else{px=flat.ox+x*flat.s;py=flat.oy+z*flat.s}}else return;const fs=innerWidth<=700?13:button.classList.contains('document-label')?14:16;labelMeasure.font='800 '+fs+'px sans-serif';const w=Math.min(innerWidth-24,Math.ceil(labelMeasure.measureText(text).width)+28);candidates.push({button,text,x:px,y:py,anchorX:px,anchorY:py,priority,w,h:44,clampX:true})}
 if(building&&!dollhouse){interior.roomDoors.forEach((d,i)=>{if(d.floor===floor&&!firstPerson)add(roomLabels[i],roomById(d.room).name,d.x,4,d.z,0)});interior.targets.forEach((t,i)=>{if(t.floor===floor&&(!firstPerson||t.room===currentRoom?.id)&&!progress.found.includes(t.id)&&(wide||!renderer||Math.hypot(pos.x-t.x,pos.z-t.z)<19))add(docLabels[i],docLabels[i].textContent,t.x,t.y+.6,t.z,1)});interior.stairTargets.forEach((t,i)=>{if(t.floor===floor&&(!firstPerson||Math.hypot(pos.x-t.x,pos.z-t.z)<10))add(stairLabels[i],t.label+' 계단',t.x,1.4,t.z,-1)})}else if(!building){buildings.forEach((b,i)=>{if(wide||Math.hypot(pos.x-b.point.x,pos.z-b.point.z)<60)add(buildingLabels[i],b.name,b.point.x,9,b.point.z,0)})}
 candidates.sort((a,b)=>a.priority-b.priority);
 if(time-labelBoundsAt>.25){labelBoundsAt=time;labelExclusions=['hud','status-panel','location-bar','task-card','scene-tools','floor-tools','view-tools','zone-tools','actions','pad','camera-tools','exit','context-action'].flatMap(id=>{const e=$(id);if(e.hidden||getComputedStyle(e).display==='none')return [];const r=e.getBoundingClientRect();return r.width&&r.height?[{x:r.left,y:r.top,w:r.width,h:r.height}]:[]})}
 for(const p of placeLabels(candidates,innerWidth,innerHeight,{top:74,bottom:16,limit:firstPerson?3:building?8:innerWidth<=700?4:8,exclude:labelExclusions})){p.button.hidden=false;p.button.style.left=p.x+'px';p.button.style.top=p.y+'px';p.button.style.width=p.w+'px';p.button.style.maxWidth=p.w+'px';p.button.style.height=p.h+'px';
  const lx=Math.max(p.x+8,Math.min(p.x+p.w-8,p.anchorX)),ly=p.anchorY>p.y+p.h?p.y+p.h:p.anchorY<p.y?p.y:p.anchorY;
  if(Math.hypot(lx-p.anchorX,ly-p.anchorY)>12){const line=document.createElementNS('http://www.w3.org/2000/svg','line');for(const [k,v]of Object.entries({x1:lx,y1:ly,x2:p.anchorX,y2:p.anchorY}))line.setAttribute(k,v);labelLines.append(line);const pin=document.createElementNS('http://www.w3.org/2000/svg','circle');pin.setAttribute('cx',p.anchorX);pin.setAttribute('cy',p.anchorY);pin.setAttribute('r',4);labelLines.append(pin)}
 }}

 function cutawayLabelPass(){
  const vp=floorViewport(innerWidth,innerHeight),gap=Math.max(44,Math.min(64,vp.height/building.levels.length)),baseY=vp.cy+gap*building.levels.length/2;
  cutawayLabels.forEach((b,f)=>{b.hidden=false;const x=vp.left,y=baseY-(f+.5)*gap-22;Object.assign(b.style,{left:x+'px',top:y+'px',width:'44px',maxWidth:'44px',height:'44px'});let px,py;if(renderer){projection.set(-cutaway.bounds.x+1,f*CUTAWAY_GAP+3.6,5).project(camera);px=(projection.x+1)*innerWidth/2;py=(1-projection.y)*innerHeight/2}else if(cutawayFlat){px=cutawayFlat.cx-32*(cutawayFlat.scaleX||cutawayFlat.scale);py=cutawayFlat.base-(f*CUTAWAY_GAP+3.6)*cutawayFlat.scale}else return;const line=document.createElementNS('http://www.w3.org/2000/svg','line');for(const [k,v]of Object.entries({x1:x+44,y1:y+22,x2:px,y2:py}))line.setAttribute(k,v);labelLines.append(line)});
 }
 function overviewLabelPass(){
  const vp=floorViewport(innerWidth,innerHeight);
  function project(x,y,z){if(renderer){projection.set(x,y,z).project(camera);return {x:(projection.x+1)*innerWidth/2,y:(1-projection.y)*innerHeight/2}}return {x:flat.ox+x*flat.s,y:flat.oy+z*flat.s}}
  function show(b,x,y,w,h=44){b.hidden=false;Object.assign(b.style,{left:(x-w/2)+'px',top:(y-h/2)+'px',width:w+'px',maxWidth:w+'px',height:h+'px'})}
  for(let i=0;i<interior.officeSlots.length;i++){const r=interior.officeSlots[i];if(r.floor!==floor)continue;const a=project(r.x,1,r.z),x=vp.left+vp.width*(r.side?.8:.2),y=Math.max(vp.top+22,Math.min(vp.bottom-22,a.y));show(overviewLabels[i],x,y,Math.min(160,vp.width*.35));if(Math.abs(x-a.x)>14){const line=document.createElementNS('http://www.w3.org/2000/svg','line');for(const [k,v]of Object.entries({x1:x,y1:y,x2:a.x,y2:a.y}))line.setAttribute(k,v);labelLines.append(line)}}
  for(let i=0;i<interior.stairTargets.length;i++){const t=interior.stairTargets[i];if(t.floor!==floor)continue;const landing=project(0,0,t.direction>0?-5.8:8.5);show(stairLabels[i],vp.cx,landing.y+(t.direction>0?-25:25),Math.min(76,vp.width*.24))}
 }
 function drawFlat(){const c=$('world').getContext('2d');if(!c)return;const w=innerWidth,h=innerHeight;c.fillStyle='#dce6d8';c.fillRect(0,0,w,h);
 if(!building){const s=Math.min(w/MAP.width,(h-220)/MAP.height)*(310*WORLD_EXPANSION/distance),p=toMap(wide?mapCenter.x:pos.x,wide?mapCenter.z:pos.z),ox=w/2-p.x*s,oy=h*.5-p.y*s;flat={s,ox,oy};c.drawImage(world.groundCanvas,ox,oy,MAP.width*s,MAP.height*s);buildings.forEach(b=>{const x=ox+b.point.mapX*s,y=oy+b.point.mapY*s,sc=s/MAP.scale*OUTDOOR_BUILDING_SCALE;c.save();c.translate(x,y);c.scale(sc,sc);if(b.id==='cityhall'){c.fillStyle='#aebeb3';c.fillRect(-15,-13,30,30);c.fillStyle='#56696b';c.beginPath();c.moveTo(-13,-5);c.lineTo(13,-5);c.lineTo(10,0);c.lineTo(2,2);c.lineTo(-2,2);c.lineTo(-10,0);c.closePath();c.fill();c.fillStyle='#377d86';c.fillRect(-11,1,5,5);c.beginPath();c.arc(11,3,3.5,-Math.PI/2,Math.PI/2);c.fill();c.fillRect(1,-10,11,2.5);c.fillStyle='#e3e5d7';c.fillRect(-1.2,3,2.4,13);c.beginPath();c.arc(0,9,2.1,0,Math.PI*2);c.fill();c.strokeStyle='#eef1dd';c.lineWidth=.12;for(let xx=-10;xx<=10;xx+=1.4){c.beginPath();c.moveTo(xx,11);c.lineTo(xx,15);c.stroke()}}else if(b.id==='ai-center'){c.fillStyle='#c5cbc5';c.beginPath();c.roundRect(-6,-4,12,8,[0,0,0,2]);c.fill();c.strokeStyle='#446a78';c.lineWidth=.65;c.beginPath();c.moveTo(-3.8,3.6);c.lineTo(5.7,3.6);c.stroke();c.fillStyle='#eff0e8';c.fillRect(-2,4,6,2);c.fillStyle='#ddbd44';c.fillRect(-9,3,2,4.8);c.font='2px sans-serif';c.fillStyle='#31565e';c.textAlign='center';c.fillText('4F',0,1)}else{c.fillStyle=b.color;c.fillRect(-4,-3,8,6)}c.restore()});const mp=toMap(pos.x,pos.z);drawHero(c,ox+mp.x*s,oy+mp.y*s,9);return}
 if(dollhouse){flat=null;cutawayFlat=cutaway.draw2D(c,floorViewport(w,h),overviewDistance()/distance);return}
 const vp=floorViewport(w,h),fit=Math.max(.1,Math.min(vp.width/(interior.bounds.x*2+2),vp.height/(interior.bounds.z*2+2))),s=wide?fit:Math.min(w/26,(h-230)/30)*(33/distance),cx=wide?0:pos.x,cz=wide?0:pos.z,ox=(wide?vp.cx:w/2)-cx*s,oy=(wide?vp.cy:(h-65)/2)-cz*s;flat={s,ox,oy};drawFloor(c,floor,s,ox,oy,true);drawHero(c,ox+pos.x*s,oy+pos.z*s,Math.max(5,s*.6));}
 function drawFloor(c,f,s,ox,oy,docs){c.save();c.translate(ox,oy);c.scale(s,s);c.fillStyle='#d7e1d4';c.fillRect(-interior.bounds.x,-interior.bounds.z,interior.bounds.x*2,interior.bounds.z*2);interior.drawFloor2D(c,f);
 if(docs)for(const t of interior.targets.filter(t=>t.floor===f&&!progress.found.includes(t.id))){c.fillStyle='#e0b75d';c.beginPath();c.arc(t.x,t.z,.65+.06*Math.sin(time*3),0,Math.PI*2);c.fill();c.fillStyle='#fff8dc';c.fillRect(t.x-.3,t.z-.3,.6,.5)}c.restore()}
 function drawHero(c,x,y,r){c.fillStyle='#476f6940';c.beginPath();c.ellipse(x,y+r*.8,r*.8,r*.35,0,0,Math.PI*2);c.fill();c.fillStyle='#f7c74a';c.strokeStyle='#fff5cf';c.lineWidth=2;c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.76:r*1.12;i?c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):c.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath();c.fill();c.stroke();c.fillStyle='#735836';for(const sx of [-1,1]){c.beginPath();c.arc(x+sx*r*.25,y,r*.09,0,Math.PI*2);c.fill()}}
 function frame(now){requestAnimationFrame(frame);const dt=last?Math.min(.05,Math.max(0,(now-last)/1000)):0;last=now;if(contextLost||document.hidden)return;time+=dt;let moving=false;
 if(started&&!modal&&!dollhouse){let x=joy.x+(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0),z=joy.y+(keys.has('s')||keys.has('arrowdown')?1:0)-(keys.has('w')||keys.has('arrowup')?1:0),l=Math.hypot(x,z),dx=0,dz=0,speed=building?(keys.has('shift')?6:4.2):(keys.has('shift')?8:5.5);
 if(l>.04){if(l>1){x/=l;z/=l}const a=!renderer||wide?0:yaw;dx=(x*Math.cos(a)+z*Math.sin(a))*speed*dt;dz=(-x*Math.sin(a)+z*Math.cos(a))*speed*dt;moving=true}else if(route.length){const n=route[0],d=Math.hypot(n.x-pos.x,n.z-pos.z),step=Math.min(d,speed*dt);if(d>.001){dx=(n.x-pos.x)/d*step;dz=(n.z-pos.z)/d*step;moving=true}if(d<=speed*dt+.01)route.shift()}
 if(moving){const before={x:pos.x,z:pos.z};moveOnGround(pos,dx,dz,building?(x,z)=>interior.allowed(x,z,floor):world.allowed);hero.body.rotation.y=Math.atan2(dx,dz);if(firstPerson&&routeTarget){const targetYaw=Math.atan2(-dx,-dz),turn=Math.atan2(Math.sin(targetYaw-yaw),Math.cos(targetYaw-yaw));yaw+=turn*Math.min(1,dt*6)}phase+=dt*8;if(routeTarget&&Math.hypot(pos.x-before.x,pos.z-before.z)<.0001&&dt>0){route=[];routeTarget=null;toast('통로를 살펴보고 다시 선택해 주세요.')}}
 if(building){const direction=interior.stairTransition(pos.x,pos.z,floor);if(direction&&time>stairsLockedUntil)changeFloor(floor+direction,direction)}
 if(routeTarget&&!route.length){const goal=routeTarget;routeTarget=null;if(goal.type==='document'){const t=interior.targets.find(t=>t.id===goal.id);if(t)takeDocument(t)}refresh()}
 checkAt+=dt;saveAt+=dt;if(checkAt>.2){checkAt=0;setLocation();$('context-action').hidden=true;if(building){nearest=interior.targets.filter(t=>t.floor===floor&&!progress.found.includes(t.id)).sort((a,b)=>Math.hypot(a.approach.x-pos.x,a.approach.z-pos.z)-Math.hypot(b.approach.x-pos.x,b.approach.z-pos.z))[0];if(nearest&&Math.hypot(nearest.approach.x-pos.x,nearest.approach.z-pos.z)<2.3){$('context-action').hidden=false;$('context-action').textContent='▤ 문서 찾기'}const stair=nearStairs();if(stair){$('context-action').hidden=false;$('context-action').textContent=stair.label+' 계단'}}else{const b=buildings.find(b=>Math.hypot(pos.x-b.point.x,pos.z-b.point.z)<4);if(b){$('context-action').hidden=false;$('context-action').textContent=b.name+' 들어가기'}}}if(saveAt>4){saveAt=0;persist()}}
 pos.y=building&&!dollhouse?interior.heightAt(pos.x,pos.z,floor):0;
 hero.animate(time,moving,phase,false,false);if(building)interior.animate(time,pos,floor,dt,dollhouse);else world.animate(time,matchMedia('(prefers-reduced-motion: reduce)').matches);
 let tx=pos.x,tz=pos.z,ty=pos.y+1;if(!started){tx=buildings[0].point.x;tz=buildings[0].point.z-4;ty=0;camera.position.set(tx+45,75,tz+50);camera.lookAt(tx,0,tz)}else if(firstPerson){camera.position.set(pos.x,pos.y+EYE_HEIGHT,pos.z);camera.lookAt(pos.x-Math.sin(yaw)*Math.cos(lookPitch),pos.y+EYE_HEIGHT-Math.sin(lookPitch),pos.z-Math.cos(yaw)*Math.cos(lookPitch))}else{if(dollhouse){tx=0;tz=0;ty=cutaway.bounds.y/2}else if(wide){tx=building?0:mapCenter.x;tz=building?0:mapCenter.z;ty=0}else if(building){const lim=interior.bounds.z-5;tz=Math.max(-lim,Math.min(lim,tz))}camera.position.set(tx+Math.sin(yaw)*Math.cos(pitch)*distance,ty+Math.sin(pitch)*distance,tz+Math.cos(yaw)*Math.cos(pitch)*distance);camera.lookAt(tx,ty,tz)}
 const mobilePortrait=innerWidth<=700&&innerHeight>540;
 const vp=floorViewport(innerWidth,innerHeight),offsetX=started&&building&&(wide||dollhouse)?innerWidth/2-vp.cx:0,viewOffset=started&&building&&!firstPerson?((wide||dollhouse)?innerHeight/2-vp.cy:mobilePortrait?36:0):0;
 if(viewOffset||offsetX){if(!camera.view?.enabled||camera.view.offsetY!==viewOffset||camera.view.offsetX!==offsetX||camera.view.fullWidth!==innerWidth||camera.view.fullHeight!==innerHeight)camera.setViewOffset(innerWidth,innerHeight,offsetX,viewOffset,innerWidth,innerHeight)}else if(camera.view?.enabled)camera.clearViewOffset();
 camera.updateMatrixWorld();if(!building)world.visibility.update(camera.position,{x:pos.x,y:1,z:pos.z},dt);if(renderer)renderer.render(building?inside:outside,camera);else drawFlat();labelPass();}
 $('total-count').textContent=' / '+ALL_DOCUMENTS.length;$('welcome-room-count').textContent=TOTAL_ROOMS+'개 부서·업무방';$('welcome-doc-count').textContent=ALL_DOCUMENTS.length+'개 문서';if(renderer)renderer.shadowMap.needsUpdate=true;updateTools();$('start').disabled=false;$('start').textContent=progress.found.length?'이어서 탐험하기':'코리요와 출근하기';requestAnimationFrame(frame);
 if(buildings.some(b=>b.id===new URLSearchParams(location.search).get('building')))$('start').click();
}
