import {lots} from './parking-data.js?v=park2';
import {distanceMetres} from './twin-data.js';
import {sights} from './sights.js?v=walk3';
const format=m=>m>=1000?(m/1000).toFixed(1)+' km':Math.round(m)+' m';
const clean=s=>s.replace(/\s/g,'').toLowerCase();
export function ranked(point,query=''){
 return lots.filter(s=>clean(s.name+s.address).includes(clean(query)))
  .map(s=>({s,m:distanceMetres(point,s.point)})).sort((a,b)=>a.m-b.m);
}
export function alternative(lot,data,excluded=new Set()){
 if(!data||Date.now()-data.checked>=120000||data.available[lot.portalId]?.[0]!==0)return null;
 return ranked(lot.point).find(({s,m})=>m<=3000&&!excluded.has(s.id)&&data.available[s.portalId]?.[0]>0)?.s||null;
}
let links;
function loadLinks(){
 return links??=fetch('./data/walk-links.json?v=street6').then(r=>r.json()).catch(()=>{links=null;return {};});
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
 <label class="floor-pick">게임용 지하주차장
 <select aria-label="지하 주차층"><option value="1">지하 1층</option><option value="2" selected>지하 2층</option></select></label>
 <div class="lots"></div>`;
 document.body.append(panel);
 const origin=panel.querySelector('select'),search=panel.querySelector('input'),list=panel.querySelector('.lots');
 for(const s of sights)origin.append(new Option(s.name+'에서 가까운 순',s.id));
 panel.querySelector('button').onclick=()=>panel.close();
 const floor=panel.querySelector('.floor-pick select'),visited=new Set();
 let snapshot=null,timer,pending,tripFloor=2;
 function notice(msg){
  const el=document.createElement('div');el.className='lot-notice';el.setAttribute('role','status');
  el.textContent=msg;document.body.append(el);setTimeout(()=>el.remove(),5200);
 }
 function choose(s){
  tripFloor=Number(floor.value);visited.clear();visited.add(s.id);
  const next=alternative(s,snapshot);
  if(next){
   visited.add(next.id);notice(s.name+' 만차 → '+next.name+' 자동 안내');
  }else if(snapshot&&Date.now()-snapshot.checked<120000&&snapshot.available[s.portalId]?.[0]===0){
   notice('3km 안에 확인된 빈자리가 없어 원래 목적지로 게임 주행합니다.');
  }
  panel.close();launch(next||s);
 }
 function paint(){
  const active=snapshot&&Date.now()-snapshot.checked<120000;
  panel.querySelector('.fresh').textContent=active?
   '직선거리 · 빈자리 '+new Date(snapshot.checked).toLocaleTimeString('ko-KR',{timeZone:'Asia/Seoul',hour12:false})+' 조회 · 1분마다 확인':
   pending?'빈자리 조회 중':'직선거리 · 빈자리 조회 불가';
  for(const b of list.children){
   const entry=active&&snapshot.available[b.dataset.portal];
   const line=b.querySelector('em');
   line.textContent=entry?(entry[0]?'빈자리 '+entry[0]+' / '+entry[1]+'면':'만차 · 총 '+entry[1]+'면'):'총 '+b.dataset.total+'면 · 빈자리 확인 불가';
   const next=entry&&entry[0]===0&&alternative(lots.find(s=>s.id===b.dataset.lot),snapshot);
   b.querySelector('span').textContent=next?'대체 출발 ›':'출발 ›';
   if(next)line.textContent+=' → '+next.name;
   line.className=entry?(entry[0]?'free':'full'):'';
  }
 }
 async function live(){
  if(pending)return pending;
  let resolve;pending=new Promise(r=>{resolve=r;});paint();
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),9500);
  try{
   const res=await fetch('https://sia-hwaseong-parking.vercel.app/api/live',{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
   if(!res.ok)throw Error();
   const data=await res.json();
   if(!data.available||!Number.isFinite(data.checked)||data.checked>Date.now()+60000)throw Error();
   snapshot=data;
  }catch{snapshot=null;}finally{clearTimeout(timeout);pending=false;resolve();if(panel.open)paint();}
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
   b.onclick=async()=>{
    if(pending)await pending;
    if(panel.open&&b.isConnected)choose(s);
   };
   list.append(b);
  }
  paint();
  if(!list.children.length)list.textContent='검색 결과가 없습니다. 다른 동네 이름으로 찾아보세요.';
 }
 search.oninput=origin.onchange=refresh;
 function open(){
  origin.value='';search.value='';refresh();panel.showModal();document.addEventListener('visibilitychange',resume);live();timer=setInterval(()=>{if(!document.hidden)live();},60000);
 }
 function arrival(s,show,leave=()=>{}){
  let near=sights.map(place=>({place,m:distanceMetres(place.point,s.point)})).sort((a,b)=>a.m-b.m)[0];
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
  const text=box.querySelector('p'),original=text.textContent;
  const skip=document.createElement('button');skip.textContent='주차 생략';skip.hidden=true;view.append(skip);
  const finish=()=>{box.classList.add('parked');skip.hidden=true;};
  skip.onclick=()=>{if(stop?.fast){stop.fast();skip.hidden=true;return;}text.textContent=original;finish();view.hidden=true;stop?.();stop=null;};
  let stop;
  const closest=near;let route,mapped;
  function ready(trip,bill){
   finish();show('Ⓟ '+s.name+' · 주차 완료');
   if(!trip){text.textContent='주차 완료 · '+s.address;return;}
   const buttons=()=>box.querySelectorAll(':scope > button').forEach(b=>b.remove());
   const button=(title,fn)=>{
    const b=document.createElement('button');b.textContent=title;b.onclick=fn;box.append(b);
   };
   const busy=message=>{buttons();text.textContent=message;box.scrollTop=0;};
   function menu(){
    busy(near.place.name+(near===mapped?' · 지도 보행 구간 '+format(route.m)+' · 양끝 '+route.gap.join('m / ')+'m 제외':'까지 직선 '+format(near.m)+' · 게임용 축소 산책로'));
    if(mapped&&mapped.place.id!==closest.place.id){
     const select=document.createElement('select');select.setAttribute('aria-label','산책 목적지');
     select.append(new Option(mapped.place.name+' · 지도 경로','map'),new Option(closest.place.name+' · 게임 산책로','short'));
     select.value=near===mapped?'map':'short';
     select.onchange=()=>{near=select.value==='map'?mapped:closest;menu();};
     text.append(select);
    }
    if(/지하/.test(s.name)){
     button('엘리베이터로 올라가기',()=>go(false));
     button('계단으로 올라가기',()=>go(true));
    }else button(near.place.name+'까지 걷기',()=>go(false));
    button('주차 정산 · 출차',pay);
   }
   function go(stairs){
    const link=near===mapped?route:null;
    busy(link?'지도 경로를 따라 자동 걷기 · 게임용 배속':'게임용 산책로를 따라 걷습니다.');
    const caption=view.querySelector('small');
    if(link)caption.textContent='© OpenStreetMap 기여자 · 북쪽 ↑';
    trip.go(stairs,near.place.name,()=>{
     if(!box.open)return;
     walk(near.place,()=>{
      if(!box.open)return;
      busy('주차한 곳으로 돌아갑니다.');
      trip.back(()=>{caption.textContent='게임용 구획 · 실제 빈자리와 다름';menu();});
     });
    },link,driver.roads);
   }
   function pay(){
    const {minutes,fee}=bill();
    busy('게임 '+minutes+'분 · '+fee.toLocaleString('ko-KR')+'원 · 실제 결제 없음');
    const rule=document.createElement('small');
    rule.textContent='1초 = 게임 1분 · 처음 10분 무료 · 이후 10분당 100원';
    text.append(document.createElement('br'),rule);
    button('가상 정산 후 출차',()=>{
     busy('가상 정산 완료 · 차에 탑승 후 출차합니다.');
     trip.exit(()=>{leave();box.close();notice('출차 완료 · 주행을 계속하세요.');});
    });
    button('돌아가기',menu);
   }
   menu();
  }
  box.onclose=()=>{stop?.();box.remove();};document.body.append(box);box.showModal();
  if(!window.WebGL2RenderingContext){skip.click();return;}
  const check=snapshot&&Date.now()-snapshot.checked<60000?Promise.resolve():live();
  view.querySelector('output').textContent='빈자리 확인 중';
  Promise.all([import('./auto-park.js?v=street6'),check,loadLinks()]).then(([{parkScene},,all])=>{
   route=all[s.id];
   if(route)near=mapped={place:sights.find(p=>p.id===route.id),m:route.m};
   if(!box.open||view.hidden)return;
   const next=visited.size<4&&alternative(s,snapshot,visited);
   if(next){
    visited.add(s.id);visited.add(next.id);box.close();
    notice(s.name+' 만차 → '+next.name+' 자동 안내');launch(next);return;
   }
   if(snapshot&&Date.now()-snapshot.checked<120000&&snapshot.available[s.portalId]?.[0]===0)
    view.querySelector('small').textContent='실제 만차 · 게임에서만 주차';
   if(!box.open||view.hidden)return;
   text.textContent='인근 도로에서 게임용 주차장으로 이동했어요.';stop=parkScene(view,s,ready,tripFloor);skip.hidden=false;
  }).catch(()=>skip.click());
 }
 return {open,arrival};
}
