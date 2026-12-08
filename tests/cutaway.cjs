const fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{const {Window}=await import('happy-dom'),{createCanvas}=require('@napi-rs/canvas');const html=fs.readFileSync('index.html','utf8'),bundle=fs.readFileSync('company.js','utf8');
const w=new Window({url:'https://test.invalid/hwaseong-sia-company/',width:393,height:852,settings:{enableJavaScriptEvaluation:true,disableCSSFileLoading:true,disableJavaScriptFileLoading:true}});w.document.write(html.replace(/<script[^>]*>[^]*?<\/script>/g,''));const data=new WeakMap();
w.HTMLCanvasElement.prototype.getContext=function(kind){if(kind!=='2d')return null;let c=data.get(this);if(!c||c.width!==this.width||c.height!==this.height){c=createCanvas(Math.max(1,this.width),Math.max(1,this.height));data.set(this,c)}const ctx=c.getContext('2d');return new Proxy(ctx,{get:(o,k)=>k==='drawImage'?((im,...args)=>{const img=data.get(im);if(img)o.drawImage(img,...args)}):(typeof o[k]==='function'?o[k].bind(o):o[k]),set:(o,k,v)=>{o[k]=v;return true}})};
w.__TestRenderer=class{constructor(o){this.domElement=o.canvas;this.shadowMap={}}setPixelRatio(){}setSize(x,y){this.domElement.width=x;this.domElement.height=y}render(scene,camera){w.__scene=scene;w.__camera=camera}};
w.requestAnimationFrame=cb=>{w.__frame=cb;return 1};w.fetch=async()=>{throw Error('Offline model fallback test')};w.matchMedia=()=>({matches:false});w.HTMLCanvasElement.prototype.setPointerCapture=()=>{};w.HTMLCanvasElement.prototype.releasePointerCapture=()=>{};
w.localStorage.setItem('hwaseong:defense:v1','KEEP');
w.eval(bundle);
const el=id=>w.document.getElementById(id);assert(el('error').hidden,el('error-text').textContent);assert(!el('start').disabled);el('start').click();let now=100;const step=(n=1)=>{for(let i=0;i<n;i++)w.__frame(now+=50)};step();

const {BUILDINGS,roomsFor}=await import('../src/company-data.js'),{CUTAWAY_GAP}=await import('../src/cutaway.js'),{floorViewport}=await import('../src/floor-view.js');
const b=BUILDINGS.find(b=>b.id==='gibae');el('explore').click();w.document.querySelector('[data-building="gibae"]').click();el('enter-building').click();step();assert(w.document.body.classList.contains('dollhouse'));
assert.equal([...w.document.querySelectorAll('.cutaway-floor-label')].filter(e=>!e.hidden).length,b.levels.length);
w.document.querySelectorAll('.cutaway-floor-label')[0].click();step();assert(w.document.body.classList.contains('floor-overview'));el('floor-overview').click();step();assert(w.document.body.classList.contains('dollhouse'));
// Click an actual facade office in fallback mode, including zoom compensation.
el('zoom-in').click();step();const vp=floorViewport(393,852),top=b.levels.length*CUTAWAY_GAP,scale=Math.min(vp.width/80,vp.height/(top+8))*1.25,cx=vp.cx+16,base=vp.cy+(top+5)*scale/2,r=roomsFor('gibae').find(r=>r.floor===b.entryFloor&&r.zone===0&&r.slot===0);assert(r);
const canvas=el('world'),point={clientX:cx-27*scale,clientY:base-(r.floor*CUTAWAY_GAP+2)*scale,pointerId:9,pointerType:'touch',bubbles:true};canvas.dispatchEvent(new w.PointerEvent('pointerdown',point));canvas.dispatchEvent(new w.PointerEvent('pointerup',point));step(650);assert(el('room-name').textContent.includes(r.name),'facade tap enters the same department');assert(w.document.body.classList.contains('floor-overview'));
console.log('PASS: 2D front facade startup, floor selection, full-building restore, zoom and direct room entry');await w.happyDOM.abort()})().catch(e=>{console.error(e);process.exit(1)});
