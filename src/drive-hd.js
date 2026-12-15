import {people,driveRole,legAngles} from '../sculta/live.js'
import {current,revision} from '../sculta/revision.js'
import * as T from './game/three.module.js'
export const enabled=typeof location!=='undefined'&&new URLSearchParams(location.search).get('models')!=='off'&&/dongtan\.html$/.test(location.pathname)
const cache=new Map(),pending=new Set(),queue=[]
let worker,busy=false,failed=false
const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.62})
export function unpack({k,joints,unit,arrays}){
 const {position,normal,color,skinIndex,index}=arrays
 const g=new T.BufferGeometry(),weights=new Uint8Array(skinIndex.length)
 for(let i=0;i<weights.length;i+=4)weights[i]=255
 for(const [key,arr,n,norm] of [['position',position,3],['normal',normal,3],['color',color,3,true],['skinIndex',skinIndex,4],['skinWeight',weights,4,true]])g.setAttribute(key,new T.BufferAttribute(arr,n,norm))
 g.setIndex(new T.BufferAttribute(index,1));g.computeBoundingBox();g.computeBoundingSphere()
 const person=driveRole(k)==='person',bus=k===21||k===36,b=g.boundingBox,size=b.getSize(new T.Vector3())
 const scale=person?new T.Vector3(1,1,1):new T.Vector3(Math.min(1,(bus?2.68:2.13)/size.x),Math.min(1,(bus?3.35:2.48)/size.y),(bus?10.34:4.42)/size.z)
 const center=b.getCenter(new T.Vector3())
 const offset=person?new T.Vector3():new T.Vector3(-center.x,-b.min.y,-center.z).multiply(scale)
 cache.set(k,{k,g,joints,unit,scale,offset})
}
function pump(){
 if(busy||failed||!queue.length)return
 if(!worker){
  try{
   busy=true
   worker=new Worker(current('./drive-hd-worker.js',import.meta.url),{type:'module'})
   worker.onmessage=({data})=>{
    if(data.ready){
     if(data.revision!==revision){failed=true;worker.terminate();return}
    }else if(data.error)console.warn('SIA HD',data.k,data.error)
    else unpack(data)
    busy=false;pump()
   }
   worker.onerror=()=>{failed=true;worker.terminate()}
   return
  }catch{failed=true;return}
 }
 busy=true;worker.postMessage(queue.shift())
}
function request(k){
 if(cache.has(k))return cache.get(k)
 if(!failed&&!pending.has(k)&&typeof Worker!=='undefined'){
  pending.add(k);queue.push(k);pump()
 }
}
function actor({k,g,joints,unit,scale,offset}){
 const root=new T.Group(),mesh=new T.SkinnedMesh(g,material),bones={}
 root.name='SIA HD '+k;root.userData.studioKind=k
 root.add(mesh)
 for(const [key,{p,parent}] of Object.entries(joints)){
  const bone=bones[key]=new T.Bone()
  bone.name=key;bone.position.fromArray(p)
  if(parent)bone.position.sub(new T.Vector3().fromArray(joints[parent].p))
  ;(bones[parent]||mesh).add(bone)
 }
 mesh.bind(new T.Skeleton(Object.values(bones)))
 mesh.position.copy(offset);mesh.scale.copy(scale)
 mesh.boundingSphere=g.boundingSphere.clone();mesh.boundingSphere.radius*=1.3
 mesh.castShadow=true;mesh.receiveShadow=true
 return {root,bones,unit,joints}
}
// Retain each rig between frames, including its GPU bone texture.
export function actors(scene,limit){
 const slots=new Map()
 let count=0
 function take(k){
  if(count>=limit)return
  const spec=request(k)
  if(!spec)return
  let list=slots.get(k)
  if(!list)slots.set(k,list=[])
  let item=list.find(o=>!o.root.visible)
  if(!item){item=actor(spec);list.push(item);scene.add(item.root)}
  item.root.visible=true;count++
  return item
 }
 return {
  reset(){count=0;for(const list of slots.values())for(const o of list)o.root.visible=false},
  vehicle(v,base){
   const item=take(20+v.model.k)
   if(!item)return false
   const {root,bones,joints}=item
   root.position.copy(base.position);root.quaternion.copy(base.quaternion);root.rotateY(Math.PI)
   for(const [key,joint] of Object.entries(joints))if(joint.radius)bones[key].rotation.x=v.roll/joint.radius
   return true
  },
  person(x,y,z,yaw,seed,phase,effort,size=1){
   if(!people.length)return false
   const item=take(people[(seed>>>0)%people.length])
   if(!item)return false
   const {root,bones:B,unit}=item
   root.scale.setScalar(size);root.position.set(x,y,z);root.rotation.y=yaw
   const p=phase*1.75,step=Math.sin(p)*effort,t=performance.now()*.001+seed%23
   B.Body.position.y=unit*(.56-.032*step*step)
   B.Head.rotation.set(.024*Math.sin(t*2),.075*Math.sin(t),.025*step)
   for(const side of ['L','R']){
    const s=side==='L'?1:-1
    B['Eye'+side].scale.y=Math.min(1,Math.max(.1,Math.abs(t%5-4.9)*10))
    B['Shoulder'+side].rotation.set(s*.44*step,0,s*.035)
    const [hip,knee]=legAngles(s,p,effort)
    B['Hip'+side].rotation.x=hip
    B['Knee'+side].rotation.x=knee
    B['Foot'+side].rotation.x=-hip-knee
   }
   return true
  }
 }
}

// Swap the three crossed planes together. Restore them before changing tiles or views.
export function roadsideTrees(parent){
 const hidden=[],pool=[],zero=new T.Matrix4().makeScale(0,0,0)
 function clear(){
  for(const {mesh,i,original} of hidden){mesh.setMatrixAt(i,original);mesh.instanceMatrix.needsUpdate=true}
  hidden.length=0
  for(const tree of pool)tree.visible=false
 }
 function update(groups,x,z){
  clear()
  const nearby=[]
  for(const {k,planes,park} of groups){
   if(planes.length!==(park?2:3))continue
   const arr=planes[0].instanceMatrix.array
   for(let i=0;i<planes[0].count;i++){
    const X=arr[i*16+12],Z=arr[i*16+14],d=(X-x)**2+(Z-z)**2
    if(d<32**2)nearby.push({k,planes,i,X,Z,d,level:arr[i*16+13]-arr[i*16+5]/2,h:arr[i*16+5],park})
   }
  }
  nearby.sort((a,b)=>a.d-b.d)
  let used=0
  for(const {k,planes,i,X,Z,h,level,park} of nearby.slice(0,7)){
   const spec=request(k)
   if(!spec)continue
   let tree=pool[used]
   if(!tree){tree=new T.Mesh(spec.g,material);tree.receiveShadow=true;tree.castShadow=true;parent.add(tree);pool.push(tree)}
   tree.visible=true;tree.geometry=spec.g;tree.userData.studioKind=k
   const b=spec.g.boundingBox,scale=h/(b.max.y-b.min.y)
   tree.scale.setScalar(scale);tree.layers.set(park?2:0);tree.position.set(X,level-b.min.y*scale,Z);tree.rotation.y=Z
   for(const mesh of planes){
    const original=new T.Matrix4()
    mesh.getMatrixAt(i,original);hidden.push({mesh,i,original})
    mesh.setMatrixAt(i,zero);mesh.instanceMatrix.needsUpdate=true
   }
   used++
  }
 }
 return {update,clear}
}
