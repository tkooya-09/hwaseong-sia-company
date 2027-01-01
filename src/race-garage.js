import {read,cars,choose,cup,trophies,parts,costs,levels,upgrade,performanceSpec} from './race-career.js?v=race98';
import {districts} from './race-courses.js';
const $=id=>document.getElementById(id),dialog=$('garage');
const money=n=>n.toLocaleString('ko-KR')+' CR';
let district=0;
export function season(k,mode=document.getElementById("weather").value){
 district=k;
 const s=read(),t=trophies(s),c=cup(s,k);
 $('credits').textContent=money(s.cash);
 $('selectedCar').textContent=cars[s.car].name+'  ›';
 $('season').innerHTML='<div class="line"><b>'+districts[k].name+' 챔피언십</b><em>'+(c.won?'🏆 우승':c.score+' / 100점')+'</em></div><div class="meter"><i style="width:'+Math.min(100,c.score)+'%"></i></div><div class="line"><small>완주 '+c.count+' / 10</small><small>구청 트로피 '+t+' / 4</small></div>';
 $('finalRace').innerHTML=t===4?'<a href="./dongtan.html?race=29&office=manse&final=1&mode='+mode+'">'+(s.final===1?'🏆 화성시 챔피언':'화성시 결승전')+' · 만세구청 → 화성시청　›</a>'+(s.time?'<small>결승 최고 '+s.final+'위 · '+s.time.toFixed(2)+'초</small>':''):'화성시 결승전까지 트로피 '+(4-t)+'개';
 document.querySelectorAll('nav button').forEach((b,i)=>b.classList.toggle('won',cup(s,i).won));
 return s;
}
function tuning(s){
 const slot=$('tuning'),up=levels(s),spec=performanceSpec(s.car,up);
 slot.innerHTML='<div class="line"><b>'+spec.name+' 튜닝</b><small>차량별 5단계</small></div>';
 const labels=c=>[Math.round(c.top*3.6)+' km/h · 가속 '+c.acc.toFixed(1)+' m/s²','접지력 '+Math.round(c.grip*100)+'% · 제동 '+Math.round(c.braking*100)+'%',c.duration.toFixed(1)+'초 · 충전 '+Math.round(c.charge*100)+'%'];
 parts.forEach((part,i)=>{
  const level=up[i],cost=costs[level],row=document.createElement('div');
  row.className='upgrade';
  const next=up.slice();next[i]++;
  const info=document.createElement('div');
  info.innerHTML='<b>'+part+'　<em>Lv. '+level+'</em></b><small>'+labels(spec)[i]+'</small>'+(cost?'<small>→ '+labels(performanceSpec(s.car,next))[i]+'</small>':'');
  const b=document.createElement('button');
  b.textContent=cost?money(cost):'최대 강화';b.disabled=!cost||s.cash<cost;
  b.setAttribute('aria-label',part+' 강화 '+b.textContent);
  b.onclick=()=>{
   if(!confirm(spec.name+' '+part+'을 '+money(cost)+'에 '+(level+1)+'단계로 강화할까요?'))return;
   if(!upgrade(s.car,i,level))alert('잔액이나 차량 정보가 변경됐습니다. 저장 설정과 잔액을 확인하세요.');
   garage();season(district);
  };
  row.append(info,b);slot.append(row);
 });
}
function garage(){
 const s=read();
 $('balance').textContent=money(s.cash);
 tuning(s);$('models').replaceChildren();
 cars.forEach((car,i)=>{
  const item=document.createElement('div'),owned=s.owned.includes(i),active=i===s.car;
  item.className='model'+(active?' selected':'');
  item.innerHTML='<svg viewBox="0 0 188 76" width="106" aria-hidden="true"><ellipse cx="92" cy="64" rx="84" ry="6" fill="#0b131d"/><path d="M9 39L48 27 76 10H114L149 30 177 38 181 53 163 58H15Z" fill="'+car.color+'"/><path d="M58 27L79 14H111L137 30Z" fill="#162538"/><path d="M93 13L97 33M15 43L168 46" stroke="'+(i?'#fff':'#8e152b')+'" stroke-width="3"/><path d="M156 36L177 40" stroke="#fff" stroke-width="5"/><path d="M8 41L29 39" stroke="#ff523e" stroke-width="4"/>'+(i?'<path d="M22 36V'+(27-4*(i%4))+'H4H40" stroke="#9daab6" stroke-width="4"/>':'')+[44,143].map(x=>'<circle cx="'+x+'" cy="53" r="16" fill="#101923"/><circle cx="'+x+'" cy="53" r="9" fill="#96abbe"/><circle cx="'+x+'" cy="53" r="4" fill="#142334"/>').join('')+'</svg><div><b>'+car.name+'</b><small>'+car.style+' · '+Math.round(performanceSpec(i,levels(s,i)).top*3.6)+' km/h</small></div>';
  const b=document.createElement('button');
  b.textContent=active?'탑승 중':owned?'탑승':!car.price?'무료 탑승':money(car.price)+' 구입';
  b.disabled=active||(!owned&&s.cash<car.price);
  b.onclick=()=>{
   if(!owned&&car.price&&!confirm(car.name+'을 '+money(car.price)+'에 구입하고 탑승할까요?'))return;
   if(!choose(i,!owned)){alert('잔액 또는 브라우저 저장 설정을 확인해 주세요.');return}
   garage();season(district);dialog.scrollTop=0;
  };
  item.append(b);$('models').append(item);
 });
}
$('openGarage').onclick=()=>{garage();dialog.showModal()};
$('closeGarage').onclick=()=>dialog.close();
if(location.hash==='#garage')$('openGarage').click();
