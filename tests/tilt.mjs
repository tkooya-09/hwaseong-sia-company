import assert from 'node:assert/strict';
import {DongtanCar} from '../src/dongtan-car.js';
import {makeDriveNetwork} from '../src/dongtan-nav.js';
const geo=([x,z])=>[127.097+x/88600,37.2-z/111195];
const roads=makeDriveNetwork({points:[[0,50],[0,-50],[0,-100]],roads:[[0,[0,1,2],8,1]]},[],geo);
const car=new DongtanCar(geo([0,0]),null,roads);
import {axis,roll} from '../src/tilt.js';
for(const angle of [90,270,-90]){
 const sign=angle===90?1:-1;
 assert.equal(axis(roll(20*sign,10,angle)),-1);
 assert.equal(axis(roll(-20*sign,10,angle)),1);
 assert.equal(axis(roll(3,22,angle)),0);
}
assert.equal(axis(roll(0,20,0)),1);
for(let k=0;k<30;k++)car.pedals(.1,1,false,false,false,false,false,false);
assert.equal(car.speed,0);
for(let k=0;k<25;k++)car.pedals(.1,.7,true,false,false,false,false,false);
assert.ok(car.offset>0);
for(let k=0;k<30;k++)car.pedals(.1,-.7,true,false,false,false,false,false);
assert.ok(car.offset<0);
