import {attachBridges} from '../src/dongtan-bridges.js'
import assert from 'node:assert/strict'
import {samples,mode,paint,amber,edgeType} from '../src/lane-markings.js'
import {gunzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
import {lanesFor} from '../src/drive-layout.js'
function lines(overrides){
 const rows=[]
 paint({width:14,length:30,lanes:4,...overrides},(...row)=>rows.push(row))
 return rows
}
assert.equal(mode('unknown'),'auto')
assert.equal(edgeType('double',14,true),'white')
assert.equal(edgeType('off',14,false),'white')
assert.equal(new Set(samples.map(x=>x[0])).size,8)
for(const [style] of samples)assert(lines({style}).some(([k])=>k===style))
assert.equal(lines({style:'double'}).filter(([k])=>k==='double').length,4)
assert.equal(lines({style:'single'}).filter(([k])=>k==='single').length,2)
assert(!lines({oneWay:true,style:'median'}).some(([k])=>k==='center'||k==='median'))
assert(!lines({width:5,lanes:1}).length)
assert(lines({crossing:1,start:3,end:26}).every(([,x,,a,b])=>a>=(Math.abs(x)<6?7.3:3)&&b<=26))
assert(lines({crossing:-1,start:2,end:27}).every(([,x,,a,b])=>a>=2&&b<=(Math.abs(x)<6?22.7:27)))
assert.equal(lines({style:'dash',phase:2})[0][4],.5)
const {roads,points}=JSON.parse(gunzipSync(readFileSync('data/dongtan-game.gz')))
let count=0,n=0
const kinds=new Set()
attachBridges({roads,points},JSON.parse(readFileSync('data/dongtan-bridges.json')))
for(const road of roads){
 const [dir,nodes,width,,lanes]=road
 let phase=0
 for(let i=1;i<nodes.length;i++){
  const [x,z]=points[nodes[i-1]],[u,v]=points[nodes[i]],length=Math.hypot(x-u,z-v)
  paint({bridge:road.bridgeSegments?.has(i-1),oneWay:!!dir,width,length,phase,lanes:lanesFor(dir,width,lanes)},(k,d,w,a,b)=>{
   assert(w>0&&Math.abs(d)+w/2<width/2&&a>=0&&b>a&&b<=length)
   assert(!dir||!['center','median'].includes(k))
   assert.equal(amber(k),!['white','keep','change'].includes(k))
   count++;kinds.add(k)
  })
  n++;phase+=length
 }
}
for(const k of ['dash','double','single','white','center','median','change'])assert(kinds.has(k))
console.log({segments:n,painted:count,kinds:[...kinds]})
