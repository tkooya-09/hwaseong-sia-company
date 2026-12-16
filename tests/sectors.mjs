import {simulate,regions} from '../sectors.js'
import assert from 'node:assert/strict'
assert.equal(regions.length,34)
let tested=0
for(const [id] of regions)for(let r=1;r<=20;r++)for(let n=0;n<=20;n++){
 const rows=simulate(id,r,[n,n,n,n])
 for(const v of rows){
  assert.equal(v.after+v.left,v.need)
  assert.equal(v.expense,n*v.cost)
  assert.ok(v.delta>=0&&v.after<=v.need&&v.left>=0)
  assert.equal(v.after,Math.min(v.need,v.capacity*(n+1)))
 }
 tested++
}
const total=simulate('all',5,[1,1,1,1])
assert.equal(total[1].target,124105)
for(const [i,v] of total.entries()){
 const parts=regions.slice(5).map(([id])=>simulate(id,5,[0,0,0,0])[i].target)
 assert.equal(parts.reduce((a,b)=>a+b),v.target)
}
assert.throws(()=>simulate('all',0,[0,0,0,0]))
assert.throws(()=>simulate('all',10,[-1,0,0,0]))
console.log('PASS',tested,total.map(t=>t.target))
