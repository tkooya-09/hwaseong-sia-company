import assert from 'node:assert/strict';
import {RoadNetwork} from '../src/road-network.js';
import {DongtanCar} from '../src/dongtan-car.js';
import {MapDriver} from '../src/map-drive.js';
import {offsetMetres} from '../src/map-motion.js';
import {distanceMetres} from '../src/twin-data.js';

const start=[127,37];
const goal=offsetMetres(start,0,5000);
const roads=new RoadNetwork({points:[start,offsetMetres(start,0,2000),goal],ways:[[1,[0,1,2]]]});
for(const kmh of [30,60,120,200,320,480]){
 const car=new DongtanCar(start,null,roads);
 assert(car.targetAt(goal));
 car.destinationDrive=true;
 car.tripLimitKmh=kmh;
 let peak=0;
 for(let i=0;i<7000&&car.target;i++){
  car.signalGap=Math.max(0,car.targetEnd-car.distance)+.001;
  car.pedals(.1,0,false,false,false,false,false);
  peak=Math.max(peak,car.speed*3.6);
 }
 assert(Math.abs(peak-kmh)<.1);
 assert(!car.target&&car.speed===0&&distanceMetres(car.point,goal)<.1);
}
const car=new MapDriver(start,null,roads);
assert(car.targetAt(goal));
for(let i=0;i<40;i++)car.drive(.1,[0,0],true,0,false,{speedLimit:480/3.6,acceleration:52});
assert.equal(Math.round(car.speed*3.6),480);
car.drive(.1,[0,0],false,0,false,{speedLimit:60/3.6});
assert(car.target&&Math.abs(car.speed*3.6-60)<.01);
car.drive(.1,[0,0],false,0,true);
assert(!car.target);
console.log('PASS: six destination speeds, 5 km route, arrival, mid-trip speed change and manual braking.');
