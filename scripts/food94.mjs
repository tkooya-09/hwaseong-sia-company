// Regenerate with node scripts/food94.mjs from the repo root.
// Derived from © OpenStreetMap contributors (ODbL) and the projected
// building footprints credited in data/region/README.md. Approximate anchors.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {insideHwaseong} from '../src/hwaseong-limit.js'
const ring=JSON.parse(readFileSync('data/hwaseong-boundary.geojson')).geometry.coordinates[0]
const rows=[]
for(let i=0;i<16;i++){
 const block=JSON.parse(gunzipSync(readFileSync('data/region/block'+i+'.gz')))
 for(let [x,z,,, ,shops,...delta] of block){
  if(!shops)continue
  let sx=x,sz=z,n=1
  for(let j=0;j<delta.length;j+=2){
   x+=delta[j];z+=delta[j+1];sx+=x;sz+=z;n++
  }
  const pt=[+(127.097+sx/(4*n*88600)).toFixed(6),+(37.2-sz/(4*n*111195)).toFixed(6)]
  if(!insideHwaseong(pt,ring))continue
  for(const [label,type] of shops){
   if(!label?.trim()||!['restaurant','fast_food','bakery','cafe'].includes(type))continue
   rows.push([label,pt,['cafe','bakery'].includes(type)?'카페·빵집':'음식점'])
  }
 }
}
writeFileSync('data/region/food94.json',JSON.stringify(rows)+'\n')
console.log(rows.length)
