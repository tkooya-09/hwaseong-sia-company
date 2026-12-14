import * as T from './game/three.module.js'
import {current} from '../sculta/revision.js'

// Upgrade existing models in place. Keep their heading, footprint and measured height.
// A tile can leave the scene while the worker is building its replacement.
// Only mute the ranges occupied by this one building in the shared district batches.
function replaceBatch(r,g){
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.73}))
 m.position.set(r.x,.045,r.z);m.rotation.y=r.yaw;m.receiveShadow=true
 m.userData.studio={k:r.k,n:r.n,hd:true};m.name='SIA HD '+r.k+' / '+r.n
 r.saved=r.ranges.map(([a,b],i)=>{
  if(a===b)return
  const attr=r.batches[i].instanceMatrix,original=attr.array.slice(a*16,b*16)
  attr.array.fill(0,a*16,b*16);attr.needsUpdate=true
  return original
 })
 r.mesh=m;r.parent.add(m)
}
function restoreBatch(r){
 if(!r.saved)return
 r.saved.forEach((data,i)=>{
  if(!data)return
  const attr=r.batches[i].instanceMatrix
  attr.array.set(data,r.ranges[i][0]*16);attr.needsUpdate=true
 })
 r.parent.remove(r.mesh);r.mesh.geometry.dispose();r.mesh.material.dispose()
 r.saved=null;r.mesh=null
}
export function nearBuildings(){
 let worker,pending,ready=false,disabled=false
 const active=new Set(),failed=new Set()
 function next(){
  if(pending||disabled||typeof Worker==='undefined')return
  const target=[...active].find(r=>!r.mesh?.userData.studio.hd&&!failed.has(r.k))
  if(!target)return
  try{
   if(!worker){
    worker=new Worker(current('./building-worker.js',import.meta.url),{type:'module'})
    worker.onerror=e=>{console.warn("건물 상세 모델",e.message);disabled=true;worker.terminate();pending=null}
    worker.onmessage=({data:{arrays,size,k,error,loaded}})=>{
     if(loaded){ready=true;next();return}
     const r=pending
     pending=null
     if(error){failed.add(k);console.warn("건물 상세 모델",k,error)}
     else if(active.has(r)&&(r.parent||r.mesh?.parent)&&size.every(v=>Number.isFinite(v)&&v>0)){
      const g=new T.BufferGeometry()
      for(const key of ['position','normal','color'])g.setAttribute(key,new T.BufferAttribute(arrays[key],3))
      g.setIndex(new T.BufferAttribute(arrays.index,1))
      if(r.batches)replaceBatch(r,g)
      else{r.mesh.geometry.dispose();r.mesh.geometry=g}
      const m=r.mesh
      m.scale.set(r.w/size[0],r.h/size[1],r.d/size[2])
      m.userData.studio.hd=true
     }
     next()
    }
   }
   if(!ready)return
   pending=target;worker.postMessage({k:target.k,n:target.n})
  }catch{disabled=true;worker?.terminate();pending=null}
 }
 return (blocks,x,z)=>{
  const previous=[...active]
  active.clear()
  const list=[]
  for(const b of blocks)for(const r of b.userData.studioBuildings||[]){
   const d=Math.hypot(r.x-x,r.z-z)
   if(d<70)list.push({r,d})
  }
  for(const {r} of list.sort((a,b)=>a.d-b.d).slice(0,4))active.add(r)
  for(const r of previous)if(!active.has(r))restoreBatch(r)
  next()
 }
}
