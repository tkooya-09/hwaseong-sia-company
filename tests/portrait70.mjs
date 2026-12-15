import assert from 'node:assert/strict'
import * as T from '../src/game/three.module.js'
import {portrait} from '../src/portrait70.js'
import {selectHero,heroName,companion} from '../src/cast70.js'
let draws=0
globalThis.Path2D=class{}
const ctx=new Proxy({fillRect(){draws++}},{get:(o,k)=>o[k]||(()=>({addColorStop(){}}))})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
for(const girl of [true,false]){
 const {root,update}=portrait(girl)
 const scene=new T.Scene()
 update(scene,0,0,0,Math.PI,true)
 const bb=new T.Box3().setFromObject(root,true)
 assert.ok(Math.abs(bb.min.y)<.015&&bb.max.y>1.64&&bb.max.y<1.8)
 const before=draws
 for(let n=0;n<300;n++){
  update(scene,n*.014,0,1,n/120,true,.27,{wave:n<100?n/60:0,sit:n>220?1:0},1/60)
 }
 assert.ok(draws>=before+5)
 root.updateMatrixWorld()
 root.traverse(m=>assert.ok(m.matrixWorld.elements.every(Number.isFinite)))
 update(null,0,0,0,0,false)
 assert.ok(!root.visible)
}
const player=companion(),scene=new T.Scene()
for(const id of ['alkong','dalkong','alkong']){
 selectHero(id)
 player(scene,0,0,0,0,true)
 assert.equal(scene.children.filter(m=>m.visible).length,1)
}
selectHero('__proto__')
assert.equal(heroName(),'알콩이')
assert.equal(selectHero('jun'),false)
assert.equal(selectHero('trex'),true)
assert.equal(heroName(),'티렉스')
assert.equal(scene.children.length,2)
console.log('Both rigs, grounding, expression changes and switching passed')
