import {stops} from './roam.js?v=visit60'

// Drive and walk in the same world. Only an explicit start selection reloads the scene.
export function outings({driver,walking,setTour,notice,selected}){
 const $=id=>document.getElementById(id)
 const menu=$('outing-open'),dialog=document.createElement('dialog'),badge=document.createElement('button')
 dialog.id='outing-panel'
 dialog.innerHTML=`<form method="dialog"><button aria-label="닫기">닫기 ×</button></form>
 <h2>화성시 주행 + 산책</h2>
 <p>약 300m마다 차를 세우고 코리요가 약 80m를 걸어 나갔다가 같은 길로 돌아와요. 다리와 터널에서는 하차를 미룹니다.</p>
 <button id="outing-here">현재 위치에서 시작</button>
 <label for="outing-start">출발지 또는 관광지 선택</label><select id="outing-start"></select>
 <button id="outing-visit" style="background:#116450" hidden>여기서 운전해 가서 자동 관람</button>
 <button id="outing-go">선택한 곳에서 새로 시작</button>
 <small>출발지를 바꾸면 해당 장소 인근 도로에서 다시 시작합니다. 게임용 도로를 활용한 모의 산책입니다.</small>`
 badge.id='outing-status';badge.hidden=true;badge.title='주행과 산책 종료'
 document.body.append(dialog,badge)
 for(const [index,name] of ['읍·면·동 행정복지센터','관광지'].entries()){
  const group=document.createElement('optgroup');group.label=name
  for(const place of stops.filter(s=>index===0?s.gu:!s.gu))group.append(new Option(place.name,place.id))
  $('outing-start').append(group)
 }
 if(selected)$('outing-start').value=selected.id
 const visit=$('outing-visit'),start=$('outing-start')
 function chosen(){return stops.find(s=>s.id===start.value&&!s.gu)}
 function refreshVisit(){
  const place=chosen()
  visit.hidden=!place
  if(place)visit.textContent=place.name+'까지 운전 후 자동 관람'
 }
 start.onchange=refreshVisit;refreshVisit()
 visit.onclick=()=>{
  const place=chosen()
  if(!place)return
  const option=[...document.querySelectorAll('#destination optgroup[label="화성 관광지"] option')].find(o=>o.textContent===place.name)
  if(!option){notice('관광지 목록을 다시 열어 주세요.');dialog.close();return}
  dialog.close();cancel()
  const wide=$('wide-map')
  if(wide)wide.checked=false
  $('destination').value=option.value
  $('destination').dispatchEvent(new Event('change'))
 }
 function closeMenu(){if(document.body.classList.contains('toolsOn'))$('pocketTools')?.click()}
 menu.onclick=()=>{closeMenu();dialog.showModal()}
 $('outing-go').onclick=()=>{
  const url=new URL(location.href),query=new URLSearchParams()
  for(const k of ['models','marking','paving'])if(url.searchParams.has(k))query.set(k,url.searchParams.get(k))
  query.set('outing',$('outing-start').value);query.set('v','visit60')
  url.search=query;location.assign(url.href)
 }
 let on=false,count=0,walked=0,begin=0,next=0,update=0
 function cancel(){
  on=false;badge.hidden=true
  document.body.classList.remove('outing-on')
 }
 function startHere(){
  if(driver.loadingTrip||driver.destinationDrive)$('trip-stop').click()
  if(!driver.touring)setTour(true)
  if(!driver.touring)return
  on=true;count=walked=update=0;begin=driver.distance;next=begin+300
  badge.hidden=false;document.body.classList.add('outing-on')
 }
 $('outing-here').onclick=()=>{dialog.close();startHere()}
 function totals(){
  const metres=Math.max(0,driver.distance-begin)
  const fmt=m=>m<1000?Math.round(m)+'m':(m/1000).toFixed(2)+'km'
  return '주행 '+fmt(metres)+' · 산책 '+count+'회 '+fmt(walked)
 }
 badge.onclick=()=>{cancel();setTour(false);driver.halt();notice(totals()+' 완료')}
 function resume(metres){
  if(!on)return
  count++;walked+=metres;next=driver.distance+300;update=0
  setTour(true)
  if(!driver.touring)cancel()
 }
 function frame(t){
  if(!on||walking.state)return
  if(!driver.touring){cancel();return}
  if(t>=update){
   update=t+300
   badge.textContent=totals()+' ｜ '+(driver.position.edge.level?'하차 대기':Math.max(0,Math.ceil(next-driver.distance))+'m 후 하차')+' ×'
   badge.dataset.returns=String(count)
   badge.setAttribute('aria-label','주행과 산책 종료 · 주행 '+Math.floor(driver.distance-begin)+'m · 산책 '+Math.round(walked)+'m')
  }
  if(next-driver.distance>.03||driver.position.edge.level||document.querySelector('dialog[open]')||document.body.matches('.toolsOn,.mapOn,.kakao-drive,.skyLook'))return
  if(!walking.disembark(true))cancel()
 }
 if(selected)startHere()
 function gap(){
  if(!on||!driver.touring||walking.state)return Infinity
  if(driver.position.edge.level){next=Math.max(next,driver.distance+40);return Infinity}
  return Math.max(0,next-driver.distance)
 }
 return {frame,resume,cancel,gap}
}
