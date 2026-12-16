import {jobs,workers,occupation,workerType} from './jobs74.js'
import {variant,bandFor} from './people73.js'
const names=new Map(workers.map(w=>[w.personId,w.name]))
const surnames='김이박최정강조윤장임한오서신권황안송전홍'
const first='민서지윤하도현우진재영시수예성정유지선동'
const end='준원아연호빈주민진우희영현윤연서율진하인'
const hobbies=['산책','독서','배드민턴','정원 가꾸기','그림 그리기','사진 찍기','음악 감상','요리']
export const stamp=m=>[Math.floor(m/60),m%60].map(v=>String(v).padStart(2,'0')).join(':')
const mix=i=>Math.imul(i^(i>>>10),2654435761)>>>0
export function personal(id){
 const n=mix(id+427)
 return {name:surnames[n%20]+(names.get(id)??first[(n>>>8)%20]+end[(n>>>16)%20]),hobby:hobbies[(n>>>12)%8]}
}
export function stage(age){
 return age<6?'영유아':age<13?'초등학생':age<19?'중고등학생':age<24?'진로 탐색':age<65?'성인':'노년'
}
// Additional household events use the latest actual return time, including shopping.
export function evening(ids,back){
 const start=Math.max(1110,Math.max(...ids.map(back))+12)
 const family=ids.length>1
 return [[start,family?(start<1200?'가족 저녁 식사':'가족과 하루 이야기'):'저녁 식사'],[start+26,family?['가족 보드게임','함께 설거지','가족 사진 정리'][ids[0]%3]:'취미 시간'],[start+47,'취침 준비']]
}
export function enrichDay(citizens){
 for(const p of citizens){
  if(p.fam.ids[0]!==p.i)continue
  const ids=p.fam.ids,events=evening(ids,id=>citizens[id].schedule.at(-1).m-6)
  for(const id of ids){
   const q=citizens[id]
   if(q.j!==3&&q.j!==9){
    q.schedule.push({m:750,name:q.j<2?'친구와 점심 대화':'직장 점심 모임',act:12,cat:2,site:q.site})
    q.schedule.sort((a,b)=>a.m-b.m)
   }
   for(const [m,name] of events)q.schedule.push({m,name,act:4,cat:0,site:q.place})
  }
 }
}
function bucket(map,key,p){
 if(!map.has(key))map.set(key,[])
 map.get(key).push(p)
}
function connect(groups,key){
 for(const list of groups.values()){
  list.sort((a,b)=>a.age-b.age||a.id-b.id)
  for(let i=0;i<list.length;i++){
   const a=list[i]
   for(let j=1;j<list.length;j++){
    const b=list[(i+j)%list.length]
    if(a.family===b.family||a[key].includes(b.id))continue
    a[key].push(b.id);b[key].push(a.id);break
   }
  }
 }
}
function projected(p){
 const school=p.age<19,free=p.age<6||p.age>=24&&!p.job,training=!free&&!school&&!p.job
 const start=free?560:school?470:p.job?.start??520,finish=free?690:school?900:p.job?.end??1020
 const travel=free?12:p.mode==='버스'?37:p.mode==='자가용'?26:21
 const day=[[0,'집에서 휴식'],[start-35,'외출 준비'],[start,free?'산책':school?'등교':training?'교육장 이동':'출근'],[start+travel,free?'동네 산책':school?'수업':p.job?.am??'진로 체험']]
 if(!free)day.push([720,'점심시간'],[750,school?'친구와 점심 대화':training?'교육생 점심 모임':'직장 점심 모임'],[795,school?'오후 수업':p.job?.pm??'직업 교육'])
 day.push([finish,free?'산책 마침':school||training?'하교':'퇴근'],[finish+travel,'귀가'])
 return day
}
// Deterministic fictional what-if scenario. Never edits the live simulation or stored saves.
export function world(roster,years=0){
 if(!Number.isInteger(years)||years<0||years>20)throw RangeError('year')
 const origins=[...new Map(roster.map(p=>[p.group,p])).values()]
 const place=(id,group)=>{
  const i=origins.findIndex(r=>r.group===group)
  return origins[(i+1+mix(id+413)%Math.max(1,origins.length-1))%origins.length]
 }
 let hires=0,retirements=0
 const people=[],families=new Map(),singles=new Map(),towns=new Map(),groups=new Map()
 for(const r of roster){
  const age=r.age+years
  const prior=occupation(r.id)
  const entry=prior?0:Math.max(1,24-r.age)
  const first=prior||jobs[mix(r.id)%jobs.length]
  const starts=!prior&&r.age<24&&years>=entry
  const job=age>=65?null:prior??(starts?first:null)
  const p={...r,...personal(r.id),age,job,years,links:[],peers:[],events:[],parents:[],stage:stage(age)}
  bucket(families,r.family[0],r.id)
  p.family=families.get(r.family[0])
  if(r.family.length===1&&r.age>=24&&r.age<=37)bucket(singles,r.group,p)
  if(r.age<13&&age>=13)p.events.push([13-r.age,'중학교 입학'])
  if(r.age<19&&age>=19)p.events.push([19-r.age,'졸업 · 진로 탐색'])
  if(starts)hires++
  if(prior&&r.age<65&&age>=65)retirements++
  if(starts)p.events.push([entry,first.name+' 취업'])
  if(r.age<65&&age>=65)p.events.push([65-r.age,occupation(r.id)?'은퇴 · 지역 활동':'노년기 · 지역 활동'])
  if(starts||r.age<65&&age>=65||r.age<19&&age>=19){
   p.work=r.home;p.site=age>=65?'동네 공원':job?.site??'진로 교육센터';p.mode='도보';p.aid=age>=75&&p.id%4===0?3:0
  }
  if(years&&r.age<13&&age>=13&&age<19)p.site='중·고등학교'
  // Fixed event dates keep a career consistent while the year selector moves back and forth.
  const change=entry+3+mix(r.id+816)%9
  if((prior||starts)&&mix(r.id+89)%5<2&&change<=years&&r.age+change<65){
   const next=jobs[(first.id+1+mix(r.id+78)%(jobs.length-1))%jobs.length]
   const office=place(r.id+358,r.group)
   p.events.push([change,'이직 · '+first.name+' → '+next.name+' ('+office.home+')'])
   p.switched=true
   if(age<65){
    p.job=next;p.work=office.home;p.site=next.site
    p.mode=r.id%2?'버스':'자가용'
   }
  }
  if(r.age<6&&age>=6){
   p.events.push([6-r.age,'초등학교 입학'])
   if(age<13)p.site='초등학교'
  }
  people.push(p)
 }
 let marriages=0,births=0
 for(const list of singles.values()){
  list.sort((a,b)=>a.age-b.age||a.id-b.id)
  for(let i=1;i<list.length;i+=2){
   const a=list[i-1],b=list[i],year=1+mix(a.id)%7
   if(years<year||b.age-a.age>7)continue
   marriages++
   a.spouse=b.id;b.spouse=a.id
   a.family=b.family=[a.id,b.id];b.housing=a.housing;b.origin=a.origin
   for(const p of [a,b]){p.relation='배우자';p.events.push([year,'결혼 · 새 가구'])}
   const birth=year+2
   if(years<birth||mix(b.id)%3===0)continue
   births++
   const id=10000+a.id,age=years-birth
   const child={id,...personal(id),age,stage:stage(age),years,home:a.home,group:a.group,work:a.home,site:age<6?'동네 공원':age<13?'초등학교':'중·고등학교',mode:'도보',aid:0,body:2,job:null,relation:'자녀',parents:[a.id,b.id],family:a.family,housing:a.housing,origin:a.origin,links:[],peers:[],events:[[birth,'출생']]}
   if(age>=6)child.events.push([birth+6,'초등학교 입학'])
   if(age>=13)child.events.push([birth+13,'중학교 입학'])
   a.family.push(id);people.push(child)
   for(const p of [a,b])p.events.push([birth,'자녀 출생'])
  }
 }
 const byId=new Map(people.map(p=>[p.id,p]))
 let moves=0
 // Resolve each household once after marriages and births, before forming neighbor links.
 for(const head of people){
  if(head.family[0]!==head.id||origins.length<2)continue
  const when=10+mix(head.id+781)%10
  if(years<when||mix(head.id+25)%4!==0)continue
  const dest=place(head.id+136,head.group)
  moves++
  for(const id of head.family){
   const p=byId.get(id)
   p.events.push([when,'이사 · '+p.home+' → '+dest.home])
   p.home=dest.home;p.housing=dest.housing;p.group=dest.group;p.origin=dest.origin
   p.moved=true
   if(!p.job){p.work=dest.home;if(p.age>=24){p.site='동네 공원';p.mode='도보'}}
   else if(p.work!==dest.home&&p.mode==='도보')p.mode='버스'
  }
 }
 for(const p of people){
  bucket(towns,p.group,p)
  if(years){
   const original=roster[p.id]
   const changed=!original||p.moved||p.events.length>0&&p.events.some(([,e])=>/입학|졸업|취업|은퇴|이직|노년기/.test(e))
   p.day=changed?projected(p):original.day.slice(0,-3)
   if(p.aid===1&&!p.family.some(id=>byId.get(id).age<12))p.aid=0
  }
  if(p.day.some(([m,label])=>m===750&&label.includes('점심')))bucket(groups,[p.work,p.job?.id??p.stage,p.job?'일터':p.site].join('/'),p)
  p.events.sort((a,b)=>a[0]-b[0])
  p.role=p.job?.name??(p.age>=65?'어르신':p.stage==='성인'?'지역 활동가':p.stage)
  p.type=p.job?((p.switched?null:workerType(p.id))??100+p.job.id*10+p.id%10):variant(p.id,bandFor(p.age))
 }
 connect(towns,'links');connect(groups,'peers')
 if(years)for(const p of people){
  if(p.family[0]!==p.id)continue
  const ev=evening(p.family,id=>byId.get(id).day.find(e=>e[1]==='귀가')[0])
  for(const id of p.family)byId.get(id).day.push(...ev)
 }
 return {people,byId,towns,marriages,births,moves,hires,retirements,switches:people.filter(p=>p.switched).length,households:new Set(people.map(p=>p.family)).size}
}
export function agenda(p,weekend){
 const family=p.family.filter(id=>id!==p.id)
 const schedule=weekend?[[0,'집에서 휴식'],[480,'아침 식사'],[600,'이웃과 공원 산책'],[720,'점심 식사'],[840,family.length?'가족 나들이':'이웃과 취미 모임'],[990,p.hobby],[1080,'귀가'],[1140,family.length?'가족 저녁 식사':'저녁 식사'],[1260,'취침 준비']]:p.day
 return schedule.map(([m,label])=>{
  let who=[],kind='home',place=p.home
  if(label.startsWith('가족')||label==='함께 설거지')who=family
  if(weekend&&(m===600||m===840)){
   kind='park';place=p.home+' 공원'
   if(m===600||m===840&&!family.length)who=p.links
   if(m===840&&!family.length)label=p.hobby
  }else if(!weekend){
   if(/등교$|^출근$|^하교$|^퇴근$|이동|걷기|버스|접근|자전거/.test(label)){kind='travel';place=p.mode}
   else if(/상품|장보기/.test(label)){kind='shop';place=p.home+' 상점'}
   else if(/산책|^외출$/.test(label)){kind='park';place=p.home+' 공원'}
   else if(m>=p.day.find(e=>/아침 인사|수업|체험/.test(e[1])||p.job&&e[1]===p.job.am)?.[0]&&m<(p.day.find(e=>/하교|퇴근|산책 마침/.test(e[1]))?.[0]??0)){
    kind='work';place=p.work+' '+p.site
    if(m===750){who=p.peers;label=who.length?(p.age<19?'친구와 점심 대화':p.job?'동료와 점심 대화':'교육생과 점심 대화'):'점심 휴식'}
   }
  }
  return {m,label,kind,place,who}
 })
}
