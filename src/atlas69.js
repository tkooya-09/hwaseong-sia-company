import {towns,plans,weekday,labels} from './households69.js?v=yard74'
const $=id=>document.getElementById(id),fmt=n=>n.toLocaleString('ko-KR')
const gu=$('gu'),town=$('town'),time=$('time'),canvas=$('map'),ctx=canvas.getContext('2d')
const days=towns.map((_,i)=>weekday(i)),all=towns.map((_,i)=>i)
let selected,indices,sites,series,timer,border
const xy=(x,z)=>[35+(x+52400)*.0166,218+z*.0166]
const dots=towns.map(t=>xy(t.x,t.z))
function map(h){
 ctx.clearRect(0,0,1080,600)
 if(border){
  ctx.fillStyle='#d7e9df';ctx.strokeStyle='#9ec6ba';ctx.lineWidth=2
  ctx.fill(border,'evenodd');ctx.stroke(border)
 }
 dots.forEach(([x,y],k)=>{
  const ratio=days[k].rows[h][8]/towns[k].hh
  ctx.beginPath();ctx.arc(x,y,6+Math.sqrt(towns[k].hh)*.05,0,7)
  ctx.fillStyle=indices.includes(k)?'hsl(166 65% '+(75-ratio*64)+'%)':'#a0b4b0'
  ctx.fill();ctx.lineWidth=indices.length===1&&indices[0]===k?6:2
  ctx.strokeStyle=ctx.lineWidth===6?'#db6a24':'white';ctx.stroke()
 })
}
let model
function estate(){
 $('estate').hidden=!selected
 if(!selected)return
 const s=selected
 $('title').textContent=s.name
 $('address').textContent=s.address
 $('spec').textContent=s.blocks+'개 동 · 최고 '+s.floors+'층 · '+fmt(s.units)+'세대 · 지하주차장 '+(s.garage?'있음':'없음')
 $('accuracy').textContent=['좌표 미확인 · 모형만 제공','도로명주소 일치 · 인근 도로에서 출발','단지명 기반 위치 후보 · 정확한 주소와 다를 수 있음','도로명 기반 추정','도로명·건물번호 좌표 · 인근 도로에서 출발'][s.source]
 $('go').hidden=!s.source
 $('go').textContent=s.x2!=null?'1단지 산책 ↗':'인근에서 산책 시작 ↗'
 $('go2').hidden=s.x2==null
 $('views').querySelector('[data-spot=ramp]').hidden=!s.garage
 for(const b of $('views').children)b.setAttribute('aria-pressed',b.dataset.spot==='all')
 $('lights').textContent='단지 모형 준비 중…'
 import('./estate-view71.js?v=yard74').then(({preview})=>{
  if(s!==selected)return
  model??=preview($('scene'))
  model.build(s)
  render()
 }).catch(()=>{$('accuracy').textContent+=' · 이 기기에서 3D 표시를 불러오지 못했습니다.'})
}
$('plus').onclick=()=>model?.scale(1.25)
$('minus').onclick=()=>model?.scale(.8)
$('close').onclick=()=>{selected=null;refresh();list();$('search').scrollIntoView({block:'center'})}
function transport(r){
 $('trafficPlace').textContent=$('area').textContent+' · 교통과 상권'
 $('period').textContent=$('clock').textContent+' 기준 · 30분 모의실험'
 const rate=r[10]/Math.max(1,r[12])
 if(selected){
  const h=+time.value,percent=model?.update(rate,h,r[8],selected.count)
  if(percent!=null)$('lights').textContent=$('clock').textContent+' · 모의 창문 점등률 '+percent+'%'
  for(const b of $('times').children)b.setAttribute('aria-pressed',+b.dataset.slot===h)
  const phase=h>=36||h<12?3:h<20?0:h<34?1:2
  const dest='./dongtan.html?travel=1&models=on&walk=1&hour='+Math.floor(h/2)+'&time='+phase+'&home71='+selected.k+'-'+plans[selected.k].sites.indexOf(selected.site)
  $('explore75').href='./home.html?site='+selected.k+'-'+plans[selected.k].sites.indexOf(selected.site)+'&slot='+h
  $('go').href=dest;$('go2').href=dest+'-2'
 }
 $('parking').innerHTML='<strong>주차 수요 '+(rate*100).toFixed(1)+'%</strong> · '+(r[10]>r[12]?fmt(r[10]-r[12])+'면 부족':fmt(r[12]-r[10])+'면 여유')+
 '<meter value="'+Math.min(1,rate)+'" min="0" max="1" high=".90" optimum=".5"></meter><p>주거지 '+fmt(r[10])+'대 / 추정 '+fmt(r[12])+'면</p><p>'+(selected?'모의 배정':'등록 승용차')+' '+fmt(r[9])+'대 · 주행 중 '+fmt(r[11])+'대</p>'
 $('totalSales').textContent='30분 모의 매출 '+fmt(r[16])+'원'
 const colors=['#00846b','#b56429','#4565ab']
 $('sales').innerHTML=colors.map((c,i)=>'<div style="background:'+c+';width:'+100*r[13+i]/(r[16]||1)+'%"></div>').join('')
 $('sectors').innerHTML=colors.map((c,i)=>'<div class="line"><b style="border-color:'+c+'">'+labels[13+i]+'</b>'+fmt(r[13+i])+'원</div>').join('')
}
canvas.onclick=e=>{
 const rect=canvas.getBoundingClientRect(),x=e.offsetX*1080/rect.width,y=e.offsetY*600/rect.height
 const d=dots.map(([a,b])=>Math.hypot(a-x,b-y)),k=d.indexOf(Math.min(...d))
 if(d[k]>45)return
 gu.value=towns[k].gu;options();town.value=k;change()
}
function render(){
 const h=+time.value,r=series[h]
 $('clock').textContent=String(h>>1).padStart(2,'0')+(h%2?':30':':00')
 time.setAttribute('aria-valuetext',$('clock').textContent)
 $('away').textContent=fmt(r[8])+' / '+fmt(selected?.count??sum(t=>t.hh))+'세대 외출 중'
 $('stats').innerHTML=labels.slice(0,7).map((l,j)=>'<div><small>'+l+'</small><strong>'+fmt(r[j])+'명</strong></div>').join('')+'<div><small>누적 지출</small><strong>'+fmt(Math.round(r[7]/1000))+'천 원</strong></div>'
 transport(r)
 map(h)
 if(selected?.source){
  if(selected.x2!=null){ctx.beginPath();ctx.arc(...xy(selected.x2,selected.z2),13,0,7);ctx.fillStyle='#ed6919';ctx.fill()}
  const [x,y]=xy(selected.x,selected.z)
  ctx.beginPath();ctx.arc(x,y,16,0,7);ctx.fillStyle='#ed6919';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.stroke()
 }
}
function sum(fn){return indices.reduce((s,i)=>s+fn(towns[i],i),0)}
function refresh(){
 $('area').textContent=selected?.name??$('place').textContent
 series=selected?weekday(selected.k,selected.site).rows:Array.from({length:48},(_,h)=>labels.map((_,j)=>sum((t,i)=>days[i].rows[h][j])))
 estate();render()
}
const norm=s=>s.toLowerCase().replace(/\s/g,'')
function list(){
 const q=norm($('search').value),box=$('list')
 const found=sites.filter(s=>norm(s.name+s.address+towns[s.k].name).includes(q))
 $('matches').textContent=found.length?'검색 결과 '+found.length+'개':'해당 단지가 없습니다.'
 box.replaceChildren()
 for(const s of found){
  const b=document.createElement('button'),a=document.createElement('small'),c=document.createElement('small')
  b.textContent=s.name+' · '+fmt(s.units)+'세대'
  a.textContent=s.address
  c.textContent='3D 보기 · '+s.blocks+'개 동 · 최고 '+s.floors+'층 · '+['좌표 미확인','주소 일치','단지명 후보','도로 추정','주소 조회'][s.source]
  b.append(a,c);b.setAttribute('aria-pressed',selected===s)
  b.onclick=()=>{selected=s;refresh();list();$('estate').scrollIntoView({block:'start'})};box.append(b)
 }
}
function change(){
 selected=null;$('search').value=''
 indices=town.value!==''?[+town.value]:all.filter(i=>!gu.value||towns[i].gu===gu.value)
 const local=indices.length===1,t=towns[indices[0]]
 $('place').textContent=local?t.name:gu.value||'화성시 전체'
 $('one').href='https://dokdokinfo.kr/statsbyregionspecific/'+(local?t.code:'4159000000')+'/'
 $('facts').textContent=fmt(sum(t=>t.hh))+'세대'
 $('pop').textContent='주민등록 '+fmt(sum(t=>t.pop))+'명 · 1인 세대 '+(100*sum(t=>t.sizes[0])/sum(t=>t.hh)).toFixed(1)+'%'
 $('basis').textContent=local?'1인은 통계, 2인 이상은 추정':'주민등록 통계 · 단위 세대'
 const bins=t.sizes.map((_,j)=>sum(t=>t.sizes[j]))
 $('bars').innerHTML=bins.map((n,j)=>'<div><span>'+(j===9?'10인 이상':j+1+'인')+'</span><i style="width:'+100*n/Math.max(...bins)+'%"></i>'+fmt(n)+'</div>').join('')
 sites=indices.flatMap(k=>plans[k].sites.slice(0,-1).map(site=>({...site,k,site})))
 $('housing').textContent=sites.length+'개 단지 · '+fmt(sites.reduce((s,a)=>s+a.units,0))+'세대 규모 / 기타 주거지 가상 배정 '+fmt(sum((_,k)=>plans[k].other))+'세대'
 refresh();list()
}
function options(){
 town.replaceChildren(new Option('읍면동 전체',''))
 towns.forEach((t,i)=>{if(!gu.value||t.gu===gu.value)town.add(new Option(t.name,i))})
}
for(const g of new Set(towns.map(t=>t.gu)))gu.add(new Option(g,g))
gu.onchange=()=>{options();change()};town.onchange=change
$('reset').onclick=()=>{selected=null;$('search').value='';refresh();list()}
$('search').oninput=()=>{selected=null;refresh();list()}
time.oninput=render
$('play').onclick=()=>{
 if(timer){clearInterval(timer);timer=null;$('play').textContent='▶ 하루 재생';return}
 $('play').textContent='Ⅱ 일시 정지';timer=setInterval(()=>{time.value=(+time.value+1)%48;render()},650)
}
for(const b of $('views').children)b.onclick=()=>{
 if(!model)return
 model.look(b.dataset.spot)
 for(const a of $('views').children)a.setAttribute('aria-pressed',a===b)
}
for(const b of $('times').children)b.onclick=()=>{
 if(timer)$('play').click()
 time.value=b.dataset.slot;render()
}
options();change()
const query=new URLSearchParams(location.search)
if(/^\d+-\d+(-2)?$/.test(query.get('site'))){
 const [k,i]=query.get('site').split('-').map(Number)
 if(plans[k]?.sites[i]?.units){
  gu.value=towns[k].gu;options();town.value=k;change()
  if(query.has('slot'))time.value=query.get('slot')
  selected=sites[i];refresh();list();$('estate').scrollIntoView()
 }
}
fetch('./data/hwaseong-boundary.geojson').then(r=>r.json()).then(({geometry})=>{
 border=new Path2D()
 for(const ring of geometry.coordinates){
  ring.forEach(([lon,lat],i)=>border[i?'lineTo':'moveTo'](...xy((lon-127.097)*88600,(37.2-lat)*111195)))
  border.closePath()
 }
 render()
}).catch(()=>canvas.title='경계 자료를 불러오지 못해 생활권 중심점만 표시합니다.')
