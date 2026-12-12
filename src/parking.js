import {lots} from './parking-data.js?v=park2';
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
 <small class="fresh" role="status">빈자리 조회 중</small>
 <a href="https://smartparking.hscity.go.kr/realtimeparking" target="_blank" rel="noopener">화성시 통합주차포탈 · 실시간 정보 ↗</a>
 <a href="https://www.data.go.kr/data/15153965/fileData.do" target="_blank" rel="noopener">화성시 공영주차장 정보 · 2025.11.17 ↗</a>
 <div class="lots"></div>`;
 document.body.append(panel);
 const origin=panel.querySelector('select'),search=panel.querySelector('input'),list=panel.querySelector('.lots');
 for(const s of sights)origin.append(new Option(s.name+'에서 가까운 순',s.id));
 panel.querySelector('button').onclick=()=>panel.close();
 let snapshot=null,timer,pending;
 function paint(){
  const active=snapshot&&Date.now()-snapshot.checked<120000;
  panel.querySelector('.fresh').textContent=active?
   '직선거리 · 빈자리 '+new Date(snapshot.checked).toLocaleTimeString('ko-KR',{timeZone:'Asia/Seoul',hour12:false})+' 조회 · 1분마다 확인':
   pending?'빈자리 조회 중':'직선거리 · 빈자리 조회 불가';
  for(const b of list.children){
   const entry=active&&snapshot.available[b.dataset.portal];
   const line=b.querySelector('em');
   line.textContent=entry?(entry[0]?'빈자리 '+entry[0]+' / '+entry[1]+'면':'만차 · 총 '+entry[1]+'면'):'총 '+b.dataset.total+'면 · 빈자리 확인 불가';
   line.className=entry?(entry[0]?'free':'full'):'';
  }
 }
 async function live(){
  if(pending)return;
  pending=true;paint();
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),9500);
  try{
   const res=await fetch('https://sia-hwaseong-parking.vercel.app/api/live',{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
   if(!res.ok)throw Error();
   const data=await res.json();
   if(!data.available||!Number.isFinite(data.checked)||data.checked>Date.now()+60000)throw Error();
   snapshot=data;
  }catch{snapshot=null;}finally{clearTimeout(timeout);pending=false;if(panel.open)paint();}
 }
 panel.onclose=()=>{clearInterval(timer);document.removeEventListener('visibilitychange',resume);};
 function resume(){if(!document.hidden&&panel.open)live();}
 function refresh(){
  const point=sights.find(s=>s.id===origin.value)?.point||driver.point;
  list.replaceChildren();list.scrollTop=0;
  for(const {s,m} of ranked(point,search.value)){
   const b=document.createElement('button');b.dataset.lot=s.id;b.dataset.portal=s.portalId;b.dataset.total=s.spaces;
   b.innerHTML='<b></b><span>출발 ›</span><small></small><small>'+format(m)+' · <em></em></small>';
   b.querySelector('b').textContent=s.name;b.querySelector('small').textContent=s.address;
   b.onclick=()=>{panel.close();launch(s);};
   list.append(b);
  }
  paint();
  if(!list.children.length)list.textContent='검색 결과가 없습니다. 다른 동네 이름으로 찾아보세요.';
 }
 search.oninput=origin.onchange=refresh;
 function open(){
  origin.value='';search.value='';refresh();panel.showModal();document.addEventListener('visibilitychange',resume);live();timer=setInterval(()=>{if(!document.hidden)live();},60000);
 }
 function arrival(s,show){
  const near=sights.map(place=>({place,m:distanceMetres(place.point,s.point)})).sort((a,b)=>a.m-b.m)[0];
  const gap=distanceMetres(driver.point,s.point);
  if(document.getElementById('lot-arrival'))return;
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
  const view=document.createElement('div');view.className='garage';
  view.innerHTML='<output>자동주차 준비 중</output><small>게임용 구획 · 실제 빈자리와 다름</small>';
  box.prepend(view);
  const text=box.querySelector('p'),original=text.textContent,exit=box.querySelector('button:last-of-type');
  const skip=document.createElement('button');skip.textContent='건너뛰기';view.append(skip);
  const finish=()=>{box.classList.add('parked');skip.hidden=true;};
  skip.onclick=()=>{text.textContent=original;finish();view.hidden=true;stop?.();stop=null;};
  let stop;
  box.onclose=()=>{stop?.();box.remove();};document.body.append(box);box.showModal();
  if(!window.WebGL2RenderingContext){skip.click();return;}
  import('./auto-park.js').then(({parkScene})=>{
   if(!box.open||view.hidden)return;
   text.textContent='인근 도로에서 게임용 주차장으로 이동했어요.';stop=parkScene(view,s,()=>{
    finish();text.textContent='게임 속 주차 완료 · '+s.address;
    show('Ⓟ '+s.name+' · 주차 완료');exit.textContent='다시 운전하기';
   });
  }).catch(()=>skip.click());
 }
 return {open,arrival};
}
