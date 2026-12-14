import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import * as T from '../src/game/three.module.js'
import {assignModels,drawModels} from '../src/sculta-overlay.js'
import {sites} from '../src/sculta-sites.js'
import {loadDistrictBuildings} from '../src/byeongjeom-buildings.js'
import {applyDistrictSurvey} from '../src/district-survey.js'
import {applyMappedNames} from '../src/mapped-names.js'
import {extraSigns,attachSign} from '../src/extra-signs.js'
import {sculpt,sculpted,limit,driveRole} from '../sculta/live.js'
import {types,read,design} from '../sculta/models.js'
globalThis.fetch=async path=>new Response(readFileSync(path))
const json=file=>JSON.parse(readFileSync('./data/'+file))
const ids=new Set(),hd=new Set()
for(const district of Object.keys(sites)){
 const east=district==='dongtan',data=JSON.parse(gunzipSync(readFileSync('./data/'+(east?'dongtan-game':'byeongjeom-city')+'.gz')))
 if(east){
 for(const [i,t] of Object.entries(json('dongtan-buildings.json')))data.buildings[i][3]=t
 for(const [,members] of json('dongtan-apartment-names.json'))for(const [i] of members)data.buildings[i].apartmentSign=true
 }else await loadDistrictBuildings(data.buildings)
 await applyDistrictSurvey(data,district);await applyMappedNames(data.buildings,district)
 const signs=(await extraSigns())[district]
 data.buildings.forEach((b,i)=>attachSign(b,i,signs))
 for(const s of json('retail/frontages.json'))if(!s.status&&s.region===district)data.buildings[s.building].streetShops=[s]
 const chunks=new Map()
 const count=assignModels(data,district,([x,z])=>{const key=Math.floor(x/440)+','+Math.floor(z/440);if(!chunks.has(key))chunks.set(key,{});return chunks.get(key)})
 console.log(district,count,chunks.size)
 assert.equal(count,sites[district].length)
 for(const chunk of chunks.values()){
 const root=new T.Group();drawModels(root,chunk.siaModels)
 for(const site of root.userData.studioBuildings||[]){
  assert.ok(site.h>0&&site.w>0&&site.d>0)
  assert.ok(site.ranges.some(([start,end])=>end>start))
  hd.add(site.k*50+site.n-1)
 }
 assert(root.children.length>0&&root.children.length<=3)
 for(const o of root.children)assert(o.instanceMatrix.array.every(Number.isFinite))
 chunk.siaModels.forEach(m=>ids.add(m.id))
 }
}
assert.equal(ids.size,1000)
assert.deepEqual([...hd].sort((a,b)=>a-b),Array.from({length:500},(_,i)=>i))
for(const [k,t] of types.entries()){
 const n=limit(k)
 const parsed=read(t+' '+n+'번')
 assert.equal(parsed.k,k);assert.equal(parsed.n,n)
 if(driveRole(k)==='person')assert(sculpt(parsed).userData.joints.Head)
 else if(sculpted(k))assert(sculpt(parsed).children.length>0)
 // The legacy generator only covers the original numbered series.
 if(k<320)assert(design({...parsed,n:Math.min(n,k<20?50:100)}).length>0)
}
