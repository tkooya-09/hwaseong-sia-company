import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
import {roads,local,stagePath} from '../src/race-track.js'
import {makeRace} from '../src/race-drive.js'
import {cars} from '../src/race-career.js'
import {build,animateWheels} from '../src/race-model98.js'
import {opponents,customize} from '../src/race-fleet.js'
import {courses} from '../src/coast97.js'
import {Group,Box3} from '../src/game/three.module.js'
const systemFetch=globalThis.fetch
let net
try{
 globalThis.fetch=async url=>new Response(await fs.readFile(url))
 net=await roads()
}finally{globalThis.fetch=systemFetch}
assert.equal(courses.length,25)
const group=new Group()
const fleet=opponents(null,group,['#fff',...cars.map(c=>c.color)])
assert.equal(group.children.length,10)
for(let i=0;i<cars.length;i++){
 for(const lite of [false,true]){
  const car=build(i,cars[i].color,lite)
  const wheels=car.children.filter(o=>o.name==='axle')
  assert.equal(wheels.length,4)
  assert(Math.abs(new Box3().setFromObject(car).min.y)<.001)
  animateWheels(car,.25,.1,true)
  assert(wheels.every(w=>Number.isFinite(w.rotation.x)&&w.rotation.x>0))
  const boost=customize(car,i,cars[i].color)
  boost({v:30,s:2,roll:.2,drift:.13,boosting:true},.1)
  assert(car.getObjectByName('coachwork').rotation.toArray().slice(0,3).every(Number.isFinite))
 }
}
let finish=0
for(let id=0;id<40+courses.length;id++){
 const race=makeRace(id,net,local,id%10)
 const curve=stagePath(race,[6,19,40,41,48,50,51,58,61,63,64].includes(id),id)
 assert.equal(race.splits.length,id<40?1:courses[id-40].stops.length-1)
 if(id>=40)assert.equal(Math.round(race.length),courses[id-40].metres)
 const pose=r=>curve(r.s,r.lane*race.at(r.s).span)
 fleet(race,pose)
 assert(group.children.every(c=>c.visible&&Number.isFinite(c.position.x+c.position.z+c.rotation.y)))
 for(let s=-36;s<=race.length+320;s+=2){
  const a=curve(s),b=curve(s+2),c=curve(s,7.95)
  assert(Object.values(a).every(Number.isFinite))
  assert(Math.abs(Math.hypot(a.x-b.x,a.z-b.z)-2)<.001 && a.z>b.z)
  assert(Math.abs(Math.hypot(a.x-c.x,a.z-c.z)-7.95)<.001)
 }
 for(let i=0;i<90000&&!race.player.done;i++)race.step(.1,0,true,false,true)
 assert(race.player.done>0&&race.rank>=1&&race.rank<=11)
 finish++
}
console.log(finish+' cinematic races complete. Road ribbons, checkpoints, finish, cars and opponents verified.')
