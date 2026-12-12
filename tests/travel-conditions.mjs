import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {streetFlow} from '../src/city-traffic.js';
import {makeDriveNetwork} from '../src/dongtan-nav.js';
import {setDriveLines} from '../src/drive-layout.js';
import {profile,hourly} from '../src/travel-conditions.js';
import {DongtanCar} from '../src/dongtan-car.js';
const data=JSON.parse(gunzipSync(readFileSync('data/dongtan-game.gz')));
const geo=([x,z])=>[127.097+x/88600,37.2-z/111195];
const local=([x,y])=>[(x-127.097)*88600,(37.2-y)*111195];
const net=makeDriveNetwork(data,[],geo);
setDriveLines(data,net);
assert.equal(hourly.length,24);
function run(h,weather){
 const flow=streetFlow(net,local),p=profile(h,weather);
 let count=0,total=0;
 for(let i=0;i<600;i++){
  const cars=flow(-72,358,0,.05,i*.05,p);
  assert.ok(cars.length<=p.capacity);
  for(const v of cars){
   assert.ok(Number.isFinite(v.x+v.z+v.speed)&&v.speed>=0);
   if(i>=100){count++;total+=v.speed;}
  }
 }
 const result={h,weather,count:count/500,kmh:3.6*total/count};
 console.log(result);return result;
}
const dawn=run(2,'clear'),am=run(7,'clear'),pm=run(17,'clear');
for(const peak of [am,pm])assert.ok(peak.count>dawn.count&&peak.kmh<dawn.kmh);
assert.ok(run(7,'rain').kmh<am.kmh);
assert.ok(run(7,'snow').kmh<am.kmh);
const distances=['clear','rain','snow'].map(weather=>{
 const car=new DongtanCar(geo([-72,358]),null,net);
 car.conditions=profile(7,weather);car.speed=7;
 for(let i=0;i<50&&car.speed>0;i++)car.pedals(.05,0,false,false,true,false,false);
 return car.distance;
});
console.log('brake',distances);
assert.ok(distances[0]<distances[1]&&distances[1]<distances[2]);
