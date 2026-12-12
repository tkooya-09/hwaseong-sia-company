import assert from 'node:assert/strict';
import {decodeWeather,weatherGrid} from '../src/live-weather.js';
import {walkState} from '../src/crossing-people.js';
import {stationTraffic,phase} from '../src/station-traffic.js';
import {streetFlow,cityTraffic} from '../src/city-traffic.js';
import {RoadNetwork} from '../src/road-network.js';
import * as T from '../src/game/three.module.js';
const now=Date.parse('2026-12-13T08:45+09:00');
const data={current:{time:'2026-12-13T08:45',temperature_2m:1,precipitation:0}};
for(const [code,type] of [[0,'clear'],[2,'cloud'],[45,'fog'],[53,'rain'],[63,'rain'],[71,'snow'],[86,'snow'],[95,'rain']]){
 data.current.weather_code=code;assert.equal(decodeWeather(data,now).mode,type);
}
assert.throws(()=>decodeWeather(data,now+7200000));assert.throws(()=>decodeWeather({}));
assert.deepEqual(weatherGrid([127.096,37.197]),[127.1,37.2]);
for(let axis=0;axis<2;axis++)for(let offset=0;offset<13;offset++)for(let i=0;i<2;i++){
 for(let k=0;k<520;k++){
  const t=k/10,s=walkState(t,{axis,offset},i);
  if(s.walking)assert.equal(phase(t+offset,axis),'red');
 }
}
const local=([a,b])=>[(a-127.097)*88600,(37.2-b)*111195];
const points=[],ways=[];
for(let j=-5;j<=5;j++){
 const a=points.length;
 for(const z of [-300,0,300])points.push([127.097+20*j/88600,37.2-z/111195]);
 ways.push([0,[a,a+1,a+2]]);
}
const net=new RoadNetwork({points,ways});
for(const e of net.edges){e.width=10;e.driveLines=[2,2];}
const scene=new T.Scene(),driver={point:points[16],position:{edge:net.edges[10],t:.9},sign:1,roads:net,speed:0};
const tick=stationTraffic(scene,net,points.map(local),{signals:[[0,0]]},16);
tick(4,driver);
const group=scene.getObjectByName('횡단보도 보행자');
assert.ok(group.count>0);
const x=group.instanceMatrix.array[12];tick(17,driver);assert.notEqual(group.instanceMatrix.array[12],x);
const flow=streetFlow(net,local),draw=cityTraffic(local),moved=new Set();
for(let i=0;i<180;i++){
 const cars=flow(0,0,0,.05,.05*i);
 for(const c of cars){
  if(c.first==null)c.first=c.z;
  if(Math.abs(c.first-c.z)>5)moved.add(c.bike?'bike':c.bus?'bus':c.taxi?'taxi':'car');
 }
 draw(scene,driver,0,0,0,.05,.05*i);
}
assert.deepEqual(moved,new Set(['bike','taxi','bus','car']));
scene.traverse(m=>{if(m.isInstancedMesh){assert.ok(m.count<=m.instanceMatrix.count);assert.ok(m.instanceMatrix.array.every(Number.isFinite));}});
console.log('PASS weather, crossings, moving fleet',...moved);
