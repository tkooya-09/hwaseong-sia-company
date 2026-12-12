import {RoadNetwork} from '../src/road-network.js';
import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>JSON.parse(gunzipSync(readFileSync('data/'+f)));
const regional=new RoadNetwork(read('hwaseong-roads.json.gz')),spawn=[127.096186,37.19678];
import {lots} from '../src/parking-data.js';
import {ranked} from '../src/parking.js';
const start=regional.nearest(spawn,160),eligible=regional.reachableFrom(start);
assert.equal(new Set(lots.map(s=>s.id)).size,119);
assert.equal(ranked(spawn,'제부도').length,3);
for(const s of lots){
 const g=regional.nearest(s.point,250,eligible);
 assert(g&&regional.route(start,g,Infinity),s.name);
 assert.equal(ranked(s.point)[0].m,0);
}
import service from '../tools/parking/live.cjs';
import {pose} from '../src/auto-park.js';
const rows=[0,1,10,11,-1,null,undefined].map((count,i)=>({PARKING_ID:i,OPEN_YN:'Y',CELL_CNT:10,PARK_COUNT:count}));
assert.deepEqual(service.counts(rows),{0:[0,10],1:[1,10],2:[10,10]});
assert.equal(pose(0).gear,'D');
assert.equal(pose(7).gear,'R');
assert.equal(pose(12).gear,'P');
for(let i=0;i<=1200;i++){
 const {x,z,yaw}=pose(i/100);
 for(const side of [-1,1])for(const end of [-1,1]){
  const px=x+Math.sin(yaw)*end*2.3+side*Math.cos(yaw);
  const pz=z+Math.cos(yaw)*end*2.3-side*Math.sin(yaw);
  assert(px>-4 && px<9.2 && (px<4.7 || Math.abs(pz)<2.4),String(i));
  if(i===1200)assert(px>4 && Math.abs(pz)<1.65);
 }
}
