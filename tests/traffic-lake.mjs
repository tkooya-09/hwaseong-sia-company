import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {shore,islands} from '../src/dongtan-lake.js';
import {streetFlow} from '../src/city-traffic.js';
import {makeDriveNetwork} from '../src/dongtan-nav.js';
import {setDriveLines} from '../src/drive-layout.js';
const read=p=>JSON.parse(gunzipSync(readFileSync('data/'+p)));
const area=ring=>Math.abs(ring.reduce((sum,[x,z],i)=>{const [a,b]=ring[(i+1)%ring.length];return sum+x*b-z*a;},0)/2);
const water=area(shore)-islands.reduce((sum,r)=>sum+area(r),0);
assert.equal(islands.length,2);assert(water>170000&&water<180000);
const data=read('dongtan-game.gz');
const net=makeDriveNetwork(data,[],([x,z])=>[127.097+x/88600,37.2-z/111195]);
setDriveLines(data,net);
const flow=streetFlow(net,([x,y])=>[(x-127.097)*88600,(37.2-y)*111195]);
const seen=new Set(),moved=new Set();
let buses=0;
for(let tick=0;tick<700;tick++){
 const fleet=flow(-72,358,0,.05,tick*.05);
 assert(fleet.length<=23);
 for(const v of fleet){
  assert(v.s>0?v.e.forward:v.e.backward);
  assert(v.d>=0&&v.d<v.e.length&&[v.x,v.z,v.h].every(Number.isFinite));
  if(tick===0&&v.bus)buses++;
  if(!seen.has(v)){seen.add(v);v.initial=[v.x,v.z];}
  if(Math.hypot(v.initial[0]-v.x,v.initial[1]-v.z)>24)moved.add(v.bus?'bus':'car');
 }
}
assert(buses>0&&moved.size===2);
const labels=read('retail/extra-signs.gz');
let estates=0,shops=0;
for(const [a,b] of Object.values(labels)){estates+=Object.keys(a).length;shops+=Object.values(b).flat().length;}
assert(estates>=2000&&shops>1200);
console.log({water,buses,actors:seen.size,estates,shops});
