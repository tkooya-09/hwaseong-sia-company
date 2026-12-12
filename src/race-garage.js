import {read,cars,choose,cup,trophies} from './race-career.js';
import {districts} from './race-courses.js';
const $=id=>document.getElementById(id),dialog=$('garage');
const money=n=>n.toLocaleString('ko-KR')+' CR';
let district=0;
export function season(k){
 district=k;
 const s=read(),t=trophies(s),c=cup(s,k);
 $('credits').textContent=money(s.cash);
 $('selectedCar').textContent=cars[s.car].name+'  ›';
 $('season').innerHTML='<div class="line"><b>'+districts[k].name+' 챔피언십</b><em>'+(c.won?'🏆 우승':c.score+' / 100점')+'</em></div><div class="meter"><i style="width:'+Math.min(100,c.score)+'%"></i></div><div class="line"><small>완주 '+c.count+' / 10</small><small>구청 트로피 '+t+' / 4</small></div>';
 $('finalRace').innerHTML=t===4?'<a href="./dongtan.html?race=29&office=manse&final=1">'+(s.final===1?'🏆 화성시 챔피언':'화성시 결승전')+' · 만세구청 → 화성시청　›</a>'+(s.time?'<small>결승 최고 '+s.final+'위 · '+s.time.toFixed(2)+'초</small>':''):'화성시 결승전까지 트로피 '+(4-t)+'개';
 document.querySelectorAll('nav button').forEach((b,i)=>b.classList.toggle('won',cup(s,i).won));
 return s;
}
function garage(){
 const s=read();
 $('balance').textContent=money(s.cash);
 $('models').replaceChildren();
 cars.forEach((car,i)=>{
  const item=document.createElement('div'),owned=s.owned.includes(i),active=i===s.car;
  item.className='model'+(active?' selected':'');
  item.innerHTML='<svg viewBox="0 0 188 76" width="106" aria-hidden="true"><ellipse cx="92" cy="64" rx="84" ry="6" fill="#0b131d"/><path d="M9 39L48 27 76 10H114L149 30 177 38 181 53 163 58H15Z" fill="'+car.color+'"/><path d="M58 27L79 14H111L137 30Z" fill="#162538"/><path d="M93 13L97 33M15 43L168 46" stroke="'+(i?'#fff':'#8e152b')+'" stroke-width="3"/><path d="M156 36L177 40" stroke="#fff" stroke-width="5"/><path d="M8 41L29 39" stroke="#ff523e" stroke-width="4"/>'+(i?'<path d="M22 36V'+(27-4*i)+'H4H40" stroke="#9daab6" stroke-width="4"/>':'')+[44,143].map(x=>'<circle cx="'+x+'" cy="53" r="16" fill="#101923"/><circle cx="'+x+'" cy="53" r="9" fill="#96abbe"/><circle cx="'+x+'" cy="53" r="4" fill="#142334"/>').join('')+'</svg><div><b>'+car.name+'</b><small>'+car.style+' · '+Math.round(car.top*3.6)+' km/h</small></div>';
  const b=document.createElement('button');
  b.textContent=active?'탑승 중':owned?'탑승':money(car.price)+' 구입';
  b.disabled=active||(!owned&&s.cash<car.price);
  b.onclick=()=>{
   if(!owned&&!confirm(car.name+'을 '+money(car.price)+'에 구입하고 탑승할까요?'))return;
   if(!choose(i,!owned)){alert('잔액 또는 브라우저 저장 설정을 확인해 주세요.');return}
   garage();season(district);
  };
  item.append(b);$('models').append(item);
 });
}
$('openGarage').onclick=()=>{garage();dialog.showModal()};
$('closeGarage').onclick=()=>dialog.close();
if(location.hash==='#garage')$('openGarage').click();
