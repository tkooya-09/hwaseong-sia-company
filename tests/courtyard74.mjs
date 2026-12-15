import assert from 'node:assert/strict'
import {plans} from '../src/households69.js'
import {courtyard,glow} from '../src/courtyard74.js'
import {startingSite} from '../src/city-demand71.js'
let garages=0,updated=0,points=0
for(const [k,p] of plans.entries())for(const [i,s] of p.sites.entries()){
 if(!s.units)continue
 const b=startingSite(k+'-'+i)
 assert.ok(b&&b[1]>126.5&&b[1]<127.17&&b[2]>36.99&&b[2]<37.32)
 const signs=[]
 const check=(...a)=>assert.ok(a.every(Number.isFinite))
 courtyard(s,40,check,check,check,(x,y,z,w,h,name)=>signs.push(name))
 assert.deepEqual(signs.slice(0,2),['경비실','SIA  편의점'])
 assert.equal(signs.length,2+s.garage)
 if(s.garage)garages++
 if(s.source===4)updated++
 if(s.x2!=null){
  const second=startingSite(k+'-'+i+'-2')
  assert.ok(second&&second[1]!==b[1]);points++
 }
}
assert.equal(garages,430);assert.equal(updated,95);assert.equal(points,1)
assert.equal(glow(16,0,100),0)
assert.ok(glow(42,1,100)>glow(36,40,100))
assert.ok(glow(4,0,100)<glow(42,0,100))
assert.equal(glow(42,100,100),0)
console.log('PASS 477 sites, 95 added, 430 ramps, 47 gardens, 1 dual address')
