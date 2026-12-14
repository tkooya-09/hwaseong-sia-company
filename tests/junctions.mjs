import {junctions} from '../src/junctions.js'
import {RoadNetwork} from '../src/road-network.js'
import {applyProfile} from '../src/district-streets.js'
import {levelIndex,attachLevels} from '../src/road-levels.js'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
const read=f=>JSON.parse(gunzipSync(readFileSync('data/'+f+'.gz')))
const d=read('hwaseong-roads.json'),net=new RoadNetwork(d),widths=new Map()
for(const [i,count,w,n] of read('region/streets')[0])for(let j=i;j<i+count;j++){
 const [a,b]=d.ways[j][1];widths.set(a*1000000+b,[w,n])
}
applyProfile(net,{widths})
const area=attachLevels(net,([x,y])=>[(x-127.097)*88600,(37.2-y)*111195],levelIndex(JSON.parse(readFileSync('data/road-levels.json'))))
console.time('features')
const f=junctions(net,area.exact)
console.timeEnd('features')
for(const t of ['ring','exit','merge'])console.log(t,f.filter(o=>o.type===t).length)
console.log(f.slice(0,3),area.segments.filter(e=>e.level>0).length,area.segments.filter(e=>e.level<0).length)
import assert from 'node:assert/strict'
import {lanePaint} from '../src/junctions.js'
import {gradeScene} from '../src/road-levels.js'
import {Scene} from '../src/game/three.module.js'
import {visitPose} from '../src/street-life.js'
import {boardBus} from '../src/city-traffic.js'
import {shopFront} from '../src/shop-map.js'
for(const kind of ['ring','exit','merge'])assert(f.some(o=>o.type===kind))
for(const p of f){
 if(p.type==='ring'){assert(p.radius>1);continue}
 let count=0
 lanePaint(p,(...args)=>{count++;assert(args.every(Number.isFinite))})
 assert(count>0)
}
const scene=new Scene(),local=([x,y])=>[(x-127.097)*88600,(37.2-y)*111195]
const ring=f.find(p=>p.type==='ring')
gradeScene(local,levelIndex([]))(scene,net,ring.x,ring.z,1)
assert(scene.getObjectByName('회전교차로 중앙섬'))
const b=[[[0,0],[12,0],[12,8],[0,8]],5],block={userData:{}}
b.tenants=[{id:10,row:0,name:'카페'}]
shopFront(b,()=>{},[],block,()=>true)
const door=block.userData.shopDoors[0]
assert(visitPose(door,3).z>visitPose(door,1).z)
assert.equal(visitPose(door,9),null)
assert(visitPose(door,17).z<visitPose(door,15).z)
const bus={bus:true,x:0,z:0,h:0,e:{length:100},d:12}
const stops=[[2.6,-3.16],[2.6,-44.16]]
assert.equal(boardBus(bus,stops,0),0)
const first=bus.waiting
boardBus(bus,stops,5.1)
assert.equal(bus.passenger,first)
bus.z=-41
assert.equal(boardBus(bus,stops,14),0)
assert.equal(bus.passenger,first)
boardBus(bus,stops,20)
assert.notEqual(bus.passenger,first)
