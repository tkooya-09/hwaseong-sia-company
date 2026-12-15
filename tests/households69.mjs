import assert from 'node:assert/strict'
import {towns,plans,weekday,household} from '../src/households69.js'
import {simulation} from '../src/citizens-10000.js'
const sum=(a,fn)=>a.reduce((n,x)=>n+fn(x),0)
assert.equal(towns.length,29)
assert.equal(sum(towns,t=>t.hh),435021)
assert.equal(sum(towns,t=>t.pop),1002350)
assert.equal(sum(towns,t=>t.sites.length),477)
assert.equal(sum(towns,t=>sum(t.sites,s=>s[3])),315021)
assert.deepEqual(towns[0].sizes.map((_,i)=>sum(towns,t=>t.sizes[i])),[161307,96144,84952,73941,15463,2477,529,138,37,33])
for(const [k,t] of towns.entries()){
 const counts=new Map(),bins=Array(10).fill(0)
 for(let i=0;i<t.hh;i++){
  const {site,size}=household(k,i)
  bins[size-1]++
  counts.set(site,1+(counts.get(site)||0))
 }
 assert.deepEqual(t.sizes,bins)
 for(const s of plans[k].sites)assert.equal(counts.get(s)||0,s.count)
 const {rows,count}=weekday(k)
 assert.equal(count,t.hh)
 assert.equal(rows.length,48)
 assert.equal(rows.at(-1)[8],0)
 assert.ok(rows.at(-1)[7]>0)
 assert.equal(weekday(k,plans[k].sites[0]).count,plans[k].sites[0].count)
 rows.forEach((r,h)=>{
  assert.ok(r.every(n=>n>=0))
  assert.ok(r[8]<=t.hh&&r[8]<=r.slice(0,6).reduce((a,b)=>a+b))
  for(const j of [6,7])if(h)assert.ok(r[j]>=rows[h-1][j])
 })
}
const {roster,citizens,sample}=simulation()
assert.equal(roster.length,10000)
const families=new Set(citizens.map(p=>p.fam))
for(const f of families){
 assert.equal(f.size,f.ids.length)
 assert.ok(f.ids.some(i=>i%10>=2))
 for(const id of f.ids){
  assert.equal(citizens[id].fam,f)
  for(const h of [0,480,780,1080,1439]){
   const q=sample(citizens[id],h)
   assert.ok(Number.isFinite(q.x+q.z))
   if(!h)assert.ok(Math.hypot(q.x-roster[id].origin[0],q.z-roster[id].origin[1])<.01)
  }
 }
}
console.log('PASS',families.size,'sample households')
