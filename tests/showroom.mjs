import assert from 'node:assert/strict'
import {GLTFLoader} from '../src/game/vendor/loaders/GLTFLoader.js'
import {types,read} from '../sculta/models.js'
import {families,limit} from '../sculta/catalog.js'
import {vehicle,buildCar} from '../sculta/coupe.js'
import {glb,stl} from '../sculta/car-files.js'

const ids=Object.values(families).flatMap(f=>Object.values(f).flat())
assert.deepEqual([...ids].sort((a,b)=>a-b),types.map((_,i)=>i))
assert.equal(ids.reduce((sum,k)=>sum+limit(k),0),31000)
for(const k of ids){
 assert.equal(read(types[k]+' '+limit(k)+'번').k,k)
 if(!vehicle(k))continue
 for(const hd of [false,true]){
  const car=buildCar({k,n:hd?100:1,hd})
  const raw=glb(car)
  const {scene}=await new GLTFLoader().parseAsync(raw.buffer,'')
  assert.equal(scene.children.length,car.children.length)
  let count=0
  for(const {geometry:g} of scene.children){
   assert.ok(g.attributes.position.array.every(Number.isFinite))
   assert.ok(g.attributes.normal.array.every(Number.isFinite))
   assert.ok(g.index.array.every(i=>i<g.attributes.position.count))
   count+=g.index.count/3
  }
  assert.equal(stl(car).byteLength,84+50*count)
 }
}
console.log('Catalog and vehicle export checks passed')
