// Positive steering lowers the right side of the display. At 90° the device top is on the left.
export function roll(beta,gamma,angle){
 const r=Math.PI/180;
 return Math.asin(Math.min(1,Math.max(-1,
  Math.cos(angle*r)*Math.sin(gamma*r)*Math.cos(beta*r)+Math.sin(angle*r)*Math.sin(beta*r))))/r;
}
export function axis(degrees){
 return Math.sign(degrees)*Math.min(1,Math.max(0,(Math.abs(degrees)-4)/15))||0;
}
export function tiltControl(){
 const get=id=>document.getElementById(id),menu=get('tiltMode'),badge=get('tiltStatus'),box=get('tiltOptions');
 let enabled=false,last=0,neutral=null,start=0,sample=0,filtered=0,rotation=null,timer,expire,request=0;
 function status(s){
  if(badge.textContent!==s)badge.textContent=s;
  badge.hidden=!s;
 }
 function reset(){
  neutral=null;start=last=filtered=0;rotation=null;
  clearTimeout(timer);
  if(enabled){
   status(innerWidth>innerHeight?'수평으로 잠시 유지':'휴대폰을 가로로 돌려주세요');
   timer=setTimeout(()=>disable('센서 응답 없음 · 버튼 조향'),4500);
  }
 }
 function disable(reason=''){
  enabled=false;request++;
  removeEventListener('deviceorientation',read);
  menu.textContent='조향 · 버튼';
  reset();status(reason);
  clearTimeout(expire);
  if(reason)expire=setTimeout(()=>status(''),4200);
 }
 function read(e){
  if(!enabled||document.hidden||!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;
  const a=screen.orientation?.angle??window.orientation??90;
  if(rotation!==a){reset();rotation=a;}
  clearTimeout(timer);
  if(innerWidth<=innerHeight){neutral=null;start=last=filtered=0;status('휴대폰을 가로로 돌려주세요');return;}
  const now=performance.now(),v=roll(e.beta,e.gamma,a);
  if(neutral===null){
   if(Math.abs(v)>14){start=0;status('좌우 수평을 맞춰 주세요');return;}
   if(!start||Math.abs(v-sample)>2){start=now;sample=v;status('수평으로 잠시 유지');return;}
   if(now-start<500)return;
   neutral=(sample+v)/2;
  }
  const delta=v-neutral;
  filtered+=(delta-filtered)*(1-Math.exp(-Math.min(150,now-last)/65));
  last=now;
 }
 function options(){
  get('tiltCal').hidden=!enabled;
  box.showModal();
 }
 menu.onclick=options;badge.onclick=options;
 get('tiltOff').onclick=()=>{disable();box.close();};
 get('tiltCal').onclick=()=>{reset();box.close();};
 get('tiltOn').onclick=async()=>{
  const sensor=window.DeviceOrientationEvent;
  disable();box.close();
  if(document.body.classList.contains('toolsOn'))get('pocketTools').click();
  if(!sensor)return disable('센서 미지원 · 버튼 조향');
  const token=request;
  try{
   const grant=sensor.requestPermission?await sensor.requestPermission():'granted';
   if(token!==request)return;
   if(grant!=='granted')return disable('센서 권한 필요 · 버튼 조향');
   enabled=true;menu.textContent='조향 · 기울기';
   reset();addEventListener('deviceorientation',read);
  }catch{if(token===request)disable('센서 사용 불가 · 버튼 조향');}
 };
 addEventListener('orientationchange',reset);
 screen.orientation?.addEventListener('change',reset);
 document.addEventListener('visibilitychange',()=>{if(enabled&&!document.hidden)reset();});
 return paused=>{
  if(!enabled||neutral===null||innerWidth<=innerHeight||document.hidden)return 0;
  const age=performance.now()-last;
  if(age>4500){disable('센서 중단 · 버튼 조향');return 0;}
  const value=paused||box.open||age>700?0:axis(filtered);
  status(paused?'기울기 대기':value<0?'◀ 왼쪽':value>0?'오른쪽 ▶':'기울기 · 직진');
  return value;
 };
}
