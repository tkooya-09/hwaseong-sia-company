import assert from 'node:assert/strict'
import * as T from '../src/game/three.module.js'
import {streetLife,sidewalkRun,finishWalkways} from '../src/street-life.js'
import {roadFrame} from '../src/streetscape.js'
import {types,read,shopGroups} from '../sculta/models.js'
const shops=Object.values(shopGroups).flat()
assert.equal(new Set(shops).size,100)
shops.forEach((s,j)=>assert.equal(read(s+' 5번').k,220+j))
const scene=new T.Scene(),block=new T.Group(),draw=streetLife(),seen=new Set()
scene.add(block)
for(let n=0;n<420;n++){
 const width=[6,10,18][n%3],z=n*320
 block.userData.walkways=[]
 for(const d of [-1,1])for(const f of [-1,0,1]){
  const road=z+f*42
  sidewalkRun(block,roadFrame([-100,road],[100,road],0,0,width),d,width,1.6,0,200)
 }
 finishWalkways(block,{buildings:[],water:[],parks:n%4===0?[[[-120,z-60],[120,z+60]]]:[],canopy:[],clear:()=>true},[],[])
 draw(scene,0,z,n*5)
 const group=scene.getObjectByName('거리 풍경 · 가상 배치'),people=group.getObjectByName('보도 산책자')
 assert.ok(group.userData.count>0&&group.userData.count<=48)
 assert.ok(people.count>0&&people.count<=people.instanceMatrix.count)
 const init=people.instanceMatrix.array[12]
 draw(scene,0,z,n*5+.17)
 if(!n)assert.notEqual(init,people.instanceMatrix.array[12])
 for(const obj of group.getObjectByName('보도 시설물 배치').children){
  seen.add(obj.name)
  assert.ok(Math.abs(obj.position.z-z-Math.round((obj.position.z-z)/42)*42)>width/2)
 }
}
assert.deepEqual(types.slice(120,220).filter(s=>!seen.has(s)),[])
draw(scene,0,0,0,true)
assert.equal(scene.getObjectByName('거리 풍경 · 가상 배치').visible,false)
console.log('All 100 fixtures reached on sampled streets, 100 shop names matched, crowd movement and limits passed')
