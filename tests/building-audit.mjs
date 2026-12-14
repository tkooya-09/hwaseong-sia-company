import {roofOutline} from '../src/roof-outline.js'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
const read=f=>JSON.parse(gunzipSync(readFileSync('data/'+f+'.gz')))
let total=0,repaired=0,recheck=0
function check(ring){
 total++
 const roof=roofOutline(ring)
 if(roof.length!==ring.length)repaired++
 if(new Set(roof.map(String)).size<roof.length)recheck++
 assert(roof.length>=3)
 const area=roof.reduce((sum,[x,z],i)=>{
  const [u,v]=roof[(i+1)%roof.length]
  assert(Math.hypot(x-u,z-v)>0)
  return sum+x*v-z*u
 },0)
 assert(Number.isFinite(area)&&Math.abs(area)>.01)
}
for(const f of ['dongtan-game','byeongjeom-city'])for(const [ring] of read(f).buildings)check(ring)
const dir='byeongjeom-buildings/'
for(const f of JSON.parse(readFileSync('data/'+dir+'index.json')).parts)for(const [ring] of read(dir+f.slice(0,-3)))check(ring)
for(const f of [...Array.from({length:16},(_,i)=>'block'+i),'extra']){
 for(const [a,b,,,,,...delta] of read('region/'+f)){
  let x=a,z=b
  const ring=[[x/4,z/4]]
  for(let i=0;i<delta.length;i+=2)ring.push([(x+=delta[i])/4,(z+=delta[i+1])/4])
  check(ring)
 }
}
console.log({total,repaired,recheck})
