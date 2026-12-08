import {toWorld} from './layout.js';
// Game-only loop along the open district streets, not an operating railway map.
export const TRAIN_LOOP=[[1080,390],[1195,390],[1195,272],[1310,272],[1310,595],[1080,595]];
export function createTrainRoute(){
 const vertices=TRAIN_LOOP.map(([x,y])=>toWorld(x,y)),points=[];
 for(let i=0;i<vertices.length;i++){
  const p=vertices[i],prev=vertices[(i+vertices.length-1)%vertices.length],next=vertices[(i+1)%vertices.length],r=1.2;
  const before=Math.hypot(prev.x-p.x,prev.z-p.z),after=Math.hypot(next.x-p.x,next.z-p.z),a={x:p.x+(prev.x-p.x)/before*r,z:p.z+(prev.z-p.z)/before*r},b={x:p.x+(next.x-p.x)/after*r,z:p.z+(next.z-p.z)/after*r};
  for(let j=0;j<=8;j++){const t=j/8;points.push({x:(1-t)**2*a.x+2*(1-t)*t*p.x+t*t*b.x,z:(1-t)**2*a.z+2*(1-t)*t*p.z+t*t*b.z})}
 }
 points.push(points[0]);const lengths=[0];for(let i=1;i<points.length;i++)lengths.push(lengths[i-1]+Math.hypot(points[i].x-points[i-1].x,points[i].z-points[i-1].z));const total=lengths.at(-1);
 function sample(distance){distance=((distance%total)+total)%total;let i=1;while(i<lengths.length-1&&lengths[i]<distance)i++;const a=points[i-1],b=points[i],t=(distance-lengths[i-1])/(lengths[i]-lengths[i-1]||1);return {x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t,yaw:Math.atan2(b.x-a.x,b.z-a.z)}}
 return {points,total,sample};
}
