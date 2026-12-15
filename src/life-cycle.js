import {stats} from './life-data.js'
// 화성시 2025 사회조사 pp.51–52. Percent of commuters (work AND education).
// https://www.hscity.go.kr/www/user/bbs/BD_selectBbs.do?q_bbsCode=1023&q_bbscttSn=20260226173944500
// Car, bus, subway, train, walk. Remaining responses include taxi, bike, van and other.
const west=new Set('봉담읍 우정읍 향남읍 남양읍 매송면 비봉면 마도면 송산면 서신면 팔탄면 장안면 양감면 새솔동'.split(' '))
const regions=[[66.2,16.8,.6,0,12.6],[50.8,29.5,3.2,.4,13.5]]
const modes=[[2.6,40.2,3.2,0,50.8],[36.7,46.4,5,.6,7.9],[63.9,23.2,2.6,.3,7.1],
 [69.9,18.9,1.2,.2,6],[74.3,12.8,1,0,10.4],[54.6,18.7,1.1,.4,21.4]]
const commute=[0,0,.991,.886,.805,.793,.781,.475,.475]
const sum=a=>a.reduce((x,y)=>x+y,0)
// Hourly profiles are weekday game assumptions. No mobile phone or live headcounts.
const travel=[.01,0,0,0,.02,.13,.44,.92,1,.55,.21,.15,.18,.15,.14,.2,.38,.84,1,.68,.43,.24,.12,.05]
const work=[.02,.02,.02,.02,.02,.04,.11,.32,.72,.97,1,1,.84,.98,.99,.95,.88,.66,.34,.19,.12,.08,.05,.03]
const leisure=[.08,.04,.02,.02,.02,.06,.12,.2,.31,.45,.6,.7,.95,.8,.72,.77,.81,.88,1,1,.83,.6,.36,.19]
const school=[0,0,0,0,0,0,.03,.45,1,.16,.05,.06,.09,.21,.62,.88,.8,.66,.37,.14,.08,.04,0,0]
const cycles=new Map()
export function dailyCycle(town){
 if(cycles.has(town))return cycles.get(town)
 const [jobs,...ages]=stats[town],total=sum(ages),region=west.has(town)?1:2,share=regions[region-1]
 const commuters=sum(ages.map((n,i)=>n*commute[i]))
 // Blend marginal survey tables without treating the result as a measured cross-tab.
 const mix=share.map((s,j)=>.65*s+.35*sum(ages.map((n,i)=>i<2?0:n*commute[i]*modes[Math.min(i-2,5)][j]))/commuters)
 const hours=travel.map((rush,h)=>{
  const social=leisure[h],atWork=work[h],bell=school[h]
  const active=ages.map((n,i)=>{
   if(i<2)return n*(.035*social+bell*.32)
   if(i===2)return n*(.09*social+bell*.34+rush*.07)
   return n*(social*(i>=7&&h>=8&&h<=16?.32:.14)+rush*.38*commute[i])
  })
  // Allocate a share of daytime street activity to workers near their workplaces.
  const arrivals=jobs*(rush*.26+atWork*(h===12?.21:.085))
  const weights=ages.map((n,i)=>i<3?0:n*commute[i])
  const all=sum(weights)
  for(let i=3;i<9;i++)active[i]+=arrivals*weights[i]/all
  const volume=sum(active)+total*.015
  return {h,rush,atWork,bell,active,volume}
 })
 const mean=sum(hours.map(r=>r.volume))/24
 for(const row of hours)row.index=Math.round(row.volume/mean*100)
 const cycle={town,jobs,ages,total,region,share,mix,hours}
 cycles.set(town,cycle)
 return cycle
}
export function ageBand(seed,row){
 let u=((Math.imul(seed,2654435761)>>>0)+.5)/4294967296*sum(row.active)
 for(let i=0;i<8;i++)if((u-=row.active[i])<0)return i
 return 8
}
