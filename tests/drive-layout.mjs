import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {makeDriveNetwork} from '../src/dongtan-nav.js';
import {DongtanCar} from '../src/dongtan-car.js';
import {setDriveLines,roadClearance,curbRuns} from '../src/drive-layout.js';
const geo=([x,z])=>[127.097+x/88600,37.2-z/111195];
const demo={points:[[-30,0],[30,0],[0,-30],[0,30]],roads:[[0,[0,1],10,1],[0,[2,3],10,1]]};
const runs=curbRuns(roadClearance(demo),demo.points[0],0,1,1,10,2,0,60);
assert.equal(runs.length,2);assert(runs[0][1]<=25&&runs[1][0]>=35);
const data=JSON.parse(gunzipSync(readFileSync(new URL('../data/dongtan-game.gz',import.meta.url))));
const {lanes,tunnels,busways}=JSON.parse(readFileSync(new URL('../data/station-lanes.json',import.meta.url)));
for(const dataset of ['dongtan-district-design','dongtan-new-streets']){
 const d=JSON.parse(gunzipSync(readFileSync(new URL('../data/'+dataset+'.json.gz',import.meta.url))));
 for(const [i,j,style,lanes] of d.road)(data.roads[i][5]??=new Map()).set(j,{lanes});
}
for(const [i,n] of Object.entries(lanes)){data.roads[i][4]=n;data.roads[i][2]=Math.max(3.5,n*3.25);}
data.roads=data.roads.filter((_,i)=>!tunnels.includes(i));
for(const line of busways)data.roads.push([1,line.map(p=>data.points.push(p)-1),3.5,0,1]);
const network=makeDriveNetwork(data,[],geo);
setDriveLines(data,network);
let shifted=0;
for(const e of network.edges){
 for(const v of e.driveLines)assert(Number.isFinite(v)&&v>=0&&v<=Math.max(0,e.width/2-1.25));
 if(e.driveLines.some(v=>v>0))shifted++;
}
console.log({edges:network.edges.length,shifted});
for(const side of [0,-1,1]){
 const car=new DongtanCar([127.09618600454571,37.19678043448666],null,network);
 assert.equal(car.offset,2.5);car.speedLimitKmh=40;
 car.signalGap=0;
 const tick=()=>car.pedals(.05,0,true,false,false,false,true);
 for(let i=0;i<10;i++)tick();
 assert.equal(car.speed,0);car.signalGap=Infinity;car.requestTurn(side);
 for(let i=0;i<240;i++){
  tick();assert(!car.blocked);assert(Math.abs(car.offset)<=Math.max(0,car.position.edge.width/2-1.25));
  if(i===155)assert(side?Math.sin(car.heading)*side>.9:Math.cos(car.heading)>.98);
 }
 assert(Math.abs(car.speed*3.6-40)<.01);
 for(let i=0;i<50;i++)car.pedals(.05,0,false,false,true,false,false);
 assert.equal(car.speed,0);
}
console.log('Station driving line, turn, signal hold, resume, 40 km/h cruise and braking passed');
