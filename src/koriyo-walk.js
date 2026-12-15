import * as T from './game/three.module.js'
import {GLTFLoader} from './game/vendor/loaders/GLTFLoader.js'
export function companion(){
 const root=new T.Group(),joints={}
 let head,restYaw=0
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
    if(k==='head'){head=o;restYaw=o.rotation.y}
    if(o.isMesh)o.castShadow=true
   })
   root.add(pivot);ready=true
  }catch(e){console.warn('도보 모형',e)}
 }
 return (scene,x,y,z,yaw,show,neck=0)=>{
  if(!show){root.visible=false;lastX=undefined;return false}
  if(!loading)void load()
  if(!ready)return false
  if(root.parent!==scene)scene.add(root)
  const d=lastX===undefined?0:Math.min(.35,Math.hypot(x-lastX,z-lastZ))
  lastX=x;lastZ=z;phase+=d*4.1
  const swing=d>.0001?Math.sin(phase)*.46:0
  for(const [k,[o,base]] of Object.entries(joints))
   o.rotation.x=base+swing*(k.startsWith('left')?1:-1)*(k.endsWith('hip')?1:-.7)
  if(head)head.rotation.y=restYaw-neck
  root.visible=true;root.position.set(x,y+Math.abs(swing)*.09,z);root.rotation.y=Math.PI-yaw
  return true
 }
}
