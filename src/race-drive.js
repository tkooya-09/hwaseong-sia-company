import {districts} from './race-courses.js';
import {turnAngle} from './road-network.js';

export const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export function makeRace(id,roads,local){
 const district=districts[Math.floor(id/10)],course=district.courses[id%10];
 const start=roads.nearest(district.from,160);
 const end=roads.nearest(course.point,600,roads.reachableFrom(start));
 const legs=roads.route(start,end,Infinity);
 let length=0;
 const path=[];
 for(const [i,{edge,sign,end}] of legs.entries()){
  const from=!i&&edge===start.edge?start.t:sign>0?0:1;
  const d=Math.abs(end-from)*edge.length;
  if(d<.001)continue;
  path.push({begin:length,edge,sign,from});length+=d;
 }
 function at(s){
  s=clamp(s,0,length);
  let a=0,b=path.length;
  while(b>a+1){const m=(a+b)>>1;if(path[m].begin<=s)a=m;else b=m;}
  const {edge,sign,begin,from}=path[a],t=from+sign*(s-begin)/edge.length;
  const [x,z]=local(roads.point(edge,t));
  return {x,z,edge,t,sign,span:clamp(edge.width/2-1.18,.15,5.1)};
 }
 function yaw(s,r=4){
  const a=at(s-r),b=at(s+r);return Math.atan2(b.x-a.x,a.z-b.z);
 }
 function pose(s,offset){
  const p=at(s),h=yaw(s),a=at(s-2),b=at(s+2);
  const o=clamp(offset,-p.span,p.span);
  p.x=(p.x*2+a.x+b.x)/4+Math.cos(h)*o;
  p.z=(p.z*2+a.z+b.z)/4+Math.sin(h)*o;
  p.h=h;return p;
 }
 const racers=['나','코발트','망고','민트'].map((name,i)=>({name,i,s:6*i,v:0,lane:[-.52,.55,-.52,.55][i],roll:0,done:0}));
 const player=racers[0];
 let elapsed=0,bend=0,rank=4;
 function step(dt,steer,gas,brake){
  if(player.done)return;
  elapsed+=dt;
  for(const r of racers){
   if(r.done)continue;
   const p=at(r.s),h=yaw(r.s),lead=clamp(7+r.v*.72,9,50);
   const turn=clamp(turnAngle(yaw(r.s+lead,6),h),-1.5,1.5);
   const ideal=Math.sign(turn)*Math.min(.62,Math.abs(turn)*1.25);
   const ahead=racers.find(o=>o!==r&&!o.done&&o.s>r.s&&o.s-r.s<20&&Math.abs(o.lane-r.lane)*p.span<2.15);
   let top,accel;
   if(!r.i){
    bend=turn;
    // Centre the steering wheel gradually. The course guides the heading at forks.
    r.roll+=(steer-r.roll)*(1-Math.exp(-dt*7));
    r.lane+=dt*(r.roll*1.78-r.lane*(Math.abs(steer)<.04?.55:.12)-turn*.25);
    const penalty=Math.abs(turn)*Math.abs(ideal-r.lane);
    top=(gas?65:40)/(1+Math.abs(turn)*.85+penalty*.7);
    if(Math.abs(r.lane)>.98)top*=.62;
    accel=gas?11:7;
   }else{
    const lane=ahead?(ahead.lane>0?-.67:.67):[0,.58,-.62,.36][r.i]+ideal*.26;
    r.lane+=clamp(lane-r.lane,-dt*1.16,dt*1.16);
    top=([0,53,48,44][r.i]+2.4*Math.sin(elapsed*.65+r.i*2))/(1+Math.abs(turn)*1.04);
    accel=[0,9.4,8.2,7.6][r.i];
   }
   r.lane=clamp(r.lane,-1,1);
   if(ahead&&ahead.s-r.s<7&&p.span>1.24)top=Math.min(top,Math.max(4,ahead.v+(ahead.s-r.s-4.9)*3));
   if(!r.i&&brake)top=0;
   r.v+=clamp(top-r.v,-dt*(brake&&!r.i?24:15),dt*accel);
   r.s+=r.v*dt;
   if(r.s>=length){r.done=elapsed-(r.s-length)/Math.max(.01,r.v);r.s=length;}
  }
  rank=1+racers.slice(1).filter(r=>r.done?(!player.done||r.done<player.done):r.s>player.s).length;
 }
 return {length,course,district,racers,player,pose,at,step,get time(){return elapsed},get bend(){return bend},get rank(){return rank}};
}
