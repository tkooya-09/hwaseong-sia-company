import {stats,towns,districtIndex,districtNames,population} from './civic-towns.js'
import {forecast,run,best} from './civic-model.js?v=desk2'
import {families,simulateMonth,projectBudget,plans,fresh} from './city-engine.js'

const sum=(items,f)=>items.reduce((n,r)=>n+f(r),0)
export const monthOf=s=>Math.min(12,s.m+1)
export function scenario(input){
 const state={...fresh(),built:[],orders:[]}
 if(!input||!Array.isArray(input.pol)||input.pol.length!==4||!input.pol.every(row=>Array.isArray(row)&&row.length===4&&row.every(k=>Number.isInteger(k)&&k>=0&&k<=3))||!Number.isInteger(input.m)||input.m<0||input.m>12||!Number.isFinite(input.cash))return state
 state.m=input.m;state.cash=input.cash
 state.pol=input.pol.map(row=>row.slice())
 state.open80=Object.fromEntries(Object.entries(input.open80||{}).filter(([k,n])=>/^\d+$/.test(k)&&Number.isFinite(n)))
 for(const k of ['orders','built','pending']){
  state[k]=Array.isArray(input[k])?input[k].filter(pair=>Array.isArray(pair)&&pair.length===2&&(k==='pending'?[0,1,2,3].includes(pair[0]):towns.includes(pair[0]))&&[0,1,2,3].includes(pair[1])).map(p=>p.slice()):[]
 }
 return state
}
export function projection(saved){
 const people=population(),homes=families(people),s=scenario(saved)
 const month=monthOf(s)
 const current=simulateMonth(s,s.m||1,people,homes)
 const next=scenario(s)
 if(s.m>0&&s.m<12)next.open80=Object.fromEntries([...current.books].map(([id,h])=>[id,h.end]))
 if(s.m<12){
  for(const [g,i] of s.pending)next.pol[g][i]++
  next.built.push(...s.orders)
 }
 const project=(state)=>{
  const {rows}=simulateMonth(state,month,people,homes)
  return {rows,...projectBudget(state,rows)}
 }
 const base=project(next)
 function test(g,i){
  const change=scenario(next)
  const cost=plans[i][1]
  const reason=s.m>=12?'12월 결산 완료':s.pending.length+s.orders.length>=2?'이번 달 예약 한도 도달':s.pending.some(([d,j])=>d===g&&j===i)?'이미 예약한 사업':next.pol[g][i]>=3?'3단계 완료':s.cash<cost?'예산 부족':''
  if(reason)return {reason}
  change.pol[g][i]++;change.cash-=cost
  return project(change)
 }
 return {month,base,test,current:current.rows,state:s}
}

// Dynamic programming over towns, keeping at least four staff in each office.
// Minimize unprocessed tickets, then the combined hourly queue, then extra staff.
export function dispatch(month,demand,extra,group=-1){
 const offices=towns.filter(t=>group===-1||districtIndex(t)===group).map(town=>{
  const volume=forecast(stats[town],month,demand)
  const before=run(volume,[2,1,1])
  const choices=Array.from({length:Math.min(extra,8)+1},(_,n)=>{
   const plan=best(volume,4+n)
   const after=run(volume,plan)
   if(n===0&&after.score===before.score)return {n,team:[2,1,1],after:before}
   return {n,team:plan,after}
  })
  return {town,gu:districtIndex(town),volume,before,choices}
 })
 let table=[{score:0,picks:[],used:0}]
 for(const office of offices){
  const next=[]
  for(const prev of table){
   for(const q of office.choices){
    const used=prev.used+q.n
    if(used>extra)break
    const score=q.after.score+prev.score
    if(!next[used]||score<next[used].score)next[used]={score,used,picks:[...prev.picks,q]}
   }
  }
  table=next
 }
 const winner=table.reduce((a,b)=>a.score<=b.score?a:b)
 const rows=offices.map(({town,gu,volume,before},i)=>{
  const {n,team,after}=winner.picks[i]
  const desk=after.rows.reduce((p,r,j,a)=>r.left>a[p].left?j:p,0)
  return {town,gu,volume,before,n,team,after,desk,delta:before.left-after.left}
 })
 const total=sum(rows,r=>r.before.total),left=sum(rows,r=>r.after.left),before=sum(rows,r=>r.before.left)
 return {total,left,before,rows,used:winner.used,improved:before-left}
}
export function reportCsv(rows,month,load){
 const head=['읍면동','구','모의 월','방문량 배수','방문 건','기본 미처리','재배치 후 미처리','감소 건','지원 인원','등초본 인원','전입 인원','복지 인원']
 const data=rows.map(r=>[r.town,districtNames[r.gu],month,load,r.before.total,r.before.left,r.after.left,r.delta,r.n,...r.team])
 return '\uFEFF'+[head,...data].map(line=>line.join(',')).join('\r\n')+'\r\n'
}