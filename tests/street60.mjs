import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import * as T from '../src/game/three.module.js'
import {loadRegion} from '../src/regional-drive.js'
import {localPoint,stops} from '../src/roam.js'
import {crossingsAt,planting,followingLights,junctionsAround} from '../src/street60.js'
import {attachLevels,levelIndex} from '../src/road-levels.js'
globalThis.fetch=async path=>new Response(readFileSync(path))
const net=await loadRegion(localPoint)
attachLevels(net,localPoint,levelIndex(JSON.parse(readFileSync('data/road-levels.json'))))
const bounds=JSON.parse(readFileSync('data/tour-area.json'))
assert.equal(bounds.count,net.edges.length)
net.tourExcluded=new Set(bounds.blocked.map(i=>net.edges[i]))
assert.equal(crossingsAt(true,true,2,25).length,2)
assert.equal(crossingsAt(true,true,3,6).length,1)
assert.equal(crossingsAt(false,true,5,4).length,0)
const surveyed=new Set(),sites=new Set(),marked=new Set()
let both=0,pads=0,trees=0
for(const edge of net.edges){
 if(net.tourExcluded.has(edge)||edge.level)continue
 const {a,b,length,width}=edge,c=net.crossings.has(a),d=net.crossings.has(b)
 if(c)surveyed.add(a)
 if(d)surveyed.add(b)
 if(length>6){
  const spans=crossingsAt(c,d,0,length)
  if(spans.length===2)both++
  for(const [lo,hi] of spans){assert(0<=lo&&hi<=length&&hi>lo);pads+=2}
 }
 for(const t of planting(0,length,width,c,d)){
  assert(t>=(c?10:6)&&length-t>=(d?10:6))
  trees++
 }
}
assert.equal(net.crossings.size,1830)
const scene=new T.Scene(),lights=followingLights()
for(const s of stops){
 const [x,z]=localPoint(s.point),choice=junctionsAround(net,x,z)
 for(const point of choice.sites){
  sites.add(point.id)
  if(point.marked)marked.add(point.id)
  assert(choice.sites.every(o=>o===point||Math.hypot(o.p[0]-point.p[0],o.p[1]-point.p[1])>=35))
 }
 lights.update(scene,net,x,z)
 assert.equal(scene.children.length,1)
 assert(scene.children[0].children.every(m=>!m.isInstancedMesh||Number.isFinite(m.count)))
}
lights.remove()
assert.equal(scene.children.length,0)
assert(!net.edges.some(e=>e.signalRules))
assert(marked.size>0&&both>0&&surveyed.size>500)
console.log(JSON.stringify({mapped:net.crossings.size,surveyed:surveyed.size,both,pads,trees,sites:sites.size,marked:marked.size}))
