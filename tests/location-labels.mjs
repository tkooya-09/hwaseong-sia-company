import assert from 'node:assert/strict';
import {GEO_LOCATIONS,geoToMap,located} from '../src/game/geo-locations.js';
import {readLayout} from '../src/game/layout.js';
import {placeLabels} from '../src/game/scene-labels.js';
const city=located('cityhall'),ai=located('ai-center'),gibae=located('gibae'),stadium=located('stadium'),tomb=located('tomb');
assert(ai.x<city.x&&Math.hypot(ai.x-city.x,ai.y-city.y)<100,'AI centre is next to city hall on the west');
assert(gibae.x>city.x&&gibae.y<city.y,'Gibae is northeast');
assert(stadium.x>city.x&&stadium.y>city.y,'stadium is southeast');
assert(tomb.y>gibae.y,'royal tombs are south of Gibae');
const ratios=[];for(const id of ['gibae','stadium']){const p=geoToMap(GEO_LOCATIONS[id]);const g=GEO_LOCATIONS[id],a=GEO_LOCATIONS.cityhall;ratios.push(Math.hypot(p.x-city.x,p.y-city.y)/Math.hypot((g.lon-a.lon)*Math.cos(a.lat*Math.PI/180),g.lat-a.lat))}assert(Math.abs(ratios[0]-ratios[1])<1e-8,'one ground scale for real address distances');
const layout=readLayout();for(const id of ['cityhall','ai-center','gibae','stadium','tomb']){const p=layout.find(p=>p.locationId===id);assert(p);assert.equal(p.x,located(id).x);assert(p.geoAnchor)}
const candidates=[{text:'AI스마트전략실',x:25,y:430,w:156,h:42,clampX:true},{text:'AI화성챌린지방',x:360,y:430,w:170,h:42,clampX:true},{text:'문서',x:200,y:430,w:86,h:42,clampX:true}];
const exclude=[{x:12,y:177,w:312,h:112},{x:339,y:224,w:45,h:220}];
const placed=placeLabels(candidates,393,852,{top:74,bottom:16,limit:8,exclude});assert(placed.slice(0,2).every(p=>p.text!=='문서'));assert.equal(placed.filter(p=>p.text!=='문서').length,2);
for(const p of placed){assert(p.x>=8&&p.x+p.w<=385);assert.equal(p.h,42);for(const e of exclude)assert(!(p.x<e.x+e.w&&p.x+p.w>e.x&&p.y<e.y+e.h&&p.y+p.h>e.y));for(const q of placed)if(q!==p)assert(!(p.x<q.x+q.w&&p.x+p.w>q.x&&p.y<q.y+q.h&&p.y+p.h>q.y))}
console.log('PASS: geographic directions, shared distance scale, explicit local offsets, mobile department labels avoid controls and each other.');
