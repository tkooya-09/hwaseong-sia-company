import assert from 'node:assert/strict';
import fs from 'node:fs';
import {Window} from 'happy-dom';
import {validateGeoJSON,initOfficialData,MAX_FILE_BYTES} from '../src/official-data.js';
const collection=g=>({type:'FeatureCollection',features:[{type:'Feature',properties:{name:'<img src=x onerror=alert(1)>',height:99},geometry:g}]});
const ring=[[126.8,37.1],[126.9,37.1],[126.9,37.2],[126.8,37.1]],hole=[[126.82,37.12],[126.83,37.12],[126.83,37.13],[126.82,37.12]];
const valid=collection({type:'Polygon',coordinates:[ring,hole]});
assert.deepEqual(validateGeoJSON(valid).data.features[0].geometry.coordinates,[ring,hole],'preserve holes and coordinates');
assert(!('height' in validateGeoJSON(valid).data.features[0].properties),'never infer or extrude undocumented height fields');
assert.throws(()=>validateGeoJSON(collection({type:'Point',coordinates:[37.2,126.8]})),/좌표/);
assert.throws(()=>validateGeoJSON({...valid,crs:{properties:{name:'EPSG:5179'}}}),/WGS84/);
assert.throws(()=>validateGeoJSON(collection({type:'Polygon',coordinates:[ring.slice(0,3)]})),/개수/);
assert.throws(()=>validateGeoJSON(collection({type:'Point',coordinates:[NaN,37]})),/좌표/);
assert.throws(()=>validateGeoJSON(collection({type:'Point',coordinates:[-73,40]})),/대한민국/);
assert.throws(()=>validateGeoJSON({type:'FeatureCollection',features:[]}),/비어/);
for(const renderer of ['map','leaf']){
 const w=new Window({settings:{disableCSSFileLoading:true,disableJavaScriptFileLoading:true}});w.document.write(fs.readFileSync('twin.html','utf8').replace(/<script[^>]*>[^]*?<\/script>/g,''));global.document=w.document;global.window=w;
 const layers=new Map(),sources=new Map();let fitted,removed=0,popup;
 const map={getLayer:id=>layers.get(id),getSource:id=>sources.get(id),addSource:(id,s)=>sources.set(id,s),addLayer:l=>layers.set(l.id,l),removeLayer:id=>layers.delete(id),removeSource:id=>sources.delete(id),fitBounds:b=>fitted=b,setLayoutProperty:(id,k,v)=>layers.get(id)[k]=v};
 const leaf={fitBounds:b=>fitted=b,removeLayer:()=>removed++};
 w.L={geoJSON:(d,opts)=>{opts.onEachFeature(d.features[0],{bindPopup:el=>popup=el});return {addTo(){return this;}}},circleMarker:()=>({})};
 initOfficialData({getMap:()=>renderer==='map'?map:null,getLeaf:()=>renderer==='leaf'?leaf:null,isReady:()=>true});
 const el=id=>document.getElementById(id),upload=async (data,size=500)=>el('official-file').onchange({target:{files:[{size,name:'공식 자료.geojson',text:async()=>JSON.stringify(data)}],value:'x'}});
 await upload(valid);assert(fitted);assert.equal(el('official-badge').hidden,false);assert(el('official-status').textContent.includes('1개'));
 if(renderer==='map'){assert.equal(layers.size,3);assert.deepEqual(sources.get('official-upload').data.features[0].geometry.coordinates,[ring,hole]);}else{assert.equal(popup.children.length,0);assert(popup.textContent.includes('<img'));}
 el('official-toggle').click();assert(el('official-badge').hidden);if(renderer==='map')assert.equal(layers.get('official-fill').visibility,'none');
 el('official-toggle').click();assert(!el('official-badge').hidden);
 await upload(valid,MAX_FILE_BYTES+1);assert(el('official-status').textContent.includes('10MB'));assert(!el('official-badge').hidden,'failed upload retains current data');
 el('official-remove').click();assert(el('official-badge').hidden);assert.equal(sources.size,0);if(renderer==='leaf')assert(removed>0);await w.happyDOM.abort();
}
delete global.document;delete global.window;
console.log('PASS: official overlay validation, CRS/size rejection, polygon holes, no inferred height, 3D/2D toggle/removal, HTML-safe labels.');
