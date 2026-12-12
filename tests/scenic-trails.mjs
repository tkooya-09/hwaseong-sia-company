import {walker} from '../src/tour-walk.js';
import {sights} from '../src/sights.js';
import assert from 'node:assert/strict';
const goals={
 lake:[[-33,-8],[33,-8]],jebu:[[-34,25],[34,25]],gung:[[-10,-5],[10,-5]],
 marina:[-18,-9,0,9,18].map(x=>[x,-10]),wetland:[[-9,7],[9,7]],fossil:[[-7,6],[7,6]],
 central:[[0,20]],yeoul:[[-10,0]],royal:[[10,-3],[-10,-3]],temple:[[0,-8]],jeam:[[12,-8],[-12,-8]],garden:[[0,-11]]
};
// Flood the collision surface in 25 cm increments, then replay each route with the walker.
for(const {id} of sights){
 const {pos,floor}=walker(id),q=[[Math.round(pos.x*4),Math.round(pos.z*4)]];
 const back=new Map([[q[0].join(),null]]);
 for(let i=0;i<q.length;i++){
  const [x,z]=q[i];
  for(const [u,v] of [[x-1,z],[x+1,z],[x,z-1],[x,z+1]]){
   const key=u+','+v;
   if(back.has(key)||floor(u/4,v/4)===null)continue;
   back.set(key,q[i]);q.push([u,v]);
  }
 }
 for(const [a,b] of goals[id]){
  let p=[4*a,4*b],route=[];
  assert.ok(back.has(p.join()),id+' unreachable '+p);
  while(p){route.push(p);p=back.get(p.join());}
  const walk=walker(id);
  for(const [x,z] of route.reverse()){
   const dx=x/4-walk.pos.x,dz=z/4-walk.pos.z;
   walk.pos.yaw=Math.atan2(dx,-dz);walk.step(0,1,Math.hypot(dx,dz)/3.8);
   assert.ok(Math.hypot(walk.pos.x-x/4,walk.pos.z-z/4)<.01,id+' blocked at '+[x/4,z/4]);
  }
 }
 console.log(id,goals[id].length,'reachable');
}
