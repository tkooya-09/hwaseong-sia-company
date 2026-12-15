import {paths} from './bus-paths.js'
export const sites=[
 ['samsung','삼성전자 화성캠퍼스','203','반월동'],
 ['pharma','향남제약단지','H104','향남읍'],
 ['kia','기아 오토랜드 화성','H105','우정읍']
]
const dwell=6
export function prepare({path,names,idx},i){
 const [id,name,line,town]=sites[i>>1],out=i%2===1
 const metres=[0]
 for(let n=1;n<path.length;n++)metres.push(metres[n-1]+Math.hypot(path[n][0]-path[n-1][0],path[n][1]-path[n-1][1]))
 let time=0
 const stops=idx.map((j,k)=>{
  const d=metres[j]
  if(k)time+=dwell+(d-metres[idx[k-1]])/10+5
  return {d,time,name:names[k]}
 })
 const route={id,name,line,town,path,out,stops,metres,duration:time+dwell,gate:out?0:3}
 for(const s of stops){
  const {x,z,h}=pose(route,s.d)
  s.curb=[x+Math.cos(h)*3.1,z+Math.sin(h)*3.1,h,s.name]
 }
 return route
}
function point(r,d){
 let i=1
 while(i<r.metres.length-1&&d>r.metres[i])i++
 const [a,b]=r.path[i-1],[x,z]=r.path[i]
 const u=(d-r.metres[i-1])/(r.metres[i]-r.metres[i-1])
 return [a+(x-a)*u,b+(z-b)*u]
}
function pose(r,d){
 const a=point(r,Math.max(0,d-4)),b=point(r,Math.min(r.metres.at(-1),d+4))
 const h=Math.atan2(b[0]-a[0],a[1]-b[1]),[x,z]=point(r,d)
 return {x:x+1.55*Math.cos(h),z:z+1.55*Math.sin(h),h}
}
export const lines=paths.map(prepare)
export function shift(h){return h>=6&&h<10?1:h>=17&&h<21?-1:0}
export function workplace(x,z,h){
 let best,d=850
 for(const r of lines){
  const [a,b]=r.stops[r.gate].curb,gap=Math.hypot(x-a,z-b)
  if(gap<d){best=r;d=gap}
 }
 if(!best)return
 const r=lines.find(l=>l.id===best.id&&l.out===(h>=15))
 return {route:r,point:r.stops[r.gate].curb,strength:1-d/850}
}
// One tracked group boards at the start of the excerpt and exits by its end.
// Evening commuters board near work, morning commuters leave there.
export function manifest(r,h){
 const busy=shift(h)===(r.out?-1:1),n=busy?3:1
 const groups=r.out?[[n+2,0],[1,1],[1,1],[0,n+2]]:[[1,0],[n+1,1],[2,1],[0,n+2]]
 const seats=[]
 let id=2
 return groups.map(([on,off])=>{
  const leaving=seats.splice(0,off)
  const entering=Array.from({length:on},()=>id++)
  seats.push(...entering)
  return {on,off,leaving,entering,seats:[...seats],load:seats.length}
 })
}
export function sample(r,t){
 if(t<0||t>=r.duration)return null
 const i=r.stops.findLastIndex(s=>s.time<=t),s=r.stops[i],age=t-s.time
 if(age<dwell)return {...pose(r,s.d),i,age,speed:0,station:s.curb}
 // 5 s of acceleration and braking, 10 m/s cruise.
 const u=age-dwell,total=r.stops[i+1].time-s.time-dwell,left=total-u
 const d=u<5?s.d+u*u:left<5?r.stops[i+1].d-left*left:s.d+10*u-25
 return {...pose(r,d),i,speed:Math.min(10,2*u,2*left)}
}
export function origin(r){
 const p=pose(r,r.out?0:r.metres.at(-1)-52)
 const back=r.out?26:0,x=p.x-1.55*Math.cos(p.h)-back*Math.sin(p.h),z=p.z-1.55*Math.sin(p.h)+back*Math.cos(p.h)
 return [r.name,127.097+x/88600,37.2-z/111195,p.h]
}
export function workFleet(){
 const buses=lines.flatMap((r,i)=>[0,1,2].map(slot=>({slot,bus:true,route:r,
  model:{k:1,n:12+i+slot*6,label:r.line+'번'},e:{length:10},s:1,d:0})))
 return (x,z,h,clock)=>{
  const visible=[]
  if(h<5||h>=23)return visible
  for(const v of buses){
   const r=v.route
   if(r.out!==(h>=15))continue
   const period=r.duration+(shift(h)?18:65)
   const count=shift(h)?3:1
   if(v.slot>=count)continue
   const t=(clock+v.slot*period/count+(r.out?0:r.stops[3].time-5))%period
   const p=sample(r,t)
   if(!p||Math.hypot(x-p.x,z-p.z)>235)continue
   if(v.hour!==h){v.hour=h;v.groups=manifest(r,h)}
   const exchange=v.groups[p.i]
   Object.assign(v,p,{station:p.station,arrived:clock-(p.age||0),exchange,passenger:exchange.seats[0],waiting:exchange.entering[0]})
   visible.push(v)
  }
  return visible
 }
}
