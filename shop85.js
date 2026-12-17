// Published 2022 benchmarks. Each entry is a commercial area, not a town total.
// GMR annual report, Hwaseong tables. Count, sales per store in KRW 10,000.
export const areas=[
 ['남양시장',278,5299],['발안시장',184,3930],['마도면주민센터',106,4743],
 ['롯데시네마병점',658,5745],['메가박스동탄',150,5602],['능동상가',157,6688]
]
// Destination shares on the Yeongtong-ro study segment, weekday 08:00–09:00.
export const shares={'반월동':25.2,'진안동':5.2,'동탄2동':4.9,'병점1동':1.6}
const offers=[['동네 마트',110,.24,64],['점심 식당',85,.43,55],['작은 카페',60,.56,37]]
const fmt=n=>n.toLocaleString('ko-KR')
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v))
export function parseStats(text,towns){
 const [head,...lines]=text.trim().split(/\r?\n/)
 if(head!=='읍면동,기준연도,시각,교통량,점포수,점포당매출만원'||!lines.length||lines.length>towns.length)throw Error('열 이름과 행 수를 확인하세요.')
 const result={}
 for(const [i,line] of lines.entries()){
  const [town,...fields]=line.split(',').map(s=>s.trim())
  const [year,hour,flow,n,sales]=fields.map(Number)
  if(!towns.includes(town)||result[town]||fields.length!==5||fields.some(x=>!/^\d{1,8}$/.test(x))||year<1900||year>new Date().getFullYear()||hour>23||!n||!sales)throw Error((i+2)+'행의 지역 중복 또는 수치를 확인하세요.')
  result[town]={year,hour,flow,n,sales}
 }
 return result
}
export function factors(t,hour,data){
 const row=data?.[t]
 if(row&&row.hour===hour){
  const values=Object.values(data).filter(r=>r.hour===hour&&r.year===row.year)
  const mean=values.reduce((v,r)=>v+r.flow,0)/values.length
  return mean?clamp(1+.12*(row.flow/mean-1),.85,1.15):1
 }
 return hour===8?1+(shares[t]||0)/200:1
}
export function quote(s,h,order,citizens){
 const t=h.members[0].t,custom=s.stats85?.[t],ref=areas[order.ref]
 const sales=custom?.sales??ref[2],n=custom?.n??ref[1]
 const [name,fee,margin,rent]=offers[order.kind]
 let total=0,count=0
 for(const p of citizens){
  if((order.kind===1?p.work:p.t)!==t)continue
  total+=p.spend81[[1,0,2][order.kind]];count++
 }
 const demand=clamp(total/Math.max(1,count)/[68,16,3][order.kind],.55,1.5)
 const rivals=Object.values(s.shops85||{}).filter(q=>q.t===t&&q.kind===order.kind).length
 const revenue=Math.round(sales/12*demand*[.78,.49,.28][order.kind]*[1,1.18][order.promo]/(1+n/2500+rivals*.04))
 const expense=Math.round(revenue*(1-margin))+rent+order.promo*15
 return {name,fee,revenue,expense,profit:revenue-expense}
}
export function settleShops(s,books,citizens){
 const shops=s.shops85??={},pending=s.pending85??={}
 const payouts=s.payout85={}
 const changes=[]
 for(const id of new Set([...Object.keys(shops),...Object.keys(pending)])){
  const old=shops[id],order=pending[id]||old,h=books.get(+id)
  if(!h||order.stop){changes.push([id,null]);continue}
  const q=quote(s,h,order,citizens),cost=old?0:q.fee
  if(!old&&h.end<cost){payouts[id]={rejected:true,net:0};continue}
  const net=q.profit-cost
  payouts[id]={...q,cost,net}
  changes.push([id,{...order,t:h.members[0].t,months:(old?.months||0)+1,balance:(old?.balance||0)+net}])
 }
 for(const [id,next] of changes)if(next)shops[id]=next;else delete shops[id]
 s.pending85={}
}
export function business({$,s,books,citizens,towns,select,save,p}){
 const box=$('shop85'),id=p.family,h=books.get(id),t=p.t
 const current=s.shops85?.[id],queued=s.pending85?.[id],paid=s.payout85?.[id]
 const draft=queued&&!queued.stop?queued:current
 const owner=h.members.find(m=>m.job>=2)||h.members.find(m=>m.job===1)
 const disabled=s.m>=12||s.cash<0
 box.innerHTML='<small>시민 창업 · 모의 운영 · 만 원</small><h2>'+t+' 시민 '+(owner.i+1)+'의 가게</h2><div id="account85"></div><div id="setup85"><label>업종<select id="kind85"></select></label><label>참고 상권<select id="ref85"></select></label><label><input id="ad85" type="checkbox"> 동네 광고 월 15만 원</label><div id="quote85"></div><button id="open85"></button> <button id="stop85">폐업 예약</button></div><div id="mine85"></div>'
 const out=$('account85')
 out.textContent=(current?offers[current.kind][0]+' · '+current.months+'개월 운영 · 누적 손익 '+fmt(current.balance)+'만 원':'현재 영업 중인 가게가 없습니다.')+(paid?.rejected?' 개업 자금이 부족해 예약이 취소됐습니다.':paid?' 이번 달 매출 '+fmt(paid.revenue)+' · 운영비 '+fmt(paid.expense)+' · 개업비 '+paid.cost+' · 가계 반영 '+fmt(paid.net):'')
 const kind=$('kind85'),ref=$('ref85'),ad=$('ad85'),open=$('open85'),stop=$('stop85')
 offers.forEach(([name],i)=>kind.add(new Option(name,i)))
 areas.forEach(([name,n],i)=>ref.add(new Option(name+' · '+n+'곳',i)))
 kind.value=draft?.kind??2;ref.value=draft?.ref??(t.startsWith('동탄')?4:0);ad.checked=!!draft?.promo
 const local=s.stats85?.[t]
 kind.disabled=!!current||!!queued;ref.disabled=!!current||!!queued||!!local;ad.disabled=!!queued
 $('setup85').hidden=disabled
 stop.hidden=!current||!!queued
 const value=()=>({kind:+kind.value,ref:+ref.value,promo:+ad.checked})
 function refresh(){
  const q=quote(s,h,value(),citizens),cost=current?0:q.fee
  $('quote85').textContent=(local?local.year+'년 입력 자료':areas[+ref.value][0]+' 2022년')+' · 점포당 매출 '+fmt(local?.sales??areas[+ref.value][2])+'만 원 기준. 이번 달 수요로 계산한 월 매출 '+fmt(q.revenue)+' · 운영비 '+fmt(q.expense)+' · 개업비 '+cost+' · 예상 손익 '+fmt(q.profit-cost)+'만 원'
  open.textContent=queued?(queued.stop?'폐업':current?'운영 변경':'개업')+' 예약 취소':current?'운영 변경 예약':h.end<cost?'생활비 잔액 부족':'개업 예약'
  open.disabled=!queued&&!current&&h.end<cost
 }
 kind.onchange=ref.onchange=ad.onchange=refresh;refresh()
 function queue(q){
  s.pending85??={}
  if(queued)delete s.pending85[id];else s.pending85[id]=q
  save();business({$,s,books,citizens,towns,select,save,p})
 }
 open.onclick=()=>queue(value());stop.onclick=()=>queue({stop:true})
 const mine=$('mine85')
 for(const key of new Set([...Object.keys(s.shops85||{}),...Object.keys(s.pending85||{})])){
  const home=books.get(+key);if(!home)continue
  const b=document.createElement('button');b.textContent=home.members[0].t+' · '+key+'가구'+(s.pending85?.[key]?' 예약':' 영업')
  b.onclick=()=>select(home.members[0]);mine.append(b)
 }
}
