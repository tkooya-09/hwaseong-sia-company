import {plans,towns,weekday} from './households69.js?v=yard74'
const series=new Map()
function policy(m){
 const f=globalThis.siaCityFlow?.[m.town]
 if(Array.isArray(f)&&f.every(Number.isFinite)&&f.length===2){
  m.driving*=Math.min(1.3,Math.max(.75,f[0]))
  m.walkers=Math.min(18,Math.round(m.walkers*Math.min(1.6,Math.max(1,f[1]))))
 }
 return m
}
export function living(m){
 const k=towns.findIndex(t=>t.name===m.town)
 if(k<0)return policy(m)
 if(!series.has(k))series.set(k,weekday(k).rows)
 const r=series.get(k)[m.h*2],homes=towns[k].hh
 // Bound the change so that game density stays within the existing traffic budget.
 const shopping=r[4]/homes,road=r[11]/homes
 m.driving*=Math.min(1.45,.84+road*3+shopping*1.35)
 m.walkers=Math.min(18,m.walkers+Math.round(shopping*55))
 m.away=r[8]/homes;m.retail=r[16];m.roadCars=r[11];m.parking=Math.round(100*r[10]/r[12])
 return policy(m)
}
export function startingSite(value){
 if(!/^\d+-\d+(-2)?$/.test(value))return null
 const [k,i,part]=value.split('-').map(Number),s=plans[k]?.sites[i]
 if(part)return s?.x2!=null?['월드메르디앙 2단지',127.097+s.x2/88600,37.2-s.z2/111195,0]:null
 return s?.source?[s.name,127.097+s.x/88600,37.2-s.z/111195,0]:null
}
const sites=plans.flatMap(p=>p.sites.filter(s=>s.source))
const norm=s=>s.replace(/아파트|[^가-힣a-z0-9]/gi,'').toLowerCase()
const grid=new Map()
for(const s of sites){
 const x=Math.floor(s.x/300),z=Math.floor(s.z/300)
 for(let i=x-1;i<=x+1;i++)for(let j=z-1;j<=z+1;j++){
  const id=i+':'+j
  if(!grid.has(id))grid.set(id,[])
  grid.get(id).push(s)
 }
}
// Keep mapped footprints. Match named apartments first, then nearby unambiguous towers.
// A tallest tower is chosen for each matched group; other heights are capped.
export function towers(rows,regional=false){
 const groups=new Map()
 for(const row of rows){
  if(row.estate71||row[3]?.[0]!=='apartments'||!row[0]?.length)continue
  const [x,z]=row[0][0],pool=grid.get(Math.floor(x/300)+':'+Math.floor(z/300))
  if(!pool)continue
  const name=norm(row.apartmentSign?.[0]||'')
  const ranked=pool.map(s=>({s,d:Math.hypot(s.x-x,s.z-z),same:name.length>=4&&name===norm(s.name)}))
   .sort((a,b)=>Number(b.same)-Number(a.same)||a.d-b.d)
  const {s,d,same}=ranked[0]
  if(same?d>300:(name||d>125||ranked[1]?.d<d+40))continue
  if(!groups.has(s))groups.set(s,[])
  groups.get(s).push({row,d})
 }
 for(const [s,group] of groups){
  const chosen=group.sort((a,b)=>a.d-b.d).slice(0,s.blocks).sort((a,b)=>b.row[1]-a.row[1])
  const top=s.floors*3.12+.52
  chosen.forEach(({row},j)=>{
   row.estate71=s.name
   row[1]=j||regional?Math.min(row[1],top):top
   if(!row.apartmentSign)row.apartmentSign=[s.name,'']
   if(row[6] instanceof Map)for(const v of row[6].values())v[1]=Math.max(1,Math.round(row[1]/3.12))
  })
 }
}

