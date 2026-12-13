import assert from 'node:assert/strict'
import {modelPool,vehicleParts} from '../src/traffic-models.js'
const pool=modelPool(0),catalog=new Set()
for(const [count,bus,taxi] of [[1700,false,false],[200,true,false],[100,false,true]]){
 for(let i=0;i<count;i++){
  const v={bus,taxi};pool(v)
  catalog.add(v.model.label)
  for(const hd of [true,false]){
   const counts={box:0,wheel:0,shell:0,pane:0,light:0}
   for(const p of vehicleParts(v.model,hd)){
    assert([p.x,p.y,p.z,p.w,p.h,p.d].every(Number.isFinite))
    assert(Math.abs(p.x)+(p.wheel?p.h:p.w)/2<(bus?1.45:1.12))
    assert(Math.abs(p.z)+(p.wheel?p.w:p.d/2)<(bus?5.34:2.365))
    counts[p.wheel?'wheel':p.light?'light':p.shell?'shell':p.pane?'pane':'box']++
   }
   for(const [k,max] of Object.entries({box:3200,wheel:512,shell:36,pane:40,light:320}))assert((counts[k]+(k==='light'?1:0))*35<=max)
  }
 }
}
assert.equal(catalog.size,2000)
console.log('PASS',catalog.size,'traffic models in two detail levels')
