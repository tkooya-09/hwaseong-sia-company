import {lanesFor} from './drive-layout.js?v=auto12'

// Outermost lane and the next lane in the same direction, relative to heading.
export function lanes(e){
 const two=e.forward&&e.backward
 const n=lanesFor(!two,e.width,e.lanes)
 if(e.level||e.bridge||n<(two?4:2)||two&&n%2)return
 const pitch=e.width/n
 if(pitch<2.95||pitch>4.8)return
 return {right:e.width/2-pitch/2,pitch}
}
const smooth=t=>t*t*(3-2*t)
export function laneStep(v,fleet,dt,player){
 const pair=lanes(v.e)
 if(!pair||v.bike||v.e.length<95)return null
 const {right,pitch}=pair
 if(v.bus)return right
 const remaining=v.e.length-v.d
 let state=v.change
 const near=(side,a,b)=>{
  const gap=a*Math.sin(v.h)-b*Math.cos(v.h)
  return gap> -17&&gap<18&&Math.abs(v.side+a*Math.cos(v.h)+b*Math.sin(v.h)-side)<2.65
 }
 function clear(side){
  if(player&&near(side,player.x-v.x,player.z-v.z))return false
  return !fleet.some(p=>p!==v&&(near(side,p.x-v.x,p.z-v.z)||
   p.change&&p.e===v.e&&p.s===v.s&&Math.abs(v.d-p.d)<30))
 }
 if(!state){
  if(remaining>100&&v.d>12&&!v.junction&&!v.pass&&v.speed>2){
   const lead=fleet.find(p=>p.e===v.e&&p.s===v.s&&!p.change&&p.d-v.d>9&&p.d-v.d<31&&p.speed>1&&v.limit-p.speed>2.2&&Math.abs(p.side-right)<1.5)
   if(lead&&clear(right-pitch))state=v.change={lead,dir:-1,u:0,wait:.65}
  }
  if(!state)return right
 }
 if(state.dir===0&&(state.lead.e!==v.e||v.d-state.lead.d>18||remaining<53)&&clear(right)){
  state.dir=1;state.wait=.65
 }
 v.indicator=state.dir
 if(state.dir){
  const free=clear(state.dir<0?right-pitch:right)
  if(state.wait>0)state.wait-=dt
  else if(free||state.dir<0&&state.u>.55||state.dir>0&&state.u<.45){
   state.u=Math.min(1,Math.max(0,state.u-state.dir*dt/1.85))
   if(state.dir<0&&state.u===1){state.dir=0;v.indicator=0}
   else if(state.dir>0&&state.u===0){v.change=null;v.indicator=0}
  }else if(state.dir<0&&state.u===0){v.change=null;v.indicator=0}
 }
 return right-pitch*smooth(state.u)
}
