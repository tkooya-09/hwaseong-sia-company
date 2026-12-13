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
  assert.ok(json.images.length)
  assert.ok(json.meshes.some(m=>m.primitives[0].attributes.TEXCOORD_0!==undefined))
 }
}
assert.equal(count,48)
for(const k of [20,22,23,24,25,26,32,33,34,35]){
 const car=await model({k,n:83,hd:false})
 assert.equal(car.children.filter(o=>o.name.startsWith('axle')).length,4)
}
console.log('48 model families, both quality levels, UVs, GLB, STL, 10 drive vehicles passed')
