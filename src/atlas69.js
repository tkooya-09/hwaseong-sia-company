import {towns,plans,weekday,labels} from './households69.js'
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
 map(h)
}
function sum(fn){return indices.reduce((s,i)=>s+fn(towns[i],i),0)}
function refresh(){
 $('area').textContent=selected?.name??$('place').textContent
 series=selected?weekday(selected.k,selected.site).rows:Array.from({length:48},(_,h)=>labels.map((_,j)=>sum((t,i)=>days[i].rows[h][j])))
 render()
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
  c.textContent='가상 배정 '+fmt(s.count)+'세대 · '+(s.x!=null?'지도 위치 후보':'읍면동 기준')
  b.append(a,c);b.setAttribute('aria-pressed',selected===s)
  b.onclick=()=>{selected=s;refresh();list();$('area').scrollIntoView({block:'center'})};box.append(b)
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
options();change()
fetch('./data/hwaseong-boundary.geojson').then(r=>r.json()).then(({geometry})=>{
 border=new Path2D()
 for(const ring of geometry.coordinates){
  ring.forEach(([lon,lat],i)=>border[i?'lineTo':'moveTo'](...xy((lon-127.097)*88600,(37.2-lat)*111195)))
  border.closePath()
 }
 render()
}).catch(()=>canvas.title='경계 자료를 불러오지 못해 생활권 중심점만 표시합니다.')
