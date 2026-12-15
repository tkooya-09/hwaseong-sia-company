// These are the local exhibition models, not surveyed walking routes.
import {exhibits} from './landmark-tour.js?v=unit16'
import {visits} from './town-guide.js?v=school196'
const sites=new Set([...exhibits,...visits].map(s=>s.id))
const waterside=new Set('ippa gukhwa baekmi seohae pinebeach seawall redlight goldcoast jart botong maesong bongdam banwol ujeong'.split(' '))
export function visitorLoop(id){
 if(!sites.has(id))return null
 const pier=waterside.has(id.replace(/^visit-/,'').replace(/-office$/,''))
 const ring=pier?[[0,17],[0,35.7],[22,35.7],[22,45],[-22,45],[-22,35.7],[0,35.7],[0,17]]:[[0,17],[0,25],[-18,25],[-18,34],[18,34],[18,25],[0,25],[0,17]]
 const route=[...ring,[-5.7,17],[-5.7,6],[5.7,6],[5.7,17]]
 function floor(x,z){
  const a=Math.abs(x)
  if(z>=5&&z<=(pier?25.5:24.5)&&a<=6.65)return pier?.1:.08
  if(pier){
   if(a<=1.85&&z>=25&&z<=35)return .13
   if(a<=23&&z>=34.65&&z<=46.2&&(z<=36.7||z>=43.9||a>=21))return .15
  }else if((a<=19&&z>=24&&z<=35&&(z<=26||z>=33||a>=17))||(a<=1&&z>=23&&z<25))return .1
  return null
 }
 return {pier,route,floor}
}
export function visitorPaths(id,box){
 const info=visitorLoop(id)
 if(!info)return
 const {pier}=info,x=pier?22:18,z=pier?35.7:25,end=pier?45:34,h=pier?.15:.1
 function path(cx,cz,w,d){
  box(pier?'#ad8157':'#d3c3a4',cx,h-.085,cz,w,.17,d)
  const wide=w>d
  for(let k=.5;k<(wide?w:d);k+=1)
   box(pier?'#76573d':'#b1a083',cx+(wide?k-w/2:0),h+.003,cz+(wide?0:k-d/2),wide?.024:w,.005,wide?d:.024)
 }
 if(!pier)path(0,23.52,2.8,2.2)
 for(const a of [z,end])path(0,a,2*x+2.5,2.5)
 for(const s of [-1,1]){
  path(s*x,(z+end)/2,2.5,end-z-2.5)
  for(const a of [z,end]){
   box('#435967',s*(x+1.65),.6,a,.14,1.2,.14)
   box('!#fff4c0',s*(x+1.65),1.26,a,.28,.24,.28)
  }
 }
}
