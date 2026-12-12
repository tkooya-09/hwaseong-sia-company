// Closed walks in scenic-stage metres. Boardwalk dead ends are out-and-back.
const back=points=>points.concat(points.slice(1,-1).reverse());
const bends=Array.from({length:35},(_,i)=>[4.5*Math.sin((17-i)*.18),17-i]);
const circle=Array.from({length:36},(_,i)=>[9*Math.sin(i*Math.PI/18),9*Math.cos(i*Math.PI/18)]);
export const tours={
 lake:[[-3,16],[28,16],[33,15],[33,-8],[33,15],[28,16],[-28,16],[-33,15],[-33,-8],[-33,15],[-28,16]],
 yeoul:[...bends,[-9.5,-17],[-9.5,17]],
 central:[...circle,[0,9],[0,19.5],[10.5,19.5],[10.5,9],[10.5,19.5],[-10.5,19.5],[-10.5,9],[-10.5,19.5],[0,19.5]],
 jebu:[[0,18],[27,17],[30,20],[28,24],[-28,24],[-30,20],[-27,17]],
 gung:[[0,14],[0,-4.5],[10,-4.5],[-10,-4.5],[0,-4.5],[0,25]],
 marina:[[-2.2,12],[0,12],[0,-9],[0,12],[18,12],[18,-9],[18,12],[-18,12],[-18,-9],[-18,12]],
 fossil:[[0,-11],[0,-20.8],[7.5,-20.8],[7.5,6.5],[-7.5,6.5],[-7.5,-20.8],[0,-20.8]],
 wetland:[[0,12],[0,-11],[0,26],[9.5,26],[9.5,7],[9.5,26],[-9.5,26],[-9.5,7],[-9.5,26],[0,26]],
 garden:[[0,17],[0,15.5],[14.5,15.5],[14.5,-11.5],[-14.5,-11.5],[-14.5,15.5],[0,15.5]],
 royal:[[0,17],[0,8],[0,17],[10.5,17],[10.5,-3],[10.5,17],[-10.5,17],[-10.5,-3],[-10.5,17]],
 temple:[[0,14],[11.5,14],[11.5,-7.5],[-11.5,-7.5],[-11.5,14]],
 jeam:back([[0,14],[12.5,14],[12.5,-9],[12.5,14],[-12.5,14],[-12.5,-9]])
};
const dist=([a,b],[x,z])=>Math.hypot(a-x,b-z);
function clear(a,b,floor){
 const n=Math.ceil(dist(a,b)/.09);
 for(let i=1;i<=n;i++)if(floor(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n)==null)return false;
 return true;
}
// Project onto the closest reachable segment, including after manual detours.
export function plan(id,{pos,floor}){
 const route=tours[id];
 if(!route)return null;
 const here=[pos.x,pos.z];
 let best=Infinity,index,join;
 route.forEach(([x,z],i)=>{
  const [u,v]=route[(i+1)%route.length],dx=u-x,dz=v-z;
  const t=Math.max(0,Math.min(1,((pos.x-x)*dx+(pos.z-z)*dz)/(dx*dx+dz*dz)));
  const q=[x+t*dx,z+t*dz],d=dist(here,q);
  if(d<best&&clear(here,q,floor)){best=d;index=i;join=q;}
 });
 if(!join)return null;
 const points=[join,...route.slice(index+1),...route.slice(0,index+1),join];
 return {points,index:0};
}
export function advance(track,p,dt){
 while(track.index<track.points.length){
  const [x,z]=track.points[track.index],d=Math.hypot(x-p.x,z-p.z);
  if(d<.015){track.index++;continue;}
  const yaw=Math.atan2(x-p.x,p.z-z);
  const pace=1.95*(.3+.7*Math.max(0,Math.cos(yaw-p.yaw)));
  return {yaw,speed:Math.min(pace,d/Math.max(.001,dt))/3.8};
 }
 return null;
}
