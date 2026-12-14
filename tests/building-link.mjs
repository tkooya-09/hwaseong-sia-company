import assert from 'node:assert/strict'
import {buildingSite,visibleSite} from '../src/building-link.js'
import {buildingFamilies,template} from '../src/west-studio.js'
import {kit,mappedParts,detailedOutline} from '../src/design-detail.js'
import {families,sculpted} from '../sculta/live.js'
import * as T from '../src/game/three.module.js'

for(const reverse of [true,false]){
 const polygon=[[10,20],[40,20],[40,33],[10,33]]
 if(reverse)polygon.reverse()
 for(const [tag,style] of Object.entries({apartments:'apartment',house:'house',industrial:'factory',warehouse:'factory',commercial:'retail',office:'office',hospital:'public',school:'school'})){
  const row=[polygon,13,0,[tag]],site=buildingSite(row)
  assert.equal(site.kind,style)
  const first=visibleSite(site,21,17),side=visibleSite(site,41,25)
  assert.ok(first.near&&side.near)
  assert.notDeepEqual(first.edges,side.edges)
  assert.equal(visibleSite(site,151,25),undefined)
  for(const view of [first,side]){
   const group=new T.Group(),batch=kit(group)
   mappedParts(batch,view);batch.flush()
   assert.ok(group.children.length)
   for(const m of group.children){
    assert.ok(m.instanceMatrix.array.every(Number.isFinite))
    assert.ok(m.instanceColor.array.every(Number.isFinite))
   }
  }
 }
 assert.equal(buildingSite([polygon,12,0,['construction']]),undefined)
 assert.equal(buildingSite([polygon,12,1]),undefined)
 const cutout=[polygon,9,0,['office']]
 cutout.holes=[[[20,24],[30,24],[30,30],[20,30]]]
 const group=new T.Group(),batch=kit(group)
 mappedParts(batch,visibleSite(buildingSite(cutout),21,17));batch.flush()
 for(const mesh of group.children)for(let i=0;i<mesh.count;i++){
  const m=new T.Matrix4();mesh.getMatrixAt(i,m)
  assert.ok(m.elements[13]<10)
 }
 for(const k of [2,3]){
  const preview=detailedOutline(polygon,12,k)
  assert.ok(preview.children.some(m=>m.isInstancedMesh))
 }
}
const ids=Object.values(buildingFamilies).flat()
const catalog=['주택','산업시설','상업시설'].flatMap(f=>Object.values(families[f]).flat())
assert.equal(new Set(ids).size,catalog.length+1)
for(const k of catalog){
 assert.ok(ids.includes(k)&&sculpted(k))
 const {g,size}=template(k,k<320?101:1,true)
 assert.ok(size.toArray().every(v=>Number.isFinite(v)&&v>0))
 assert.ok(g.attributes.position.array.every(Number.isFinite))
 g.dispose()
}
console.log('Both windings, side facades, courtyards, exemptions, gallery previews and',ids.length,'regional designs passed')
