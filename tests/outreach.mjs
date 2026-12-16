import assert from 'node:assert/strict'
import {calculate} from '../outreach.js'
import {towns} from '../civic-towns.js'
assert.equal(calculate('all',1,0).count,1002350)
assert.equal(calculate('all',1,0).older,124105)
for(const code of ['all','0','1','2','3',...towns]){
 for(let rate=1;rate<=20;rate++){
  let last=0
  for(let units=0;units<=12;units++){
   const a=calculate(code,rate,units)
   assert.ok(a.met>=last && a.met<=a.wanted)
   assert.equal(a.met,Math.min((units+1)*160,a.wanted))
   assert.equal(a.more,Math.max(0,Math.ceil(a.wanted/160)-units-1))
   last=a.met
  }
 }
}
for(const args of [['all',0,0],['all',5,-1],['all',2,13],['unknown',3,2],['all',NaN,2]])assert.equal(calculate(...args),null)
console.log('PASS outreach')
