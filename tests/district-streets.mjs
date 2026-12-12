import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {westernDistricts} from '../src/western-drive.js';
import {PLACES} from '../src/twin-data.js';
import {officeRoute} from '../src/office-start.js';
import {DongtanCar} from '../src/dongtan-car.js';
import {loadRegion} from '../src/regional-drive.js';
globalThis.fetch=async path=>new Response(readFileSync(path));
const roads=await loadRegion(([x,y])=>[(x-127.097)*88600,(37.2-y)*111195]);
assert(roads.crossings.size>500);
assert(roads.edges.some(e=>e.width>10));
assert(roads.edges.some(e=>e.width<7));
for(const [id,name] of westernDistricts.flatMap(d=>d.places)){
 const car=new DongtanCar([127.096186,37.19678],null,roads);
 const goal=roads.nearest(PLACES.find(p=>p.id===id).center,1500,roads.reachableFrom(car.position));
 assert(goal,name);
 const legs=officeRoute(roads,car,goal);
 assert(legs?.length,name);
 assert(legs.slice(0,2).every(l=>Math.cos(l.edge.heading)*l.sign>.99));
 assert(legs.every(l=>l.edge.driveLines.every(Number.isFinite)));
 console.log(name,Math.round(goal.distance));
}
let count=0,signs=0;
for(let i=0;i<16;i++){
 const rows=JSON.parse(gunzipSync(readFileSync('data/region/block'+i+'.gz')));
 for(const [x,z,type,height,front,shops,...delta] of rows){
  assert(delta.length>=4&&delta.length%2===0&&height>0);
  if(shops){assert(front>=0&&front<=delta.length/2);signs+=shops.length;}
  count++;
 }
}
assert.equal(count,109965);
assert.equal(signs,849);
