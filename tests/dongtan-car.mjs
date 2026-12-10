import assert from 'node:assert/strict';
import {DongtanCar} from '../src/dongtan-car.js';
import {makeDriveNetwork} from '../src/dongtan-nav.js';
const geo=([x,z])=>[127.097+x/88600,37.2-z/111195];
const roads=makeDriveNetwork({points:[[0,50],[0,-50],[0,-100]],roads:[[0,[0,1,2],8,1]]},[],geo);
const car=new DongtanCar(geo([0,0]),null,roads);
const pedals=(steer=0,w=false,s=false,brake=false)=>car.pedals(.1,steer,w,s,brake,false,false);
for(let i=0;i<10;i++)pedals(0,false,true);
assert(car.reverse && car.point[1]<37.2 && Math.cos(car.heading)>.99);
for(let i=0;i<10;i++)pedals(0,false,false,true);
assert.equal(car.speed,0);
for(let i=0;i<30;i++)pedals(1,true);
assert(!car.reverse && car.offset>2 && car.offset<=2.75);
for(let i=0;i<30;i++)pedals(-1,true);
assert(car.offset<0 && car.offset>=-2.75);
console.log('Reverse displacement, stable nose, separate brake, forward gear and both road-width limits passed.');

// A tap before an intermediate shape node must survive until the real station junction.
const {readFileSync}=await import('node:fs');
const {gunzipSync}=await import('node:zlib');
const raw=JSON.parse(gunzipSync(readFileSync(new URL('../data/dongtan-game.gz',import.meta.url))));
const nav=JSON.parse(readFileSync(new URL('../data/dongtan-nav.json',import.meta.url)));
const station=makeDriveNetwork(raw,nav.names,geo);
for(const side of [-1,0,1]){
 const testCar=new DongtanCar([127.09618600454571,37.19678043448666],null,station);
 const initial=testCar.heading;
 testCar.requestTurn(side);
 while(testCar.distance<28){testCar.pedals(.1,0,true,false,false,false,false);assert(!testCar.blocked);}
 const delta=Math.atan2(Math.sin(testCar.heading-initial),Math.cos(testCar.heading-initial));
 assert(side?side*delta>1:Math.abs(delta)<.15);
 assert.equal(testCar.pendingTurn,0);
}
console.log('Station spawn: tap left, straight ahead, tap right select three distinct exits.');
const tapped=new DongtanCar([127.09618600454571,37.19678043448666],null,station);
tapped.requestTurn(-1);
for(let i=0;i<200;i++)tapped.pedals(.1,0,false,false,false,false,false);
assert(tapped.point[0]<127.09615 && tapped.speed===0 && !tapped.pendingTurn);
console.log('One left tap from rest drives onto the west branch and stops.');

const slow=new DongtanCar([127.09618600454571,37.19678043448666],null,station);
const startEdge=slow.position.edge;
let junctionTime;
for(let tick=1;tick<=420;tick++){
 slow.pedals(1/60,0,true,false,false,false,false);
 if(tick===60)assert(Math.abs(slow.speed*3.6-7.2)<.01);
 if(!junctionTime && slow.position.edge!==startEdge)junctionTime=tick/60;
}
assert.equal(slow.speed,30/3.6);
assert(junctionTime>4 && junctionTime<5);
console.log('First junction at',junctionTime,'seconds; normal speed capped at 30 km/h.');
const rolling=new DongtanCar([127.09618600454571,37.19678043448666],null,station);
for(let i=0;i<8;i++)rolling.pedals(.1,0,true,false,false,false,false);
rolling.requestTurn(-1);
for(let i=0;i<150;i++)rolling.pedals(.1,0,false,false,false,false,false);
assert(rolling.point[0]<127.09615 && rolling.speed===0 && !rolling.pendingTurn);
const late=new DongtanCar(geo([0,0]),null,roads);
late.requestTurn(-1);
assert(!late.pendingTurn && late.turnHint.includes('진입로 없음'));
console.log('Moving tap with accelerator released reaches the left branch; absent exit shows feedback.');
for(const side of [-1,1]){
 const drive=new DongtanCar([127.09618600454571,37.19678043448666],null,station);
 drive.speedLimitKmh=10;
 drive.requestTurn(side);
 let middle=false,previous=drive.heading;
 for(let i=0;i<660;i++){
  drive.pedals(1/60,0,true,false,false,false,false);
  const step=Math.atan2(Math.sin(drive.heading-previous),Math.cos(drive.heading-previous));
  assert(Math.abs(step)<.10);
  middle ||= side*drive.heading>.4 && side*drive.heading<1.1;
  previous=drive.heading;
  assert(drive.speed<=10/3.6+1e-8);
 }
 assert(middle);
 drive.speedLimitKmh=5;
 for(let i=0;i<120;i++)drive.pedals(1/60,0,false,false,false,false,true);
 assert.equal(drive.speed,5/3.6);
}
console.log('Both station turns have intermediate headings, continuous yaw and adjustable cruise limits.');
