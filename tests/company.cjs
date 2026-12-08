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
const {ALL_DOCUMENTS,BUILDINGS,ROOMS,loadProgress,collect,SAVE_KEY}=await import('../src/company-data.js');
assert.equal(ALL_DOCUMENTS.length,48);assert.equal(new Set(ALL_DOCUMENTS.map(d=>d.id)).size,48);
for(const building of BUILDINGS){
 el('explore').click();assert.equal(w.document.querySelectorAll('[data-building]').length,4);w.document.querySelector(`[data-building="${building.id}"]`).click();el('enter-building').click();step();assert.equal(w.__scene.name,'sia-interior');const hero=w.__scene.getObjectByName('koriyo');assert(hero);assert(el('room-name').textContent.includes('회의실'));
 const before=hero.position.clone();el('menu').click();w.dispatchEvent(new w.KeyboardEvent('keydown',{key:'d'}));step(10);assert(hero.position.equals(before),'modal freezes movement');el('panel-close').click();
 for(const room of ROOMS){
  el('explore').click();w.document.querySelector(`[data-room="${room.id}"]`).click();step(300);assert(el('room-name').textContent.includes(room.name),'room reached '+room.id+' '+el('room-name').textContent);
  for(let i=0;i<2;i++){
   el('interact').click();for(let j=0;j<900&&!el('panel').open;j++)step();assert(el('panel').open,'pickup reached '+building.id+' '+room.id+' '+i);assert.equal(el('panel-title').textContent,'새 문서를 찾았어요!');el('continue').click();step(5);
  }
 }
 el('all-floors').click();step();assert(hero.visible===false);w.document.querySelector('[data-floor="0"]').click();step();assert(hero.visible);el('exit').click();step();assert.equal(w.__scene.name,'hwaseong-outdoors');assert(hero.position.distanceTo(before)>10,'exit returns outdoors');
}
assert.equal(el('count').textContent,'48');el('collection').click();assert.equal(w.document.querySelectorAll('.doc-card:not(.locked)').length,48);el('panel-close').click();assert.equal(JSON.parse(w.localStorage.getItem(SAVE_KEY)).found.length,48);assert.equal(w.localStorage.getItem('hwaseong:defense:v1'),'KEEP');
assert.deepEqual(loadProgress({getItem:()=>'{bad'}),{found:[],building:null,floor:0});const dirty=loadProgress({getItem:()=>JSON.stringify({found:[ALL_DOCUMENTS[0].id,ALL_DOCUMENTS[0].id,'no'],building:'invalid',floor:8})});assert.equal(dirty.found.length,1);assert.equal(dirty.floor,0);assert(!collect(dirty,ALL_DOCUMENTS[0].id));assert(!collect(dirty,'fake'));
const meta=JSON.parse(fs.readFileSync('build-meta.json'));for(const f of Object.keys(meta.inputs))assert(!/defense|bandits|pirate|chance|bank-panel|district-arcade|missile/.test(f),'no combat or gambling '+f);
const b=fs.readFileSync('assets/koriyo-sculpt/koriyo.glb');assert.equal(b.toString('ascii',0,4),'glTF');assert.equal(b.readUInt32LE(8),b.length);
console.log('PASS: shipped bundle startup, 4 building entries/exits, 24 rooms reached through doors, all 48 document pickups, 3 floors/dollhouse, dialog pause, archive, save isolation and invalid-save recovery, no combat/gambling. Renderer mocked; GPU appearance requires separate review.');await w.happyDOM.abort()})().catch(e=>{console.error(e);process.exit(1)});
