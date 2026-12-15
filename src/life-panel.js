import {dailyCycle} from './life-cycle.js'
const fmt=n=>n.toLocaleString('ko-KR')
const pad=n=>String(n).padStart(2,'0')
const ageNames=['0–5','6–14','15–19','20–29','30–39','40–49','50–59','60–64','65+']
const transport=['승용차','버스','전철·지하철','기차','도보','기타 수단']
export function lifePanel(el,setHour){
 const bars=Array.from({length:24},(_,i)=>'<i></i>').join('')
 el.innerHTML=`<section class="pulse">
 <div class="pulseHead"><b></b><strong></strong></div>
 <div class="hist" aria-hidden="true">${bars}</div>
 <div class="axis"><span>00</span><span>06</span><span>12</span><span>18</span><span>23시</span></div>
 <input type="range" min="0" max="23" step="1" aria-label="활동 시각">
 <div class="note">평일 모의 활동지수 · 이 지역 하루 평균 100</div>
 <div class="facts"></div>
 <details><summary>연령 구성과 통근·통학 수단</summary><div class="breakdown"></div></details>
 </section>`
 const slider=el.querySelector('input')
 slider.oninput=()=>setHour(+slider.value)
 let prev
 return (town,h,pop)=>{
  const c=dailyCycle(town),r=c.hours[h]
  if(prev!==town){
   prev=town
   const pct=(n,d)=>100*n/d
   const rows=(labels,values)=>labels.map((l,i)=>`<div class="slice"><span>${l}</span><div><i style="width:${values[i]}%"></i></div><b>${values[i].toFixed(1)}%</b></div>`).join('')
   el.querySelector('.facts').innerHTML=`<span>거주인구 · 2026.11<b>${fmt(pop)}명</b></span><span>사업체 종사자 · 2024<b>${fmt(c.jobs)}명</b></span>`
   el.querySelector('.breakdown').innerHTML=`<h4>내국인 ${fmt(c.total)}명 · 만 나이</h4>${rows(ageNames,c.ages.map(v=>pct(v,c.total)))}
    <h4>2025 사회조사 · ${c.region}권역</h4>${rows(transport,[...c.share,100-c.share.reduce((a,b)=>a+b)])}
    <div class="note">교통수단은 권역별 응답 비율입니다. 기타 수단에는 택시·자전거·승합차 등이 포함됩니다.</div>`
   const max=Math.max(...c.hours.map(x=>x.index))
   el.querySelectorAll('.hist i').forEach((bar,i)=>bar.style.height=Math.max(2,100*c.hours[i].index/max)+'%')
  }
  el.querySelectorAll('.hist i').forEach((bar,i)=>bar.classList.toggle('picked',i===h))
  el.querySelector('.pulseHead b').textContent=town+' · '+pad(h)+'시'
  el.querySelector('.pulseHead strong').textContent='지수 '+r.index
  slider.value=h
  slider.setAttribute('aria-valuetext',h+'시, 활동지수 '+r.index)
 }
}
