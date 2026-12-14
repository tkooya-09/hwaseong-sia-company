import {roofFits,signCase} from '../src/building-finish.js'
import {lowRoof} from '../src/dongtan-lowrise.js'
import * as T from '../src/game/three.module.js'
import assert from 'node:assert/strict'
const rect=[[0,0],[30,0],[30,14],[0,14]]
const court=[[11,4],[12,4],[12,6],[11,6]]
const concave=[[0,0],[30,0],[30,14],[13,14],[13,5],[11,5],[11,14],[0,14]]
for(const points of [rect,[...rect].reverse()]){
 assert(roofFits([15,7],[1,0],6,4,points))
 assert(!roofFits([15,7],[1,0],6,4,points,[court]))
 assert(!roofFits([5,7],[1,0],6,4,points))
 assert(!roofFits([15,7],[Math.SQRT1_2,Math.SQRT1_2],9,4,points))
}
assert(!roofFits([15,7],[1,0],6,4,concave))
const valid=(...args)=>assert(args.flat(Infinity).every(Number.isFinite))
for(const factory of [true,false]){
 let n=0
 assert(lowRoof(T,{}, {},rect,[],8,factory,(_,c,...p)=>{n++;valid(...p)},()=>assert.fail()))
 assert(n>=8)
 let flat=false
 assert(!lowRoof(T,{}, {},rect,[court],8,factory,()=>assert.fail(),()=>flat=true))
 assert(flat)
}
let casing=0
signCase((k,y)=>[k,3+y,4],2,1,0,1,(c,...p)=>{valid(...p);casing++})
assert.equal(casing,4)
console.log('Roof clearance, courtyards, ridge caps, storefront casing passed')
