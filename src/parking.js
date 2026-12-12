import {lots} from './parking-data.js';
import {distanceMetres} from './twin-data.js';
import {sights} from './sights.js?v=walk3';
const format=m=>m>=1000?(m/1000).toFixed(1)+' km':Math.round(m)+' m';
const clean=s=>s.replace(/\s/g,'').toLowerCase();
export function ranked(point,query=''){
 return lots.filter(s=>clean(s.name+s.address).includes(clean(query)))
  .map(s=>({s,m:distanceMetres(point,s.point)})).sort((a,b)=>a.m-b.m);
}
export function parkingPicker(driver,launch,walk){
 const panel=document.createElement('dialog');
 panel.id='parking';panel.setAttribute('aria-label','공영주차장');
 panel.innerHTML=`<div class="lot-head"><strong>공영주차장</strong><button>닫기</button></div>
 <select aria-label="거리 기준"><option value="">현재 위치에서 가까운 순</option></select>
 <input type="search" placeholder="주차장 이름이나 주소 검색" aria-label="주차장 검색">
 <small>직선거리 · 총 주차면수 (실시간 빈자리 제외)</small>
 <a href="https://www.data.go.kr/data/15153965/fileData.do" target="_blank" rel="noopener">화성시 공영주차장 정보 · 2025.11.17 ↗</a>
 <div class="lots"></div>`;
 document.body.append(panel);
 const origin=panel.querySelector('select'),search=panel.querySelector('input'),list=panel.querySelector('.lots');
 for(const s of sights)origin.append(new Option(s.name+'에서 가까운 순',s.id));
 panel.querySelector('button').onclick=()=>panel.close();
 function refresh(){
  const point=sights.find(s=>s.id===origin.value)?.point||driver.point;
  list.replaceChildren();list.scrollTop=0;
  for(const {s,m} of ranked(point,search.value)){
   const b=document.createElement('button');b.dataset.lot=s.id;
   b.innerHTML='<b></b><span>출발 ›</span><small></small><small>'+format(m)+' · 총 '+s.spaces+'면</small>';
   b.querySelector('b').textContent=s.name;b.querySelector('small').textContent=s.address;
   b.onclick=()=>{panel.close();launch(s);};
   list.append(b);
  }
  if(!list.children.length)list.textContent='검색 결과가 없습니다. 다른 동네 이름으로 찾아보세요.';
 }
 search.oninput=origin.onchange=refresh;
 function open(){
  origin.value='';search.value='';refresh();panel.showModal();
 }
 function arrival(s,show){
  const near=sights.map(place=>({place,m:distanceMetres(place.point,s.point)})).sort((a,b)=>a.m-b.m)[0];
  const gap=distanceMetres(driver.point,s.point);
  show('Ⓟ '+s.name+' 인근 도착 · 직선 '+format(gap)+' ›');
  const box=document.createElement('dialog');box.id='lot-arrival';
  box.innerHTML='<strong></strong><p></p><button>주행 화면으로</button>';
  box.querySelector('strong').textContent='Ⓟ '+s.name;
  box.querySelector('p').textContent=s.address+' · 총 '+s.spaces+'면. 인근 도로에 정차했어요. 주차장까지 직선 '+format(gap)+'입니다.';
  box.querySelector('button').onclick=()=>box.close();
  if(near.m<=1000){
   const b=document.createElement('button');b.textContent=near.place.name+' 산책하기 · '+format(near.m);
   b.onclick=()=>{box.close();walk(near.place);};box.querySelector('button').before(b);
  }
  box.onclose=()=>box.remove();document.body.append(box);box.showModal();
 }
 return {open,arrival};
}
