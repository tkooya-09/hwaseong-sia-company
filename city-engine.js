import {towns,districtIndex as gu,districtNames as names} from './civic-towns.js'
export const key='sia.city.v1'
const sum=a=>a.reduce((x,y)=>x+y,0)
export const fresh=()=>({m:0,cash:27000,pol:names.map(()=>[0,0,0,0]),pending:[],log:'',past:[],tour:[]})
export const plans=[['버스 증편',2500,'혼잡 완화 · 대중교통 전환'],['공원 정비',2000,'가족 나들이와 여가 증가'],['골목상권 지원',3000,'지역 내 소비와 세입 증가'],['돌봄 확대',1900,'가계 부담 완화 · 만족도 상승']]

export function families(citizens){
const homes80=new Map()
for(const p of citizens){
 if(!homes80.has(p.family))homes80.set(p.family,[])
 homes80.get(p.family).push(p)
}
// Swap household slots within the same town, keeping its age profile and family sizes.
for(const town of towns){
 const groups=[...homes80.values()].filter(g=>g[0].t===town)
 const donors=groups.flatMap(g=>g.filter(p=>p.job>=2).slice(1))
 for(const g of groups.filter(g=>g.every(p=>p.job===0))){
  const a=donors.pop()
  if(!a)continue
  const b=g[0],from=homes80.get(a.family),idx=from.indexOf(a)
  from[idx]=b;g[0]=a
  const id=a.family;a.family=b.family;b.family=id
 }
}

 return homes80
}
export function simulateMonth(s,m,citizens,homes80){
 function count81(i,j){return (s.built||[]).filter(([t,k])=>gu(t)===i&&j===k).length}

 const books80=new Map()
 const parks=new Set((s.built||[]).filter(x=>x[1]===1).map(x=>x[0]))
 for(const [id,members] of homes80){
  const income=sum(members.map(p=>p.pay))
  const adults=members.filter(p=>p.job!==0).length
  const opening=Number.isFinite(s.open80?.[id])?s.open80[id]:Math.round(income*.35)
  books80.set(id,{opening,income,adults,members,travel:0,fixed:0,shopping:0,leisure:0,care:0})
 }
 let r=names.map(()=>({pop:0,sales:0,visits:0,cars:0,workers:0,income:0,food:0,cafe:0}))
 for(let p of citizens){
 let a=r[p.d],b=r[gu(p.work)], [bus,park,shop,care]=s.pol[p.d]
 a.pop++;a.income+=p.pay
 if(p.job>=2){b.workers++;if(p.mode===0&&p.taste>=bus*.13)b.cars++}
 const h=books80.get(p.family)
 const tight=h.opening<0
 let trip=((p.family*139+m*293)%997)/997<(.29+park*.103+(parks.has(p.t)?.25:0)+([4,5,9,10].includes(m)?.13:0))
 p.trip=trip
 if(trip)a.visits++
 let lunch=p.job>=2?18:0,food=Math.round((p.pay*.19+8+p.taste*13)*(1+shop*.12)),cafe=trip?5+park:1
 const mode=p.mode===0&&p.taste<bus*.13?1:p.mode
 const transit=p.job>=2?[23,7,11,0][mode]:0
 const support=Math.min(p.job===0?12:p.job===1?9:0,care*3)
 const fixed=Math.max(0,Math.round(p.pay*.39)+(p.job===0?14:p.job===1?10:0)-support)
 // A household in deficit keeps essential spending but cuts optional purchases.
 food=Math.round(food*(tight ? .83 : 1))
 if(tight)cafe=trip?2:0
 h.travel+=transit;h.fixed+=fixed;h.care+=support;h.shopping+=food+lunch;h.leisure+=cafe
 p.transit=transit;p.spend81=[lunch,food,cafe]
 a.sales+=food+cafe;a.cafe+=cafe;b.sales+=lunch;b.food+=lunch
 p.left=p.pay-food-cafe-lunch-fixed-transit
 }
 for(const h of books80.values()){
  h.net=h.income-h.fixed-h.shopping-h.leisure-h.travel
  h.end=h.opening+h.net
  const a=r[h.members[0].d]
  a.households=(a.households||0)+1
  a.deficit=(a.deficit||0)+Number(h.net<0)
  a.saving=(a.saving||0)+h.net
 }
 r.forEach((a,i)=>{
 let [bus,park,shop,care]=s.pol[i]
 a.traffic=Math.max(8,Math.min(96,Math.round(22+90*a.cars/a.pop-7*bus-6*count81(i,0))))
 a.score=Math.round(Math.min(99,68+4*count81(i,2)+5*count81(i,3)-a.traffic*.23+park*4+shop*3+care*5+bus*2+6*a.visits/a.pop))
 })
 return {rows:r,books:books80}
}

export function projectBudget(s,rows){
 const tax=Math.round(sum(rows.map(a=>a.sales))*.005)
 const cost=sum(s.pol.flat())*100+(s.built||[]).length*80
 return {tax,cost,cash:s.cash+tax-cost}
}
