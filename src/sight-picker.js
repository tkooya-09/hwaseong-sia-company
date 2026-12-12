import {openView} from './sight-view.js';
import {sights,visit,visited} from './sights.js';

export function sightPicker({driver,select,destinations,district}){
 const dialog=document.createElement('dialog');
 dialog.id='sights';dialog.setAttribute('aria-labelledby','sight-title');
 dialog.innerHTML=`<div class="sight-head"><div><strong id="sight-title">화성 여행</strong><span id="stamp-count"></span></div><button aria-label="관광지 닫기">닫기</button></div>
 <div class="sight-tabs"></div><p>이름을 누르면 인근 도로까지 주행합니다. 3D 보기는 이동 없이 풍경을 둘러볼 수 있어요.</p>
 <div class="sight-list"></div><a target="_blank" rel="noopener" href="https://www.hscity.go.kr/www/intro/trstMap.jsp">화성시 공식 여행 안내 ↗</a>`;
 document.body.append(dialog);
 const open=document.createElement('button');open.type='button';open.id='sight-open';open.textContent='화성 관광지  12곳  ›';select.before(open);
 const list=dialog.querySelector('.sight-list'),tabs=dialog.querySelector('.sight-tabs');
 const local=new Map();
 for(const s of sights.filter(s=>s.district===district)){
  let i=destinations.findIndex(d=>d[0]===s.name);
  if(i<0){i=destinations.length;destinations.push([s.name,s.point]);select.add(new Option(s.name,i));}
  local.set(i,s);
 }
 let type='전체';
 const icons={공원:'🌳',바다:'🌊',역사:'🏯',자연:'🌿'};
 function render(){
  dialog.querySelector('#stamp-count').textContent='방문 '+sights.filter(visited).length+' / '+sights.length;
  for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.textContent===type));
  list.replaceChildren();
  for(const s of sights.filter(s=>type==='전체'||type===s.type)){
   const b=document.createElement('button'),near=s.district===district;
   b.dataset.spot=s.id;
   b.innerHTML='<span aria-hidden="true">'+icons[s.type]+'</span><div><b>'+s.name+(visited(s)?' ✓':'')+'</b><small>'+s.description+'</small></div><em>'+(near?'3D 주행':'광역 주행')+' ›</em>';
   b.onclick=()=>{
    dialog.close();
    if(near){
     select.value=String(destinations.findIndex(d=>d[0]===s.name));
     select.dispatchEvent(new Event('change'));
     if(driver.destinationDrive&&document.body.classList.contains('mapOn'))document.getElementById('pocketMap').click();
    }else{
     const [lon,lat]=driver.point;
     location.assign('./twin.html?'+new URLSearchParams({sight:s.id,lon:lon.toFixed(6),lat:lat.toFixed(6),zoom:16}));
    }
   };
   const row=document.createElement('div'),preview=document.createElement('button');
   row.className='sight-row';preview.className='view-3d';preview.textContent='3D 보기';
   preview.setAttribute('aria-label',s.name+' 3D 보기');preview.onclick=()=>openView(s);
   row.append(b,preview);list.append(row);
  }
 }
 for(const label of ['전체','공원','바다','자연','역사']){
  const b=document.createElement('button');b.textContent=label;b.onclick=()=>{type=label;render();};tabs.append(b);
 }
 dialog.querySelector('button').onclick=()=>dialog.close();
 open.onclick=()=>{render();dialog.showModal();dialog.scrollTop=0;};
 if(new URLSearchParams(location.search).get('travel')==='1')open.click();
 const hud=document.createElement('button');hud.id='sight-hud';hud.hidden=true;document.body.append(hud);
 let arrived=null;
 hud.onclick=()=>{if(driver.destinationDrive)document.getElementById('trip-stop').click();else if(arrived)openView(arrived);else open.click();};
 function show(text){hud.textContent=text;hud.hidden=false;}
 return {local,progress(i,m){
  const s=local.get(i);
  if(s)show(s.name+'  ·  '+(m>=1000?(m/1000).toFixed(1)+' km':Math.ceil(m)+' m')+'   ■ 중지');
 },clear(){arrived=null;hud.hidden=true;},arrive(i){
  const s=local.get(i);if(!s)return;
  arrived=s;show(s.name+' 도착'+(visit(s)?' ✓':'')+' · 3D 보기 ›');
 }};
}
