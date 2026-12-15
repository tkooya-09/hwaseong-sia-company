import {galleries,galleryFloor,galleryRoute} from './gallery60.js?v=visit60';
import {visitorLoop} from './visitor-loop.js?v=link1';
import {centers,loop,plazaFloor} from './center-walk.js?v=link1';
import {footMap} from './foot-map.js?v=link1';
import {plan,advance,tours} from './tour-routes.js?v=link1';
import {companion} from './tour-actor.js?v=pace30';
import {pathAt} from './scenic-trails.js?v=link1';
// Tourist scenes use their own local metres. Keep the car on its road graph.
const areas={
 // left, right, near z, far z, start x, start z, ground, pitch
 lake:[-30.5,30.5,12.9,21.4,-3,16,.5,.14],
 jebu:[-35,35,12.4,26.4,0,18,.24,.18],
 gung:[-1.46,1.46,-5,27,0,14,1.2,.16],
 marina:[-23,23,10.95,13.05,-2.2,12,.86,.22],
 yeoul:[-1.7,1.7,-24,24,0,17,.08,.04],
 central:[-10,10,-10,10,0,9,.14,.08],
 fossil:[-1.12,1.12,-22,-6.6,0,-11,.75,-.09],
 wetland:[-1.28,1.28,-13,27,0,12,1,.02],
 garden:[-4,4,5,19,0,17,.1,.23],
 royal:[-2.64,2.64,6.8,19,0,17,.39,.18],
 temple:[-6.8,6.8,6.9,16,0,14,.13,.21],
 jeam:[-7,7,5,16,0,14,.1,.24]
};
export const terrainX=(id,z)=>id==='yeoul'?Math.sin(z*.18)*4.5:0;
const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
export function walker(id,room=false){
 const [left,right,near,far,startX,startZ,base,pitch]=id.startsWith("school-")?[-28,28,4.2,46,0,27,.09,.16]:areas[id]||[-6.7,6.7,5,21,0,17,.08,.21];
 const visitor=visitorLoop(id)
 const pos={x:startX+terrainX(id,startZ),z:startZ,y:base+1.59,pitch,yaw:id==='fossil'?Math.PI:id==='lake'?.18:0};
 if(room)Object.assign(pos,{x:0,z:6,y:1.62,yaw:0,pitch:.06});
 function floor(x,z){
  if(room)return galleryFloor(x,z);
  if(pos.inside){
   if(Math.abs(x)>6.65||z<5||z>21||Math.abs(x)<3&&z<8.1||Math.abs(x)>5&&z>7&&z<20)return null;
   return .08;
  }
  if(pos.carSide&&z>14.4&&z<19.6&&Math.abs(x)>1.55)return null;
  if(visitor)return visitor.floor(x,z);
  if(centers.has(id))return plazaFloor(x,z);
  const path=pathAt(id,x,z);
  if(path)return path[4]+.03;
  if(id==='marina'&&z>=-10.7&&z<=12&&Math.abs(x)<=18.47&&Math.abs(x-9*Math.round(x/9))<.48)return .63+.23*clamp((z-10)/.95,0,1);
  const rel=x-terrainX(id,z);
  if(rel<left||rel>right||z<near||z>far)return null;
  if(id==='jebu'&&z<14.45&&z>13.55&&x< -5.5&&x> -10.5)return null;
  if(id==='central'&&Math.hypot(x,z)>11)return null;
  if(id==='jebu'&&z>18.7&&z<22.6&&[-23,-17,-11,11,17,23].some(v=>Math.abs(x-v)<1.54))return null;
  if(id==='lake'&&z>20&&Math.abs(((x+30)%6)-3)<1.25)return null;
  if(id==='royal')return .17+.22*clamp((1.9-Math.abs(x))/.45,0,1);
  return base;
 }
 function step(side,forward,seconds){
  const d=seconds*3.8/Math.max(1,Math.hypot(side,forward)),s=Math.sin(pos.yaw),c=Math.cos(pos.yaw);
  const n=Math.max(1,Math.ceil(d/.15)),dx=(side*c+forward*s)*d/n,dz=(side*s-forward*c)*d/n;
  for(let i=0;i<n;i++){
   const x=pos.x+dx,z=pos.z+dz;
   if(floor(x,z)!=null){pos.x=x;pos.z=z;}
   else if(floor(x,pos.z)!=null&&dx)pos.x=x;
   else if(floor(pos.x,z)!=null)pos.z=z;
   else break;
  }
  pos.y+=((floor(pos.x,pos.z)??base)+1.59-pos.y)*(1-Math.exp(-seconds*10));
 }
 return {pos,step,floor,route:room?galleryRoute:centers.has(id)?loop:visitor?.route||tours[id],center:centers.has(id)};
}
// Anchor each gesture to its starting view. Feeding the turning camera back
// into held stick input would make the walker run in circles.
export function followYaw(yaw,target,dt){
 const delta=Math.atan2(Math.sin(target-yaw),Math.cos(target-yaw));
 return yaw+clamp(delta*(1-Math.exp(-9*dt)),-4.6*dt,4.6*dt);
}
export function walkingUI(canvas,selector,notify){
 const $=id=>document.getElementById(id),pad=$('stick'),knob=pad.firstElementChild;
 const arrival=(new URLSearchParams(location.search).get('walk')==='1'||new URLSearchParams(location.search).has('arrival'))&&parent!==window;
 let current=null,side=0,forward=0,finger=null,look=null,auto=false;
 let anchor=null,heading=null,freeLook=0,trail=0;
 const hero=companion(),view=$('walkView');
 let chase=true,inside=false;
 const gallery=$('gallery60');
 let outside=null,sequence=false;
 const indoorSpeed=document.createElement('select');
 indoorSpeed.id='indoorSpeed60';indoorSpeed.setAttribute('aria-label','전시관 이동 속도');
 for(const [label,value] of [['천천히','1.45'],['보통','2.4'],['빠르게','4.6']])indoorSpeed.append(new Option(label,value));
 indoorSpeed.value='2.4';$('pace30').after(indoorSpeed);
 function exhibition(open,play=false){
  if(open===!!outside||!current)return;
  const id=selector.value;
  if(!galleries.has(id))return;
  stop();
  if(open){
   outside=current;current=walker(id,true);
   $('walkTitle').textContent=galleries.get(id)[0]+' · 가상 전시';
   $('walkHint').textContent=galleries.get(id)[2]+' · 화면을 밀어 감상하세요';
  }else{
   current=outside;outside=null;
   $('walkTitle').textContent=selector.selectedOptions[0].textContent;
   $('walkHint').textContent='야외 산책로';
  }
  document.body.classList.toggle('gallery60',open);
  gallery.textContent=open?'야외로 나가기':'실내 전시관';
  hero.reset(id);
  if(play)$('autoWalk').click();
 }
 gallery.onclick=()=>{sequence=false;exhibition(!outside,!outside)};
 function finishLap(){
  if(!sequence)return false;
  if(!outside)exhibition(true,true);
  else{
   sequence=false;exhibition(false);
   if(arrival){
    parent.postMessage({action:'guided-complete',id:selector.value},location.origin);
    leave();
   }
   else $('walkTitle').textContent=selector.selectedOptions[0].textContent+' · 관람 완료';
  }
  return true;
 }
 view.onclick=()=>{
  chase=!chase;
  if(chase){hero.load();hero.reset(selector.value);}
  view.textContent=chase?'1인칭':'코리요';
 };
 const keys=new Set();
 function stop(){
  anchor=heading=null;freeLook=trail=0;side=forward=0;finger=look=null;auto=false;keys.clear();knob.style.transform='';
  $('autoWalk').textContent='자동 걷기';
 }
 function start(id){
  outside=null;sequence=false;document.body.classList.remove('gallery60');
  gallery.hidden=!galleries.has(id);gallery.textContent='실내 전시관';
  $('cityWalk').textContent='전 지역 산책';
  stop();current=walker(id);hero.reset(selector.value);hero.load();document.body.classList.add('walking');
  $('walkHint').textContent=current.route?'초록색 길을 따라가세요 · 자동 걷기로 코스 순환':'왼쪽 원으로 이동 · 풍경을 밀어 둘러보기';
  $('turnWalk').textContent=id==='lake'?'카페 보기':'뒤돌기';
  $('returnWalk').textContent=new URLSearchParams(location.search).has('garage')?'주차장 복귀':arrival?'차에 타기':'3D 전경';
  $('walkTitle').textContent=selector.selectedOptions[0].textContent;
  notify();
 }
 function leave(){
  outside=null;sequence=false;stop();current=null;document.body.classList.remove('walking','gallery60');notify();
  if(arrival)parent.postMessage('sia-close-view',location.origin);
 }
 $('walk').onclick=()=>start(selector.value);
 $('returnWalk').onclick=leave;
 $('turnWalk').onclick=()=>{
  stop();
  const p=current.pos;
  if(selector.value==='lake'){
   const cafe=$('turnWalk').textContent==='카페 보기';
   p.yaw=cafe?Math.PI:Math.atan2(-p.x,p.z);
   p.pitch=cafe?.2:.14;
  }else{p.yaw+=Math.PI;p.pitch=.08;}
  if(selector.value==='lake')$('turnWalk').textContent=Math.cos(current.pos.yaw)<0?'호수 보기':'카페 보기';
 };
 $('autoWalk').onclick=()=>{
  auto=!auto;anchor=heading=null;
  if(auto&&current.route&&!trail)trail=plan(selector.value,current);
  if(auto&&current.route&&!trail)auto=false;
  $('autoWalk').textContent=auto?'걷기 정지':trail?'이어 걷기':'자동 걷기';
 };
 function drag(e){
  const r=pad.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
  const scale=Math.max(32,Math.hypot(x,y));side=x/scale;forward=-y/scale;
  knob.style.transform='translate('+side*31+'px,'+(-forward*31)+'px)';
 }
 pad.onpointerdown=e=>{if(finger!==null)return;anchor=current.pos.yaw;heading=null;trail=0;finger=e.pointerId;pad.setPointerCapture(finger);auto=false;$('autoWalk').textContent='자동 걷기';drag(e);};
 pad.onpointermove=e=>{if(finger===e.pointerId)drag(e);};
 pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{if(e.pointerId===finger){finger=null;side=forward=0;knob.style.transform='';}};
 for(const type of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture']){
  canvas.addEventListener(type,e=>{
   if(!current||document.body.matches(".shopping,.street-on"))return;
   e.stopImmediatePropagation();
   if(type==='pointerdown'){if(!auto&&finger===null)heading=null;look=e;canvas.setPointerCapture(e.pointerId);}
   else if(look?.pointerId===e.pointerId){
    if(type==='pointermove'){
     current.pos.yaw-=(e.clientX-look.clientX)*.006;
     current.pos.pitch=clamp(current.pos.pitch+(e.clientY-look.clientY)*.005,-1,1);
     look=e;
    }else {look=null;freeLook=.55;}
   }
  },true);
 }
 window.addEventListener('keydown',e=>{
  if(!current||document.body.matches(".shopping,.street-on"))return;
  if(e.key==='Escape'){leave();return;}
  if(['ArrowUp','ArrowDown','ArrowRight','ArrowLeft','KeyW','KeyS','KeyA','KeyD'].includes(e.code)){e.preventDefault();keys.add(e.code);}
 });
 window.addEventListener('keyup',e=>keys.delete(e.code));
 window.addEventListener('blur',stop);
 const down=(a,b)=>Number(keys.has(a)||keys.has(b));
 return {start,stop,get gallery(){return outside?selector.value:null},tour(){
  if(!current||!galleries.has(selector.value))return;
  stop();sequence=true;
  $('walkHint').textContent='야외 한 바퀴 후 가상 전시관으로 이동합니다';
  $('autoWalk').click();
 },get pos(){return current?.pos;},set inside(value){inside=value;if(current)current.pos.inside=value;},drawHero(renderer,cam){if(!inside&&chase&&hero.ready)hero.draw(renderer,cam);},get active(){return !!current;},render(cam,dt){
  const p=current.pos;
  const turn=Number(keys.has('ArrowRight'))-Number(keys.has('ArrowLeft'));
  freeLook=Math.max(0,freeLook-dt);
  if(turn){p.yaw+=turn*dt*1.9;anchor=heading=null;trail=0;auto=false;$('autoWalk').textContent='자동 걷기';}
  const oldX=p.x,oldZ=p.z;
  const x=side+Number(keys.has('KeyD'))-Number(keys.has('KeyA'));
  const y=forward+down('ArrowUp','KeyW')-down('ArrowDown','KeyS');
  const strength=Math.hypot(x,y);
  const pace=Number((outside?indoorSpeed:$('pace30')).value);
  let speed=0;
  if(strength>.12){
   if(auto||trail){auto=false;trail=0;$('autoWalk').textContent='자동 걷기';}
   anchor??=p.yaw;
   heading=anchor+Math.atan2(x,y);
   speed=Math.min(1,(strength-.12)/.88);
  }else{
   if(finger===null)anchor=null;
   if(auto){
    speed=1;
    if(trail){
     // Spend the frame distance along each leg. Keep floor checks at 15 cm.
     speed=0;
     let left=pace*dt;
     for(let i=0;i<128&&left>1e-5;i++){
      const next=advance(trail,p,dt);
      if(!next){
       if(finishLap())return;
       trail=plan(selector.value,current);
       if(trail)continue;
       auto=false;trail=0;$('autoWalk').textContent='자동 걷기';break;
      }
      const [tx,tz]=trail.points[trail.index],a=p.x,b=p.z;
      const part=Math.min(left,Math.hypot(tx-a,tz-b));
      heading=next.yaw;
      current.step(Math.sin(heading-p.yaw),Math.cos(heading-p.yaw),part/3.8);
      left-=part;
      if(Math.hypot(p.x-a,p.z-b)<1e-6)break;
     }
    }else heading??=p.yaw;
   }
  }
  if(outside&&auto&&!look&&!freeLook){
   // Track the central display as we walk around it. A drag always wins.
   p.yaw=followYaw(p.yaw,Math.atan2(-p.x,p.z),dt);
   p.pitch+=(.03-p.pitch)*(1-Math.exp(-dt*5));
  }else if(heading!==null&&!look&&!freeLook){
   p.yaw=followYaw(p.yaw,heading,dt);
   if(!speed&&Math.cos(heading-p.yaw)>.99999)heading=null;
  }
  // Look independently during a drag, then ease back when walking resumes.
  const offset=(heading??p.yaw)-p.yaw;
  if(speed)current.step(speed*Math.sin(offset),speed*Math.cos(offset),dt*pace/3.8);
  if(auto&&dt>0&&Math.hypot(oldX-p.x,oldZ-p.z)<.0001){auto=false;trail=0;$('autoWalk').textContent='자동 걷기';}
  if(current.center){
   const label=Math.abs(p.x)>52?'주변 길 계속 걷기':'전 지역 산책';
   if($('cityWalk').textContent!==label)$('cityWalk').textContent=label;
  }
  if(!inside&&!p.carSide)footMap(current,p.x,p.z,p.yaw);
  if(!inside&&chase&&hero.ready){hero.update(cam,p,p.x-oldX,p.z-oldZ,dt);
   if(outside){
    // Pull the camera forward when the wall or display case is behind us.
    const a=cam.position.x-p.x,b=cam.position.z-p.z;
    for(let i=1;i<=24;i++)if(galleryFloor(p.x+a*i/24,p.z+b*i/24)==null){
     cam.position.x=p.x+a*(i-1)/24;cam.position.z=p.z+b*(i-1)/24;
     cam.lookAt(p.x+Math.sin(p.yaw)*1.6,1.22,p.z-Math.cos(p.yaw)*1.6);break;
    }
   }
   return;}
  cam.position.set(p.x,p.y,p.z);
  cam.lookAt(p.x+Math.sin(p.yaw),p.y+Math.tan(p.pitch),p.z-Math.cos(p.yaw));
 }};
}
