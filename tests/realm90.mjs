import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {extendProfile} from '../src/profile90.js'
import {install,ridges} from '../src/landscape4.js'
import * as T from '../src/game/three.module.js'

const read=p=>readFileSync(p,'utf8')
const graph=JSON.parse(gunzipSync(readFileSync('data/hwaseong-roads.json.gz')))
const widths=new Map()
assert.equal(extendProfile(graph,widths),21236)
assert.equal(extendProfile(graph,widths),0)
const [id]=widths.keys()
widths.set(id,[9,3])
extendProfile(graph,widths)
assert.deepEqual(widths.get(id),[9,3])
assert.equal(extendProfile({points:[],ways:[]},new Map()),0)
const scene=new T.Scene()
install([JSON.parse(read('data/sia-relief.json')),{},{}])
const update=ridges(scene)
for(const [x,z] of [[0,0],[10,3],[22,50],[-23000,120],[-40000,3400]]){
 update(x,z)
 for(const mesh of scene.children[0].children){
  const a=mesh.geometry.attributes.position
  assert.ok(a.array.every(Number.isFinite))
  assert.ok(mesh.geometry.attributes.normal.array.every(Number.isFinite))
  assert.equal(a.getY(0),a.getY(a.count/2-1))
 }
}
const game=read('src/dongtan-game.js'),street=read('src/street60.js')
const crossingsAt=eval('('+street.slice(street.indexOf('function crossingsAt'),street.indexOf('export function planting'))+')')
const tiles=game.slice(game.indexOf('// Align warning tiles'),game.indexOf('// Keep grates'))
assert.ok(tiles.length>300)
let count=0
for(const len of [7,10,25,50])for(const side of [-1,1])for(const crossA of [true,false])for(const crossB of [true,false])for(const markedSpan of [true,false]){
 const depth=1.6,width=10,trimA=1,trimB=1,pathStart=2,pathEnd=len-1.5
 const strip=(r,h,c,a,b,offset)=>{
  assert.ok(markedSpan&&a>=pathStart&&b<=pathEnd&&a<b)
  assert.ok(crossingsAt(crossA,crossB,trimA,len-trimB).some(([l,u])=>l<=a&&b<=u))
  assert.ok(side*offset-r>=width/2&&side*offset+r<width/2+1.6)
  count++
 }
 eval(tiles)
}
assert.ok(count>0)
console.log('PASS profile, terrain and sidewalk',count)
