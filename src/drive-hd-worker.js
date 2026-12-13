// Build only the studio's high-detail families. Pack each actor into one draw call.
import {driveRole,driveModel} from '../sculta/live.js'
import {revision} from '../sculta/revision.js'
import * as T from './game/three.module.js'
export function bake(k){
 const role=driveRole(k),person=role==='person'
 if(!['tree','vehicle','person'].includes(role))throw Error('Unknown studio actor')
 const obj=driveModel(k)
 if(person){
  for(const key of ['Body','Head','EyeR','EyeL','ShoulderR','ShoulderL','HipR','HipL','KneeR','KneeL','FootR','FootL']){
   if(!obj.userData.joints?.[key])throw Error('Unsupported rig')
  }
 }
 const joints=obj.userData.joints||{Body:{p:[0,0,0]}}
 if(!person)for(const m of obj.children)if(m.name.startsWith('axle')){
  joints[m.name]={p:m.position.toArray(),parent:'Body',radius:m.userData.radius}
 }
 const keys=Object.keys(joints),meshes=[]
 let vertices=0,indices=0
 obj.updateMatrixWorld()
 obj.traverse(o=>{if(o.isMesh){meshes.push(o);vertices+=o.geometry.attributes.position.count;indices+=o.geometry.index.count}})
 const position=new Float32Array(vertices*3),normal=new Float32Array(vertices*3)
 const color=new Uint8Array(vertices*3),skinIndex=new Uint8Array(vertices*4),index=new (vertices>65535?Uint32Array:Uint16Array)(indices)
 let v=0,i=0
 for(const m of meshes){
  const g=m.geometry.applyMatrix4(m.matrixWorld),c=m.material.color
  const bone=keys.indexOf(person?m.userData.joint:m.parent===obj?'Body':m.parent.name)
  if(bone<0)throw Error('Missing joint')
  position.set(g.attributes.position.array,v*3);normal.set(g.attributes.normal.array,v*3)
  for(const j of g.index.array)index[i++]=v+j
  const rgb=c.toArray().map(x=>Math.round(255*x))
  for(let j=0;j<g.attributes.position.count;j++,v++){
   color.set(rgb,3*v);skinIndex[v*4]=bone
  }
 }
 return {k,joints,unit:obj.userData.figure?.unit,arrays:{position,normal,color,skinIndex,index}}
}
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope){
 self.onmessage=({data:k})=>{
  try{
   const data=bake(k)
   self.postMessage(data,Object.values(data.arrays).map(a=>a.buffer))
  }catch(error){self.postMessage({k,error:error.message})}
 }
 self.postMessage({ready:true,revision})
}
