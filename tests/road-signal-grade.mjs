import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {install,roadGradient} from '../src/landscape4.js'
import {curvePace} from '../src/road-curves.js'
import {walkState} from '../src/crossing-people.js'
import {phase} from '../src/station-traffic.js'
install([JSON.parse(readFileSync('data/sia-relief.json')),{},{}])
let slopes=0
for(let x=-47000;x<8000;x+=165){
 const {grade}=roadGradient(x,0,.6,.8)
 assert(Math.abs(grade)<=.08)
 assert(Math.abs(grade+roadGradient(x,0,-.6,-.8).grade)<1e-8)
 if(Math.abs(grade)>.01)slopes++
}
assert(slopes>0)
assert(curvePace(9,9,.2,40)<curvePace(50,50,.2,40))
for(const width of [7,10,13,16])for(const axis of [0,1])for(const index of [0,1]){
 const rule={axis,offset:7}
 let old
 for(let k=0;k<5200;k++){
  const s=walkState(k/100,rule,index,width)
  if(s.walking){assert(s.remaining>0);assert.equal(phase(k/100+7,axis),'red')}
  const p=(s.cycle%2?-1:1)*(s.progress-.5)*(width+1.35)
  if(old)assert(Math.hypot(p-old.p,s.sidewalk-old.d)<.02)
  old={p,d:s.sidewalk}
 }
}
console.log('Passed signal clearance, pavement continuity, curvature and DEM grades',slopes)
