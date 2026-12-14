import assert from 'node:assert/strict'
import * as T from '../src/game/three.module.js'
import {wallDistance,shopsAt} from '../src/on-foot.js'
import {streetLife} from '../src/street-life.js'
import {fitting,fittings} from '../src/traffic-detail.js'
import {types,driveRole,families,limit,read} from '../sculta/live.js'

const ring=[[0,0],[18,0],[18,9],[0,9],[0,0]],row=[ring,12]
assert.equal(wallDistance(ring,8,3),0)
assert.equal(wallDistance(ring,8,-5.5),5.5)
assert.equal(wallDistance(ring,-3,-4),5)
row.tenants=[{name:'조은약국',id:0,row:2}]
row.streetShops=[{text:'조은약국'},{text:'카페'},{text:'폐점',status:true}]
assert.deepEqual(shopsAt(row).map(s=>s.name),['조은약국','카페'])
const ids=Object.values(families).flatMap(f=>Object.values(f).flat())
assert.deepEqual(ids.sort((a,b)=>a-b),[...types.keys()])
for(const k of ids)assert.equal(read(types[k]+' '+limit(k)+'번').k,k)
const traffic=Object.values(families.교통시설물).flat()
assert.equal(traffic.length,48)
for(const k of traffic){
 if(driveRole(k)==='fixture')continue
 assert.ok(fittings.includes(k))
 assert.ok(fitting(k).length&&fitting(k).every(piece=>piece.slice(1).every(Number.isFinite)))
}
const scene=new T.Scene(),block=new T.Group(),update=streetLife()
scene.add(block)
block.userData={
 surveyPlot:{buildings:[row],parks:[],water:[ring]},
 frontDetails:['school','apartment','retail'].map((kind,i)=>({x:i,z:1,kind,edge:0,row})),
 lampSites:[[1,1,1,0]],footCrossings:[{x:1,z:2,yaw:0}],
 gardenSites:Array.from({length:8},(_,i)=>[i,1,i*3,.03])
}
update(scene,0,0,0)
const trim=scene.getObjectByName('자료실 · 학교 아파트 상가')
assert.ok(trim.children.length)
for(const o of trim.children)assert.ok(o.instanceMatrix.array.every(Number.isFinite))
const beds=scene.getObjectByName('자료실 · 가로 정원과 교통시설')
for(const k of [79,80,81,82,83,84,85,86,87,111,164]){
 const part=beds.children.find(p=>p.userData.studioKind===k)
 assert.ok(part?.count>0&&part.instanceMatrix.array.every(Number.isFinite),types[k])
}
update(scene,200,200,8)
assert.ok(!trim.children.length&&beds.children.every(p=>!p.count))
console.log(types.length,'catalog types, 48 transport assets, shop proximity, landscaping and facade streaming passed')
