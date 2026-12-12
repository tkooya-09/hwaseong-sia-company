import {sights} from '../src/sights.js';
import {RoadNetwork} from '../src/road-network.js';
import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>JSON.parse(gunzipSync(readFileSync('data/'+f)));
const net=new RoadNetwork(read('hwaseong-roads.json.gz')),spawn=[127.096186,37.19678];
import {DongtanCar} from '../src/dongtan-car.js';
net.regional=true;
for(const edge of net.edges){edge.width=8;edge.driveLines=[1.8,1.8];}
for(const sight of sights){
 const car=new DongtanCar(spawn,null,net);
 const goal=net.nearest(sight.point,1500,net.reachableFrom(car.position));
 car.target=net.route(car.position,goal,Infinity);
 assert(car.target,sight.name);
 car.destinationDrive=true;
 car.tripLimitKmh=480;
 const distance=car.target.reduce((d,leg,i)=>d+leg.edge.length*Math.abs(leg.end-(i===0&&leg.edge===car.position.edge?car.position.t:leg.sign>0?0:1)),0);
 for(let i=0;car.target&&i<15000;i++){
  car.signalGap=Math.max(0,distance-car.distance)+.001;
  car.pedals(.1,0,false,false,false,false,false);
 }
 assert(!car.target&&Math.abs(car.distance-distance)<.2&&car.speed===0,sight.name);
 assert(Number.isFinite(car.heading));
 console.log(sight.name,'PASS');
}
