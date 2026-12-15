import {visits} from '../src/town-guide.js';
import {facilities} from '../src/facilities.js';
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
import {civic,civicBuilding} from '../src/civic-places.js';
const city=JSON.parse(gunzipSync(readFileSync('data/dongtan-game.gz')));
for(const s of [...civic,...facilities,...visits]){
 const car=new DongtanCar([127.096186,37.19678],null,roads);
 const goal=roads.nearest(s.dropoff??s.point,s.kind||s.street?1500:125,roads.reachableFrom(car.position));
 assert(goal,s.name);
 if(s.building)assert.equal(civicBuilding(city.buildings[s.building][0])?.id,s.id);
 car.target=officeRoute(roads,car,goal);
 assert(car.target?.length,s.name);
 car.destinationDrive=true;car.officeDeparture=0;car.tripLimitKmh=400;
 const distance=car.target.reduce((d,l,i)=>d+l.edge.length*Math.abs(l.end-(i===0&&l.edge===car.position.edge?car.position.t:l.sign>0?0:1)),0);
 // Long routes to the west can still be moving after 1,000 simulated seconds.
 // Allow 20 m/s average on long trips and detect stalled cars independently.
 const steps=Math.max(10000,Math.ceil(distance/2));
 let checkpoint=0;
 for(let i=0;car.target&&i<steps;i++){
  if(i%300===0){
   assert(!i||car.distance>checkpoint+.01,s.name+' stalled');
   checkpoint=car.distance;
  }
  car.signalGap=Math.max(0,distance-car.distance)+.001;
  car.pedals(.1,0,false,false,false,false,false);
 }
 assert(!car.target&&car.speed===0&&Math.abs(car.distance-distance)<.2,s.name);
 console.log(s.name,'PASS');
}
