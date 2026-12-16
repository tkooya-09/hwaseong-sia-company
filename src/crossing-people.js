import {light} from './ped78.js'
import {neighborhood} from './neighbors72.js?v=jobs74'
import {actors,enabled} from './drive-hd.js?v=life53'
import * as T from './game/three.module.js';

// Vehicle green/amber ends at second 11 of the intersection's 26 s cycle.
export function walkState(clock,rule,index,width=16){
 const phase=(clock+rule.offset+rule.axis*13)%26;
 const start=12.25+index*.72,duration=Math.min(11.45,(width+1.35)/(1.29+index*.09))
 const progress=Math.min(1,Math.max(0,(phase-start)/duration))
 const remaining=light(clock,rule).green?25-phase:0
 // After stepping off, continue along the pavement, turn, then queue before the next light.
 const elapsed=phase<=start?phase+26-start-duration:phase-start-duration
 const u=Math.min(1,Math.max(0,elapsed/7))
 const sidewalk=3.2*Math.sin(Math.PI*u)**2
 const turn=Math.min(1,Math.max(0,elapsed/1.5))+Math.min(1,Math.max(0,(elapsed-3)/1))+Math.min(1,Math.max(0,(elapsed-5.5)/1.5))
 return {progress,remaining,sidewalk,turn,elapsed,walking:progress>0&&progress<1,cycle:Math.floor((clock+rule.offset+rule.axis*13)/26)};
}
// Shared articulated pedestrians, +Z forward. Two batches regardless of crowd size.
export function crowd(scene,max,name){
 const locals=neighborhood(scene,5)
 const detailed=enabled?actors(scene,5):null
 const mat=new T.MeshLambertMaterial()
 const cloth=new T.InstancedMesh(new T.SphereGeometry(.5,10,8),mat,max*42)
 const trim=new T.InstancedMesh(new T.BoxGeometry(),mat,max*10)
 for(const m of [cloth,trim]){
  m.name=name;m.count=0;m.frustumCulled=false;m.castShadow=true;scene.add(m)
 }
 const root=new T.Object3D(),piece=new T.Object3D(),matrix=new T.Matrix4(),color=new T.Color()
 const jackets=[0xeaae38,0x428da1,0xc55941,0x357c64,0x946aaa,0xf3e7cf,0x335989,0xcb7588]
 function part(c,x,y,z,w,h,d,rot=0,m=cloth){
  piece.position.set(x,y,z);piece.scale.set(w,h,d);piece.rotation.x=rot;piece.updateMatrix()
  m.setMatrixAt(m.count,matrix.multiplyMatrices(root.matrix,piece.matrix));m.setColorAt(m.count++,color.setHex(c))
 }
 function person(x,y,z,yaw,seed,phase,effort,detail,age){
  const size=age===0?.6:age===1?.8:age===2?.96:age===8?.95:1
  if(detail&&locals.person(x,y,z,yaw,seed,phase,effort,size,age))return
  if(detail&&detailed?.person(x,y,z,yaw,seed,phase,effort,size))return
  const coat=jackets[seed%8],hair=[0x332720,0x1e1c20,0x633f2b,0x514948][seed%4]
  const skin=[0xe9b392,0xc48a64,0xffce9c][seed%3],pants=[0x243750,0x384149,0x645444][seed%3]
  const height=size*(.88+.031*(seed%6)),bob=.026*Math.cos(phase*2)*effort,hip=.852-.041*effort-bob
  root.position.set(x,y,z);root.rotation.y=yaw;root.scale.setScalar(height);root.updateMatrix()
  const top=hip+.482
  part(coat,0,hip+.255,0,.459,.69,.303)
  part(pants,0,hip+.004,0,.38,.245,.268)
  part(skin,0,top+.087,0,.143,.233,.139)
  part(skin,0,top+.255,.023,.295,.369,.305)
  part(hair,0,top+.354,-.013,.328,.23,.339)
  part(hair,0,top+.247,-.091,.305,.278,.159)
  if(seed%3===0){
   part(coat,0,top+.428,0,.348,.134,.351)
   part(coat,0,top+.399,.175,.303,.036,.19)
  }else if(seed%3===1)part(hair,0,top+.241,-.188,.215,.333,.148,-.38)
  if(seed%2){
   part(0x263544,0,hip+.272,-.168,.327,.431,.168,.04,trim)
   part(0x54687d,0,hip+.213,-.262,.247,.179,.065,.04,trim)
  }
  if(detail){
   part(skin,0,top+.243,.174,.046,.062,.042)
   part(0x90473f,0,top+.182,.163,.067,.014,.019)
   part(0xfaf0dc,0,top+.009,0,.231,.093,.22)
  }
  for(const side of [-1,1]){
   if(detail){
    part(hair,side*.056,top+.269,.164,.029,.032,.023)
    part(skin,side*.142,top+.234,.006,.047,.086,.064)
    if(seed%2)part(0x33465a,side*.132,top-.099,.112,.044,.301,.045,0,trim)
   }
   // Solve two equal leg links from hip to the planted or swinging foot.
   const stride=phase+(side===1?0:Math.PI)
   const footZ=.28*Math.cos(stride)*effort,footY=.089+.128*Math.max(0,-Math.sin(stride))*effort
   const reach=Math.hypot(hip-footY,footZ),bend=Math.sqrt(Math.max(0,.386**2-reach**2/4))
   const kneeZ=footZ/2+bend*(hip-footY)/reach,kneeY=(hip+footY)/2+bend*footZ/reach
   const X=side*.102
   part(pants,X,(hip+kneeY)/2,kneeZ/2,.185,.509,.19,-Math.atan2(kneeZ,hip-kneeY))
   part(pants,X,(kneeY+footY)/2,(kneeZ+footZ)/2,.142,.48,.148,-Math.atan2(footZ-kneeZ,kneeY-footY))
   part(0x252931,X,footY-.019,footZ+.045,.164,.128,.286)
   part(0xe4ded2,X,footY-.068,footZ+.049,.155,.041,.252,0,trim)
   const angle=.441*Math.cos(stride)*effort,elbow=top-.288*Math.cos(angle),ez=-.288*Math.sin(angle)
   const fore=angle-.349
   part(coat,side*.233,(top+elbow)/2,ez*.5,.157,.381,.162,angle)
   part(coat,side*.255,elbow-.126*Math.cos(fore),ez-.126*Math.sin(fore),.134,.338,.136,fore)
   part(skin,side*.256,elbow-.291*Math.cos(fore),ez-.291*Math.sin(fore),.103,.148,.108,fore)
  }
 }
 return {person,reset(){locals.reset();detailed?.reset();cloth.count=trim.count=0},finish(){
  for(const m of [cloth,trim])if(m.count){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
 }}
}
export function crossingPeople(scene,sites){
 const people=crowd(scene,24,'횡단보도 보행자')
 // One batch for posts, light boxes, active lenses and five countdown bars.
 const lamps=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({toneMapped:false}),24*9)
 lamps.name='보행 신호 및 남은 시간';lamps.frustumCulled=false;scene.add(lamps)
 const o=new T.Object3D(),color=new T.Color()
 function beacon(p,s,left){
  function block(w,h,d,y,face,c){
   const across=s*(p.width/2+1.49-face)
   o.position.set(p.x-p.dz*across+p.dx*1.63,y,p.z+p.dx*across+p.dz*1.63)
   o.rotation.y=Math.atan2(-p.dz,p.dx);o.scale.set(w,h,d);o.updateMatrix()
   lamps.setMatrixAt(lamps.count,o.matrix);lamps.setColorAt(lamps.count++,color.setHex(c))
  }
  block(.095,2.2,.095,1.1,0,0x586373)
  block(.54,1.31,.23,2.32,0,0x19262e)
  block(.32,.31,.03,2.72,.121,left?0x342e34:0xff3830)
  block(.32,.31,.03,2.34,.121,left?0x2bff91:0x263f38)
  for(let j=0;j<5;j++)block(.32,.056,.03,1.78+j*.083,.121,left>j*2.6?0x50ff99:0x31413d)
 }
 return (clock,point)=>{
  lamps.count=0
  people.reset()
  if(!point)return
  const x=(point[0]-127.097)*88600,z=(37.2-point[1])*111195
  const dist=p=>(p.x-x)**2+(p.z-z)**2
  const nearby=sites.filter(p=>dist(p)<115**2&&!p.edge.level).sort((a,b)=>dist(a)-dist(b))
  for(const p of nearby.slice(0,12))for(let i=0;i<2;i++){
   const {progress,walking,cycle,remaining,sidewalk,turn,elapsed}=walkState(clock,p.rule,i,p.width)
   beacon(p,i?1:-1,remaining)
   const dir=(cycle+i)%2?-1:1,along=dir*(progress-.5)*(p.width+1.35),lane=(i?1:-1)*(.54+sidewalk)
   const base=Math.atan2(-p.dz*dir,p.dx*dir)
   const yaw=walking?base:base+(progress===0?Math.PI:0)+dir*(i?1:-1)*(progress===0?-1:1)*Math.PI*(turn<=1?turn/2:turn<=2?turn-.5:2.5-turn/2)
   const effort=walking?1:Math.abs(Math.sin(2*Math.PI*Math.min(1,elapsed/7)))
   const y=.22+.07*Math.min(1,Math.max(0,(Math.abs(along)-p.width/2+.1)/.5))
   people.person(p.x-p.dz*along+p.dx*lane,y,p.z+p.dx*along+p.dz*lane,yaw,
     (p.node+i)>>>0,walking?progress*(p.width+1.35)*4.98:elapsed*6,effort,dist(p)<36**2)
  }
  lamps.instanceMatrix.needsUpdate=true
  if(lamps.instanceColor)lamps.instanceColor.needsUpdate=true
  people.finish()
 }
}
