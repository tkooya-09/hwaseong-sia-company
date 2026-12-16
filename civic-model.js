// All arrival and processing rates are illustrative scenario parameters.
export function forecast(row,month,load){
 const [,baby,,,,young,mid,,,senior]=row
 const population=row.slice(1).reduce((a,b)=>a+b,0)
 const total=[population*.0014,(population+young+mid)*.0004*(month===2||month===3?1.5:1),(baby+senior)*.003+population*.0003]
 return total.map(n=>Math.round(n*load))
}
export const weights=[11,15,12,7,14,14,12,10,5],minutes=[6,15,20]
export function run(volumes,staff){
 const rows=volumes.map((n,i)=>{
  let pct=0,arrived=0,left=0
  const queue=weights.map(w=>{
   pct+=w
   const count=Math.round(n*pct/100)
   left=Math.max(0,left+count-arrived-staff[i]*60/minutes[i])
   arrived=count
   return left
  })
  return {n,queue,left}
 })
 const curve=weights.map((_,i)=>rows.reduce((a,r)=>a+r.queue[i],0))
 const left=curve.at(-1),total=volumes.reduce((a,b)=>a+b,0)
 return {rows,curve,left,total,done:total-left,score:left*100000+curve.reduce((a,b)=>a+b,0)}
}
export function best(volumes,count){
 let choice,score=Infinity
 for(let a=1;a<=count-2;a++)for(let b=1;b<=count-a-1;b++){
  const staff=[a,b,count-a-b],value=run(volumes,staff).score
  if(value<score){choice=staff;score=value}
 }
 return choice
}