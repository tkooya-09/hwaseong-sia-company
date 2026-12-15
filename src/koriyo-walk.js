import * as T from './game/three.module.js'
import {GLTFLoader} from './game/vendor/loaders/GLTFLoader.js'
export function companion(){
 const root=new T.Group(),joints={}
 const eyes=[],mouth=[],brows=[]
 let head,tail,restYaw=0,clock=0,weight=0
 let loading=false,ready=false,phase=0,lastX,lastZ
 async function load(){
  loading=true
  try{
   const {scene}=await new GLTFLoader().loadAsync('./assets/koriyo-sculpt/koriyo.glb?v=24')
   const box=new T.Box3().setFromObject(scene),center=box.getCenter(new T.Vector3())
   const scale=1.38/(box.max.y-box.min.y)
   const pivot=new T.Group();pivot.add(scene);pivot.scale.setScalar(scale)
   pivot.position.set(-center.x*scale,-box.min.y*scale,-center.z*scale)
   scene.traverse(o=>{
    const k=o.name.toLowerCase().replace(/[^a-z]/g,'')
    if(['lefthip','righthip','leftshoulder','rightshoulder'].includes(k))joints[k]=[o,o.rotation.x]
    if(k==='curvedstripedtail')tail=o
    if(k==='lefteye'||k==='righteye')eyes.push([o,o.scale.y])
    if(['smileopening','tongue','upperlip'].includes(k))mouth.push([o,o.scale.x,o.scale.y,o.position.y])
    if(k==='kindeyebrow')brows.push([o,o.position.y])
    if(k==='head'){head=o;restYaw=o.rotation.y}
    if(o.isMesh)o.castShadow=true
   })
   if(tail){
    // The sculpt stores the tail in body coordinates. Rotate about its attachment.
    const hinge=new T.Group()
    hinge.position.set(0,.67,-.15)
    tail.parent.add(hinge);hinge.add(tail);tail.position.sub(hinge.position)
    tail=hinge
   }
   root.add(pivot);ready=true
  }catch(e){console.warn('도보 모형',e)}
 }
 return (scene,x,y,z,yaw,show,neck=0,motion={},dt=1/60)=>{
  if(!show){root.visible=false;lastX=undefined;weight=0;return false}
  if(!loading)void load()
  if(!ready)return false
  if(root.parent!==scene)scene.add(root)
  const d=lastX===undefined?0:Math.hypot(x-lastX,z-lastZ)
  lastX=x;lastZ=z;clock+=dt
  const speed=motion.pace??d/dt,run=Math.min(1,Math.max(0,(speed-2.5)/2.5))
  const climb=motion.onSteps?1:Math.min(1,Math.abs(motion.slope||0)*5)
  weight+=(Math.min(1,speed/.9)-weight)*(1-Math.exp(-14*dt))
  phase+=Math.min(1.4,d*(4.1-run*1.55+climb*1.7))
  const sit=motion.sit||0,air=motion.air||0
  const wave=Math.min(1,(motion.wave||0)*5,Math.max(0,(1.9-(motion.wave||0))*6))
  const smile=Math.max(wave,sit*.45,air*.7)
  const blink=Math.max(0,1-Math.abs(clock%4.9-2.6)/.13)
  for(const [o,y] of eyes)o.scale.y=y*(1-.96*blink)*(1-.24*smile)
  for(const [o,x,y,h] of mouth){
   o.scale.x=x*(1+.22*smile);o.scale.y=y*(1+.14*smile);o.position.y=h+.018*smile
  }
  for(const [o,h] of brows)o.position.y=h+.043*smile
  const swing=Math.sin(phase)*weight*(1-sit)*(1-air)
  for(const [k,[o,base]] of Object.entries(joints)){
   const side=k.startsWith('left')?1:-1
   const hip=k.endsWith('hip')
   o.rotation.x=base+side*swing*(hip ? .46+.14*run+.16*climb:-.38-.38*run-.09*climb)
   o.rotation.y=hip?0:side*.07*weight*Math.cos(phase)
   o.rotation.z=hip?0:-side*air*.94
   if(hip)o.rotation.x-=sit*1.42+air*.69
   else o.rotation.x-=sit*.31+air*.41
   if(k==='rightshoulder'){
    o.rotation.z+=wave*(1.49+.31*Math.sin(12*clock))
    o.rotation.y-=wave*.48
   }
  }
  if(tail){
   tail.rotation.y=.055*Math.sin(clock*2.2)+weight*(.21+.12*run)*Math.sin(phase-.7)+neck*.22
   tail.rotation.x=-.35*sit+.035*Math.sin(clock*2.7)+weight*(.09*Math.cos(phase*2-.4)+.14*run)
  }
  if(head){
   head.rotation.y=restYaw-neck
   head.rotation.x=-.4*(motion.slope||0)+.022*weight*Math.cos(2*phase)
  }
  root.visible=true
  root.position.set(x,y+Math.abs(swing)*(.038+.028*run+.035*climb),z)
  root.rotation.y=Math.PI-yaw
  return true
 }
}
