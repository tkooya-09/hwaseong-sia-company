import {streetJoins,roadFrame,verges} from '../src/streetscape.js';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const {points,ways}=JSON.parse(gunzipSync(readFileSync('data/hwaseong-roads.json.gz')));
const xy=points.map(([x,y])=>[(x-127.097)*88600,(37.2-y)*111195]);
const join=streetJoins(xy,ways);
const frame=(a,b)=>roadFrame(xy[a],xy[b],join(a,b),join(b,a),8);
let checked=0,max=0;
for(let i=1;i<ways.length;i++){
 const [a,b]=ways[i-1][1],[c,d]=ways[i][1];
 if(c!==b||xy[b][0]<-41400||xy[b][0]>-39300||xy[b][1]<1750||xy[b][1]>3550)continue;
 const len=Math.hypot(xy[a][0]-xy[b][0],xy[a][1]-xy[b][1]);
 for(const offset of [-5.44,-4,0,4,5.44]){
  const p=frame(a,b)(len,offset,.28),q=frame(c,d)(0,offset,.28);
  const gap=Math.hypot(p[0]-q[0],p[2]-q[2]);
  assert(Number.isFinite(gap));
  if(join(b,d)!==0){checked++;max=Math.max(max,gap);}
 }
}
console.log({checked,max});assert(checked>30&&max<.01);
const data={points:[[0,0],[100,0]],roads:[[0,[0,1],8]],clear:(x,z)=>x>20&&Math.abs(z)>6,grass:[],canopy:[],shrubs:[]};
verges(data,[[[[32,-20],[65,-20],[65,20],[32,20]]]]);
assert(data.shrubs.length);
for(const [x,z] of [...data.canopy,...data.shrubs])assert(data.clear(x,z)&&(x<31||x>66));
