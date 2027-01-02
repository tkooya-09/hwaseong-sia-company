import {motor,tyreCloud} from './race-effects99.js';
import {condition,conditions,recordKey} from './race-conditions.js';
import {environment} from './race-weather.js?v=100';
import {read,cup,trophies,settle,levels,performanceSpec} from './race-career.js?v=race98';
import {customize,opponents} from './race-fleet.js?v=100';
import * as T from './game/three.module.js';
import {makeRace,clamp} from './race-drive.js?v=100';
import {roll,axis} from './tilt.js?v=wheel2';
import {elevation,slope} from './road-height.js';

import {courses} from './coast97.js?v=100';
function sensor(note){
 let active=false,neutral=null,filtered=0,last=0,rotation=null,timer,token=0;
 function stop(message=''){
  token++;clearTimeout(timer);active=false;filtered=0;neutral=null;
  removeEventListener('deviceorientation',read);note.textContent=message;
 }
 function read(e){
  if(!active||document.hidden||!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;
  const angle=screen.orientation?.angle??window.orientation??(innerWidth>innerHeight?90:0);
  if(angle!==rotation){rotation=angle;neutral=null;}
  const v=roll(e.beta,e.gamma,angle),now=performance.now();
  if(neutral===null){neutral=v;filtered=0;note.textContent='기울기 조향 · 기준 설정 완료';}
  filtered+=(v-neutral-filtered)*(1-Math.exp(-Math.min(150,now-last)/76));last=now;
 }
 async function start(){
  stop('휴대폰을 편하게 잡고 잠시 유지하세요');
  const sensor=window.DeviceOrientationEvent,id=token;
  if(!sensor)return stop('센서 미지원 · 방향 버튼 사용');
  try{
   const permission=sensor.requestPermission?await sensor.requestPermission():'granted';
   if(id!==token)return;
   if(permission!=='granted')return stop('센서 권한 없음 · 방향 버튼 사용');
   active=true;last=performance.now();addEventListener('deviceorientation',read);
   timer=setInterval(()=>{if(performance.now()-last>4500)stop('센서 응답 없음 · 방향 버튼 사용')},900);
  }catch{if(id===token)stop('센서 연결 실패 · 방향 버튼 사용')}
 }
 return {stop,start,get active(){return active},zero(){neutral=null;filtered=0;note.textContent='기준 재설정 중'},value(){
  return active&&performance.now()-last<800?axis(filtered):0;
 }};
}
function gate(){
 const root=new T.Group(),cv=document.createElement('canvas');cv.width=1024;cv.height=144;
 const g=cv.getContext('2d');
 for(let j=0;j<4;j++)for(let i=0;i<29;i++){g.fillStyle=(i+j)%2?'#F4FAFF':'#101b2a';g.fillRect(36*i,j*36,36,36)}
 g.fillStyle='#172638';g.fillRect(240,0,544,144);g.fillStyle='#c7fc56';g.font='italic 900 104px Arial';g.textAlign='center';g.fillText('FINISH',512,111);
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;
 const banner=new T.Mesh(new T.PlaneGeometry(12,1.65),new T.MeshBasicMaterial({map,side:T.DoubleSide}));
 banner.position.y=5.6;root.add(banner);
 for(const k of [-1,1]){
  const post=new T.Mesh(new T.BoxGeometry(.24,6.5,.24),new T.MeshBasicMaterial({color:0xbaff50}));
  post.position.set(k*5.85,3.2,0);root.add(post);
 }
 const line=new T.Mesh(new T.PlaneGeometry(12,.65),new T.MeshBasicMaterial({color:0xe3ff8d}));
 line.rotation.x=-Math.PI/2;line.position.y=.08;root.add(line);return root;
}
const time=t=>Math.floor(Math.round(t*100)/6000)+':'+((Math.round(t*100)%6000)/100).toFixed(2).padStart(5,'0');
export function raceUI(id,driver,car,local,geo,playerCar,changeView,texture,stage=null){
 const page=stage?'./race-stage.html':'./dongtan.html';
 const weather=condition(location.search),suffix='&mode='+weather;
 const $=s=>document.getElementById(s),k=Math.floor(id/10),list=id>=40?'./rally.html#c'+(id-39):'./race.html?gu='+k+suffix+(stage?'':'&scene=map');
 const career=read(),up=levels(career),spec=performanceSpec(career.car,up);
 const final=id===29&&new URLSearchParams(location.search).has('final')&&trophies(career)===4;
 const jets=stage?.flat?()=>{}:customize(playerCar,career.car,spec.color);
 let race=makeRace(id,driver.roads,local,career.car,final,up,weather),mode='ready',count=0,view=false,steer=0;
 const ui=document.createElement('div');ui.id='raceUI';document.body.append(ui);
 ui.innerHTML=`<div class="toolbar"><div class="dash"><span id="place">11/11</span><span id="timerRace">0:00.00</span></div><div class="row" id="raceTools"><button id="viewRace">운전석</button><button id="calRace">조향</button><button id="pauseRace" aria-label="일시정지">Ⅱ</button></div></div>
 <div class="status"><span id="speedRace">0</span> km/h <b id="gear99">1단</b><progress id="progressRace" max="1" value="0"></progress><span id="remainRace"></span><button id="audio99" aria-pressed="false">엔진음 켜기</button></div>
 <canvas id="routeRace" width="260" height="260" aria-label="코스와 차량 위치"></canvas>
 <div class="powers"><button id="driftRace">드리프트</button><button id="nitroRace">부스터<progress id="charge" max="100" value="100"></progress></button></div>
 <div class="pedals"><div class="row"><button id="leftRace" aria-label="왼쪽">←</button><button id="rightRace" aria-label="오른쪽">→</button></div><span id="wheel"></span><div class="row"><button id="stopRace">제동</button><button id="gas">가속</button></div></div>
 <span id="action99"></span><span id="raceNote"></span><div id="countRace"></div>
 <div id="racePanel"><div class="sheet"><div class="tag"></div><h2></h2><p></p><div class="row" id="choices"></div></div></div>`;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const engine=motor(career.car,spec.top)
 $('audio99').onclick=()=>{
  const on=engine.toggle()
  $('audio99').textContent=on===null?'소리 사용 불가':on?'엔진음 끄기':'엔진음 켜기'
  $('audio99').setAttribute('aria-pressed',String(!!on))
 }
 addEventListener('pagehide',engine.mute)
 const radio=$('sia-radio');if(radio)$('raceTools').prepend(radio);
 const sensorControl=sensor($('raceNote')),held=new Set(),touch=new Map();
 for(const [button,action] of [['leftRace','a'],['rightRace','d'],['stopRace','s'],['gas','w'],['driftRace','x'],['nitroRace','shift']]){
  const b=$(button);
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);touch.set(e.pointerId,action);b.classList.add('pressed')};
  b.onlostpointercapture=b.onpointercancel=b.onpointerup=e=>{touch.delete(e.pointerId);b.classList.remove('pressed')};
 }
 function clear(){held.clear();touch.clear();ui.querySelectorAll('.pressed').forEach(b=>b.classList.remove('pressed'))}
 const down=k=>held.has(k)||[...touch.values()].includes(k);
 const aliases={ArrowLeft:'a',ArrowRight:'d',ArrowUp:'w',ArrowDown:'s',' ':'s'};
 window.onkeydown=e=>{
  if(e.key==='Escape'){pause();return;}
  const key=aliases[e.key]||e.key.toLowerCase();
  if(mode==='go'&&['a','d','s','w','x','shift'].includes(key)){e.preventDefault();held.add(key)}
 };
 window.onkeyup=e=>held.delete(aliases[e.key]||e.key.toLowerCase());
 const choice=(name,fn,primary=false)=>{
  const b=document.createElement('button');b.textContent=name;b.onclick=fn;if(primary)b.className='lime';$('choices').append(b);
 };
 const menu=(tag,title,details)=>{
  ui.classList.remove('grid');engine.mute();clear();$('racePanel').hidden=false;ui.querySelector('.tag').textContent=tag;ui.querySelector('h2').textContent=title;
  ui.querySelector('p').innerHTML=details;$('choices').replaceChildren();$('countRace').textContent='';
 };
 async function start(tilt){
  for(const b of $('choices').children)b.disabled=true;
  if(tilt)await sensorControl.start();else sensorControl.stop();
  if(document.hidden){mode='count';pause();return;}
  ui.classList.remove('grid');$('racePanel').hidden=true;mode='count';count=3;
 }
 const leave=()=>location.assign(list);
 function pause(){
  if(!['go','count'].includes(mode))return;
  mode='pause';menu('SIA RACING','일시정지','기울기 조향은 현재 자세를 기준으로 다시 맞춥니다.');
  choice('기울기로 계속',()=>start(true),true);choice('버튼으로 계속',()=>start(false));choice('다시 시작',()=>location.reload());choice('코스 선택',leave);
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 addEventListener('blur',pause);
 $('pauseRace').onclick=pause;
 $('calRace').onclick=()=>sensorControl.active?sensorControl.zero():pause();
 if(stage){
  $('viewRace').textContent='시점';$('viewRace').onclick=changeView;
  stage.controls(ui);
 }else $('viewRace').onclick=()=>{view=!view;changeView(view?'cockpit':'chase');$('viewRace').textContent=view?'차량 뒤':'운전석'};
 const {district,course,length}=race;
 menu(final?'화성시 결승전  /  상금 2배':district.name+'  /  '+String(id>=40?id-39:id%10+1).padStart(2,'0'),course.goal,(length/1000).toFixed(2)+' km　·　11대 출전　·　'+spec.name+'<br><b style="color:#a8f6ff">'+conditions[weather].label+' · '+conditions[weather].hint+'</b><br>엔진 '+up[0]+'　타이어 '+up[1]+'　부스터 '+up[2]+'<br>가속 · 부스터(Shift) · 드리프트(X)<br>출발 후 속도계에서 엔진음을 켜세요.');
 if(stage){
  choice('출발',()=>start(false),true);choice('기울기 조향',()=>start(true));choice('코스 선택',leave);
  stage.ready(ui,race,spec);
 }else{
  choice('기울기로 출발',()=>start(true),true);choice('버튼으로 출발',()=>start(false));choice('코스 선택',leave);
 }
 function finish(){
  mode='finish';sensorControl.stop();
  const key=recordKey(id,final,weather),score=race.player.done;
  let best=Infinity;
  try{best=Number(localStorage.getItem(key))||Infinity;if(score<best)localStorage.setItem(key,String(score))}catch{}
  const {s,prize,bonus,saved}=settle(id,race.rank,score,final),c=cup(s,k);
  const stamp=id>=40?'관광 랠리 · '+Object.keys(s.rallies).length+'/'+courses.length+' 완주 · 최고 '+s.rallies[id]+'위':final?(race.rank===1?'🏆 화성시 챔피언':'화성시 결승전'):district.name+' · '+c.count+'/10 완주 · '+c.score+'점'+(c.won?' 🏆':'');
  const summary=saved?'상금 +'+prize+' CR'+(bonus?' · 우승 보너스 +'+bonus+' CR':'')+'<br>잔액 '+s.cash.toLocaleString('ko-KR')+' CR':'저장 공간을 확인하세요. 상금과 순위가 저장되지 않았습니다.';
  menu(stamp,race.rank+'위  ·  '+time(score),summary+'<br>'+(score<best?'개인 최고 기록 달성!':'개인 최고 기록 '+time(best)));
  if(saved&&!final&&trophies(s)===4)choice('화성시 결승전',()=>location.assign(page+'?race=29&office=manse&final=1'+suffix),true);
  choice('다시 도전',()=>location.reload(),true);choice('코스 선택',leave);choice('차고',()=>location.assign(id>=40?'./race.html?tour='+(id-39)+'#garage':list+'#garage'));
  if(id>=40&&id<39+courses.length)choice('다음 코스',()=>location.assign('./rally.html#c'+(id-38)));
  if(id<40&&id%10<9)choice('다음 코스',()=>location.assign(page+'?race='+(id+1)+(district.query?'&'+district.query:'')+suffix));
 }
 const colors=[spec.color,'#378eff','#ffbf21','#13e9b4','#ee3478','#aff539','#33baf7','#404776','#a16ffe','#f2f5fd','#ff723c'],group=new T.Group(),arch=gate();group.add(arch);
 const smoke=tyreCloud(group,weather==='rain'||weather==='snow',reduced)
 const weatherDraw=stage?()=>{}:environment(weather,group,race,texture);
 const renderFleet=stage?.flat?null:opponents(car,group,colors);
 const ctx=$('routeRace').getContext('2d'),route=new Path2D();
 const points=Array.from({length:251},(_,i)=>race.at(i*length/250));
 const xs=points.map(p=>p.x),zs=points.map(p=>p.z),minX=Math.min(...xs),minZ=Math.min(...zs);
 const w=Math.max(...xs)-minX,h=Math.max(...zs)-minZ,scale=207/Math.max(w,h);
 const coord=p=>[130+(p.x-minX-w/2)*scale,130+(p.z-minZ-h/2)*scale];
 points.forEach((p,i)=>route[i?'lineTo':'moveTo'](...coord(p)));
 function paint(){
  ctx.clearRect(0,0,260,260);ctx.lineWidth=7;ctx.lineJoin='round';ctx.strokeStyle='#afc7db';ctx.stroke(route);
  ctx.fillStyle='#c7fc56';const [x,y]=coord(points.at(-1));ctx.fillRect(x-9,y-9,18,18);
  for(const r of [...race.racers].reverse()){
   ctx.fillStyle=colors[r.i];ctx.beginPath();ctx.arc(...coord(race.at(r.s)),r.i?8:11,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();
  }
 }
 function update(dt){
  const key=Number(down('d'))-Number(down('a'));
  steer=key||sensorControl.value();
  if(mode==='count'){
   count-=dt;$('countRace').textContent=Math.ceil(count);
   if(count<=0){mode='go';$('countRace').textContent='GO';count=.6;}
  }else if(mode==='go'){
   if((count-=dt)<0)$('countRace').textContent='';
   for(let j=0,n=Math.ceil(dt/.025);j<n;j++)race.step(dt/n,steer,down('w'),down('s'),down('shift'),down('x'));
   if(race.player.done)finish();
  }
  const r=race.player,p=race.pose(r.s,r.lane*race.at(r.s).span);
  driver.position={edge:p.edge,t:p.t};driver.sign=p.sign;driver.heading=p.h+(mode==='go'?r.roll*.115:0);driver.point=geo([p.x,p.z]);driver.speed=mode==='go'?r.v:0;driver.distance=r.s;
  $('place').textContent=race.rank+'/11';$('timerRace').textContent=time(r.done||race.time);
  r.braking=mode==='go'&&down('s');
  const boosting=mode==='go'&&r.boosting,drifting=mode==='go'&&Math.abs(r.drift)>.15;
  if(mode==='go'){
   const gear=engine.update(r,down('w'))
   $('gear99').textContent=career.car===5?'EV':gear+'단'
   $('action99').textContent=r.impact>.09?'접촉 · 감속':r.passTime>0?'추월 성공 × '+r.passes:drifting?'드리프트 · 충전':r.draft>.55?'슬립스트림':boosting?'부스터':''
   ui.style.setProperty('--impact',String(r.impact))
   ui.style.setProperty('--rush',String(Math.min(.49,Math.max(0,(r.v-32)/95))))
  }else{
   $('action99').textContent='';ui.style.setProperty('--impact','0')
  }
  ui.classList.toggle('boosting',boosting);ui.classList.toggle('drifting',drifting);
  ui.classList.toggle('fast',mode==='go'&&r.v>32);
  $('charge').value=r.boost;jets(r,race.time);
  $('speedRace').textContent=Math.round(driver.speed*3.6);$('progressRace').value=r.s/length;
  if(mode==='go'&&sensorControl.active&&race.time>3&&$('raceNote').textContent.includes('완료'))$('raceNote').textContent='';
  const turn=Math.abs(race.bend)>.29?(race.bend>0?'↱ 우회전':'↰ 좌회전'):'🏁';
  $('remainRace').textContent=turn+'  '+Math.ceil(length-r.s)+' m';
  $('wheel').style.transform='rotate('+steer*110+'deg)';
  $('calRace').textContent=sensorControl.active?'보정':'조향';
  paint();
 }
 function draw(scene,dt){
  if(group.parent!==scene)scene.add(group);
  const p=stage?stage.point(length,0):race.pose(length,0);
  arch.position.set(p.x,p.y??(.23+elevation(p.edge,p.t)),p.z);arch.rotation.y=-p.h;
  arch.visible=length-race.player.s<240;
  if(mode==='go'){
   const r=race.player,road=race.at(r.s),carPose=stage?stage.pose(r):race.pose(r.s,r.lane*road.span)
   smoke(dt,carPose,carPose.y??(elevation(road.edge,road.t)+.23),r)
  }
  weatherDraw(scene,dt);renderFleet(race,stage?.pose);
 }
 return {update,draw,weather,race,get mode(){return mode},get braking(){return down('s')},get lens(){
  if(reduced||mode!=='go')return 0
  const r=race.player
  return clamp(r.v/78,0,1)*8+(r.boosting?9:0)-5*r.impact
 },get steering(){return steer},get slide(){return race.player.drift*.39},get boost(){return mode==='go'&&race.player.boosting}};
}
