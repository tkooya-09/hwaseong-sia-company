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
const {stationTraffic,phase}=await import('../src/station-traffic.js');
const {Scene}=await import('../src/game/three.module.js');
const approach=new DongtanCar([127.09618600454571,37.19678043448666],null,station);
const first=approach.sign>0?approach.position.edge.b:approach.position.edge.a;
const lights=stationTraffic(new Scene(),station,raw.points,{signals:[]},first);
function driveAt(seconds){
 const light=lights(seconds,approach);
 approach.signalGap=light&&light.color!=='green'?light.gap:Infinity;
 approach.pedals(.05,0,true,false,false,false,false);
}
approach.requestTurn(-1);
for(let n=0;n<180;n++)driveAt(17);
assert(approach.speed<.01 && approach.pendingTurn===-1 && lights(17,approach).gap<.02);
for(let n=0;n<140;n++)driveAt(27);
assert(!approach.pendingTurn && approach.point[0]<127.09615);
for(let n=0;n<26;n++)assert(!(phase(n,0)==='green'&&phase(n,1)==='green'));
console.log('Station red stops at line, preserves left turn and clears on green; conflicting axes never both green.');
const green=JSON.parse(gunzipSync(readFileSync(new URL('../data/dongtan-green.json.gz',import.meta.url))));
station.tourArea=new Uint8Array(station.points.length);
for(const [first,count] of green.nodes)station.tourArea.fill(1,first,first+count);
const explorer=new DongtanCar([127.09618600454571,37.19678043448666],null,station);
const originalMark=explorer.markTourEdge.bind(explorer),entered=new Set();
explorer.markTourEdge=function(edge){
 assert(station.tourArea[edge.a] && station.tourArea[edge.b]);
 assert(!entered.has(edge),'auto tour re-entered a segment');
 assert(!this.visitedNodes.has(this.tourNodes[edge.a]) || !this.visitedNodes.has(this.tourNodes[edge.b]),'both endpoints already explored');
 entered.add(edge);originalMark(edge);
};
explorer.beginTour();explorer.speedLimitKmh=200;
let peak=0;
for(let i=0;i<18000;i++){
 const light=lights(i/10,explorer);
 explorer.signalGap=light&&light.color!=='green'?light.gap:Infinity;
 explorer.pedals(.1,0,true,false,false,false,false);
 peak=Math.max(peak,explorer.speed*3.6);
 assert(!explorer.blocked);
 assert(explorer.sign>0?explorer.position.edge.forward:explorer.position.edge.backward);
}
assert(explorer.visits.size>60 && peak>100 && peak<=200.01);
console.log('30 simulated minutes of touring:',explorer.visits.size,'road segments, peak',Math.round(peak),'km/h.');
const straight=makeDriveNetwork({points:[[0,0],[0,-5000]],roads:[[0,[0,1],8,1]]},[],geo);
const fastTour=new DongtanCar(geo([0,-50]),null,straight);
fastTour.beginTour();fastTour.speedLimitKmh=200;
let straightPeak=0;
for(let i=0;i<1600;i++){
 fastTour.pedals(.05,0,true,false,false,false,false);
 straightPeak=Math.max(straightPeak,fastTour.speed*3.6);
}
assert(Math.abs(straightPeak-200)<.01);
console.log('Long straight auto tour reaches 200 km/h.');

const savedNodes=new Set(explorer.visitedNodes);
const resumed=new DongtanCar([127.09618600454571,37.19678043448666],null,station);
resumed.visitedNodes=new Set(savedNodes);
assert(resumed.beginTour());
assert(!savedNodes.has(resumed.tourNodes[resumed.position.edge.a]));
assert(!savedNodes.has(resumed.tourNodes[resumed.position.edge.b]));
fastTour.position.t=1;
fastTour.pedals(.05,0,true,false,false,false,false);
assert(fastTour.blocked && fastTour.speed===0 && fastTour.sign===1);
console.log('No repeated segments, no revisited destinations, fresh start after restore, no dead-end U-turn.');
// Two ways with disjoint node IDs share the same 60 m of physical pavement.
const duplicated=makeDriveNetwork({points:[[0,0],[0,100],[0,20],[0,80],[15,20],[15,80]],roads:[
 [0,[0,1],7,1],[0,[2,3],7,1],[0,[4,5],7,1]
]},[],geo);
const uniqueCar=new DongtanCar(geo([0,2]),null,duplicated);
assert(uniqueCar.beginTour());
assert(uniqueCar.usedPavement(duplicated.edges[1]));
assert(uniqueCar.newTourStart());
assert.equal(uniqueCar.position.edge,duplicated.edges[2]);
console.log('Overlapping centrelines with distinct endpoints are skipped; the parallel street remains available.');

const districts=makeDriveNetwork({points:[[0,0],[0,20],[30,0],[30,20],[640,10],[640,30],[500,0],[500,20]],
 roads:[[0,[0,1],7,1],[0,[2,3],7,1],[0,[4,5],7,1],[0,[6,7],7,1]]},[],geo);
districts.tourArea=Uint8Array.from([1,1,1,1,1,1,0,0]);
const districtTour=new DongtanCar(geo([0,1]),null,districts);
assert(districtTour.beginTour());
assert(districtTour.newTourStart());
assert.equal(districtTour.position.edge,districts.edges[2]);
assert(districtTour.newTourStart());
assert.equal(districtTour.position.edge,districts.edges[1]);
assert(!districtTour.newTourStart());
console.log('Fresh districts first; residual unvisited roads next; outside roads excluded.');
const manualFirst=new DongtanCar(geo([0,2]),null,duplicated);
for(let i=0;i<15;i++)manualFirst.pedals(.1,0,true,false,false,false,false);
const travelled=manualFirst.position.edge;
assert(manualFirst.visits.has(travelled));
const afterReload=new DongtanCar(geo([0,2]),null,duplicated);
afterReload.visitedNodes=new Set(JSON.parse(JSON.stringify([...manualFirst.visitedNodes])));
assert(afterReload.beginTour());
assert.equal(afterReload.position.edge,duplicated.edges[2]);
console.log('Restored manual travel also excludes the same road and overlapping pavement.');
