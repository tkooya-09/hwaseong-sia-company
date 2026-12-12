import {parkingPicker} from './parking.js?v=street6';
import {lots} from './parking-data.js?v=street6';
import {civic} from './civic-places.js';
import {westernDistricts} from './western-drive.js';
import {PLACES} from './twin-data.js';
import {nearStart} from './office-start.js';
import {openView} from './sight-view.js?v=street6';
import {sights,visit,visited} from './sights.js?v=walk3';

export function sightPicker({driver,select,destinations,district}){
 const dialog=document.createElement('dialog');
 dialog.id='sights';dialog.setAttribute('aria-labelledby','sight-title');
 dialog.innerHTML=`<div class="sight-head"><div><strong id="sight-title">화성 여행</strong><span id="stamp-count"></span></div><button aria-label="관광지 닫기">닫기</button></div>
 <button type="button" id="parking-open">Ⓟ 공영주차장 · 가까운 곳 찾기 ›</button>
 <button type="button" id="jebu-drive" style="display:block;width:100%;background:#116655;color:white;text-align:center;padding:13px;border-radius:12px;font-weight:700;margin:8px 0"></button>
 <select id="civic-drive" aria-label="공공기관 선택 후 자동 출발" style="margin-bottom:6px;width:100%;min-height:44px;border:1px solid #89aea6;border-radius:12px;padding:8px;color:#16443d;background:#f3faf7;font-size:16px"><option value="">시청 · AI혁신센터 · 동탄1~9동</option></select>
 <select id="area-drive" aria-label="효행구·만세구 목적지 선택 후 자동 출발" style="margin-bottom:8px;width:100%;min-height:44px;border:1px solid #89aea6;border-radius:12px;padding:8px;color:#16443d;background:#f3faf7;font-size:16px"><option value="">효행구·만세구 선택 후 바로 출발</option></select>
 <div class="sight-tabs"></div><p>출발을 누르면 현재 위치에서 관광지 인근까지 자동으로 달려요. 공공기관이나 지역을 선택하면 차량 시점으로 이어서 달려요.</p><p><label><input id="wide-map" type="checkbox"> 광역 코스는 전체 지도로 보기</label></p>
 <div class="sight-list"></div><a target="_blank" rel="noopener" href="https://www.hscity.go.kr/www/intro/trstMap.jsp">화성시 공식 여행 안내 ↗</a>`;
 document.body.append(dialog);
 const open=document.createElement('button');open.type='button';open.id='sight-open';open.textContent='관광지 · 주차장 · 공공기관 ›';select.before(open);
 const list=dialog.querySelector('.sight-list'),tabs=dialog.querySelector('.sight-tabs');
 const local=new Map();
 const group=document.createElement('optgroup');group.label='화성 관광지';
 for(const s of sights){
  const i=destinations.length;destinations.push([s.name,s.point]);
  group.append(new Option(s.name,i));local.set(i,s);
 }
 select.insertBefore(group,select.options[1]||null);select.value='';
 const areas=new Map(),area=dialog.querySelector('#area-drive');
 const offices=dialog.querySelector('#civic-drive');
 for(const place of civic){
  const i=destinations.length;areas.set(i,place);destinations.push([place.name,place.point]);
  select.append(new Option(place.name,i));offices.append(new Option(place.name,i));
 }
 offices.onchange=()=>{const place=areas.get(+offices.value);offices.value='';launch(place);};
 for(const [id,name] of westernDistricts.flatMap(d=>d.places)){
  const existing=[...areas].find(([,s])=>s.id===id);
  if(existing){area.append(new Option(existing[1].name,existing[0]));continue;}
  const point=PLACES.find(p=>p.id===id).center,i=destinations.length;
  areas.set(i,{id,name,point});destinations.push([name,point]);
  const option=new Option(name,i);option.hidden=true;select.append(option);
  area.append(new Option(name,i));
 }
 area.onchange=()=>{const place=areas.get(+area.value);area.value='';launch(place);};
 const parking=parkingPicker(driver,launch,(s,returned)=>openView(s,launch,true,false,returned));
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
  for(const s of sights.filter(s=>type==='전체'||type===s.type)){
   const b=document.createElement('button'),near=s.district===district;
   b.dataset.spot=s.id;
   b.innerHTML='<div><b>'+icons[s.type]+' '+s.name+(visited(s)?' ✓':'')+'</b><small>'+(near&&!driver.roads?.regional?'3D 도로':'광역 주행')+' · '+s.description+'</small></div><em>출발 ›</em>';
   b.setAttribute('aria-label',s.name+' 출발');
   b.onclick=()=>launch(s);
   const row=document.createElement('div'),preview=document.createElement('button');
   row.className='sight-row';preview.className='view-3d';preview.textContent='3D 보기';
   preview.setAttribute('aria-label',s.name+' 3D 보기');preview.onclick=()=>openView(s,launch);
   row.append(b,preview);list.append(row);
  }
 }
 for(const label of ['전체','공원','바다','자연','역사']){
  const b=document.createElement('button');b.textContent=label;b.onclick=()=>{type=label;render();};tabs.append(b);
 }
 dialog.querySelector('button').onclick=()=>dialog.close();
 open.onclick=()=>{render();dialog.showModal();dialog.scrollTop=0;};
 const quick=document.createElement('button');quick.id='sight-quick';quick.textContent='관광지 · P';quick.onclick=()=>open.click();document.body.append(quick);
 const query=new URLSearchParams(location.search);
 if(query.get('travel')==='1')open.click();
 const preset=[...sights,...areas.values()].find(s=>s.id===query.get('go'));
 if(preset)queueMicrotask(()=>launch(preset));
 const hud=document.createElement('button');hud.id='sight-hud';hud.hidden=true;document.body.append(hud);
 let arrived=null;
 hud.onclick=()=>{if(driver.loadingTrip||driver.destinationDrive)document.getElementById('trip-stop').click();else if(arrived?.parking)parking.arrival(arrived,show,leaveGarage);else if(arrived)openView(arrived,launch,true);else open.click();};
 function leaveGarage(){arrived=null;hud.hidden=true;}
 function show(text){hud.textContent=text;hud.hidden=false;}
 return {local,wide,parkingAt:i=>areas.get(i)?.parking?areas.get(i):null,loading(){show('광역 도로 준비 중 · 취소');},failed(){show("연결된 길이 없습니다 · 다시 선택");},progress(i,m){
  const s=local.get(i)||areas.get(i);
  if(s)show((s.id==='jebu'&&fromOffice?'동탄구청 → 제부도':s.name)+'  ·  '+(m>=1000?(m/1000).toFixed(1)+' km':Math.ceil(m)+' m')+'   ■ 중지');
 },clear(){arrived=null;hud.hidden=true;},arrive(i){

  const s=local.get(i)||areas.get(i);if(!s)return;
  driver.lakeLook=s.id==='lake';driver.beachLook=s.id==='jebu';arrived=s;
  if(s.parking){parking.arrival(s,show,leaveGarage);return;}
  show(s.name+' 도착'+(local.has(i)&&visit(s)?' ✓':'')+' · 내려서 걷기 ›');
  openView(s,launch,false,true);
 }};
}
