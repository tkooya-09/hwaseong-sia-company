import assert from 'node:assert/strict';
import fs from 'node:fs';
import {MapDriver,SPORT_LIMIT,BOOST_LIMIT} from '../src/map-drive.js';
import {insideCity,offsetMetres} from '../src/map-motion.js';
import {distanceMetres} from '../src/twin-data.js';
const area={type:'Polygon',coordinates:[[[126,36],[128,36],[128,38],[126,38],[126,36]]]};
const home=[127,37],car=new MapDriver(home,area);
car.drive(.1,[0,1]);assert(car.speed>0&&car.speed<SPORT_LIMIT);const first=car.speed;
for(let i=0;i<40;i++)car.drive(.1,[0,1]);assert.equal(car.speed,SPORT_LIMIT);assert(car.speed>first);
for(let i=0;i<40;i++)car.drive(.1,[0,1],true);assert.equal(car.speed,BOOST_LIMIT);assert(Math.abs(car.speed*3.6-480)<.01);
const heading=car.heading;car.drive(.1,[1,0],true);assert(car.heading>heading&&car.heading-heading<=.181,'limited steering rate');
const beforeBrake=car.speed;car.drive(.1,[0,0],false,0,true);assert(car.speed<beforeBrake);for(let i=0;i<30;i++)car.drive(.1,[0,0],false,0,true);assert.equal(car.speed,0);assert(!car.moving);
car.place(home);assert(car.targetAt(offsetMetres(home,600,0)));assert(!car.targetAt(offsetMetres(home,1600,0)));for(let i=0;i<400;i++)car.drive(.1);assert.equal(car.target,null);assert(distanceMetres(car.point,offsetMetres(home,600,0))<1.5);assert.equal(car.speed,0);
car.place(home);car.drive(.1,[0,1],false,90);assert(car.point[0]>home[0]);assert(Math.abs(car.point[1]-home[1])<1e-8);
car.halt();const stopped=[...car.point];car.drive(.1);assert.deepEqual(car.point,stopped);
// A thin hole inside a maximum-speed frame must not be skipped.
const hole={type:'Polygon',coordinates:[area.coordinates[0],[[127.00005,36.9],[127.00006,36.9],[127.00006,37.1],[127.00005,37.1],[127.00005,36.9]]]};
const edge=new MapDriver(home,hole);edge.heading=Math.PI/2;edge.speed=BOOST_LIMIT;edge.drive(.1,[1,0],true);assert.equal(edge.speed,0);assert(edge.point[0]<127.00005);assert(insideCity(edge.point,hole));
// Validate the shipped model and ensure its driver comes from the existing character.
const b=fs.readFileSync('assets/sportscar/sportscar.glb');assert.equal(b.subarray(0,4).toString(),'glTF');const length=b.readUInt32LE(12);const gltf=JSON.parse(b.subarray(20,20+length));assert(gltf.nodes.some(n=>n.name==='Star head'));assert(gltf.nodes.some(n=>n.name==='Rear racing wing'));assert(gltf.meshes.length>10);
console.log('PASS: acceleration, 320/480 km/h limits, steering, braking, target arrival, 1.5 km range, per-metre city-boundary checks, car/driver GLB.');
