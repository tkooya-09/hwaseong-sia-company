import {attachLevels,levelIndex,elevation} from '../src/road-levels.js';
import {makeDriveNetwork} from '../src/dongtan-nav.js';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
const data=JSON.parse(gunzipSync(readFileSync('data/dongtan-game.gz')));
const net=makeDriveNetwork(data,[],([x,z])=>[127.097+x/88600,37.2-z/111195]);
const {points,segments}=attachLevels(net,([x,y])=>[(x-127.097)*88600,(37.2-y)*111195],levelIndex(JSON.parse(readFileSync('data/road-levels.json'))));
import assert from 'node:assert/strict';
import {slope} from '../src/road-levels.js';
const heights=new Map();
for(const e of segments){
 for(const [node,t] of [[e.a,0],[e.b,1]]){
  const y=elevation(e,t);
  if(heights.has(node))assert.ok(Math.abs(y-heights.get(node))<.001);
  heights.set(node,y);
 }
 for(let i=0;i<=100;i++){
  const y=elevation(e,i/100);
  assert.ok(e.level*y>=0&&Math.abs(y)<=6.61);
  assert.ok(Math.abs(slope(e,i/100,1))<.14);
 }
}
const tunnel=segments.find(e=>points[e.a].join(',')==='-780,682');
const bridge=segments.find(e=>points[e.a].join(',')==='-707,-1559');
assert.ok(elevation(tunnel,.5)<-6&&elevation(bridge,.5)>6);
console.log('Matched spans',segments.length);
