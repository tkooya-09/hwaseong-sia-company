import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathAt} from '../src/scenic-trails.js';
import {walker,followYaw} from '../src/tour-walk.js';
import {sights} from '../src/sights.js';
import {coast} from '../src/jebu-outline.js';
import {lakeFrontage} from '../src/lake-shops.js';

for(const {id} of sights){
 const {pos,step,floor}=walker(id),start=pos.z;
 step(0,1,.1);
 assert.notEqual(pos.z,start,id);
 for(let i=0;i<800;i++){
  if(i%100===0)pos.yaw+=Math.PI/4;
  step(0,1,.05);
  assert.ok(Math.abs(pos.x)<=35&&Math.abs(pos.z)<=28&&floor(pos.x,pos.z)!==null,id);
  if(id==='lake')assert.ok(pos.z>=12.9||pathAt(id,pos.x,pos.z));
  if(id==='jebu')assert.ok(pos.z>=12.4);
 }
}
function inside(poly,x,z){
 let hit=false;
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const [a,b]=poly[i],[c,d]=poly[j];
  if((b>z)!==(d>z)&&x<a+(z-b)*(c-a)/(d-b))hit=!hit;
 }
 return hit;
}
assert.ok(inside(coast.sea,-42560,3962));
assert.ok(!inside(coast.sea,-42428,3962));
assert.ok(coast.beaches.some(poly=>inside(poly,-42478,3962)));
const {buildings}=JSON.parse(gunzipSync(readFileSync('data/dongtan-game.gz')));
buildings[8072][3]=['commercial','레이크꼬모'];
lakeFrontage(buildings);
assert.equal(new Set(buildings[8072].streetShops.map(s=>s.text)).size,10);

// Holds must converge, even when crossing the signed angle boundary.
for(const fps of [15,30,60,120]){
 for(const target of [-Math.PI/2,Math.PI/2,Math.PI]){
  let yaw=0;
  for(let n=0;n<fps*2;n++){
   const next=followYaw(yaw,target,1/fps);
   assert(Math.abs(next-yaw)<=4.6/fps+1e-9);
   assert(Math.abs(next-target)<=Math.abs(yaw-target));
   yaw=next;
  }
  assert(Math.abs(yaw-target)<.001);
 }
 assert(followYaw(Math.PI-.05,-Math.PI+.05,1/fps)>Math.PI-.05);
}

import {plan,advance,tours} from '../src/tour-routes.js';
assert.equal(Object.keys(tours).length,12);
for(const {id} of sights){
 const w=walker(id),p=w.pos,track=plan(id,w);
 assert.ok(track,id);
 const [sx,sz]=[p.x,p.z];
 let length=0;
 for(let i=0;i<12000;i++){
  const dt=[.08,.04,.016][i%3],target=advance(track,p,dt);
  if(!target)break;
  const {x,z}=p;
  p.yaw=followYaw(p.yaw,target.yaw,dt);
  const offset=target.yaw-p.yaw;
  w.step(target.speed*Math.sin(offset),target.speed*Math.cos(offset),dt);
  const step=Math.hypot(p.x-x,p.z-z);
  assert.ok(step>.0001&&step<=1.951*dt&&w.floor(p.x,p.z)!=null,id);
  length+=step;
  if(i%70===0)assert.ok(plan(id,w),id+' resume');
 }
 assert.equal(track.index,track.points.length,id);
 assert.ok(length>40&&Math.hypot(sx-p.x,sz-p.z)<.04,id);
}
