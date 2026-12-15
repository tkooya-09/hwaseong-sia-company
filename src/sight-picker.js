import {facilities} from './facilities.js?v=school196';
import {guide,visits,tasting} from './town-guide.js?v=school196';
import {parkingPicker} from './parking.js?v=foot41';
import {lots} from './parking-data.js?v=street6';
import {civic} from './civic-places.js?v=school196';
import {westernDistricts} from './western-drive.js';
import {PLACES} from './twin-data.js';
import {nearStart} from './office-start.js';
import {openView} from './sight-view.js?v=visit60';
import {driveSights as sights,visit,visited} from './sights.js?v=atlas27';

export function sightPicker({driver,select,destinations,district}){
 const dialog=document.createElement('dialog');
 dialog.id='sights';dialog.setAttribute('aria-labelledby','sight-title');
 dialog.innerHTML=`<div class="sight-head"><div><strong id="sight-title">화성 여행</strong><span id="stamp-count"></span></div><button aria-label="관광지 닫기">닫기</button></div>
 <button type="button" id="orgToggle" aria-expanded="false" style="width:100%;margin:0 0 7px;padding:11px 5px;background:#1c475d;color:white;border-radius:12px">초·중·고 · 대학 · 도서관 · 공공기관 ›</button>
 <section id="orgPanel" hidden>
 <input id="orgQuery" type="search" aria-label="기관 이름 검색" placeholder="학교·기관 검색 (예: 다올초, 동탄중)" style="width:100%;padding:12px;font-size:16px;border-radius:12px;border:1px solid #a9bebc;background:white;color:#143e39">
 <div id="orgTypes" style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:8px 0"></div>
 <p id="orgCount" aria-live="polite"></p><div class="sight-list" id="orgRows"></div>
 </section><section id="travelPanel">
 <button type="button" id="walkAll29" style="width:100%;margin-bottom:7px;background:#164955;color:white;font-size:14px;padding:12px;border-radius:14px">코리요 화성 산책 · 29개 읍면동 ›</button>
 <button type="button" id="parking-open">Ⓟ 공영주차장 · 가까운 곳 찾기 ›</button>
 <button type="button" id="jebu-drive" style="display:block;width:100%;background:#116655;color:white;text-align:center;padding:13px;border-radius:12px;font-weight:700;margin:8px 0"></button>
 <select id="civic-drive" aria-label="공공기관 선택 후 자동 출발" style="margin-bottom:6px;width:100%;min-height:44px;border:1px solid #89aea6;border-radius:12px;padding:8px;color:#16443d;background:#f3faf7;font-size:16px"><option value="">시청 · 4개 구청 · 29개 읍면동</option></select>
 <select id="area-drive" aria-label="화성시 전 지역 목적지 선택 후 자동 출발" style="margin-bottom:8px;width:100%;min-height:44px;border:1px solid #89aea6;border-radius:12px;padding:8px;color:#16443d;background:#f3faf7;font-size:16px"><option value="">읍면동 · 해안 지역 바로 출발</option></select>
 <div class="sight-tabs"></div><p>관광지에 도착하면 자동 하차 후 야외 한 바퀴와 가상 전시관 관람을 마치고 차로 돌아옵니다. 읍면동에서 지역 명소와 화성 특산물을 찾아보세요.</p><p><label><input id="wide-map" type="checkbox"> 광역 코스는 전체 지도로 보기</label></p>
 <div class="sight-list"></div><a target="_blank" rel="noopener" href="https://www.hscity.go.kr/www/intro/trstMap.jsp">화성시 공식 여행 안내 ↗</a></section>`;
 document.body.append(dialog);
 const open=document.createElement('button');open.type='button';open.id='sight-open';open.textContent='관광지 · 주차장 · 공공기관 ›';select.before(open);
 const list=dialog.querySelector('#travelPanel .sight-list'),tabs=dialog.querySelector('.sight-tabs');
 const local=new Map();
 const group=document.createElement('optgroup');group.label='화성 관광지';
 for(const s of sights){
  const i=destinations.length;destinations.push([s.name,s.point]);
  group.append(new Option(s.name,i));local.set(i,s);
 }
 select.insertBefore(group,select.options[1]||null);select.value='';
 const areas=new Map(),area=dialog.querySelector('#area-drive');
 const offices=dialog.querySelector('#civic-drive');
 const groups=new Map();
 for(const gu of ['시청 · 주요 시설','만세구','효행구','병점구','동탄구']){
  const group=document.createElement('optgroup');group.label=gu;
  groups.set(gu,group);offices.append(group);
 }
 for(const place of civic){
  const i=destinations.length;areas.set(i,place);destinations.push([place.name,place.dropoff??place.point]);
  select.append(new Option(place.name,i));const group=groups.get(place.gu??'시청 · 주요 시설');
  const option=new Option(place.name,i);
  if(place.name.endsWith('구청'))group.prepend(option);else group.append(option);
 }
 offices.onchange=()=>{const place=areas.get(+offices.value);offices.value='';launch(place);};
 const regions=new Map();
 for(const gu of [...groups.keys()].slice(1)){
  const group=document.createElement('optgroup');group.label=gu;
  regions.set(gu,group);area.append(group);
 }
 for(const district of westernDistricts)for(const [id,name] of district.places){
  const region=regions.get(district.name);
  const existing=[...areas].find(([,s])=>s.id===id);
  if(existing){region.append(new Option(existing[1].name,existing[0]));continue;}
  const point=PLACES.find(p=>p.id===id).center,i=destinations.length;
  areas.set(i,{id,name,point});destinations.push([name,point]);
  const option=new Option(name,i);option.hidden=true;select.append(option);
  region.append(new Option(name,i));
 }
 // The other town centres use the same arrival scenes as the office list.
 for(const [i,s] of areas){
  if(!s.gu||!s.name.endsWith(' 행정복지센터'))continue;
  const name=s.name.split(' ')[0],group=regions.get(s.gu);
  if(![...group.children].some(o=>o.textContent.split(' ')[0]===name))group.append(new Option(s.name,i));
 }
 area.onchange=()=>{const place=areas.get(+area.value);area.value='';launch(place);};
 for(const spot of [...visits,...facilities]){
  const i=destinations.length;areas.set(i,spot);destinations.push([spot.name,spot.point]);select.append(new Option(spot.name,i));
 }
 const parking=parkingPicker(driver,launch,(s,returned)=>openView(s,launch,true,false,returned));
 dialog.querySelector('#walkAll29').onclick=()=>openView({id:'cityhall',name:'코리요 화성 산책',streetTour:true},launch);
 dialog.querySelector('#parking-open').onclick=parking.open;
 for(const lot of lots){
  const i=destinations.length;areas.set(i,lot);destinations.push([lot.name,lot.point]);
  const option=new Option('Ⓟ '+lot.name,i);option.hidden=true;select.append(option);
 }
 function launch(s){
  if(!s)return;
  s=[...local.values(),...areas.values()].find(place=>place.id===s.id);if(!s)return;
  if(dialog.open)dialog.close();
  select.value=String([...local,...areas].find(([,place])=>place===s)[0]);
  select.dispatchEvent(new Event('change'));
  if(document.body.classList.contains('mapOn'))document.getElementById('pocketMap').click();
 }
 function wide(i){
  if(areas.has(i))return 'ride';
  const s=local.get(i);
  if(!s||(!driver.roads?.regional&&s.district===district))return false;
  fromOffice=s.id==='jebu'&&atOffice();
  if(!dialog.querySelector('#wide-map').checked)return 'ride';
  const [lon,lat]=driver.point;
  location.assign('./twin.html?'+new URLSearchParams({sight:s.id,lon:lon.toFixed(6),lat:lat.toFixed(6),zoom:16}));
  return true;
 }
 const org=dialog.querySelector('#orgPanel'),toggle=dialog.querySelector('#orgToggle'),input=dialog.querySelector('#orgQuery');
 const orgRows=dialog.querySelector('#orgRows'),types=dialog.querySelector('#orgTypes');
 let category='전체';
 const clean=v=>v.replace(/\s/g,'').replace('경찰서','경찰').replace('소방서','소방');
 function showInstitutions(){
  const term=clean(input.value);
  const matches=facilities.filter(s=>(category==='전체'||s.kind===category)&&(clean(s.name).includes(term)||s.kind.includes(term)));
  for(const b of types.children)b.setAttribute('aria-pressed',String(b.textContent===category));
  dialog.querySelector('#orgCount').textContent=matches.length?matches.length+'곳 · 인근 도로까지 주행 · 게임용 외관':'검색 결과가 없어요. 다른 이름으로 찾아보세요.';
  orgRows.replaceChildren();
  let offset=0;
  function more(){
  const slice=matches.slice(offset,offset+36);offset+=slice.length;
  for(const s of slice){
   const row=document.createElement('div'),go=document.createElement('button'),view=document.createElement('button');
   row.className='sight-row';go.dataset.spot=s.id;
   go.innerHTML='<div><small>'+s.kind+'</small><b>'+s.name+'</b></div><em>출발 ›</em>';
   go.onclick=()=>launch(s);view.className='view-3d';view.textContent='3D 보기';
   view.setAttribute('aria-label',s.name+' 3D 보기');view.onclick=()=>openView(s,launch);
   row.append(go,view);orgRows.append(row);
  }
  if(offset<matches.length){
   const next=document.createElement('button');next.textContent='더 보기 · '+offset+' / '+matches.length;
   next.onclick=()=>{next.remove();more();};orgRows.append(next);
  }
  }
  more();
 }
 for(const value of ['전체','초등학교','중학교','고등학교','대학','도서관','경찰','소방','공공기관']){
  const b=document.createElement('button');b.textContent=value;b.style.cssText='flex:1;padding:5px;font-size:13px;white-space:nowrap';
  b.onclick=()=>{category=value;input.value='';showInstitutions();dialog.scrollTop=0;};types.append(b);
 }
 input.oninput=()=>{showInstitutions();};
 toggle.onclick=()=>{
  org.hidden=!org.hidden;dialog.querySelector('#travelPanel').hidden=!org.hidden;
  toggle.setAttribute('aria-expanded',String(!org.hidden));dialog.scrollTop=0;
  toggle.textContent=org.hidden?'초·중·고 · 대학 · 도서관 · 공공기관 ›':'‹ 관광지 · 읍면동 · 주차장으로 돌아가기';
  if(!org.hidden){category='전체';input.value='';showInstitutions();}
 };
 const detailed=new Set('yeoul central garden royal lake wetland dangseong pinebeach botong fossil'.split(' '));
 let type='전체';
 const icons={공원:'🌳',바다:'🌊',역사:'🏯',자연:'🌿'};
 const express=dialog.querySelector('#jebu-drive');
 const atOffice=()=>district==='dongtan'&&nearStart(driver.point);
 let fromOffice=false;
 express.onclick=()=>{
  dialog.querySelector('#wide-map').checked=false;
  launch(sights.find(s=>s.id==='jebu'));
 };
 function render(){
  express.textContent=atOffice()?'동탄구청 → 제부도 · 바로 출발 ›':'현재 위치에서 제부도까지 · 계속 주행 ›';
  dialog.querySelector('#stamp-count').textContent='방문 '+sights.filter(visited).length+' / '+sights.length;
  for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.textContent===type));
  list.replaceChildren();
  if(type==='읍면동'){
   for(const gu of ['만세구','효행구','병점구','동탄구']){
    const h=document.createElement('h3');h.textContent=gu;h.style.margin='10px 2px';list.append(h);
    for(const {office,town,spot} of guide.filter(g=>g.office.gu===gu)){
     const row=document.createElement('div'),go=document.createElement('button'),preview=document.createElement('button');
     row.className='sight-row';go.dataset.spot=spot.id;
     go.innerHTML='<div><small>'+town+' · 가볼 곳</small><b>'+spot.name+'</b><small>화성의 맛 · '+tasting(town)+'</small></div><em>출발 ›</em>';
     go.onclick=()=>launch(spot);
     preview.className='view-3d';preview.textContent='산책';preview.setAttribute('aria-label',spot.name+' 산책');
     preview.onclick=()=>openView(spot,launch,true);
     row.append(go,preview);list.append(row);
    }
   }
   return;
  }
  for(const s of sights.filter(s=>type==='전체'||type===s.type)){
   const b=document.createElement('button'),near=s.district===district;
   b.dataset.spot=s.id;
   b.innerHTML='<div><b>'+icons[s.type]+' '+s.name+(visited(s)?' ✓':'')+'</b><small>'+(near&&!driver.roads?.regional?'3D 도로':'광역 주행')+' · '+s.description+'</small></div><em>출발 ›</em>';
   b.setAttribute('aria-label',s.name+' 출발');
   b.onclick=()=>launch(s);
   const row=document.createElement('div'),preview=document.createElement('button');
   row.className='sight-row';preview.className='view-3d';preview.textContent=detailed.has(s.id)?'3D 탐방':'3D 보기';
   preview.setAttribute('aria-label',s.name+' 3D 보기');preview.onclick=()=>openView(s,launch);
   row.append(b,preview);list.append(row);
  }
 }
 for(const label of ['전체','읍면동','공원','바다','자연','역사']){
  const b=document.createElement('button');b.textContent=label;b.onclick=()=>{type=label;render();dialog.scrollTop=0;};tabs.append(b);
 }
 dialog.querySelector('button').onclick=()=>dialog.close();
 open.onclick=()=>{if(!org.hidden)toggle.click();render();dialog.showModal();dialog.scrollTop=0;};
 const quick=document.createElement('button');quick.id='sight-quick';quick.textContent='관광지 · 기관';quick.onclick=()=>open.click();document.body.append(quick);
 const query=new URLSearchParams(location.search);
 if(query.get('travel')==='1')open.click();
 const preset=[...sights,...areas.values()].find(s=>s.id===query.get('go'));
 if(preset)queueMicrotask(()=>launch(preset));
 const hud=document.createElement('button');hud.id='sight-hud';hud.hidden=true;document.body.append(hud);
 let arrived=null;
 hud.onclick=()=>{if(driver.loadingTrip||driver.destinationDrive)document.getElementById('trip-stop').click();else if(arrived?.parking)parking.arrival(arrived,show,leaveGarage);else if(arrived&&sights.some(s=>s.id===arrived.id))guidedVisit(arrived);else if(arrived)openView(arrived,launch,!detailed.has(arrived.id),detailed.has(arrived.id));else open.click();};
 function guidedVisit(s){
  openView(s,launch,false,true,null,()=>{
   if(arrived===s){
    driver.lakeLook=driver.beachLook=false
    show(s.name+' 관람 완료 · 다시 관람 ›')
   }
  });
 }
 function leaveGarage(){arrived=null;hud.hidden=true;}
 function show(text){hud.textContent=text;hud.hidden=false;}
 return {local,wide,parkingAt:i=>areas.get(i)?.parking?areas.get(i):null,loading(){show('광역 도로 준비 중 · 취소');},failed(){show("연결된 길이 없습니다 · 다시 선택");},progress(i,m){
  const s=local.get(i)||areas.get(i);
  if(s)show((s.id==='jebu'&&fromOffice?'동탄구청 → 제부도':s.name)+'  ·  '+(m>=1000?(m/1000).toFixed(1)+' km':Math.ceil(m)+' m')+'   ■ 중지');
 },clear(){arrived=null;hud.hidden=true;},arrive(i){

  const s=local.get(i)||areas.get(i);if(!s)return;
  driver.lakeLook=s.id==='lake';driver.beachLook=s.id==='jebu';arrived=s;
  if(s.parking){parking.arrival(s,show,leaveGarage);return;}
  show(s.name+' 도착'+(local.has(i)&&visit(s)?' ✓':'')+(detailed.has(s.id)?' · 지형·건축 탐방 ›':' · 내려서 걷기 ›'));
  if(sights.some(place=>place.id===s.id))guidedVisit(s);else openView(s,launch,false,true);
 }};
}
