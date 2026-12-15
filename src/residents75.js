import * as T from './game/three.module.js'
import {actor} from './neighbors72.js?v=jobs74'
import {variant} from './people73.js'
import {boxes} from './workplace55.js'
export function residents(root,site,slot){
 const child=actor(variant(site.units,1)),buyer=actor(variant(site.units+1,4)),driver=actor(variant(site.units+2,5))
 const car=new T.Group(),body=boxes(car),hinge=new T.Group(),door=boxes(hinge)
 root.add(child.mesh,buyer.mesh,driver.mesh,car)
 car.add(hinge);hinge.position.set(-.94,.63,.7)
 body(0,.58,0,1.87,.64,4.2,0xad3846)
 body(0,1.06,-.08,1.63,.66,2.32,0x224058)
 body(0,1.44,-.12,1.72,.15,2.29,0xe24f4c)
 for(const a of [-1,1]){
  body(a*.61,.72,2.11,.47,.2,.08,0xfff3c3)
  for(const b of [-1,1]){
   const tire=new T.Mesh(new T.CylinderGeometry(.35,.35,.24,16),new T.MeshLambertMaterial({color:0x172536}))
   tire.rotation.z=Math.PI/2;tire.position.set(.86*a,.36,b*1.34);car.add(tire)
  }
 }
 body.finish()
 door(0,.03,-.57,.12,.57,1.14,0xe24f4c);door(0,.56,-.57,.08,.55,1.14,0x376383);door.finish()
 const bag=new T.Mesh(new T.BoxGeometry(.32,.41,.24),new T.MeshLambertMaterial({color:0xffb934}))
 root.add(bag)
 const clamp=a=>Math.max(0,Math.min(1,a))
 // [seconds,x,z,elevation]. Dwell periods and continuous paths share endpoints.
 function follow(person,route,time,size,reach=0){
  const j=Math.max(1,route.findIndex(p=>p[0]>=time)),[start,x,z,y]=route[j-1],[end,u,v,h]=route[j]
  const k=clamp((time-start)/(end-start)),moving=x!==u||z!==v
  person.pose(x+(u-x)*k,y+(h-y)*k,z+(v-z)*k,moving?Math.atan2(u-x,v-z):Math.PI,time*6,moving?1:0,size,2,reach)
 }
 const play=[[0,-33,2.5,.23],[2,-36,1.7,.23],[4,-39,1.5,.23],[6,-39,-2.9,1.65],[9,-33,-2.9,1.65],[10,-33,-2,1.65],[11.6,-33,2.5,.23]]
 const shop=[[0,16,6,.1],[5,16,-2.7,.1],[6,14,-3.1,.1],[9,14,-3.1,.1],[10.5,16,-2.7,.1],[16,16,6,.1]]
 const park=[[0,-4,8,.13],[4,-1.8,13.6,.1],[6,-1.8,13.6,.1],[7,-.6,14,.3]]
 return t=>{
  const a=t%11.6,b=t%16,c=t%22
  follow(child,play,a,.72);child.mesh.visible=slot>=12&&slot<43
  if(a>=10){
   const root=child.mesh
   root.rotation.y=0
   for(const s of [-1,1])root.getObjectByName('leg'+s).rotation.x=-1.25
  }
  follow(buyer,shop,b,1,b>=6&&b<=9?1:0)
  bag.visible=b>8;bag.position.copy(buyer.mesh.position);bag.position.x+=.48;bag.position.y+=.6
  follow(driver,park,Math.min(c,7),1,c>4?1:0);driver.mesh.visible=c<6.7
  hinge.rotation.y=1.24*Math.min(clamp(c-4),clamp(8-c))
  const q=clamp((c-8)/7),r=clamp((c-15)/7),turn=clamp(Math.min(q,1-r)*4)
  car.position.set(3.7*(1-Math.cos(turn*Math.PI/2))+50*Math.max(0,q-r-.25),.06,14+3.7*Math.sin(turn*Math.PI/2))
  car.rotation.y=Math.PI/2*turn
  return [child.mesh.visible?(a>9?'미끄럼틀 타는 중':'놀이터에서 노는 중'):'놀이터 휴식 시간',
   b<6?'편의점에 들어가는 중':b<9?'물건 계산 중':'장보고 돌아가는 중',
   c<4?'차로 걷는 중':c<8?'자동차 탑승 중':c<15?'차량 출발':'주차 중']
 }
}
