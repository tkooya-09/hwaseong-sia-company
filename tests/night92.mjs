import assert from 'node:assert/strict'
import * as T from '../src/game/three.module.js'
import {streetShop} from '../src/retail-frontage.js'
import {windowStacks} from '../src/facade91.js'
import {lightBatch,streetPool,shopBrightness} from '../src/street-light92.js'
assert.equal(shopBrightness(21),1)
assert.equal(shopBrightness(3),.25)
assert.ok(shopBrightness(0)>shopBrightness(1))
for(let i=0;i<24;i++){
 const angle=i*Math.PI/12,x=Math.cos(angle),z=Math.sin(angle),o=new T.Object3D()
 streetPool(o,4,6,x,z)
 const axis=new T.Vector3(0,1,0).applyQuaternion(o.quaternion)
 assert.ok(Math.abs(axis.y)<1e-6&&Math.abs(axis.x*x+axis.z*z)<1e-6)
}
const s=new T.Scene(),b=lightBatch(T)
assert.equal(b.attach(s),undefined)
let signs=0,quads=0
const draw=(c,...pts)=>{assert.ok(pts.flat().every(Number.isFinite));quads++}
for(const floor of [1,2])for(const dir of [-1,1])for(const style of ['glass','timber','pub','awning','marquee','warehouse','stairs','wallSign']){
 const row=[[[0,0],[9,0],[9,dir*8],[0,dir*8]],16],boards=[]
 row.streetShops=[{edge:0,style,floor,text:'fixture',trim:'#fff',background:'#666'}]
 streetShop(row,draw,boards,(t,p,k,...corners)=>{
  if(k===2)assert.equal(floor,1)
  assert.ok(corners.every(([x,y,z])=>dir*z<=0&&x>=0&&x<=9&&y>0&&y<=16))
  b.light(t,p,k,...corners)
 })
 assert.ok(boards.every(a=>a.name==='fixture'))
 signs+=boards.length
}
for(const entry of [true,false]){
 let count=0
 windowStacks({length:24,columns:8,base:3.2,top:31.6,core:.5,seed:3,entry,floors:10,
 point:(t,h,d)=>[24*t,h,d]},draw,()=>{},(...args)=>{count++;b.light(...args)})
 assert.equal(count,entry?4:0)
}
const m=b.attach(s)
assert.equal(s.children.length,1)
assert.equal(m.layers.mask,2)
assert.equal(m.material.depthWrite,false)
for(const attr of Object.values(m.geometry.attributes))assert.ok(attr.array.every(Number.isFinite))
assert.equal(m.geometry.attributes.position.count,m.geometry.attributes.color.count)
console.log({signs,quads,litFaces:m.geometry.index.count/6})
