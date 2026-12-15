import assert from 'node:assert/strict'
import {simulation} from '../src/citizens-10000.js'
import {jobs,workers,workerType} from '../src/jobs74.js'
import profiles from '../src/profiles74.js'
import {actor} from '../src/neighbors72.js'
import * as T from '../src/game/three.module.js'
const {roster,citizens}=simulation()
assert.equal(roster.length,10000)
assert.equal(new Set(workers.map(p=>p.personId)).size,100)
assert.equal(new Set(workers.map(p=>JSON.stringify(p.look))).size,100)
for(const job of jobs)assert.equal(workers.filter(p=>p.job===job).length,10)
for(const p of workers){
 const q=roster[p.personId]
 assert.equal(workerType(q.id),p.id)
 assert.equal(p.job.site,q.site)
 assert.equal(p.age,q.age)
 assert.ok(q.day.some(d=>d[1]===p.job.am))
}
for(const p of profiles){
 const q=roster[p.id]
 assert.deepEqual(p.day,q.day)
 assert.equal(p.aid,q.aid)
 assert.equal(p.home,q.home)
 assert.equal(p.work,q.work)
}
for(const p of roster){
 assert.ok(p.day.every(([m],i)=>m<1440&&(!i||m>p.day[i-1][0])),p.title)
 assert.ok(p.family.every(i=>citizens[i].fam===citizens[p.id].fam))
 if(p.aid===1)assert.ok(p.family.some(i=>roster[i].age<12))
}
globalThis.Path2D=class{}
const ctx=new Proxy({},{get:(o,k)=>o[k]||(()=>({addColorStop(){}}))})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
for(const p of profiles){
 const a=actor(p.type,p.aid)
 for(let j=0;j<8;j++)a.pose(0,0,j*.03,0,j*.4,1,1,p.body)
 const box=new T.Box3().setFromObject(a.mesh,true)
 assert.ok(box.max.y>1.3&&box.max.y<2.1)
 a.dispose()
}
console.log('100 workers, 4 mobility rigs, 10000 family schedules', [1,2,3,4].map(i=>roster.filter(p=>p.aid===i).length))
