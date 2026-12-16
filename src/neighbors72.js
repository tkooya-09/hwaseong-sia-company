import {uniform,vehicle} from './gear74.js'
import {models as citizens,workerType,aidFor} from './jobs74.js'
import * as T from './game/three.module.js'
import {portrait} from './portrait70.js?v=jobs74'
import {variant,bandFor} from './people73.js'

// Merge rigid pieces per joint. All instances of a look share buffers and face texture.
const library=new Map()
const cloth=new T.MeshLambertMaterial({vertexColors:true,toneMapped:false,side:T.DoubleSide})
function merge(group){
 const parts=group.children.filter(o=>o.isMesh&&!o.material.map)
 if(!parts.length)return
 const positions=[],normals=[],colors=[],indices=[]
 for(const part of parts){
  part.updateMatrix()
  const g=part.geometry.clone().applyMatrix4(part.matrix)
  const {position,normal}=g.attributes,offset=positions.length/3
  for(let i=0;i<position.count;i++){
   positions.push(position.getX(i),position.getY(i),position.getZ(i))
   normals.push(normal.getX(i),normal.getY(i),normal.getZ(i))
   colors.push(part.material.color.r,part.material.color.g,part.material.color.b)
  }
  for(let i=0;i<(g.index?.count??position.count);i++)indices.push(offset+(g.index?g.index.getX(i):i))
  group.remove(part)
 }
 const g=new T.BufferGeometry()
 for(const [key,data] of [['position',positions],['normal',normals],['color',colors]])g.setAttribute(key,new T.Float32BufferAttribute(data,3))
 g.setIndex(indices)
 group.add(new T.Mesh(g,cloth))
}
function template(index,casual){
 const type=casual?index+200:index
 if(!library.has(type)){
  let {look}=citizens[index]
  if(casual){
   const clothes=citizens[(index*37+21)%100].look
   look={...look,o:clothes.o,coat:clothes.coat,badge:false,pack:false}
  }
  const p=portrait(look.girl,look,true)
  if(!casual&&citizens[index].job)uniform(p,citizens[index].job)
  p.head.name='head'
  for(const {s,arm,leg,knee} of p.joints){arm.name='arm'+s;leg.name='leg'+s;knee.name='knee'+s}
  p.root.traverse(o=>{if(o.isGroup)merge(o)})
  library.set(type,{root:p.root,face:p.face,users:0})
 }
 const entry=library.get(type)
 library.delete(type);library.set(type,entry);entry.users++
 // Only evict unused buffers. Several street scenes can share the same look.
 for(const [id,item] of library){
  if(library.size<=16)break
  if(item.users)continue
  item.root.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(o.material!==cloth)o.material.dispose()}})
  item.face.tex.dispose();library.delete(id)
 }
 return entry
}
export function actor(type,mode=0,casual=false){
 const {band,build:shape}=citizens[type]
 let live=true
 const base=template(type,casual&&type>=100),mesh=base.root.clone(),head=mesh.getObjectByName('head')
 const joints=[-1,1].map(s=>({s,arm:mesh.getObjectByName('arm'+s),leg:mesh.getObjectByName('leg'+s),knee:mesh.getObjectByName('knee'+s)}))
 const move=mode?vehicle(mesh,mode):null,body=mesh.children[0]
 return {mesh,type,mode,pose(x,y,z,yaw,phase,effort,size,build=shape,reach=0){
  const step=Math.sin(phase)*effort*[1.1,1.08,1.04,1,1,.96,.92,.9,.79][band],t=performance.now()*.001+type*.19
  base.face.draw(Math.abs(t%4.9-2.6)<.1?2:0,false)
  mesh.visible=true;mesh.scale.set(size*(.91+.045*build),size,size)
  mesh.position.set(x,y+(mode?0:.027*Math.abs(step)),z);mesh.rotation.y=yaw
  head.rotation.x=(band>=7?.071:0)+.019*Math.sin(t*1.8)
  head.rotation.y=.068*Math.sin(t)
  for(const {s,arm,leg,knee} of joints){
   leg.rotation.x=s*.56*step
   knee.rotation.x=.43*effort*Math.max(0,-s*Math.cos(phase))
   arm.rotation.set(-s*step*.51-(s===1?reach:0),0,.17*s)
  }
  move?.(body,joints,phase,effort,x,z)
 },dispose(){if(live){mesh.removeFromParent();base.users--;live=false}}}
}
const available=()=>typeof document!=='undefined'&&typeof Path2D!=='undefined'
export function resident(id,age,body,mode=0){
 if(!available())return null
 const type=workerType(id)??variant(id,bandFor(age)),a=actor(type,mode)
 const size=age<12?.56+.034*(age-3):age<16?.87+.026*(age-12):citizens[type].size
 a.update=(x,y,z,yaw,t,walking,checkout)=>a.pose(x,y,z,yaw,t*6+id,walking?1:0,size,body,checkout?1.27*Math.sin(Math.PI*Math.min(1,Math.max(0,t/5))):0)
 return a
}
export function neighborhood(scene,limit){
 const slots=[]
 let count=0
 return {reset(){for(const a of slots)a.mesh.visible=false;count=0},
 person(x,y,z,yaw,seed,phase,effort,size,age){
  if(!available()||count>=limit)return false
  const base=variant(seed,age),band=citizens[base].band
  const mode=age==null?0:aidFor(seed,band)
  const type=!mode&&band>=3&&band<=6&&(seed>>>0)%5===0?100+Math.floor((seed>>>0)/5)%100:base
  if(slots[count]?.type!==type||slots[count]?.mode!==mode){
   slots[count]?.dispose()
   slots[count]=actor(type,mode);scene.add(slots[count].mesh)
  }
  slots[count++].pose(x,y,z,yaw,phase,effort,citizens[type].size)
  return true
 }}
}
