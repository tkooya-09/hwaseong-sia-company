import assert from 'node:assert/strict'
import {GLTFLoader} from '../src/game/vendor/loaders/GLTFLoader.js'
import {sculpt,sculpted} from '../sculta/sculpt.js'
import {glb,stl} from '../sculta/car-files.js'
import {textured} from '../sculta/photo.js'
import {model} from '../src/studio-drive.js'
import {types,read} from '../sculta/models.js'
import {limit} from '../sculta/catalog.js'
import * as T from '../src/game/three.module.js'
let count=0
for(const [k,name] of types.entries()){
 if(!sculpted(k))continue
 count++
 for(const hd of [true,false]){
  const opt={...read(name+' '+(hd?limit(k):1)+'번'),hd}
  const raw=sculpt(opt),bytes=glb(raw)
  const doc=await new GLTFLoader().parseAsync(bytes.buffer,'')
  const size=new T.Box3().setFromObject(doc.scene).getSize(new T.Vector3())
  assert.ok(size.toArray().every(x=>Number.isFinite(x)&&x>0),name)
  if(k>=320&&k<330){
   assert.deepEqual(doc.animations.map(a=>a.name),['Idle','Walk','Wave'])
   assert.ok(doc.scene.getObjectByName('ShoulderR'))
   assert.ok(stl(raw).byteLength>84)
   continue
  }
  let triangles=0
  for(const m of doc.scene.children){
   const g=m.geometry
   assert.ok(g.attributes.normal.array.every(Number.isFinite))
   assert.ok(g.index.array.every(i=>i<g.attributes.position.count))
   triangles+=g.index.count/3
  }
  assert.equal(stl(doc.scene).byteLength,84+triangles*50)
  const packed=await textured(bytes,k,key=>key+'.jpg')
  const json=JSON.parse(new TextDecoder().decode(packed.slice(20,20+new DataView(packed.buffer).getUint32(12,true))))
  if(k>=10&&(k<65||k>=90)){assert.equal(packed,bytes);continue}
  assert.ok(json.images.length)
  assert.ok(json.meshes.some(m=>m.primitives[0].attributes.TEXCOORD_0!==undefined))
 }
}
assert.equal(count,407)
for(const k of Array.from({length:20},(_,i)=>20+i)){
 const car=await model({k,n:83,hd:false,haul:true})
 assert.equal(car.children.filter(o=>o.name.startsWith('axle')).length,4)
}
console.log('407 model families, both quality levels, UVs, GLB, STL, 20 drive vehicles passed')

const fixtures=types.slice(120,220)
assert.equal(new Set(fixtures).size,100)
assert.equal(read('전신주 7번').k,130)
assert.equal(read('맨홀 뚜껑 1번').k,120)
for(const [id,name] of fixtures.entries()){
 const k=120+id,base=await model({k,n:1,hd:false}),large=await model({k,n:100,hd:true})
 const bounds=obj=>new T.Box3().setFromObject(obj).getSize(new T.Vector3())
 const small=bounds(base),big=bounds(large)
 assert.ok(small.x<big.x&&small.y<big.y&&small.z<big.z,name)
}
console.log('100 street fixtures passed drive integration and size checks')
