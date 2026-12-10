import assert from 'node:assert/strict';
import fs from 'node:fs';
import {Window} from 'happy-dom';
const html=fs.readFileSync('vworld.html','utf8').replace(/<script[^>]*>[^]*?<\/script>/g,''),js=fs.readFileSync('vworld.js','utf8');
for(const mode of ['missing','sdk-failure','success']){
 const w=new Window({url:'https://example.org/vworld.html',settings:{enableJavaScriptEvaluation:true,disableCSSFileLoading:true,disableJavaScriptFileLoading:true,suppressInsecureJavaScriptEnvironmentWarning:true}});w.document.write(html);const el=id=>w.document.getElementById(id);let instance,hidden=false,flight;
 w.SIA_VWORLD_CONNECTION={configured:mode!=='missing',source:mode==='missing'?'none':'site',expires:'2027-06-10'};
 if(mode==='success'){
  w.vw={Map:class{constructor(){instance=this;}setOption(o){this.options=o;}setMapId(id){this.id=id;}setInitPosition(p){this.position=p;}setLogoVisible(v){this.logo=v;}setNavigationZoomVisible(){}start(){this.started=true;}getLayerElement(id){assert.equal(id,'facility_build');return {show(){hidden=false;},hide(){hidden=true;}};}},CameraPosition:class{constructor(c,d){this.coord=c;this.direction=d;}},CoordZ:class{constructor(x,y,z){this.x=x;this.y=y;this.z=z;}},Direction:class{}};
  w.ws3d={viewer:{camera:{flyTo:o=>flight=o}}};w.Cesium={Cartesian3:{fromDegrees:(...args)=>args},Math:{toRadians:x=>x*Math.PI/180}};
 }
 w.eval(js);
 if(mode==='missing'){assert(el('vw-settings').open);assert(el('vw-status').textContent.includes('필요'));}
 if(mode==='sdk-failure'){assert(el('vw-status').textContent.includes('불러오지 못'));assert(el('vw-buildings').disabled);assert(!el('vw-recovery').hidden);assert(!el('vw-settings').open);}
 if(mode==='success'){
  assert(!el('vw-settings').open);assert(el('connection-info').textContent.includes('2027-06-10'));assert(instance.started);assert(instance.logo);assert(el('vw-buildings').disabled,'SDK construction does not claim ready');w.vw.ws3dInitCallBack();assert(!el('vw-buildings').disabled);assert(el('vw-status').textContent.includes('엔진 연결'));
  el('vw-buildings').click();assert(hidden);el('vw-buildings').click();assert(!hidden);
  el('vw-place').value='dongtan-lake';el('vw-place').dispatchEvent(new w.Event('change'));assert(flight);assert(el('vw-interior').hidden);
 }
 await w.happyDOM.abort();
}
const loader=fs.readFileSync('vworld-loader.js','utf8');
for(const key of ['', '\"><script>alert(1)</script>', 'TEST-KEY-NOT-A-LIVE-CREDENTIAL']){
 const w=new Window({settings:{enableJavaScriptEvaluation:true,suppressInsecureJavaScriptEnvironmentWarning:true}});w.sessionStorage.setItem('sia-vworld-key',key);let written='';w.document.write=s=>written=s;w.eval(loader);assert.equal(Boolean(written),key==='TEST-KEY-NOT-A-LIVE-CREDENTIAL');if(written){assert(written.includes('https://map.vworld.kr/js/webglMapInit.js.do?version=3.0'));assert(!written.includes('localStorage'));}await w.happyDOM.abort();
}
console.log('PASS: VWorld no-key/SDK-error paths, callback-only readiness, building layer and camera controls, loader rejects injection. Live rendering requires VWorld access and a WebGL-capable browser.');

const config=fs.readFileSync('vworld-config.js','utf8');
for(const mode of ['site','foreign','override','storage-blocked']){
 const w=new Window({url:mode==='foreign'?'https://example.org/vworld.html':'https://tkooya-09.github.io/hwaseong-sia-company/vworld.html',settings:{enableJavaScriptEvaluation:true,suppressInsecureJavaScriptEnvironmentWarning:true}});
 w.eval(config);let written='';w.document.write=s=>written=s;
 if(mode==='override')w.sessionStorage.setItem('sia-vworld-key','OVERRIDE-TEST-CREDENTIAL');
 if(mode==='storage-blocked')Object.defineProperty(w,'sessionStorage',{get(){throw Error('blocked');}});
 w.eval(loader);
 assert.equal(w.SIA_VWORLD_CONNECTION.configured,mode!=='foreign');
 if(mode==='foreign')assert.equal(written,'');
 else {assert.equal(w.SIA_VWORLD_CONNECTION.source,mode==='override'?'session':'site');assert(written.includes(mode==='override'?'OVERRIDE-TEST-CREDENTIAL':encodeURIComponent(w.SIA_VWORLD_CONFIG.apiKey)));assert(!written.includes('&amp;amp;'));}
 await w.happyDOM.abort();
}
console.log('PASS: production host auto-connect, foreign host exclusion, session override, blocked storage fallback.');
