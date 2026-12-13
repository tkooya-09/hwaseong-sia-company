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

import {beamStrength,lowBeam} from '../src/night-drive.js';
import {Group,Scene} from '../src/game/three.module.js';
let below=0,above=0;
for(const edge of segments){
 if(edge.level<0)below++;else above++;
 for(const t of [0,.5,1]){
  const power=beamStrength(0,.01,edge,elevation(edge,t),false,'clear',false);
  assert.equal(power,edge.level<0?1:0);
 }
}
const car=new Group(),scene=new Scene(),indicator={hidden:true};
const beam=lowBeam(car,indicator);
car.visible=false;
car.position.set(4,1,7);
car.rotation.set(-.09,1.2,0);
assert.equal(beam(scene,.016,tunnel,0,false,'clear',false),1);
assert.equal(indicator.hidden,false);
assert.ok(scene.children[0].quaternion.equals(car.quaternion));
assert.ok(scene.children[0].position.equals(car.position));
assert.ok(beam(scene,.4,{},0,false,'clear',false)>.45);
assert.equal(beam(scene,.5,{},0,false,'clear',false),0);
assert.equal(indicator.hidden,true);
for(const weather of ['fog','rain','snow'])assert.equal(beam(scene,1,{},0,false,weather,false),1);
assert.equal(beam(scene,1,bridge,6,true,'clear',false),1);
console.log({below,above});
