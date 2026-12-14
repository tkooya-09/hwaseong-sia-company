import {gameMap,design} from '../sculta/live.js'
// Authoring and the drive share identical part definitions. No WASM in the render loop.
import * as T from './game/three.module.js'
import {sites} from './sculta-sites.js'
export function assignModels(data,district,block){
 let count=0
 for(const [id,i,x,z,yaw,w,d] of sites[district]){
  const b=i>=0?data.buildings[i]:null
  if(i>=0){
   if(!b||b[2]||b[3]?.[1]||b.streetShops?.length||b.apartmentSign||b.businessNames?.size||!b[0].some(([a,c])=>Math.hypot(a-x,c-z)<Math.hypot(w,d)))continue
   b.siaShape=true
  }
  const chunk=block(b?b[0][0]:[x,z])
  ;(chunk.siaModels??=[]).push({id,x,z,yaw,w,d,h:b?.[1]})
  count++
 }
 return count
}
export function drawModels(scene,models){
 if(!models?.length)return
 const boxes=[],round=[],walls=[],part=new T.Object3D(),base=new T.Object3D()
 const groups=[boxes,round,walls],batches=[],sites=[]
 for(const {id,x,z,yaw,w,d,h} of models){
  const from=groups.map(list=>list.length)
  const parts=[]
  let minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity,top=0
  design({k:Math.floor(id/50),n:id%50+1},(c,x,y,z,W,H,D,shape)=>{
   if(shape){const [r,l]=shape.match(/[\d.]+/g).map(Number);W=H=r*2;D=l}
   minX=Math.min(minX,x-W/2);maxX=Math.max(maxX,x+W/2);minZ=Math.min(minZ,z-D/2);maxZ=Math.max(maxZ,z+D/2);top=Math.max(top,y+H/2)
   parts.push([c,x,y,z,W,H,D,!!shape])
  })
  base.position.set(x,.045,z);base.rotation.y=yaw
  if(w)base.scale.set(.96*w/(maxX-minX),h/top,.96*d/(maxZ-minZ))
  else base.scale.setScalar(1)
  base.updateMatrix()
  for(const [c,x,y,z,W,H,D,cyl] of parts){
   part.position.set(x-(maxX+minX)/2,y,z-(maxZ+minZ)/2)
   part.scale.set(W,H,D);part.updateMatrix()
   ;(cyl?round:w&&['eaeae3','a8bec5'].includes(c)?walls:boxes).push([part.matrix.clone().premultiply(base.matrix),new T.Color('#'+c)])
  }
  if(id<500&&w&&d&&h)sites.push({k:Math.floor(id/50),n:id%50+1,x,z,yaw,w:w*.96,d:d*.96,h,
   ranges:groups.map((list,i)=>[from[i],list.length])})
 }
 for(const [index,parts] of groups.entries()){
  if(!parts.length)continue
  const geo=parts!==round?new T.BoxGeometry():new T.CylinderGeometry(.5,.5,1,16).rotateX(Math.PI/2)
  const map=parts===walls&&typeof document!=='undefined'?gameMap(T,'wall',3):null
  const mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.73,map,bumpMap:map,bumpScale:.014}),parts.length)
  mesh.name='SIA Sculta';mesh.userData.siaCount=models.length;mesh.receiveShadow=true
  parts.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
  scene.add(mesh);batches[index]=mesh
 }
 for(const site of sites){
  site.parent=scene
  site.batches=batches
  ;(scene.userData.studioBuildings??=[]).push(site)
 }
}
