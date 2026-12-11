import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {DongtanCar} from '../src/dongtan-car.js';
import {makeDriveNetwork} from '../src/dongtan-nav.js';
import {hwaseongTourArea,insideHwaseong} from '../src/hwaseong-limit.js';

const geo=([x,z])=>[127.097+x/88600,37.2-z/111195];
const raw=JSON.parse(gunzipSync(readFileSync(new URL('../data/dongtan-game.gz',import.meta.url))));
const nav=JSON.parse(readFileSync(new URL('../data/dongtan-nav.json',import.meta.url)));
const ring=JSON.parse(readFileSync(new URL('../data/hwaseong-boundary.geojson',import.meta.url))).geometry.coordinates[0];
const net=makeDriveNetwork(raw,nav.names,geo);
net.tourArea=hwaseongTourArea(net.points,net.edges,ring);

let tour=0;
net.points.forEach((p,i)=>{if(net.tourArea[i]){tour++;assert(insideHwaseong(p,ring),'tour node outside Hwaseong')}});
const outside=net.points.filter(p=>!insideHwaseong(p,ring)).length;
assert(tour>15000&&outside>10000,'map has neighbouring-city roads, tour keeps only Hwaseong');

const car=new DongtanCar([127.09618600454571,37.19678043448666],null,net);
assert(car.beginTour());car.speedLimitKmh=120;
let left=0;
for(let i=0;i<24000;i++){
 car.signalGap=Infinity;
 car.pedals(.1,0,true,false,false,false,false);
 if(!insideHwaseong(car.point,ring))left++;
 if(car.blocked)break;
}
assert.equal(left,0,'auto tour left Hwaseong');
assert(car.visits.size>80);
console.log('PASS: auto tour stays inside the Hwaseong boundary —',tour,'of',net.points.length,'road nodes,',car.visits.size,'segments in 40 simulated minutes.');
