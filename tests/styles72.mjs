import assert from 'node:assert/strict'
import * as T from '../src/game/three.module.js'
import {heroes,style,hairNames,outfitNames,saveLook,readLook} from '../src/styles72.js'
import {portrait} from '../src/portrait70.js'
import {resident,neighborhood} from '../src/neighbors72.js'
globalThis.Path2D=class{}
const ctx=new Proxy({},{get:(o,k)=>o[k]||(()=>({addColorStop(){}}))})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const db=new Map()
globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)}
assert.equal(new Set(heroes.map(p=>p.id)).size,20)
assert.equal(new Set(heroes.map(p=>p.name)).size,20)
for(const girl of [false,true]){
 assert.equal(heroes.filter(p=>p.girl===girl).length,10)
 for(const names of [hairNames,outfitNames])assert.equal(new Set(names(girl)).size,30)
 for(let h=0;h<30;h++){
  const i=2*(h%10)+Number(girl),o=29-h
  const p=portrait(girl,style(i,h,o))
  const box=new T.Box3().setFromObject(p.root,true)
  assert.ok(box.max.y>1.55&&box.max.y<2.1&&Math.abs(box.min.y)<.02)
  p.dispose()
  assert.ok(saveLook(heroes[i].id,h,o))
 }
}
for(const {id,i} of heroes){
 assert.equal(readLook(id).h,20+Math.floor(i/2))
 assert.equal(saveLook(id,30,1),false)
 const a=resident(i,30,2)
 a.update(1,2,3,.43,1,true)
 const box=new T.Box3().setFromObject(a.mesh,true)
 assert.ok(box.max.y>3.55&&box.max.y<4.1)
 a.dispose()
}
const scene=new T.Scene(),n=neighborhood(scene,1)
assert.ok(n.person(0,0,0,0,4,0,1,.6,0))
assert.ok(!n.person(0,0,0,0,5,0,1,1,3))
n.reset()
assert.ok(!scene.children[0].visible)
assert.ok(n.person(0,0,0,0,3,1,1,1,8))
assert.equal(scene.children.length,1)
console.log('20 heroes, 60 styled rigs, citizen mesh and limits OK')
