import {towns} from './house-data69.js'
export {towns}
const gcd=(a,b)=>b?gcd(b,a%b):a
export const plans=towns.map(t=>{
 let step=7919,end=0
 while(gcd(step,t.hh)!==1)step++
 const sites=t.sites.map(([name,address,blocks,units,x,z])=>{
  // A scenario scaling factor, never evidence of occupancy.
  const count=Math.min(t.hh-end,Math.round(units*.94))
  end+=count
  return {name,address,blocks,units,x,z,count,end}
 })
 const other=t.hh-end
 sites.push({name:'기타 주거지',count:other,end:t.hh})
 return {sites,step,other}
})
function hash(i){
 i=Math.imul(i^(i>>>16),0x7feb352d)
 i=Math.imul(i^(i>>>15),0x846ca68b)
 return (i^(i>>>16))>>>0
}
// One index per registered household. A permutation distributes sizes across sites.
export function household(k,id){
 const t=towns[k],p=plans[k]
 let n=id,size=1
 while(size<10&&n>=t.sizes[size-1]){n-=t.sizes[size-1];size++}
 const slot=(id*p.step+137)%t.hh
 let lo=0,hi=p.sites.length-1
 while(lo<hi){const mid=(lo+hi)>>1;if(slot<p.sites[mid].end)hi=mid;else lo=mid+1}
 return {size,site:p.sites[lo],seed:hash(k*50000+id+1)}
}
export function sampleFamilies(quota,districts,areas){
 const members=[],adults=[],children=[],families=[]
 for(let a=0;a<1000;a++)for(let j=0;j<10;j++)(j<2?children:adults).push(a*10+j)
 for(const list of [children,adults])list.sort((a,b)=>hash(a)-hash(b))
 towns.forEach((t,k)=>{
  const g=districts.indexOf(t.gu),area=areas[g]
  let left=quota[k],start=0
  const bins=t.sizes.map((n,j)=>{
   const ideal=n*quota[k]/t.pop,count=Math.floor(ideal)
   const bin={size:j+1,start,n,count,rem:ideal-count}
   start+=n;left-=count*(j+1);return bin
  })
  for(const b of [...bins].sort((a,b)=>b.rem-a.rem)){
   if(b.n&&left>=b.size){b.count++;left-=b.size}
  }
  bins[0].count+=left
  for(const b of bins)for(let i=0;i<b.count;i++){
   const id=b.start+Math.floor((i+.5)*b.n/b.count)
   const {site,seed,size}=household(k,id)
   const home=area.pool[seed%area.pool.length]
   const point=site.x!=null?[site.x,site.z]:!site.units?t.points[seed%t.points.length]:null
   const offset=point?point.map((x,j)=>x-area.b[home][j]):[t.x,t.z]
   families.push({id:families.length+1,g,town:k,home,ids:[],size,offset,housing:site.name,seed})
  }
 })
 // Keep at least one adult in every family, assigning school roles to larger families first.
 for(const fam of families.sort((a,b)=>b.size-a.size||a.seed-b.seed)){
  const kids=Math.min(children.length,3,Math.max(0,fam.size-2))
  for(let i=0;i<fam.size;i++){
   const child=i<kids,id=(child?children:adults).pop()
   if(id==null)throw Error('시민 표본 배정 오류')
   fam.ids.push(id)
   members[id]={fam,relation:child?'자녀':fam.size===1?'1인 세대':'세대원'}
  }
 }
 return members
}
export const labels=['출근','근무','등교','수업','소비','귀가 중','귀가 완료','누적 지출','외출 중인 세대']
// Half-hour difference arrays. Count a household once even when two trips overlap.
export function weekday(k,selected=null){
 const rows=Array.from({length:49},()=>new Float64Array(labels.length))
 const mark=(j,a,b,n=1)=>{rows[a][j]+=n;rows[b][j]-=n}
 let count=0
 for(let id=0;id<towns[k].hh;id++){
  const {size,seed,site}=household(k,id)
  if(selected&&selected!==site)continue
  count++
  const work=seed%100<(size===1?65:83),school=size>=2&&(seed>>>8)%100<(size===2?9:size===3?40:69)
  const buy=(seed>>>16)%100<46
  let first=48,last=0
  function trip(a,b,travel,study,shop){
   const end=b+travel+(shop?1:0)
   if(a<b){mark(study?2:0,a,a+travel);mark(study?3:1,a+travel,b)}
   if(shop){mark(4,b,b+1);mark(7,b,48,1000*(3+seed%23))}
   mark(5,b+(shop?1:0),end);mark(6,end,48)
   first=Math.min(first,a);last=Math.max(last,end)
  }
  if(work)trip(12+seed%7,33+(seed>>>11)%6,1+(seed>>>7)%3,false,buy)
  if(school)trip(14+seed%3,27+(seed>>>13)%8,1,true,buy&&!work)
  if(!school&&!work&&buy){const h=20+seed%18;trip(h,h,1,false,true)}
  if(last)mark(8,first,last)
 }
 for(let i=1;i<48;i++)rows[i].forEach((_,j)=>rows[i][j]+=rows[i-1][j])
 return {count,rows:rows.slice(0,48)}
}
