import assert from 'node:assert/strict'
import {loadRegister,applyRegister} from '../src/register84.js'
globalThis.fetch=async()=>new Response(JSON.stringify({records:[[0,0,61.5,19,'공동주택'],[50,50,0,5,'업무시설']]}))
assert.equal(await loadRegister(),2)
const box=(x,y)=>[[[x,x],[x,y],[y,y],[y,x]],8]
assert.equal(applyRegister(box(-2,4))[1],61.5)
assert.equal(applyRegister(box(48,51))[1],15.75)
assert.equal(applyRegister(box(-1,51))[1],8)
assert.equal(applyRegister(box(8,9))[1],8)
const court=box(-2,4);court.holes=[box(-1,1)[0]];assert.equal(applyRegister(court)[1],8)
