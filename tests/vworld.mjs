import assert from 'node:assert/strict';
import fs from 'node:fs';
import {Window} from 'happy-dom';
const html=fs.readFileSync('vworld.html','utf8').replace(/<script[^>]*>[^]*?<\/script>/g,''),js=fs.readFileSync('vworld.js','utf8');
for(const mode of ['missing','sdk-failure','success']){
 const w=new Window({url:'https://example.org/vworld.html',settings:{enableJavaScriptEvaluation:true,disableCSSFileLoading:true,disableJavaScriptFileLoading:true,suppressInsecureJavaScriptEnvironmentWarning:true}});w.document.write(html);const el=id=>w.document.getElementById(id);let instance,hidden=false,flight;
 if(mode!=='missing')w.sessionStorage.setItem('sia-vworld-key','TEST-KEY-NOT-A-LIVE-CREDENTIAL');
 if(mode==='success'){
  w.vw={Map:class{constructor(){instance=this;}setOption(o){this.options=o;}setMapId(id){this.id=id;}setInitPosition(p){this.position=p;}setLogoVisible(v){this.logo=v;}setNavigationZoomVisible(){}start(){this.started=true;}getLayerElement(id){assert.equal(id,'facility_build');return {show(){hidden=false;},hide(){hidden=true;}};}},CameraPosition:class{constructor(c,d){this.coord=c;this.direction=d;}},CoordZ:class{constructor(x,y,z){this.x=x;this.y=y;this.z=z;}},Direction:class{}};
  w.ws3d={viewer:{camera:{flyTo:o=>flight=o}}};w.Cesium={Cartesian3:{fromDegrees:(...args)=>args},Math:{toRadians:x=>x*Math.PI/180}};
 }
 w.eval(js);
 if(mode==='missing'){assert(el('vw-settings').open);assert(el('vw-status').textContent.includes('필요'));}
 if(mode==='sdk-failure'){assert(el('vw-status').textContent.includes('불러오지 못'));assert(el('vw-buildings').disabled);}
 if(mode==='success'){
  assert(instance.started);assert(instance.logo);assert(el('vw-buildings').disabled,'SDK construction does not claim ready');w.vw.ws3dInitCallBack();assert(!el('vw-buildings').disabled);assert(el('vw-status').textContent.includes('엔진 연결'));
  el('vw-buildings').click();assert(hidden);el('vw-buildings').click();assert(!hidden);
  el('vw-place').value='dongtan-lake';el('vw-place').dispatchEvent(new w.Event('change'));assert(flight);assert(el('vw-interior').hidden);
 }
 await w.happyDOM.abort();
}
const loader=fs.readFileSync('vworld-loader.js','utf8');
for(const key of ['', '\"><script>alert(1)</script>', 'TEST-KEY-NOT-A-LIVE-CREDENTIAL']){
 const w=new Window({settings:{enableJavaScriptEvaluation:true,suppressInsecureJavaScriptEnvironmentWarning:true}});w.sessionStorage.setItem('sia-vworld-key',key);let written='';w.document.write=s=>written=s;w.eval(loader);assert.equal(Boolean(written),key==='TEST-KEY-NOT-A-LIVE-CREDENTIAL');if(written){assert(written.includes('https://map.vworld.kr/js/webglMapInit.js.do?version=3.0'));assert(!written.includes('localStorage'));}await w.happyDOM.abort();
}
console.log('PASS: VWorld no-key/SDK-error paths, callback-only readiness, building layer and camera controls, loader rejects injection. Live API requires user domain key.');
