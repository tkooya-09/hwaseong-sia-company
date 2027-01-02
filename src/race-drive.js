import {courses,tourRoads} from './coast97.js?v=100';
import {approach} from './field-route94.js';
import {performanceSpec} from './race-career.js?v=race98';
import {conditions} from './race-conditions.js';
import {districts} from './race-courses.js';
import {turnAngle} from './road-network.js';

export const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export function makeRace(id,roads,local,model=0,final=false,up=[0,0,0],mode="day"){
 const tour=courses[id-40],net=tour?tourRoads(roads):roads;
 const district=tour?{name:'화성 관광 랠리'}:districts[Math.floor(id/10)],course=tour?{goal:tour.title}:district.courses[id%10];
 let start=tour?approach(net,net.nearest([127.097,37.2],100),tour.stops[0].coords,500):roads.nearest(district.from,160);
 let length=0;
 const path=[],splits=[];
 for(const coords of tour?tour.stops.slice(1).map(p=>p.coords):[course.point]){
 const goal=tour?approach(net,start,coords,500):roads.nearest(coords,600,roads.reachableFrom(start));
 const legs=net.route(start,goal,Infinity);
 for(const [i,{edge,sign,end}] of legs.entries()){
  const from=!i&&edge===start.edge?start.t:sign>0?0:1;
  const d=Math.abs(end-from)*edge.length;
  if(d<.001)continue;
  path.push({begin:length,edge,sign,from});length+=d;
 }
 splits.push({s:length,label:tour?tour.stops[splits.length+1].label:course.goal});
 start=goal;
 }
 if(!path.length)throw Error('경주 경로 없음');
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
 const spec=performanceSpec(model,up),traction=conditions[mode].traction;
 const racers=['나','코발트','망고','민트','루비','라임','스톰','미드나잇','라일락','화이트','피치'].map((name,i)=>({
  name,i,s:5.5*i,v:0,lane:i%2?.58:-.58,roll:0,done:0,pass:0,target:0,behind:false,contact:0,boost:100,drift:0,boosting:false
 }));
 const player=racers[0],order=racers.slice();
 Object.assign(player,{draft:0,impact:0,hits:0,passes:0,passTime:0});
 function hit(a,b,strength){
  if(a.contact>0||b.contact>0)return;
  a.contact=b.contact=.38;
  if(!a.i||!b.i){player.impact=clamp(strength,.15,1);player.hits++}
 }
 // Resolve in the original front-to-back order, even when a fast car
 // crosses its leader in a single tick. Lateral distances are metres.
 function contacts(){
  order.sort((a,b)=>b.prev-a.prev);
  for(let j=1;j<order.length;j++){
   const back=order[j];
   if(back.done)continue;
   for(let k=j-1;k>=0;k--){
    const front=order[k];
    if(front.prev-back.prev>4.45+back.v*.1)break;
    if(front.done)continue;
    const gap=front.s-back.s,side=back.lane*back.span-front.lane*front.span;
    if(gap>=4.45||Math.abs(side)>=1.94)continue;
    const closing=Math.max(0,back.v-front.v),dir=Math.sign(side)||1;
    if(Math.abs(side)>1.25&&back.span+front.span>=1.96&&front.prev-back.prev<4.4){
     const x=clamp(dir*back.lane*back.span+(1.96-Math.abs(side))*.5,1.96-front.span,back.span);
     back.lane=dir*x/back.span;front.lane=dir*(x-1.96)/front.span;
     if(!back.contact&&!front.contact){
      back.v*=.965;front.v*=.98;hit(front,back,.22+closing*.012)
     }
    }else{
     back.s=Math.max(back.prev,front.s-4.45);
     front.v+=Math.min(3,closing*.18);
     back.v=Math.max(0,Math.min(back.v,front.v-closing*.24));
     if(closing>2)hit(front,back,.18+closing*.034);
    }
   }
  }
 }
 let elapsed=0,bend=0,rank=racers.length;
 function step(dt,steer,gas,brake,nitro=false,slide=false){
  if(player.done)return;
  elapsed+=dt;
  player.impact*=Math.exp(-dt*8);player.passTime=Math.max(0,player.passTime-dt);
  for(const r of racers){
   r.prev=r.s;r.span=at(r.s).span;r.side=r.lane*r.span;
   r.contact=Math.max(0,r.contact-dt);r.pass=Math.max(0,r.pass-dt);
  }
  for(const r of racers){
   if(r.done)continue;
   const p=at(r.s),h=yaw(r.s),lead=clamp(7+r.v*.72,9,50);
   const turn=clamp(turnAngle(yaw(r.s+lead,6),h),-1.5,1.5);
   const ideal=Math.sign(turn)*Math.min(.62,Math.abs(turn)*1.25);
   let ahead=null,gap=36;
   for(const o of racers){
    const d=o.prev-r.prev;
    if(!o.done&&d>0&&d<gap&&Math.abs(o.side-r.side)<2.05){ahead=o;gap=d}
   }
   let top,accel;
   if(!r.i){
    bend=turn;
    const tucked=ahead&&gap>6&&gap<32&&r.v>17&&Math.abs(ahead.side-r.side)<1.35&&!brake;
    r.draft+=(Number(!!tucked)-r.draft)*(1-Math.exp(-dt*(tucked?2:1.6)));
    // Centre the steering wheel gradually. The course guides the heading at forks.
    r.roll+=(steer-r.roll)*(1-Math.exp(-dt*7*traction));
    const drifting=slide&&r.v>8&&!brake&&(Math.abs(steer)>.1||Math.abs(turn)>.12);
    const driftAxis=drifting?(Math.abs(steer)>.1?steer:Math.sign(turn)*.57):0;
    r.drift+=(driftAxis-r.drift)*(1-Math.exp(-dt*6));
    r.boosting=nitro&&!brake&&!drifting&&r.boost>(r.boosting?0:8);
    r.boost=clamp(r.boost+dt*(r.boosting?-100/spec.duration:(drifting?23:nitro?0:3.5)*spec.charge),0,100);
    r.lane+=dt*(r.roll*1.78+r.drift*.54-r.lane*(Math.abs(steer)<.04?.55:.12)-turn*.25/traction);
    const penalty=Math.abs(turn)*Math.abs(ideal-r.lane);
    const grip=spec.grip*traction*(drifting&&turn*driftAxis>0?2.2:1);
    top=(r.boosting?spec.top+spec.extra:gas?spec.top:40)/(1+(Math.abs(turn)*.85+penalty*.7)/grip);
    if(drifting&&Math.abs(turn)<.12)top*=.80;
    if(Math.abs(r.lane)>.98)top*=.62;
    accel=r.boosting?26:gas?spec.acc:7;
    if(gas&&!brake){accel+=3*r.draft;top+=4*r.draft}
   }else{
    if(ahead&&!r.pass&&p.span>=1.3&&gap<26&&r.v>ahead.v-1){
     const target=ahead.side>=0?-.84:.84;
     if(Math.abs(target*p.span-ahead.side)>2.1&&!racers.some(o=>o!==r&&!o.done&&Math.abs(o.prev-r.prev)<9&&Math.abs(o.side-target*p.span)<2.1)){
      r.pass=1.65;r.target=target
     }
    }
    const lane=r.pass?r.target:(r.i%2?1:-1)*(.36+(r.i%3)*.14)+ideal*.26;
    r.lane+=clamp(lane-r.lane,-dt*1.16,dt*1.16);
    top=((final?63:54)-r.i*1.05+2.4*Math.sin(elapsed*.65+r.i*2))/(1+Math.abs(turn)*1.04/traction);
    accel=(final?10.7:9.4)-r.i*.26;
   }
   r.lane=clamp(r.lane,-1,1);
   if(r.i&&ahead&&gap<12)top=Math.min(top,Math.max(0,ahead.v+(gap-6)*1.8));
   if(!r.i&&brake)top=0;
   const decel=brake&&!r.i?24*spec.braking:15;
   r.v+=clamp(top-r.v,-dt*decel*traction,dt*accel*Math.sqrt(traction));
   r.s+=r.v*dt;
  }
  contacts();
  for(const r of racers){
   if(r.done)continue;
   if(r.i){
    if(r.s>player.s+2.3)r.behind=false;
    if(!r.behind&&player.s>r.s+2.3){r.behind=true;player.passes++;player.passTime=1.15}
   }
   if(r.s>=length){r.done=elapsed-(r.s-length)/Math.max(.01,r.v);r.s=length;}
  }
  rank=1+racers.slice(1).filter(r=>r.done?(!player.done||r.done<player.done):r.s>player.s).length;
 }
 return {length,course,district,splits,racers,player,pose,at,step,get time(){return elapsed},get bend(){return bend},get rank(){return rank}};
}
