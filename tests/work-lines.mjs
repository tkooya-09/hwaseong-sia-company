import assert from 'node:assert/strict'
import {lines,origin,manifest,sample,workFleet} from '../src/work-lines.js'
import {demand,leg} from '../src/mobility.js'
import {RoadNetwork} from '../src/road-network.js'
import {gunzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
const net=new RoadNetwork(JSON.parse(gunzipSync(readFileSync('data/hwaseong-roads.json.gz'))))
assert.equal(lines.length,6)
const visit=workFleet()
for(const r of lines){
 const [,lon,lat,h]=origin(r),snap=net.nearest([lon,lat],120)
 assert.ok(snap.distance<2)
 assert.ok(Math.cos(snap.edge.heading-h)>0?snap.edge.forward:snap.edge.backward)
 const hour=r.out?18:8
 const x=(lon-127.097)*88600,z=(37.2-lat)*111195
 const m=demand(x,z,hour)
 assert.equal(m.site.route,r)
 assert.equal(m.town,r.town)
 assert.ok(m.driving>demand(x,z,23).driving)
 const [a,b]=m.site.point
 const trip=leg({x:a-30,z:b,a:1,b:0,age:4,seed:1,length:20},m)
 assert.equal(trip.sign,r.out?-1:1)
 const group=manifest(r,hour),seats=new Set()
 for(const [i,s] of r.stops.entries()){
  const p=sample(r,s.time)
  assert.equal(p.i,i);assert.equal(p.speed,0);assert.equal(p.station[3],s.name)
  const g=group[i]
  for(const id of g.leaving)assert.ok(seats.delete(id))
  for(const id of g.entering)seats.add(id)
  assert.deepEqual([...seats],g.seats)
  assert.equal(g.load,seats.size)
 }
 assert.equal(seats.size,0)
 assert.equal(visit(x,z,hour,5)[0].station[3],r.stops[r.gate].name)
 assert.equal(visit(x,z,23,5).length,0)
 for(let t=0;t<r.duration;t+=.1){
  const p=sample(r,t)
  assert.ok(Number.isFinite(p.x+p.z+p.h+p.speed)&&p.speed>=0&&p.speed<=10)
 }
}
console.log('6 directions · 24 stop calls · boarding identities, work trips and road starts passed')
