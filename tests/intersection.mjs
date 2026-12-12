import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {streetFlow} from '../src/city-traffic.js';
import {makeDriveNetwork} from '../src/dongtan-nav.js';
import {setDriveLines} from '../src/drive-layout.js';
const read=p=>JSON.parse(gunzipSync(readFileSync('data/'+p)));
const data=read('dongtan-game.gz');
const net=makeDriveNetwork(data,[],([x,z])=>[127.097+x/88600,37.2-z/111195]);
setDriveLines(data,net);
import {stationTraffic,phase} from '../src/station-traffic.js';
import {Scene} from '../src/game/three.module.js';
const startNode=data.points.findIndex(([x,z])=>Math.abs(x+72)<3&&Math.abs(z-341)<3);
stationTraffic(new Scene(),net,data.points,JSON.parse(readFileSync('data/station-traffic.json')),startNode);
import {bodiesOverlap} from '../src/city-traffic.js';
assert.equal(startNode,10080);
for(const dt of [.05,.1,1/30]){
 const flow=streetFlow(net,([x,y])=>[(x-127.097)*88600,(37.2-y)*111195]);
 let max=0,bad=0,crash=0,counts=Array(10).fill(0);
 for(let i=0;i<Math.round(260/dt);i++){
  const f=flow(-72,358,0,dt,i*dt);
  for(const [k,v] of f.entries()){
   for(let m=0;m<k;m++)if(bodiesOverlap(v,f[m]))crash++;
   const near=Math.hypot(v.x+72,v.z-340)<20;
   if(near&&v.speed<.2){v.stop=(v.stop||0)+dt;max=Math.max(max,v.stop)}else v.stop=0;
   if(v.pass?.node===startNode&&v.pass!==v.prev){
    const rule=v.junction.rule;
    if(phase(i*dt,rule.axis)!=='green')bad++;
    counts[Math.floor(i*dt/26)]++;
   }
   v.prev=v.pass;
  }
 }
  console.log({dt,max,bad,crash,counts});
 assert.equal(crash,0);
 assert.equal(bad,0);
 assert.ok(max<26);
 assert.ok(counts.every(n=>n>0));
}
