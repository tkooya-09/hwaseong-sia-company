import {mappedWalk} from './walk-link.js?v=street6';
import * as T from './game/three.module.js';
import {rampPose,label} from './garage-walk.js?v=trip4';
const clamp=x=>Math.min(1,Math.max(0,x));
const ease=x=>clamp(x)**2*(3-2*clamp(x));
export function ticket(seconds){
 const minutes=Math.max(0,Math.floor(seconds));
 return {minutes,fee:Math.ceil(Math.max(0,minutes-10)/10)*100};
}
// Compact scenic link. Both routes share the landing at z=-34.
export function trail(u,stairs,floors,origin){
 const h=floors*4,x=floors?(stairs?2:-2):0;
 if(u<5)return [origin.x+(x-origin.x)*u/5,.04,origin.z+(-19-origin.z)*u/5];
 if(u<10){
  const f=(u-5)/5;
  if(!floors)return [0,.04,-19-15*f];
  if(stairs)return [x,.04+h*f,-19-15*f];
  return [x,.04+h*ease(f*2),-19-15*clamp(f*2-1)];
 }
 const f=(u-10)/8;
 return [x*(1-ease(f*4)),h+.04,-34-28*f];
}
export function exitPose(t,floors,pose){
 if(t<8){
  // Pull straight out, steer the rear axle through a 5 m arc, then pass the gate.
  const lead=pose(12).x+1.3-5,arc=5*Math.PI/2;
  const distance=ease(t/8)*(lead+arc+5.4);
  const angle=clamp((distance-lead)/arc)*Math.PI/2;
  const x=5+Math.max(0,lead-distance)-5*Math.sin(angle)-1.3*Math.cos(angle);
  const z=5-5*Math.cos(angle)+1.3*Math.sin(angle)+Math.max(0,distance-lead-arc);
  return {x,z,y:0,yaw:angle-Math.PI/2,pitch:0};
 }
 const p=rampPose((floors*4+1)*(1-clamp((t-8)/(floors*3+1))),floors);
 return floors?{...p,yaw:0,pitch:-p.pitch}:{x:0,y:0,yaw:0,pitch:0,z:11.7+(t-8)*5};
}
export function tripWorld({scene,box,actor,car,camera,arm,floors,pose,status,seat}){
 const group=new T.Group();scene.add(group);
 const h=4*floors,sky=scene.background.clone(),day=new T.Color(0xb8dced);
 const tile=(...args)=>box(...args,group);
 const lift=new T.Group();group.add(lift);
 if(floors){
  const steps=floors*24;
  for(let i=1;i<=steps;i++){
   const top=h*i/steps,z=-19-15*(i-.5)/steps;
   tile(i%2?0xc8d4da:0xadbfc9,2,top/2,z,2.95,top,15/steps);
   tile(0xffce59,2,top+.01,z+7/steps,2.95,.02,.055);
  }
  for(const x of [.48,3.52]){
   tile(0x16645d,x,h/2+1,-26.5,.085,.09,Math.hypot(15,h)).rotation.x=Math.atan2(h,15);
   for(let i=0;i<=10;i++)tile(0x376778,x,h*i/20+.5,-19-i*1.5,.06,h*i/10+1,.06);
  }
  tile(0xafc3c9,-2,h-.12,-27.25,3,.24,13.5);
  for(const x of [-3.55,-.45]){
   tile(0x416476,x,h/2+1.4,-19,.2,h+3,.3);
   tile(0x116d6b,x,h+.55,-27.25,.1,1.1,13.5);
   box(0x157d82,x,1.22,-19,.12,2.44,2.8,lift);
  }
  box(0x405b6b,-2,-.09,-19,3.2,.18,3,lift);
  box(0xd4e3e6,-2,2.55,-19,3.2,.15,3,lift);
  label(lift,'↕  1F',-2,2.6,-17.45,'#13576a');
  label(group,'계단 ↑',2,h+1.7,-34,'#15574b');
 }
 tile(0x89af70,0,h-.22,-51,52,.32,34);
 tile(0xdbcfb8,0,h-.06,-51,7,.12,34);
 for(let i=0;i<17;i++)tile(0xc0b59f,0,h+.004,-34-2*i,7,.008,.04);
 const leaf=new T.DodecahedronGeometry(1.75,1);
 const greens=[0x417d48,0x5a9139,0x88b44c].map(color=>new T.MeshStandardMaterial({color}));
 for(const side of [-1,1]){
  tile(0xffefc1,side*3.4,h+.03,-51,.2,.06,34);
  for(let i=0;i<7;i++){
   const x=side*5,z=-36-4.6*i;
   tile(0x795337,x,h+1.3,z,.32,2.6,.32);
   const crown=new T.Mesh(leaf,greens[(i+side+1)%3]);
   crown.position.set(x,h+3.2,z);group.add(crown);
   tile(0x617f43,x,h+.34,z,2,.68,4.7);
   for(let j=0;j<5;j++)tile(j%2?0xffbc68:0xffeee9,x-side*.93,h+.76,z+j*.8-1.6,.28,.19,.23);
   if(i%2===0){
    tile(0x324f5d,side*3.2,h+1.5,z,.11,3,.11);
    tile(0xfff1bf,side*3.2,h+3,z,.46,.55,.46);
   }
  }
  tile(0x156355,side*2,h+1.6,-63,.29,3.2,.29);
 }
 const shadow=new T.Mesh(new T.CircleGeometry(.31,24),new T.MeshBasicMaterial({color:0x111821,transparent:true,opacity:.35}));
 shadow.visible=false;shadow.rotation.x=-Math.PI/2;group.add(shadow);
 const joints=['Left_hip','Right_hip','Left_shoulder','Right_shoulder'].map(n=>actor.getObjectByName(n));
 let savedMap,mapped,duration=18,origin,stairs,sign,mode='idle',time=0,callback;
 const run=(what,cb)=>{mode=what;time=0;callback=cb;};
 function animate(dt){
  if(mode==='hold')return;
  const exit=mode==='exit',back=mode==='back',end=exit?12+3*floors:duration;
  time=Math.min(end,time+dt);
  const u=back?duration-time:time;
  let moving=true;
  if(mapped){mapped.layer.visible=false;mapped.inset.hidden=true;mapped.toggle.hidden=true;}
  if(!exit&&mapped&&u>=10){
   mapped.draw((u-10)/(duration-10),back,actor,camera,status);
  }else if(!exit){
   actor.position.set(...trail(u,stairs,floors,origin));
   lift.position.y=h*ease((u-5)/2.5);
   const v=actor.position;
   moving=!(floors&&!stairs&&u>=5&&u<7.5);
   actor.rotation.y=back||!moving?0:Math.PI;
   status.textContent=u<5?'주차장 통로':u<10&&floors?(stairs?'계단':'엘리베이터')+' · '+(back?'B'+floors:'지상'):(back?'주차장으로 걷기':'관광지로 걷기');
   const light=ease((u-8)/2);
   scene.background.copy(sky).lerp(day,light);scene.fog.color.copy(scene.background);
   camera.position.set(v.x+.9,v.y+2.05,v.z+4.1);
   camera.lookAt(v.x,v.y+.67,v.z-.35);
  }else if(time<3){
   const f=clamp(time/2),jump=ease(time-2);
   const aisle=clamp(f*2);
   actor.position.set(origin.x+(3-origin.x)*aisle+3.9*clamp(f*2-1),.04,origin.z+(-1.53-origin.z)*aisle);
   if(time>=2){
    actor.position.lerp(seat,jump);actor.position.y+=1.18*Math.sin(Math.PI*jump);
   }
   actor.rotation.y=Math.PI/2-Math.PI*jump;
   camera.position.set(2.5,4,4);camera.lookAt(5,.65,0);
   status.textContent='코리요 탑승';moving=time<2;
  }else{
   if(actor.parent===scene)car.attach(actor);
   const t=time-3,p=exitPose(t,floors,pose);
   car.position.set(p.x,p.y,p.z);car.rotation.set(p.pitch,p.yaw,0,'YXZ');
   arm.rotation.z=ease((t-3)/1.4)*1.48;
   const k=ease(t/4);
   camera.position.set(p.x-3*(1-k),p.y+4+5*(1-k),p.z-6);
   camera.lookAt(p.x,p.y+.2,p.z+1.25);
   status.textContent=t<8?'정산 완료 · 출차 중':'지상 출구';
   moving=false;
  }
  const swing=moving ? .61*Math.sin(time*13):0;
  joints.forEach((o,i)=>{if(o)o.rotation.x=[1,-1,-1,1][i]*swing;});
  shadow.visible=!exit||time<2;shadow.position.copy(actor.position);shadow.position.y-=.015;
  if(time>=end){mode=back?'idle':'hold';shadow.visible=false;callback();}
 }
 return {
  get paused(){return mode==='hold';},get active(){return mode!=='idle';},animate,
  go(useStairs,name,cb,link,roads){
   if(link){
    savedMap??=mappedWalk(scene,link,roads,name,status.parentNode);
    mapped=savedMap;
    duration=10+Math.min(48,Math.max(16,link.m/24));
   }
   if(!link){mapped=null;duration=18;}
   origin=actor.position.clone();stairs=useStairs;
   if(!link&&!sign){label(group,name,0,h+3,-63,'#095647');sign=true;}
   run('out',cb);
  },
  back(cb){run('back',cb);},
  exit(cb){origin=actor.position.clone();run('exit',cb);}
 };
}
