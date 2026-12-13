import assert from 'node:assert/strict'
import * as T from '../src/game/three.module.js'
import {bake} from '../src/drive-hd-worker.js'
import {actors,unpack} from '../src/drive-hd.js'
const scene=new T.Scene(),pool=actors(scene,1)
for(const start of [320,20])for(let k=start;k<start+(start===320?10:20);k++){
 const data=bake(k)
 assert.ok(data.arrays.position.every(Number.isFinite))
 unpack(data)
 pool.reset()
 const person=k>=320
 const draw=p=>person?pool.person(0,0,0,0,k,p,1):pool.vehicle({model:{k:k-20},roll:p},new T.Object3D())
 assert.ok(draw(0))
 const root=scene.children.find(o=>o.visible),mesh=root.children[0]
 assert.equal(root.userData.studioKind,k)
 assert.ok(mesh.isSkinnedMesh)
 scene.updateMatrixWorld()
 const box=new T.Box3().setFromObject(root,true),size=box.getSize(new T.Vector3())
 assert.ok(Math.abs(box.min.y)<.01&&size.y>.5,k+' '+box.min.y)
 if(!person){
  assert.ok(size.z<=10.341&&size.x<=2.681)
  assert.equal(mesh.skeleton.bones.length,5)
 }
 pool.reset()
 assert.ok(draw(.64))
 assert.ok(root.visible)
 assert.equal(scene.children.filter(o=>o.visible).length,1)
 assert.ok(mesh.skeleton.bones.some(b=>Math.abs(b.rotation.x)>.1))
}
console.log('HD actors: 20 vehicles, 10 people, floor contact, rig animation and pool reuse passed')
import {roadsideTrees} from '../src/drive-hd.js'
for(const k of [68,76]){
 unpack(bake(k))
 const trees=roadsideTrees(scene),planes=Array.from({length:3},()=>new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshBasicMaterial(),1))
 const original=new T.Matrix4().makeScale(4,8,1).setPosition(1,4,2)
 for(const mesh of planes)mesh.setMatrixAt(0,original)
 trees.update([{k,planes}],1,2)
 assert.equal(planes[0].instanceMatrix.array[5],0)
 trees.clear()
 for(const mesh of planes)assert.equal(mesh.instanceMatrix.array[5],8)
}
console.log('Both studio tree species replace and restore all three billboards')
