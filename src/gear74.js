import * as T from './game/three.module.js'
const ink='#243649',metal='#9faebb',cream='#fff9e7',yellow='#ffce42',teal='#158e8a'
const mats=new Map(),sphere=new T.SphereGeometry(1,12,8),cube=new T.BoxGeometry(),rod=new T.CylinderGeometry(1,1,1,8)
function put(parent,g,color,x,y,z,w,h,d){
 if(!mats.has(color))mats.set(color,new T.MeshLambertMaterial({color}))
 const m=new T.Mesh(g,mats.get(color))
 m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m
}
const oval=(p,c,...a)=>put(p,sphere,c,...a),box=(p,c,...a)=>put(p,cube,c,...a)
function bar(p,c,r,a,b){
 const v=new T.Vector3(...b).sub(new T.Vector3(...a)),mid=v.clone().multiplyScalar(.5).add(new T.Vector3(...a))
 const m=put(p,rod,c,...mid.toArray(),r,v.length(),r)
 m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
}
export function uniform({head:h,body:b},job){
 const j=job.id
 if([0,1,5,7,8,9].includes(j)){
  const c=[ '#dbac55',ink,null,null,null,'#b52439',null,cream,'#ec3d24',yellow][j]
  oval(h,c,0,.93,-.04,1.18,.55,1.15)
  oval(h,c,0,.74,j===1||j===5?.57:0,j===0?1.56:1.19,.085,j===0?1.55:1.29)
  if(j===7)for(let i=-1;i<=1;i++)oval(h,c,i*.61,1.38,0,.64,.57,.94)
  if(j===1||j===8)oval(h,yellow,0,1.03,1.13,.165,.18,.045)
  if(j===9||j===8)oval(h,j===9?'#f8ac15':yellow,0,1.08,0,.125,.48,1.16)
 }
 if(j===6){
  for(const s of [-1,1])bar(b,teal,.014,[s*.125,.95,.14],[0,.768,.222])
  oval(b,metal,0,.748,.228,.043,.044,.017)
 }
 if(j===2||j===4||j===5){
  const c=j===2?'#557b69':j===4?'#754634':ink
  box(b,c,-.213,.57,.107,.19,.204,.14)
  bar(b,c,.017,[-.22,.646,.19],[.168,.94,.148])
  box(b,cream,-.211,.6,.18,.085,.027,.012)
 }
 if(j===3)box(b,yellow,.118,.87,.16,.061,.027,.018)
 if(j===7)for(const s of [-1,1])for(let i=0;i<3;i++)oval(b,ink,s*.071,.84-i*.077,.2,.014,.014,.01)
 if(j===8||j===9)for(const s of [-1,1])bar(b,yellow,.024,[s*.145,.934,.143],[s*.129,.633,.192])
 if(j===0)for(const s of [-1,1])oval(b,'#834526',s*.084,.815,.21,.024,.024,.012)
}
const ring=new T.TorusGeometry(1,.081,6,24)
export function vehicle(root,mode){
 const frame=new T.Group(),wheels=[],pedals=[]
 root.add(frame)
 function wheel(x,z,r){
  const p=new T.Group();frame.add(p);p.position.set(x,r,z);wheels.push(p)
  put(p,ring,ink,0,0,0,r*.93,r*.93,r*.93).rotation.y=Math.PI/2
  for(let i=0;i<4;i++)box(p,metal,0,0,0,.011,.012,r*1.84).rotation.x=i*Math.PI/4
  oval(p,teal,0,0,0,.035,.038,.038)
 }
 if(mode===1){
  for(const s of [-1,1]){
   wheel(.204*s,.415,.102);wheel(.204*s,.883,.096)
   bar(frame,ink,.018,[s*.185,.105,.883],[s*.185,.848,.308])
   bar(frame,ink,.018,[s*.185,.105,.415],[s*.185,.53,.818])
  }
  bar(frame,ink,.026,[-.25,.848,.308],[.25,.848,.308])
  oval(frame,teal,0,.493,.659,.243,.171,.363)
  oval(frame,cream,0,.595,.67,.207,.093,.305)
  oval(frame,teal,0,.681,.82,.25,.233,.206)
  oval(frame,'#ffc69e',0,.693,.748,.104,.105,.105)
 }else if(mode===2){
  for(const s of [-1,1]){
   wheel(.29*s,0,.293);wheel(.22*s,.38,.089)
   bar(frame,metal,.02,[s*.21,.106,.38],[s*.21,.45,0])
   bar(frame,metal,.023,[s*.21,.45,0],[s*.21,.946,-.208])
  }
  box(frame,ink,0,.419,.063,.48,.061,.43)
  box(frame,teal,0,.69,-.178,.48,.497,.067)
  box(frame,ink,0,.064,.466,.45,.038,.21)
 }else if(mode===3){
  bar(frame,'#775337',.017,[.308,.561,.064],[.308,.026,.106])
  bar(frame,ink,.022,[.308,.56,-.03],[.308,.56,.106])
  oval(frame,ink,.308,.024,.106,.025,.027,.025)
 }else{
  for(const s of [-1,1])pedals.push(box(frame,ink,s*.107,0,0,.113,.027,.113))
  wheel(0,-.42,.291);wheel(0,.56,.291)
  const a=[0,.284,-.42],b=[0,.268,.045],c=[0,.587,-.046],d=[0,.61,.412]
  for(const [u,v] of [[a,b],[b,c],[c,a],[b,d],[c,d],[d,[0,.286,.56]],[d,[0,.866,.314]]])bar(frame,teal,.022,u,v)
  oval(frame,ink,0,.608,-.04,.104,.035,.148)
  bar(frame,ink,.026,[-.26,.866,.314],[.26,.866,.314])
 }
 let travel=0,last
 return (body,joints,phase,effort,x,z)=>{
  if(last){
   const ds=Math.hypot(x-last.x,z-last.z)
   travel+=ds>0?Math.min(ds,.3):effort*Math.min(.05,Math.abs(phase-last.phase)*.19)
  }
  last={x,z,phase}
  const crank=travel*7
  for(const p of wheels)p.rotation.x=travel/p.position.y
  body.position.y=mode===2?-.079:mode===4?.105:0
  if(mode===3)frame.rotation.x=.09*Math.sin(phase)*effort
  for(const {arm,leg,knee,s} of joints){
   if(mode===2){
    leg.rotation.x=-1.46;knee.rotation.x=1.09
    arm.rotation.set(-.27-.48*Math.sin(crank)*effort,0,.286*s)
   }else if(mode===4){
    const y=.277+s*.094*Math.cos(crank),z=.091+s*.094*Math.sin(crank)
    pedals[s===1?1:0].position.set(s*.107,y,z)
    const dy=.666-y-.08,dz=z-.02,l=.233,r=.26
    const bend=Math.acos(Math.max(-1,Math.min(1,(dy*dy+dz*dz-l*l-r*r)/(2*l*r))))
    leg.rotation.x=-Math.atan2(dz,dy)-Math.atan2(r*Math.sin(bend),l+r*Math.cos(bend))
    knee.rotation.x=bend
    arm.rotation.set(-1.12,0,.05*s)
   }else if(mode===1)arm.rotation.set(-1.45,0,.045*s)
   else if(s===1)arm.rotation.set(-.18-.1*Math.sin(phase)*effort,0,.32)
  }
 }
}
