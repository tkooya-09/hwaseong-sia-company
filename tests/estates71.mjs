import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {plans,towns,weekday} from '../src/households69.js'
import {living,startingSite,towers} from '../src/city-demand71.js'
import {RoadNetwork} from '../src/road-network.js'
const roads=new RoadNetwork(JSON.parse(gunzipSync(readFileSync(new URL('../data/hwaseong-roads.json.gz',import.meta.url)))))
let total=0,max=0,n=0,unlocated=0,ground=0,blocks=0,top=0
const tally=Array.from({length:48},()=>new Float64Array(17))
for(const [k,t] of towns.entries()){
 const p=plans[k],d=weekday(k)
 total+=p.cars
 let revenue=0
 for(const [h,r] of d.rows.entries()){
  revenue+=r[16]
  assert.equal(r[7],revenue)
  assert.equal(r[9],p.cars)
  assert.equal(r[13]+r[14]+r[15],r[16])
  assert.ok(r[10]+r[11]<=r[9])
  if(h===47)assert.equal(r[10],r[9])
  r.forEach((x,j)=>tally[h][j]+=x)
  if(h%2===0){
   const m=living({town:t.name,h:h/2,walkers:3,driving:1})
   assert.equal(m.retail,r[16]);assert.equal(m.roadCars,r[11])
   assert.ok(m.driving>.8&&m.driving<=1.45)
  }
 }
 for(const [j,s] of p.sites.entries()){
  if(!s.units)continue
  assert.ok(s.floors>=1&&s.blocks>=1)
  blocks+=s.blocks;top=Math.max(top,s.floors);ground+=s.garage
  const point=startingSite(k+'-'+j)
  if(!point){unlocated++;continue}
  const match=roads.nearest(point.slice(1,3),1200)
  assert.ok(match,s.name)
  n++;max=Math.max(max,match.distance)
 }
}
assert.equal(n,477);assert.equal(unlocated,0);assert.equal(total,486152)
const s=plans[0].sites[0],row=[[[s.x,s.z]],150,0,['apartments']]
row.apartmentSign=[s.name,'101동'];towers([row]);assert.equal(row[1],s.floors*3.12+.52)
console.log({total,n,unlocated,max,ground,blocks,top})
for(const i of [0,16,24,36,40])console.log(i/2,[...tally[i].slice(9)])
