// Remaining distance follows the planned road segments. The ETA assumes the selected cruising speed.
const clock=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
export function tripProgress(metres,kmh,now){
 const distance=metres<1000?Math.ceil(metres)+' m':(metres/1000).toFixed(1)+' km';
 const seconds=Math.ceil(metres*3.6/kmh);
 const duration=seconds<60?seconds+'초':Math.ceil(seconds/60)+'분';
 return '남은 거리 '+distance+' · 약 '+duration+' · 예상 도착 '+clock.format(now+seconds*1000);
}
export function addTripProgress(host){
 const line=document.createElement('span');
 line.className='trip-progress';line.hidden=true;
 line.title='선택 속력 기준 예상 시간 · 한국시간';
 host.append(line);
 let second=-1,lastSpeed,lastEnd;
 return (end,travelled,speed)=>{
  if(!Number.isFinite(end)||!(speed>0)){line.hidden=true;second=-1;return;}
  const now=Date.now(),tick=Math.floor(now/1000);
  if(tick===second&&speed===lastSpeed&&end===lastEnd)return;
  second=tick;lastSpeed=speed;lastEnd=end;
  line.hidden=false;
  line.textContent=tripProgress(Math.max(0,end-travelled),speed,now);
 };
}
