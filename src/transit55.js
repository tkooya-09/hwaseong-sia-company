import {prepare,sample,origin} from './work-lines.js?v=network55'
export function events(n,seed){
 const seats=[]
 let id=1
 return Array.from({length:n},(_,i)=>{
  const off=i===n-1?seats.length:Math.min(seats.length,(i+seed)%3)
  const leaving=seats.splice(0,off)
  const on=i===n-1?0:Math.min(5-seats.length,1+(i+seed)%2)
  const entering=Array.from({length:on},()=>id++)
  seats.push(...entering)
  return {on,off,leaving,entering,seats:[...seats],load:seats.length}
 })
}
export function cityRun(data,routeIndex,chunk,part,index){
 const [line,id,seq]=data.routes[routeIndex]
 const [start,idx,path]=chunk[routeIndex%25][part]
 const names=seq.slice(start,start+idx.length).map(k=>data.st[k][0])
 const r=prepare({path,idx,names},0)
 r.line=line;r.id=id
 const stop=index-start
 if(!Number.isInteger(stop)||stop<0||stop>=idx.length)throw Error('정류장 범위')
 const groups=events(idx.length,+id),s=r.stops[stop]
 const begin=Math.max(0,s.time-5)
 const pose=sample(r,begin)
 const back=stop===0?0:27
 const entry=origin({...r,out:true})
 if(back){
  const startTime=begin-2.7
  const p=sample(r,Math.max(0,startTime))
  entry.splice(1,3,127.097+(p.x-1.55*Math.cos(p.h))/88600,37.2-(p.z-1.55*Math.sin(p.h))/111195,p.h)
 }
 entry[0]=line+'번 · '+s.name
 const bus={bus:true,route:r,model:{k:1,n:1+routeIndex%99,label:line+'번'},e:{length:10},s:1,d:0}
 return {entry,r,groups,stop,pose,run(x,z,clock){
  const p=sample(r,(clock+begin)%(r.duration+12))
  if(!p||Math.hypot(x-p.x,z-p.z)>235)return []
  const exchange=groups[p.i]
  return [Object.assign(bus,p,{exchange,station:p.station,arrived:clock-(p.age||0),passenger:exchange.seats[0]})]
 }}
}
export async function selectedRun(q){
 if(!q.has('bus'))return null
 const data=await (await fetch('./data/transit55.json')).json()
 const i=data.routes.findIndex(row=>row[1]===q.get('bus'))
 if(i<0)return null
 const chunk=await (await fetch('./data/transit55-'+Math.floor(i/25)+'.json')).json()
 return cityRun(data,i,chunk,Number(q.get('part')),Number(q.get('stop')))
}
