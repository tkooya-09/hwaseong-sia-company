export const stations=['동탄','구성','성남','수서']
export const vehicles=['스포츠카','SUV','오토바이']
export const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export function routesAt(data,p){
 const out=[]
 data.routes.forEach(([line,id,seq,parts],i)=>parts.forEach(([start,count],part)=>{
  for(let j=0;j<count-1;j++){
   const [name,x,z]=data.st[seq[start+j]]
   if(!Number.isFinite(x+z))continue
   const d=gap(p,{x,z})
   if(d<=2500)out.push({name,x,z,d,line,i,part,start,j,count,seq})
  }
 }))
 return out.sort((a,b)=>a.d-b.d||a.line.localeCompare(b.line,'ko'))
}
export function fresh(p){
 return {home:{x:p.x,z:p.z,rise:p.rise},job:{x:-81,z:46,rise:0},day:1,energy:100,coins:0,worked:false}
}
export function activity(state,room){
 if(room==='job'){
  if(state.worked)return '오늘 근무를 마쳤어요. 집에서 쉬세요.'
  state.coins+=100;state.energy-=40;state.worked=true
  return '근무 완료 · 100코인 받았어요'
 }
 if(state.worked)state.day++
 state.worked=false;state.energy=100
 return '숙면 완료 · 활력을 회복했어요'
}
export function railTrip(from,to,t){
 const dir=Math.sign(to-from),n=Math.abs(to-from)
 const u=Math.max(0,t-2),k=Math.min(n,Math.floor(u/6)),v=u%6
 return {index:from+dir*k,next:from+dir*Math.min(n,k+1),arrived:t>=2+n*6,
  progress:Math.min(1,(k+Math.min(1,v/5))/n),moving:t>=2&&k<n&&v<5}
}
