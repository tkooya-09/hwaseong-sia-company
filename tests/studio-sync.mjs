import assert from 'node:assert/strict'
import {driveRole,driveModel,types,people,sculpt,buildCar} from '../sculta/live.js'
import {sculpt as originalShape} from '../sculta/sculpt.js'
import {buildCar as originalCar} from '../sculta/coupe.js'
assert.equal(sculpt,originalShape)
assert.equal(buildCar,originalCar)
const counts={}
for(const k of types.keys()){
 const role=driveRole(k)
 if(role)counts[role]=(counts[role]||0)+1
}
assert.deepEqual(counts,{vehicle:20,tree:2,fixture:100,person:10})
assert.deepEqual(people,[320,321,322,323,324,325,326,327,328,329])
for(const k of [20,68,120,320]){
 const model=driveModel(k,{n:1,hd:false})
 const reference=(k===20?buildCar:sculpt)({k,n:1,hd:true,rolling:true})
 function geometry(root){
  const parts=[]
  root.traverse(o=>{if(o.isMesh)parts.push([o.material.color.getHex(),o.geometry.attributes.position.array])})
  return parts
 }
 assert.deepEqual(geometry(model),geometry(reference))
}
for(const k of [-1,90,99999])assert.throws(()=>driveModel(k))
console.log('Shared HD generators, detailed model parity and incompatible model exclusions passed')
