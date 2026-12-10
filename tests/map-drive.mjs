import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {MapDriver,SPORT_LIMIT,BOOST_LIMIT} from '../src/map-drive.js';
import {offsetMetres} from '../src/map-motion.js';
import {distanceMetres} from '../src/twin-data.js';
import {RoadNetwork} from '../src/road-network.js';
const area={type:'Polygon',coordinates:[[[126,36],[128,36],[128,38],[126,38],[126,36]]]};
const home=[127,37], north=offsetMetres(home,0,700), east=offsetMetres(north,700,0);
const roads=new RoadNetwork({points:[
 home,north,east,offsetMetres(north,350,-100),offsetMetres(north,350,100),offsetMetres(home,0,-1500)
],ways:[[0,[5,0,1]],[1,[1,2]],[0,[3,4]]]});
const car=new MapDriver(home,area,roads);
car.drive(.1,[0,1]);assert(car.speed>0&&car.speed<SPORT_LIMIT);
for(let i=0;i<40;i++)car.drive(.1,[0,1]);assert.equal(car.speed,SPORT_LIMIT);
for(let i=0;i<20;i++)car.drive(.1,[0,1],true);assert.equal(car.speed,BOOST_LIMIT);
const beforeBrake=car.speed;car.drive(.1,[0,0],false,0,true);assert(car.speed<beforeBrake);
for(let i=0;i<30;i++)car.drive(.1,[0,0],false,0,true);assert.equal(car.speed,0);
assert(!car.place(offsetMetres(home,400,0)));
assert(car.place(home));assert(!car.targetAt(offsetMetres(home,700,0)));
assert(car.targetAt(east));
for(let i=0;i<300&&car.target;i++){
 car.drive(.1);assert(roads.nearest(car.point,.1),'the full journey must remain on driveable edges');
}
assert(distanceMetres(car.point,east)<.1);
assert(!car.targetAt(home),'one-way segment cannot be reversed');
assert(!car.targetAt(offsetMetres(north,350,80)),'a crossing without a shared node must stay disconnected');
for(let i=0;i<30;i++)car.drive(.1,[0,-1],true,90);
assert(distanceMetres(car.point,east)<.1,'manual driving cannot reverse on a one-way edge');
// Forward remains forward on a southbound one-way road, including a right-angle bend.
const south=offsetMetres(home,0,-20), west=offsetMetres(south,-60,0);
const corner=new RoadNetwork({points:[home,south,west],ways:[[1,[0,1,2]]]});
const southbound=new MapDriver(home,area,corner);
for(let i=0;i<20;i++)southbound.drive(.1,[0,1],false,0);
assert(southbound.point[0]<south[0]);
assert(!southbound.turnAround());
car.place(offsetMetres(home,0,200));
const initialHeading=car.heading;
assert(car.turnAround());
assert(Math.cos(car.heading-initialHeading)<-.99);
car.drive(.1,[0,1]);
assert(!car.turnAround());
const data=JSON.parse(gunzipSync(fs.readFileSync('data/hwaseong-roads.json.gz')));
const realRoads=new RoadNetwork(data);
const boundary=JSON.parse(fs.readFileSync('data/hwaseong-boundary.geojson')).geometry;
const {PLACES}=await import('../src/twin-data.js');
for(const id of ['dongtan-station','cityhall','bongdam','hyangnam','jebudo']){
 const place=PLACES.find(p=>p.id===id);
 assert(place,id);
 const driver=new MapDriver(place.center,boundary,realRoads);
 assert(driver.position,id);
 const origin=driver.point;
 const direction=driver.heading*180/Math.PI;
 for(let frame=0;frame<15;frame++)driver.drive(.1,[0,1],true,direction);
 assert(distanceMetres(origin,driver.point)>1,id);
 assert(realRoads.nearest(driver.point,.1),id);
}
// Validate the shipped model and ensure its driver comes from the existing character.
const b=fs.readFileSync('assets/sportscar/sportscar.glb');assert.equal(b.subarray(0,4).toString(),'glTF');const length=b.readUInt32LE(12);const gltf=JSON.parse(b.subarray(20,20+length));assert(gltf.nodes.some(n=>n.name==='Star head'));assert(gltf.nodes.some(n=>n.name==='Rear racing wing'));assert(gltf.meshes.length>10);
console.log('PASS: road-only driving, connected routes, one-way roads, disconnected crossings, 320/480 km/h limits, braking and five real map locations.');
