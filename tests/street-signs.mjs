import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';import {gunzipSync} from 'node:zlib';
import {genericSigns,buildingSigns} from '../src/street-signs.js';
const d=JSON.parse(gunzipSync(readFileSync(new URL('../data/dongtan-game.gz',import.meta.url))));
const det=JSON.parse(readFileSync(new URL('../data/dongtan-buildings.json',import.meta.url)));
for(const [i,info] of Object.entries(det))d.buildings[i][3]=info;
let total=0,blades=0;const names=new Set();
d.buildings.forEach((b,i)=>{total+=genericSigns(b,i,e=>{
 names.add(e.name);
 if(e.blade){blades++;assert(e.blade.y+e.blade.height<=b[1]+.01,'blade sign above roof');}
 else{assert(e.boardY+e.boardH<=b[1]+.01,'board above roof');assert(Number.isFinite(e.front[0]+e.front[3]));}
},1e9)});
const again=[];genericSigns(d.buildings.find(b=>b[3]?.[0]==='commercial'),0,e=>again.push(e.name),1e9);
const again2=[];genericSigns(d.buildings.find(b=>b[3]?.[0]==='commercial'),0,e=>again2.push(e.name),1e9);
assert.deepEqual(again,again2,'signs are deterministic');
assert(total>=1000,'at least 1000 signs');
assert(names.size<=320,'label set fits the shared atlas');
const apt=JSON.parse(readFileSync(new URL('../data/dongtan-apartment-names.json',import.meta.url)));const signed=new Set();for(const [,m] of apt)for(const [id] of m)signed.add(id);
let every=0,covered=0,crosses=0;const all=new Set();
d.buildings.forEach((b,i)=>{const kind=b[3]?.[0]||'none',named=!!b[3]?.[1]&&kind!=='apartments';const r=buildingSigns(b,i,e=>{all.add(e.name+(e.blade?'|b':''));if(!e.blade)assert(e.boardY>=0&&e.boardY+e.boardH<=b[1]+.01,'sign outside wall')},1e9,{hasApartmentSign:signed.has(i),named});every+=r.count;if(r.cross)crosses++;if(r.count||signed.has(i)||named)covered++;});
assert(covered/d.buildings.length>.95,'nearly every building carries a sign');assert(all.size<=480,'one atlas holds every label');
console.log('PASS: every building type —',every,'boards on',covered,'of',d.buildings.length,'buildings,',crosses,'church crosses.');
console.log('PASS: street signage —',total,'boards incl.',blades,'blade signs,',names.size,'distinct labels in one shared atlas, all below their roofs.');
