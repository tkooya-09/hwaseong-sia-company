const fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{const {Window}=await import('happy-dom'),{createCanvas}=require('@napi-rs/canvas');const html=fs.readFileSync('index.html','utf8'),bundle=fs.readFileSync('company.js','utf8');
const w=new Window({url:'https://test.invalid/hwaseong-sia-company/',width:393,height:852,settings:{enableJavaScriptEvaluation:true,disableCSSFileLoading:true,disableJavaScriptFileLoading:true}});w.document.write(html.replace(/<script[^>]*>[^]*?<\/script>/g,''));const data=new WeakMap();
w.HTMLCanvasElement.prototype.getContext=function(kind){if(kind!=='2d')return {};let c=data.get(this);if(!c||c.width!==this.width||c.height!==this.height){c=createCanvas(Math.max(1,this.width),Math.max(1,this.height));data.set(this,c)}const ctx=c.getContext('2d');return new Proxy(ctx,{get:(o,k)=>k==='drawImage'?((im,...args)=>{const img=data.get(im);if(img)o.drawImage(img,...args)}):(typeof o[k]==='function'?o[k].bind(o):o[k]),set:(o,k,v)=>{o[k]=v;return true}})};
w.__TestRenderer=class{constructor(o){this.domElement=o.canvas;this.shadowMap={}}setPixelRatio(){}setSize(x,y){this.domElement.width=x;this.domElement.height=y}render(scene,camera){w.__scene=scene;w.__camera=camera}};
w.requestAnimationFrame=cb=>{w.__frame=cb;return 1};w.fetch=async()=>{throw Error('Offline model fallback test')};w.matchMedia=()=>({matches:false});w.HTMLCanvasElement.prototype.setPointerCapture=()=>{};w.HTMLCanvasElement.prototype.releasePointerCapture=()=>{};
w.localStorage.setItem('hwaseong:defense:v1','KEEP');
let source=bundle;const pattern=/new ([\w$]+)\(\{canvas:([\w$]+)\("world"\),antialias:!0,powerPreference:"low-power"\}\)/;assert(pattern.test(source),'shipped renderer exists');source=source.replace(pattern,'new window.__TestRenderer({canvas:document.getElementById("world")})');w.eval(source);
const el=id=>w.document.getElementById(id);assert(el('error').hidden,el('error-text').textContent);assert(!el('start').disabled);el('start').click();let now=100;const step=(n=1)=>{for(let i=0;i<n;i++)w.__frame(now+=50)};step();
const outdoors=w.__scene;assert.equal(outdoors.name,'hwaseong-outdoors');
const {MAP,toWorld}=await import('../src/game/layout.js');
const exteriorGroups=[];outdoors.traverse(o=>{if(o.userData.outdoorBuildingScale)exteriorGroups.push(o)});assert(exteriorGroups.length>20,'landmarks and skyline resized');for(const g of exteriorGroups)assert.equal(g.scale.x,.8);
el('view').click();for(const [width,height]of [[393,852],[1363,936],[852,393]]){Object.defineProperty(w,'innerWidth',{value:width,configurable:true});Object.defineProperty(w,'innerHeight',{value:height,configurable:true});w.dispatchEvent(new w.Event('resize'));step(2);for(const x of [0,MAP.width])for(const y of [0,MAP.height]){const v=toWorld(x,y),p=outdoors.getObjectByName('koriyo').position.clone().set(v.x,0,v.z).project(w.__camera);assert(Math.abs(p.x)<.95&&Math.abs(p.y)<.95&&p.z<1,'whole expanded map fits '+width+'x'+height)}}
Object.defineProperty(w,'innerWidth',{value:393,configurable:true});Object.defineProperty(w,'innerHeight',{value:852,configurable:true});w.dispatchEvent(new w.Event('resize'));el('view').click();step();
const {ALL_DOCUMENTS,BUILDINGS,BASE_ROOMS,roomsFor,loadProgress,collect,SAVE_KEY}=await import('../src/company-data.js');
assert.equal(BUILDINGS.find(b=>b.id==='cityhall').levels.join(','),'1F,2F,3F,4F,5F');assert.deepEqual(BUILDINGS.filter(b=>b.id!=='cityhall').map(b=>b.levels.length),[4,3,3]);
assert.equal(ALL_DOCUMENTS.length,204);assert.equal(new Set(ALL_DOCUMENTS.map(d=>d.id)).size,204);
for(const b of BUILDINGS)for(const r of BASE_ROOMS)for(let i=0;i<2;i++)assert(ALL_DOCUMENTS.some(d=>d.id===`${b.id}:${r.id}:${i}`),'legacy collection ID preserved');
const {floorViewport}=await import('../src/floor-view.js');
function assertFloorView(){
 assert(w.document.body.classList.contains('floor-overview'),'whole floor view remains active');
 assert.equal([...w.document.querySelectorAll('.overview-room-label')].filter(b=>!b.hidden).length,6,'all six room names visible together');
 const vp=floorViewport(w.innerWidth,w.innerHeight);w.__camera.updateMatrixWorld();
 const box=w.__scene.getObjectByName('sia-dollhouse').userData.floorBounds;for(const x of [-box.x,box.x])for(const z of [-box.z,box.z])for(const y of [-4.5,6]){const p=w.__camera.position.clone().set(x,y,z).project(w.__camera),px=(p.x+1)*w.innerWidth/2,py=(1-p.y)*w.innerHeight/2;assert(px>=vp.left&&px<=vp.right&&py>=vp.top&&py<=vp.bottom,'whole floor fits clear screen area '+w.innerWidth+'x'+w.innerHeight)}
}
const {CUTAWAY_GAP,cutawayBounds}=await import('../src/cutaway.js');
function assertCutawayView(building){
 const model=w.__scene.getObjectByName('sia-front-cutaway');assert(model?.visible,'front-open building visible');assert.equal(w.__scene.getObjectByName('sia-dollhouse').visible,false,'walking geometry hidden in facade view');
 const floors=model.children.filter(g=>g.name.startsWith('cutaway-floor-'));assert.equal(floors.length,building.levels.length);
 for(const [f,g]of floors.entries()){assert.equal(g.position.y,f*CUTAWAY_GAP);const rooms=g.children.filter(o=>Number.isInteger(o.userData.roomSlot));assert.equal(rooms.filter(o=>o.position.x<0).length,3);assert.equal(rooms.filter(o=>o.position.x>0).length,3);assert(g.getObjectByName('cutaway-central-stairs'))}
 const bounds=cutawayBounds(building.levels.length,building.id),vp=floorViewport(w.innerWidth,w.innerHeight);w.__camera.updateMatrixWorld();
 for(const x of [-bounds.x,bounds.x])for(const z of [-bounds.z,bounds.z])for(const y of [-.5,bounds.y]){const p=w.__camera.position.clone().set(x,y,z).project(w.__camera),px=(p.x+1)*w.innerWidth/2,py=(1-p.y)*w.innerHeight/2;assert(px>=vp.left&&px<=vp.right&&py>=vp.top&&py<=vp.bottom,'front facade fits '+w.innerWidth+'x'+w.innerHeight)}
 assert.equal([...w.document.querySelectorAll('.cutaway-floor-label')].filter(b=>!b.hidden).length,building.levels.length);
}
for(const building of BUILDINGS){
 el('explore').click();assert.equal(w.document.querySelectorAll('[data-building]').length,4);w.document.querySelector(`[data-building="${building.id}"]`).click();el('go-entrance').click();step();assert.equal(w.__scene.name,'hwaseong-outdoors');el('interact').click();step();assert.equal(w.__scene.name,'sia-interior');const hero=w.__scene.getObjectByName('koriyo');assert(hero);if(building.id==='cityhall'){
 assert(!w.document.body.classList.contains('dollhouse'),'city hall opens in walkable mode');assert(hero.visible,'Koriyo visible on entry');
 const beforeWalk=hero.position.clone();w.dispatchEvent(new w.KeyboardEvent('keydown',{key:'s'}));step(4);w.dispatchEvent(new w.KeyboardEvent('keyup',{key:'s'}));assert(hero.position.distanceTo(beforeWalk)>.1,'city hall entry permits manual movement');el('floor-overview').click();step();assert(!el('city-walk').hidden);el('city-walk').click();step();assert(hero.visible&&!w.document.body.classList.contains('dollhouse'),'walk button restores character');el('floor-overview').click();step();
}else assert(w.document.body.classList.contains('dollhouse'),'other buildings retain default cutaway');
 for(const [width,height]of [[320,640],[393,852],[1363,936],[852,393]]){Object.defineProperty(w,'innerWidth',{value:width,configurable:true});Object.defineProperty(w,'innerHeight',{value:height,configurable:true});w.dispatchEvent(new w.Event('resize'));step(2);assertCutawayView(building)}Object.defineProperty(w,'innerWidth',{value:393,configurable:true});Object.defineProperty(w,'innerHeight',{value:852,configurable:true});w.dispatchEvent(new w.Event('resize'));step();
 w.document.querySelectorAll('.cutaway-floor-label')[building.entryFloor].click();step();assert(!w.__scene.getObjectByName('sia-front-cutaway').visible);assertFloorView();
 // Compact mobile launchers keep only one utility menu open at a time.
 el('floor-picker').click();assert.equal(el('floor-picker').getAttribute('aria-expanded'),'true');
 el('view-toggle').click();assert.equal(el('floor-picker').getAttribute('aria-expanded'),'false');assert.equal(el('view-toggle').getAttribute('aria-expanded'),'true');
 w.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape'}));assert.equal(el('view-toggle').getAttribute('aria-expanded'),'false');
 el('floor-picker').click();w.document.querySelector(`[data-floor="${building.entryFloor}"]`).click();assert.equal(el('floor-picker').getAttribute('aria-expanded'),'false');
 el('view-toggle').click();el('world').dispatchEvent(new w.Event('pointerdown',{bubbles:true}));assert.equal(el('view-toggle').getAttribute('aria-expanded'),'false');
 el('view-toggle').click();el('explore').click();assert.equal(el('view-toggle').getAttribute('aria-expanded'),'false');el('panel-close').click();
 // Restore the meeting-room spawn before the existing movement scenarios.
 el('exit').click();el('explore').click();w.document.querySelector(`[data-building="${building.id}"]`).click();el('enter-building').click();step();w.document.querySelector('[data-room-shortcut="meeting"]').click();step(650);
 const model=w.__scene.getObjectByName('sia-dollhouse');for(const f of model.children){assert.equal(f.children.filter(o=>Number.isInteger(o.userData.roomSlot)).length,6,'six physical offices on every floor');assert.equal(f.children.filter(o=>Number.isInteger(o.userData.roomSlot)&&o.position.x<0).length,3,'three offices left');assert.equal(f.children.filter(o=>Number.isInteger(o.userData.roomSlot)&&o.position.x>0).length,3,'three offices right');assert(f.getObjectByName('central-staircase'),'central staircase on every floor')}assert(model.userData.interiorTheme,'building material theme');if(building.id==='cityhall'){const offices=[];model.traverse(o=>{if(o.userData.officeType)offices.push(o)});assert.equal(offices.length,30);assert.equal(model.userData.floorBounds.x,24);assert.equal(model.userData.floorBounds.z,35);assert(model.getObjectByName('prop-locker'));assert(model.getObjectByName('prop-filing-cabinet'));assert(offices.every(o=>o.userData.workSeats>=6));assert(!model.getObjectByName('prop-sofa'));assert(!model.getObjectByName('prop-rug'));}const kinds=new Set();model.traverse(o=>{if(o.userData.propKind)kinds.add(o.userData.propKind)});for(const kind of (building.id==='cityhall'?['desk','chair','window','plant','door','monitor','shelf']:['desk','chair','window','tree','door','monitor','shelf','locker']))assert(kinds.has(kind),'shared 3D prop '+kind);
 step(35);const door=model.getObjectByName('floor-'+building.entryFloor).getObjectByName('prop-door'),leaf=door.children.at(-1);assert(Math.abs(leaf.position.x)>2.8,'glass door opens near player');
 const shortcuts=[...w.document.querySelectorAll('[data-room-shortcut]')];assert(shortcuts.length>=1&&shortcuts.length<=6);assert(!el('zone-tools').hidden,'directory stays visible on single-zone floors');const targetRoom=roomsFor(building.id).find(r=>r.id===shortcuts[1].dataset.roomShortcut);shortcuts[1].click();step(650);assert(el('room-name').textContent.includes(targetRoom.name),'directory shortcut reaches the named room');if(building.id==='cityhall'){assert(hero.visible&&!w.document.body.classList.contains('dollhouse'),'office shortcut keeps Koriyo walking')}else assertFloorView();
 // First-person camera stays at player eye height, with no avatar occluding it.
 const eye=el('first-person');eye.click();step();
 assert.equal(eye.getAttribute('aria-pressed'),'true');assert(!hero.visible);assert.equal(w.__camera.fov,72);
 assert.equal(w.__camera.position.x,hero.position.x);assert.equal(w.__camera.position.z,hero.position.z);assert.equal(w.__camera.position.y,hero.position.y+1.72);assert(!w.__camera.view?.enabled);
 // Turning the view also turns the forward movement vector, without moving on drag alone.
 const oldHero=hero.position.clone(),canvas=el('world');
 canvas.onpointerdown({pointerId:51,pointerType:'touch',clientX:150,clientY:200});
 canvas.onpointermove({pointerId:51,clientX:250,clientY:210});canvas.onpointerup({pointerId:51});step();
 assert(hero.position.equals(oldHero),'look drag does not walk');
 const facing=w.__camera.getWorldDirection(hero.position.clone());
 w.dispatchEvent(new w.KeyboardEvent('keydown',{key:'w'}));step();w.dispatchEvent(new w.KeyboardEvent('keyup',{key:'w'}));
 const delta=hero.position.clone().sub(oldHero);assert(delta.x*facing.x+delta.z*facing.z>0,'forward walks where the camera looks');
 assert(Math.abs(delta.x*facing.z-delta.z*facing.x)<.001,'camera-relative forward movement');
 // A floor change preserves first person and keeps the avatar hidden.
 w.document.querySelector('[data-floor="0"]').click();step();assert(!hero.visible);assert.equal(w.__camera.position.y,hero.position.y+1.72);assert.equal(eye.getAttribute('aria-pressed'),'true');
 el('all-floors').click();step();assert.equal(eye.getAttribute('aria-pressed'),'false');assert.equal(w.__camera.fov,47);
 w.document.querySelector(`[data-floor="${building.entryFloor}"]`).click();step();
 eye.click();step();el('exit').click();step();assert.equal(eye.getAttribute('aria-pressed'),'false');assert(hero.visible);assert(el('camera-tools').hidden);
 // Re-enter and resume the existing full room/document exploration regression.
 el('explore').click();w.document.querySelector(`[data-building="${building.id}"]`).click();el('enter-building').click();step();
 eye.click();step();eye.click();step();assert(hero.visible);assert.equal(w.__camera.fov,47);assert(w.__camera.position.distanceTo(hero.position)>20);
 const startFloor=building.entryFloor,goUp=startFloor<building.levels.length-1;
 eye.click();step();const stairButton=goUp?'stairs-up':'stairs-down';el(stairButton).click();let maxHeight=0;
 for(let j=0;j<1000;j++){step();maxHeight=Math.max(maxHeight,Math.abs(hero.position.y));if(el('room-name').textContent.startsWith(building.levels[startFloor+(goUp?1:-1)]+' ·'))break}
 assert(el('room-name').textContent.startsWith(building.levels[startFloor+(goUp?1:-1)]+' ·'),'stairs reach adjacent floor');assert(maxHeight>3,'player physically climbs steps');assert.equal(eye.getAttribute('aria-pressed'),'true','stairs preserve first person');assert.equal(w.__camera.position.y,hero.position.y+1.72);
 el(goUp?'stairs-down':'stairs-up').click();for(let j=0;j<1000;j++){step();if(el('room-name').textContent.startsWith(building.levels[startFloor]+' ·'))break}assert(el('room-name').textContent.startsWith(building.levels[startFloor]+' ·'),'stairs return to starting floor');eye.click();step();
 const cameraDistance=w.__camera.position.distanceTo(hero.position);el('room-view').click();step();assert.equal(el('room-view').getAttribute('aria-pressed'),'true');assert(w.__camera.position.distanceTo(hero.position)<cameraDistance,'close interior camera');el('room-view').click();step();assert.equal(el('room-view').getAttribute('aria-pressed'),'false');

 el('explore').click();const search=el('room-search');search.value='회의실';search.dispatchEvent(new w.Event('input'));assert.equal(w.document.querySelectorAll('[data-room]').length,1);search.value='존재하지않는부서';search.dispatchEvent(new w.Event('input'));assert.equal(w.document.querySelectorAll('[data-room]').length,0);el('panel-close').click();
 const before=hero.position.clone();el('menu').click();w.dispatchEvent(new w.KeyboardEvent('keydown',{key:'d'}));step(10);assert(hero.position.equals(before),'modal freezes movement');el('panel-close').click();
 for(const room of roomsFor(building.id)){
  el('explore').click();w.document.querySelector(`[data-room="${room.id}"]`).click();step(650);assert(el('room-name').textContent.includes(room.name),'room reached '+room.id+' '+el('room-name').textContent);
  if(room.id==='meeting'){eye.click();step();assert.equal(eye.getAttribute('aria-pressed'),'true')}
  for(let i=0;i<2;i++){
   el('interact').click();for(let j=0;j<900&&!el('panel').open;j++)step();assert(el('panel').open,'pickup reached '+building.id+' '+room.id+' '+i);assert.equal(el('panel-title').textContent,'새 문서를 찾았어요!');el('continue').click();step(5);
  }
  if(room.id==='meeting'){assert.equal(eye.getAttribute('aria-pressed'),'true','document modal preserves first person');eye.click();step()}
 }
 el('all-floors').click();step(100);assert(hero.visible===false);assertCutawayView(building);w.document.querySelector('[data-floor="0"]').click();step();assert(hero.visible);el('exit').click();step();assert.equal(w.__scene.name,'hwaseong-outdoors');assert(hero.position.distanceTo(before)>10,'exit returns outdoors');
}
assert.equal(el('count').textContent,'204');el('collection').click();assert.equal(w.document.querySelectorAll('.doc-card:not(.locked)').length,204);el('panel-close').click();assert.equal(JSON.parse(w.localStorage.getItem(SAVE_KEY)).found.length,204);assert.equal(w.localStorage.getItem('hwaseong:defense:v1'),'KEEP');
assert.deepEqual(loadProgress({getItem:()=>'{bad'}),{found:[],building:null,floor:0,zone:0});const dirty=loadProgress({getItem:()=>JSON.stringify({found:[ALL_DOCUMENTS[0].id,ALL_DOCUMENTS[0].id,'no'],building:'invalid',floor:8})});assert.equal(dirty.found.length,1);assert.equal(dirty.floor,0);assert(!collect(dirty,ALL_DOCUMENTS[0].id));assert(!collect(dirty,'fake'));
assert.equal(loadProgress({getItem:()=>JSON.stringify({building:'cityhall',floor:3,zone:5,found:[]})}).zone,1,'legacy two-room zone migrates to six-room zone');
for(const [oldFloor,newFloor]of [[0,0],[1,0],[2,1],[5,4]]){const saved=loadProgress({getItem:()=>JSON.stringify({building:'cityhall',layoutVersion:2,floor:oldFloor,zone:99,found:[ALL_DOCUMENTS[0].id]})});assert.equal(saved.floor,newFloor);assert.equal(saved.zone,0);assert.equal(saved.found.length,1)}
assert.equal(loadProgress({getItem:()=>JSON.stringify({building:'cityhall',layoutVersion:3,floor:4,zone:0})}).floor,4,'new saves do not migrate twice');
const meta=JSON.parse(fs.readFileSync('build-meta.json'));for(const f of Object.keys(meta.inputs))assert(!/defense|bandits|pirate|chance|bank-panel|district-arcade|missile/.test(f),'no combat or gambling '+f);
const b=fs.readFileSync('assets/koriyo-sculpt/koriyo.glb');assert.equal(b.toString('ascii',0,4),'glTF');assert.equal(b.readUInt32LE(8),b.length);
console.log('PASS: shipped bundle startup, expanded map fits mobile/desktop/landscape, resized outdoor structures, shared 3D furniture and themes, automatic glass doors, close camera, 4 physical building entries/exits, 102 rooms reached through doors, all 204 document pickups, 4-floor AI center and 5-level cityhall / front-open stacked dollhouse, dialog pause, archive, save isolation and invalid-save recovery, no combat/gambling. First-person eye height, drag, camera-relative walking, floor persistence, overview and exit restoration verified. Six offices per zone, central staircase round trips, rising eye height and legacy zone migration verified. Renderer mocked; GPU appearance requires separate review.');await w.happyDOM.abort()})().catch(e=>{console.error(e);process.exit(1)});
