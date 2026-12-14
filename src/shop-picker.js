import {selector,hours,times} from './daily.js'
import {shops} from './shop-map.js?v=life1'
export function shopPicker(records,position,day,workers){
 const dialog=document.createElement('dialog')
 dialog.id='market'
 dialog.innerHTML='<div class="shopHead"><strong>상점 산책</strong><button id="marketMode">100종 체험</button><button id="marketClose">주행으로</button></div><section><div class="daybar"></div><input type="search" aria-label="상호 또는 주소" placeholder="상호 · 주소 · 업종 검색"><p>2025년 6월 건물 기준 · 영업시간과 시민의 집·직장 배정은 가상입니다. 업종은 상호로 추정하며 입구·실내·시민은 가상으로 재구성했습니다.</p><small></small><div class="shopRows"></div></section>'
 document.body.append(dialog)
 const btn=document.createElement('button')
 btn.id='nearStores';btn.textContent='상점 산책';document.body.append(btn)
 const input=dialog.querySelector('input'),list=dialog.querySelector('.shopRows'),body=dialog.querySelector('section')
 const bar=dialog.querySelector('.daybar'),picker=selector(day)
 bar.append(picker);workers.mount(bar)
 let phase=-1
 function refresh(){
  if(!dialog.open||frame||phase===day.phase())return
  phase=day.phase()
  picker.options[0].text='자동 · '+times[phase]
  render()
 }
 day.listen(refresh)
 setInterval(refresh,500)
 const close=dialog.querySelector('#marketClose')
 const mode=dialog.querySelector('#marketMode')
 const demos=shops.map((name,id)=>({r:{name,id,address:'가상 매장'}}))
 let ordered=[],frame,gallery=false
 mode.onclick=()=>{
  gallery=!gallery
  mode.textContent=gallery?'주변 상점':'100종 체험'
  input.value='';render()
 }
 let direct=false
 function back(){
  if(direct){
   direct=false;dialog.close();frame?.remove();frame=null;body.hidden=false;dialog.classList.remove('visiting');close.textContent='주행으로';return
  }
  if(!frame){dialog.close();return}
  frame.remove();frame=null;body.hidden=false;dialog.classList.remove('visiting');close.textContent='주행으로'
 }
 close.onclick=back
 dialog.oncancel=e=>{if(frame){e.preventDefault();back()}}
 dialog.onclose=()=>{if(frame)back()}
 function visit(r){
  frame=document.createElement('iframe');frame.title='상점 산책'
  const url='./shop.html?v=46&'+new URLSearchParams(r.row===undefined?{type:r.id}:{district:r.region,row:r.row})
  const skyParams=new URL(url,location.href)
  if(direct){
   skyParams.searchParams.set('walk','1')
   skyParams.searchParams.set('time',r.dayVisit?'1':day.mode)
   if(r.row===undefined){
    skyParams.searchParams.set('type',String(r.id>=0?r.id:65))
    skyParams.searchParams.set('shopName',r.name.slice(0,80))
   }
  }
  skyParams.searchParams.set('season',document.querySelector('#skyChoices select[aria-label="계절"]')?.value||'0')
  const current=document.querySelector('#weather')?.value||'auto'
  skyParams.searchParams.set('weather',current==='auto'?document.body.dataset.skyWeather||'clear':current)
  frame.src=skyParams.href
  body.hidden=true;dialog.classList.add('visiting');close.textContent=direct?'거리로':'목록으로';dialog.append(frame)
  frame.onload=()=>frame.focus()
 }
 window.addEventListener('message',e=>{
  if(e.origin!==location.origin||!frame||e.source!==frame.contentWindow)return
  if(e.data==='endVisit')back()
  if(['auto','0','1','2','3'].includes(e.data?.siaTime))day.set(e.data.siaTime)
 })
 const norm=s=>s.replace(/\s/g,'').toLowerCase()
 function render(){
  body.scrollTop=0
  const source=gallery?demos:ordered
  const term=norm(input.value),matches=term?source.filter(({r})=>norm(r.name+r.address+(shops[r.id]||'')).includes(term)):source
  list.replaceChildren()
  dialog.querySelector('small').textContent=(gallery?'업종별 가상 매장 · ':'거리순 · ')+matches.length.toLocaleString('ko')+'곳'
  let index=0
  function more(){
   for(const {r,d} of matches.slice(index,index+24)){
    const el=document.createElement('button'),note=document.createElement('small')
    el.textContent=r.name
    const h=hours(r.id,day.phase())
    note.textContent=(h.open?'영업 중':'영업 종료')+' '+h.label+' · '+(gallery?'가상 매장 · 내부 둘러보기':(shops[r.id]||'일반 매장')+' · '+r.address+' · '+(d>=1000?(d/1000).toFixed(1)+' km':Math.round(d)+' m'))
    el.append(note);el.onclick=()=>visit(r);list.append(el)
   }
   index+=24
   if(index<matches.length){
    const next=document.createElement('button');next.textContent='더 보기';next.onclick=()=>{next.remove();more()};list.append(next)
   }
  }
  more()
 }
 input.oninput=render
 btn.onclick=()=>{
  const [x,z]=position()
  ordered=records.map(r=>({r,d:Math.hypot(r.x-x,r.z-z)})).sort((a,b)=>a.d-b.d)
  input.value='';phase=day.phase();render();dialog.showModal();close.focus()
 }
 return r=>{
  if(dialog.open)return
  direct=true;dialog.showModal();visit(r)
 }
}
