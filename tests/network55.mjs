import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cityRun} from '../src/transit55.js'
import {trip} from '../src/day-trip.js'
import {sample} from '../src/work-lines.js'
const read=s=>JSON.parse(readFileSync(new URL('../data/transit55'+s+'.json',import.meta.url)))
const data=read(''),chunks=Array.from({length:6},(_,i)=>read('-'+i))
let routes=0,parts=0,calls=0
data.routes.forEach((row,i)=>{
 const chunk=chunks[Math.floor(i/25)],list=chunk[i%25]
 if(list.length)routes++
 list.forEach(([start],j)=>{
  const {r,groups}=cityRun(data,i,chunk,j,start)
  parts++
  let load=0
  r.stops.forEach((s,k)=>{
   calls++
   const p=sample(r,s.time)
   assert.equal(p.station[3],s.name)
   assert.ok(Number.isFinite(p.x+p.z+p.h))
   if(k)assert.ok(s.d>r.stops[k-1].d)
   const g=groups[k]
   load+=g.on-g.off
   assert.equal(load,g.seats.length)
   assert.ok(load>=0&&load<=5)
  })
  assert.equal(load,0)
 })
})
assert.deepEqual([data.routes.length,routes,parts,calls],[148,138,302,8042])
for(let i=1;i<=5600;i++){
 const a=trip((i-1)/100),b=trip(i/100)
 assert.ok(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)<.1)
}
console.log({routes,parts,calls})
