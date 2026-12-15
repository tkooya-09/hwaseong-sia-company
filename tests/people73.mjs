import assert from 'node:assert/strict'
import {citizens,bandFor,variant} from '../src/people73.js'
import {actor,resident} from '../src/neighbors72.js'
import * as T from '../src/game/three.module.js'
globalThis.Path2D=class{}
const ctx=new Proxy({},{get:(o,k)=>o[k]||(()=>({addColorStop(){}}))})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
assert.equal(citizens.length,100)
assert.equal(new Set(citizens.map(p=>p.name)).size,100)
assert.equal(new Set(citizens.map(p=>JSON.stringify(p.look))).size,100)
assert.equal(citizens.filter(p=>p.look.girl).length,50)
assert.equal(bandFor(64),7)
assert.equal(bandFor(65),8)
const seen=new Set()
for(let band=0;band<9;band++)for(let seed=0;seed<1000;seed++){
 const id=variant(seed,band)
 assert.equal(citizens[id].band,band)
 seen.add(id)
}
assert.equal(seen.size,100)
const keep=resident(14,74,2)
for(const p of citizens){
 assert.equal(bandFor(p.age),p.band)
 const a=actor(p.id)
 a.pose(0,0,0,0,0,0,p.size)
 const box=new T.Box3().setFromObject(a.mesh,true)
 assert.ok(box.max.y>.89&&box.max.y<2&&Math.abs(box.min.y)<.03)
 a.dispose()
}
keep.update(1,0,1,0,1,true)
assert.equal(keep.mesh.position.x,1)
keep.dispose()
console.log('100 distinct looks, nine age groups and rig checks passed')
