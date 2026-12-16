// All amounts are fictional game units of 10,000 KRW. No loan or external service.
const housing83=(()=>{
 const index=t=>towns.indexOf(t)
 const basePrice=t=>[18000,24000,28000,39000][gu(t)]+(index(t)*379%4500)
 const price=(t,m)=>Math.round(basePrice(t)*(1+.016*Math.sin(m*.86+index(t))+.004*m+.005*(s.built||[]).filter(b=>b[0]===t).length))
 const fund=(id,t)=>Math.round(basePrice(t)*(.8+((id*127)%41)/100))
 function account(id,h){
  const t=h.members[0].t
  const a=s.assets83?.[id]||{reserve:fund(id,t),cost:0}
  return {...a,t,value:price(t,s.m),total:a.reserve+h.end+(a.cost?price(t,s.m):0)}
 }
 function settle(){
  const month=s.m
  s.put83={};s.assets83??={};s.deals83??=[];s.history83??=[]
  const record={month,buy:0,sell:0,income:0,cost:0,saving:0,volume:0,rejected:0}
  for(const [id,h] of books80){
   const a=account(id,h),v=a.value
   record.income+=h.income;record.cost+=h.income-h.net;record.saving+=h.net
   // Transfer only this month's surplus. Repainting and reloading never repeat it.
   if(s.vault83?.[id]){
    const deposit=Math.floor(Math.max(0,Math.min(h.end,h.net*.5)))
    if(deposit){
     h.end-=deposit;s.put83[id]=deposit;a.reserve+=deposit
     s.assets83[id]={reserve:a.reserve,cost:a.cost}
    }
   }
   const order=s.orders83?.[id],manual=!!s.manual83?.[id]
   const pick=((Math.imul(id,2654435761)^(month*82937))>>>0)%1000
   const action=order||(manual?null:a.cost?pick<45?'sell':null:pick<32&&h.net>0?'buy':null)
   if(!action)continue
   const buying=action==='buy'
   if(buying?!!a.cost||a.reserve+Math.min(0,h.end)<v:!a.cost){
    if(order)record.rejected++
    continue
   }
   s.assets83[id]={reserve:a.reserve+(buying?-v:v),cost:buying?v:0}
   s.deals83.push([month,id,a.t,action,v,buying?0:v-a.cost])
   record[action]++;record.volume+=v
  }
  s.orders83={}
  s.history83.push(record)
 }
 function display(p,h){
  const id=p.family,a=account(id,h),priceNext=price(a.t,s.m+1)
  const box=$('wallet83'),order=s.orders83?.[id],manual=s.manual83?.[id]
  const done=s.m>=12||s.cash<0,owned=!!a.cost
  const gap=Math.max(0,priceNext-a.reserve-Math.min(0,h.end))
  const vault=!!s.vault83?.[id]
  const name=owned?'매도':'매수'
  const deals=(s.deals83||[]).filter(x=>x[1]===id)
  box.innerHTML='<div class=line><b>가구 '+id+' · '+(owned?'자가':'무주택')+'</b><small>모의 거래 · 만 원</small></div>'+
    '<div class=line>주택 전용 자금<b>'+fmt(a.reserve)+'</b></div>'+
    '<div class=line>'+a.t+' 기준 주택가<b>'+fmt(a.value)+'</b></div>'+
    (owned?'<div class=line>매입가 / 평가 차익<b>'+fmt(a.cost)+' / '+fmt(a.value-a.cost)+'</b></div>':'')+
    '<div class=line>순자산 합계<b>'+fmt(a.total)+'</b></div>'+
    '<small>생활비 잔액 + 주택 전용 자금 + 보유 주택 평가액</small>'+
    deals.map(([m,,,act,v,g])=>'<small>'+m+'월 '+(act==='buy'?'매수':'매도')+' '+fmt(v)+(act==='sell'?' · 실현 차익 '+fmt(g):'')+'</small>').join('')+
    (done?'<small>결산이 끝났습니다.</small>':'<small>'+(s.m+1)+'월 예상가 '+fmt(priceNext)+(gap&&!owned?' · 매수 여력 '+fmt(gap)+' 부족':'')+'</small><div class="line"><button id="trade83" '+(!order&&gap&&!owned?'disabled':'')+'>'+(order?name+' 예약 취소':name+' 예약')+'</button><button id="manual83">'+(manual?'직접 관리 중':'자동 거래 중')+'</button></div>')+
    (done?'':'<button type=button id="vault83" aria-pressed="'+vault+'">주택 적립 '+(vault?'켜짐 · 해제':'시작')+'</button><small>다음 결산부터 매월 흑자의 절반을 생활비 잔액 한도에서 옮깁니다. 적립만으로 순자산은 변하지 않습니다.</small>')+
    '<details><summary>주택 거래 규칙</summary>거주 읍면동 안에서 가구당 한 채를 가상 시장과 거래합니다. 초기 전용 자금은 가상 기준가의 80~120%이며 생활비와 분리됩니다. 적자 잔액만큼 매수 여력이 줄어듭니다. 대출과 거래 비용은 없습니다. 다음 결산 때 준공된 시설과 월별 변동을 반영해 거래합니다. 매수 자금이 부족하면 취소됩니다. 예약하면 이 가구는 직접 관리로 바뀝니다. 거래 금액은 시 예산에 들어가지 않습니다.</details>'
  if(done)return
  $('vault83').onclick=()=>{
   s.vault83??={}
   if(vault)delete s.vault83[id];else s.vault83[id]=true
   save();display(p,h)
  }
  $('trade83').onclick=()=>{
   s.orders83??={};s.manual83??={};s.manual83[id]=true
   if(order)delete s.orders83[id];else s.orders83[id]=owned?'sell':'buy'
   save();display(p,h)
  }
  $('manual83').onclick=()=>{
   s.manual83??={}
   if(manual){delete s.manual83[id];if(s.orders83)delete s.orders83[id]}
   else s.manual83[id]=true
   save();display(p,h)
  }
 }
 function summary(){
  const history=s.history83||[],last=history.at(-1)
  const net=sum(rows.map(x=>x.saving)),income=sum(rows.map(x=>x.income))
  const tx=s.deals83||[]
  $('market83').innerHTML='<h2>화성 가계와 주택</h2><small>가상 '+fmt(books80.size)+'가구 · '+(s.m?s.m+'월 결산':'1월 전망')+' · 단위 만 원</small>'+
  '<div class="stats">'+[['소득',income],['소비·고정비',income-net],['순저축',net]].map(([k,v])=>'<div><small>'+k+'</small><b>'+fmt(v)+'</b></div>').join('')+'</div>'+
  (last?'<p>이번 달 매수 '+last.buy+'건 · 매도 '+last.sell+'건 · 거래액 '+fmt(last.volume)+'만 원'+(last.rejected?' · 잔액 등 조건 미충족 '+last.rejected+'건':'')+'</p>':'<p>첫 결산부터 가구별 주택 거래를 기록합니다.</p>')+
  '<small>아래 가구를 선택하면 생활비 내역과 거래 예약을 확인할 수 있습니다.</small><div class=line><button id="find83">매수 가능 가구</button><button id="owner83">보유 가구</button></div>'+
  '<details><summary>월별 순저축과 주택 거래</summary><table><tr><th>월</th><th>순저축</th><th>매수</th><th>매도</th></tr>'+history.map(r=>'<tr><td>'+r.month+'</td><td>'+fmt(r.saving)+'</td><td>'+r.buy+'</td><td>'+r.sell+'</td></tr>').join('')+'</table><small>최근 거래 5건</small>'+tx.slice(-5).reverse().map(([m,id,t,k,v])=>'<div>'+m+'월 · '+t+' '+id+'가구 '+(k==='buy'?'매수':'매도')+' '+fmt(v)+'</div>').join('')+'</details>'
  for(const flag of [false,true]){
   const b=$(flag?'owner83':'find83')
   const match=Array.from(books80).find(([id,h])=>{
    const a=account(id,h)
    return flag?!!a.cost:!a.cost&&a.reserve+Math.min(h.end,0)>=price(a.t,s.m+1)
   })
   b.disabled=!match||(!flag&&(s.m>=12||s.cash<0))
   b.onclick=()=>{
    const p=match[1].members[0]
    choose(p.d);$('town').value=p.t;who=citizens.filter(q=>q.t===p.t).indexOf(p)
    person();window.refresh81?.();$('wallet83').scrollIntoView({block:'center'})
   }
  }
 }
 return {settle,display,summary,account}
})()

// One timetable for the citizen panel and map. Minutes on a fictional weekday.
function schedule83(h,id){
 let latest=0
 for(const p of h.members){
  const worker=p.job>=2
  const delta=Math.round((p.taste-.5)*(worker?100:48))
  const shift=p.job===2?(p.i%3-1)*50:p.job===4?35:0
  const start=[475,565,465,490,510,480][p.job]+delta+shift
  const back=[960,845,1035,1080,1095,1060][p.job]+delta+shift
  const travel=worker?[24,37,32,17][p.mode83]+(p.work===p.t?0:12):14+p.i%9
  const lunch=Math.min(back-49,690+(p.i*73%92))
  p.day83={start,back,travel,lunch}
  latest=Math.max(latest,back+travel)
 }
 const evening=Math.max(1100+(id*67)%163,latest+10)
 for(const p of h.members)p.day83.evening=evening
}
const stamp83=m=>[Math.floor(m/60),m%60].map(n=>String(n).padStart(2,'0')).join(':')
