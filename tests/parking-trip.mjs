import {ticket,trail,exitPose} from '../src/parking-trip.js';
import {pose} from '../src/auto-park.js';
import assert from 'node:assert/strict';
for(const [t,fee] of [[0,0],[10,0],[11,100],[20,100],[21,200],[60,500]])assert.equal(ticket(t).fee,fee);
for(const floors of [0,1,2]){
 for(const stairs of [true,false]){
  const start={x:2,z:-1.5};
  let prev=trail(0,stairs,floors,start);
  assert.deepEqual(prev,[2,.04,-1.5]);
  for(let i=1;i<=1800;i++){
   const p=trail(i/100,stairs,floors,start);
   assert(Math.hypot(...p.map((x,k)=>x-prev[k]))<.08);
   assert(p[1]>=prev[1]);prev=p;
  }
  assert(prev[0]===0&&prev[1]===4*floors+.04&&prev[2]===-62);
 }
 let p=exitPose(0,floors,pose);
 assert.equal(p.x,pose(12).x);
 for(let i=1;i<=(9+3*floors)*100;i++){
  const q=exitPose(i/100,floors,pose);
  assert(Math.hypot(q.x-p.x,q.y-p.y,q.z-p.z)<.2);
  assert(q.z>=p.z-1e-6&&q.y>=p.y);p=q;
 }
 assert.equal(p.y,4*floors);
}
