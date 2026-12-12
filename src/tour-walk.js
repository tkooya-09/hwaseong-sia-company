// Tourist scenes use their own local metres. Keep the car on its road graph.
const areas={
 // left, right, near z, far z, start x, start z, ground, pitch
 lake:[-29,29,12.9,21.4,-3,16,.5,.14],
 jebu:[-28,28,12.4,22.6,0,18,.24,.18],
 gung:[-1.46,1.46,-4,26,0,14,1.2,.16],
 marina:[-23,23,10.95,13.05,-2.2,12,.86,.22],
 yeoul:[-1.7,1.7,-24,24,0,17,.08,.04],
 central:[-10,10,-10,10,0,9,.14,.08],
 fossil:[-1.12,1.12,-21,-6.6,0,-11,.75,-.09],
 wetland:[-1.28,1.28,-13,26,0,12,1,.02],
 garden:[-4,4,5,19,0,17,.1,.23],
 royal:[-2.64,2.64,6.8,19,0,17,.39,.18],
 temple:[-6.8,6.8,6.9,16,0,14,.13,.21],
 jeam:[-7,7,5,16,0,14,.1,.24]
};
export const terrainX=(id,z)=>id==='yeoul'?Math.sin(z*.18)*4.5:0;
const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
export function walker(id){
 const [left,right,near,far,startX,startZ,base,pitch]=areas[id]||[-6.7,6.7,5,21,0,17,.08,.21];
 const pos={x:startX+terrainX(id,startZ),z:startZ,y:base+1.59,pitch,yaw:id==='fossil'?Math.PI:id==='lake'?.18:0};
 function step(side,forward,seconds){
  const d=seconds*3.8/Math.max(1,Math.hypot(side,forward)),s=Math.sin(pos.yaw),c=Math.cos(pos.yaw);
  let z=clamp(pos.z+(side*s-forward*c)*d,near,far);
  const mid=terrainX(id,z);
  let x=clamp(pos.x+(side*c+forward*s)*d,mid+left,mid+right);
  if(id==='jebu'&&z<14.45&&z>13.55&&x< -5.5&&x> -10.5)return;
  if(id==='central'&&Math.hypot(x,z)>11)return;
  if(id==='jebu'&&z>18.7&&[ -23,-17,-11,11,17,23 ].some(v=>Math.abs(x-v)<1.54))return;
  if(id==='lake'&&z>20&&Math.abs(((x+30)%6)-3)<1.25)return;
  pos.x=x;pos.z=z;
 }
 return {pos,step};
}
export function walkingUI(canvas,selector,notify){
 const $=id=>document.getElementById(id),pad=$('stick'),knob=pad.firstElementChild;
 const arrival=(new URLSearchParams(location.search).get('walk')==='1'||new URLSearchParams(location.search).has('arrival'))&&parent!==window;
 let current=null,side=0,forward=0,finger=null,look=null,auto=false;
 const keys=new Set();
 function stop(){
  side=forward=0;finger=look=null;auto=false;keys.clear();knob.style.transform='';
  $('autoWalk').textContent='자동 걷기';
 }
 function start(id){
  stop();current=walker(id);document.body.classList.add('walking');
  $('turnWalk').textContent=id==='lake'?'카페 보기':'뒤돌기';
  $('returnWalk').textContent=arrival?'차에 타기':'3D 전경';
  $('walkTitle').textContent=selector.selectedOptions[0].textContent;
  notify();
 }
 function leave(){
  stop();current=null;document.body.classList.remove('walking');notify();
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
 $('autoWalk').onclick=()=>{auto=!auto;$('autoWalk').textContent=auto?'걷기 정지':'자동 걷기';};
 function drag(e){
  const r=pad.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
  const scale=Math.max(32,Math.hypot(x,y));side=x/scale;forward=-y/scale;
  knob.style.transform='translate('+side*31+'px,'+(-forward*31)+'px)';
 }
 pad.onpointerdown=e=>{finger=e.pointerId;pad.setPointerCapture(finger);auto=false;$('autoWalk').textContent='자동 걷기';drag(e);};
 pad.onpointermove=e=>{if(finger===e.pointerId)drag(e);};
 pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{if(e.pointerId===finger){finger=null;side=forward=0;knob.style.transform='';}};
 for(const type of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture']){
  canvas.addEventListener(type,e=>{
   if(!current)return;
   e.stopImmediatePropagation();
   if(type==='pointerdown'){look=e;canvas.setPointerCapture(e.pointerId);}
   else if(look?.pointerId===e.pointerId){
    if(type==='pointermove'){
     current.pos.yaw-=(e.clientX-look.clientX)*.006;
     current.pos.pitch=clamp(current.pos.pitch+(e.clientY-look.clientY)*.005,-1,1);
     look=e;
    }else look=null;
   }
  },true);
 }
 window.addEventListener('keydown',e=>{
  if(!current)return;
  if(e.key==='Escape'){leave();return;}
  if(['ArrowUp','ArrowDown','ArrowRight','ArrowLeft','KeyW','KeyS','KeyA','KeyD'].includes(e.code)){e.preventDefault();keys.add(e.code);}
 });
 window.addEventListener('keyup',e=>keys.delete(e.code));
 window.addEventListener('blur',stop);
 const down=(a,b)=>Number(keys.has(a)||keys.has(b));
 return {start,get active(){return !!current;},render(cam,dt){
  const p=current.pos;
  p.yaw+=(Number(keys.has('ArrowRight'))-Number(keys.has('ArrowLeft')))*dt*1.9;
  const oldX=p.x,oldZ=p.z;
  current.step(side+Number(keys.has('KeyD'))-Number(keys.has('KeyA')),
    forward+(auto?1:0)+down('ArrowUp','KeyW')-down('ArrowDown','KeyS'),dt);
  if(auto&&dt>0&&Math.hypot(oldX-p.x,oldZ-p.z)<.0001){auto=false;$('autoWalk').textContent='자동 걷기';}
  cam.position.set(p.x,p.y,p.z);
  cam.lookAt(p.x+Math.sin(p.yaw),p.y+Math.tan(p.pitch),p.z-Math.cos(p.yaw));
 }};
}
