import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {RoadNetwork} from '../src/road-network.js'
import {DongtanCar} from '../src/dongtan-car.js'
import {repair} from '../src/road-repairs.js'
import {guardTour} from '../src/tour-clearance84.js'
import {approach,lengthOf} from '../src/field-route94.js'
import {places,courses,tourRoads} from '../src/coast97.js'
import {officeRoute} from '../src/office-start.js'
import assert from 'node:assert/strict'
const data=JSON.parse(gunzipSync(fs.readFileSync('data/hwaseong-roads.json.gz')))
const patches=repair(data,([x,y])=>[(x-127.097)*88600,(37.2-y)*111195])
const net=new RoadNetwork(data),mask=JSON.parse(fs.readFileSync('data/tour-area.json'))
assert.equal(mask.count,net.edges.length)
net.regional=true
net.tourExcluded=new Set(mask.blocked.map(i=>net.edges[i]))
guardTour(net)
import {makeRace} from '../src/race-drive.js'
import {cars,read,settle,choose,upgrade} from '../src/race-career.js'
const local=([x,y])=>[(x-127.097)*88600,(37.2-y)*111195]
for(const e of net.edges)e.width??=8
let save
globalThis.localStorage={getItem:()=>save,setItem:(_,v)=>save=v}
assert.equal(cars.length,10)
assert(choose(4,true)&&choose(5,true))
settle(1,1,60,false)
assert(upgrade(5,0,0))
for(let id=0;id<40+courses.length;id++){
 const r=makeRace(id,net,local,id%10)
 assert.equal(r.splits.at(-1).s,r.length)
 assert(r.length>60&&r.racers.length===11)
 for(let x=0;x<r.length;x+=30){const p=r.pose(x,0);assert(Number.isFinite(p.x+p.z+p.h+p.span))}
 for(let i=0;i<90000&&!r.player.done;i++)r.step(.1,0,true,false,true)
 assert(r.player.done>0,'finish '+id)
 console.log(id,Math.round(r.length),Math.round(r.player.done))
 if(id>=40)settle(id,r.rank,r.player.done,false)
}
assert.equal(read().ranks.length,40);assert.equal(read().ranks[1],1)
assert.equal(read().tuning[5][0],1);assert.equal(Object.keys(read().rallies).length,courses.length)
import {build} from '../src/race-model98.js'
import {Box3} from '../src/game/three.module.js'
for(let i=0;i<cars.length;i++){
 const a=build(i),box=new Box3().setFromObject(a)
 assert(a.children.filter(o=>o.name==='axle').length===4)
 assert(box.max.z>1.8&&box.max.y>1&&box.max.x<1.3&&Math.abs(box.min.y)<.001)
}
