import {simulate,regions,sectors} from './sectors.js'
const $=s=>document.getElementById(s),fmt=n=>n.toLocaleString('ko-KR')
const place=$('sectorArea'),interest=$('sectorRate'),cards=$('sectorRows')
for(const [id,label] of regions)place.add(new Option(label,id))
const defaults=[3,2,4,5]
cards.innerHTML=sectors.map(([sector,title,group,unit,capacity,cost,how],i)=>`
 <article class="sector">
 <small>${sector}　·　${group} <b id="base${i}"></b></small>
 <h3>${title}</h3>
 <p>${how}</p>
 <label>추가 편성　<output id="value${i}"></output>
 <input type="range" min="0" max="20" step="1" value="${defaults[i]}" id="qty${i}" aria-label="${title} 추가 ${unit}"></label>
 <small>월 1${unit}당 ${cost}만 원으로 가정</small>
 <div class="sectorResult" id="result${i}"></div>
 </article>`).join('')
let report=[],saved
const read=()=>sectors.map((_,i)=>Number($('qty'+i).value))
function update(){
 const rate=Number(interest.value)
 report=simulate(place.value,rate,read())
 const cost=report.reduce((n,r)=>n+r.expense,0)
 $('rateVal').textContent=rate+'%'
 $('costVal').textContent=fmt(cost)+'만 원'
 $('compareText').textContent=saved?'기준안 대비 월 추가 비용 차이 '+(cost>saved.cost?'+':'')+fmt(cost-saved.cost)+'만 원':'슬라이더를 조정하고 기준안을 저장해 비교하세요.'
 report.forEach((r,i)=>{
  $('base'+i).textContent=fmt(r.target)+'명'
  $('value'+i).textContent=r.extra+r.unit+' · '+fmt(r.expense)+'만 원'
  const pct=n=>r.need?100*n/r.need:0
  const gap=saved?r.after-saved.rows[i].after:0
  $('result'+i).innerHTML=`<strong>${fmt(r.before)} → ${fmt(r.after)}명</strong> 지원 가능
   <div class="track"><i style="width:${pct(r.before)}%"></i><i style="width:${pct(r.delta)}%"></i></div>
   예상 수요 ${fmt(r.need)}명 · 미충족 ${fmt(r.left)}명
   <small>${saved?'기준안 대비 '+(gap>0?'+':'')+fmt(gap)+'명':'기본 대비 +'+fmt(r.delta)+'명'}</small>`
 })
}
$('sectorSave').onclick=()=>{saved={rows:report,cost:report.reduce((n,r)=>n+r.expense,0)};update()}
$('sectorReset').onclick=()=>{saved=null;interest.value=5;defaults.forEach((n,i)=>$('qty'+i).value=n);update()}
place.oninput=interest.oninput=()=>{saved=null;update()}
cards.oninput=update
$('sectorCsv').onclick=()=>{
 const rows=[['모의 지역','희망률(%)','분야','사업','대상 기준','기준 인원','예상 수요','기본 지원','추가 단위','변경 후 지원','미충족','월 추가 비용(만원)','비교 기준안 지원','기준안 비용(만원)'],...report.map((r,i)=>[place.selectedOptions[0].text,interest.value,r.sector,r.title,r.group,r.target,r.need,r.before,r.extra,r.after,r.left,r.expense,saved?.rows[i].after??'',saved?.rows[i].expense??''])]
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
 a.download='단무지_4분야_모의실험.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
update()
