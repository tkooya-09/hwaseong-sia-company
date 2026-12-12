import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {roadClearance} from '../src/drive-layout.js';
const read=file=>JSON.parse(gunzipSync(readFileSync('data/'+file)));
const buildings=[0,1,2].flatMap(i=>read('west-buildings/'+i+'.gz'));
const {points,ways}=read('hwaseong-roads.json.gz');
const local=points.map(([x,y])=>[(x-127.097)*88600,(37.2-y)*111195]);
const clear=roadClearance({points:local,roads:ways.filter(([,ids])=>ids.some(i=>local[i][0]<-9000)).map(([d,ids])=>[d,ids,8])});
assert.equal(buildings.length,8572);
for(const [type,n,...ring] of buildings){
 assert(type>=0&&type<=3&&n>0&&n<=45&&ring.length>=6&&ring.length%2===0);
 for(let i=0;i<ring.length;i+=2){
  const x=ring[i]/4,z=ring[i+1]/4;
  const dx=ring[(i+2)%ring.length]/4-x,dz=ring[(i+3)%ring.length]/4-z;
  const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)));
  for(let k=0;k<steps;k++)assert(clear(x+dx*k/steps,z+dz*k/steps),[x,z].join(','));
 }
}
console.log('PASS',buildings.length,'outlines clear of game roads');
