import assert from 'node:assert/strict'
import {alignRuns,sidewalkSpace} from '../src/road-runs91.js'
import {windowStacks} from '../src/facade91.js'
import {streetShop} from '../src/retail-frontage.js'
const points=[[0,0],[13,0],[28,0],[45,0]]
const edges=[0,1,2].map(a=>({a,b:a+1,forward:true,backward:true,length:points[a+1][0]-points[a][0],heading:0,name:'test'}))
const original=new Map([[1,[7,2]],[2000003,[7,2]]])
const widths=new Map(original)
assert.deepEqual(alignRuns({edges},points,widths),{aligned:2,estimated:1})
assert.deepEqual(widths.get(1000002),[7,2])
assert.deepEqual(edges.map(e=>e.paintPhase),[0,3,8])
assert.equal(alignRuns({edges},points,new Map(original),false).estimated,0)
widths.delete(1000002);widths.set(1,[10,3])
assert.equal(alignRuns({edges},points,widths).estimated,0)
edges[1].name='other'
assert.equal(alignRuns({edges},points,new Map(original)).aligned,0)
const room=sidewalkSpace([[[[3,5],[6,5],[6,8],[3,8]]]])
assert.ok(Math.abs(room(points[0],points[1],1,8,1.6,0,13)-.88)<.001)
assert.equal(room(points[0],points[1],-1,8,1.6,0,13),1.6)
assert.equal(room(points[0],points[1],1,8,1.6,7,13),1.6)
assert.equal(room(points[1],points[0],-1,8,1.6,0,13),.88)
let stacks=0
for(const length of [13,16,23,45,65])for(const floors of [3,8,27,56])for(const sign of [false,true]){
 const point=(t,y,out)=>[length*t,y,out]
 const panel=(color,...ps)=>{
  for(const [x,y,z] of ps)assert.ok(x>=0&&x<=length&&y>=3&&y<=floors*3&&z>0&&z<.6)
 }
 windowStacks({length,floors,base:3,top:floors*3-.4,point,columns:Math.round(length/3),seed:11,core:.5,sign},panel,(a,b,c,d,uv)=>{
  panel(null,a,b,c,d);assert.ok(uv.flat().every(Number.isFinite));stacks++
 })
}
assert.ok(stacks>0)
for(const style of ['timber','glass','awning','marquee'])for(const side of [-1,1]){
 const b=[[[0,0],[8,0],[8,side*12],[0,side*12]],12]
 b.streetShops=[{floor:1,text:'test',edge:0,style,trim:'#fff',background:'#123'}]
 const signs=[]
 streetShop(b,(color,...ps)=>{for(const [x,y,z] of ps)assert.ok(x>=0&&x<=8&&y>=0&&y<=12&&z*side<0&&Math.abs(z)<.7)},signs)
 assert.equal(signs.length,1);assert.equal(signs[0].name,'test')
}
console.log('PASS road continuity, sidewalk limits, facade stacks and storefronts',stacks)
