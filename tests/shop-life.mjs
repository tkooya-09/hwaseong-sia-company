import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
import {shops,shopType,assignShops,shopFront} from '../src/shop-map.js'
import {boardBus} from '../src/city-traffic.js'
assert.equal(shops.length,100)
shops.forEach((s,i)=>assert.equal(shopType(s),i))
const ids=new Set()
for(const district of ['dongtan','byeongjeom']){
 const {count,stores}=JSON.parse(gunzipSync(readFileSync(new URL('../data/retail/'+district+'-names.json.gz',import.meta.url))))
 const blocks=Array.from({length:count},()=>[[[0,0],[16,0],[16,13],[0,13]],8])
 const rows=assignShops(blocks,district,stores)
 assert.equal(rows.length,stores.filter(s=>s[2]>=0).length)
 const known=rows.filter(r=>r.id>=0)
 known.forEach(r=>ids.add(r.id))
 const signs=[]
 for(const b of blocks)shopFront(b,(color,...p)=>assert(p.flat().every(Number.isFinite)),signs)
 assert(signs.length>0)
 console.log(district,rows.length,known.length,new Set(rows.map(r=>r.index)).size)
}
console.log(ids.size,shops.filter((s,i)=>!ids.has(i)))
const bus={x:0,z:0,h:0,e:{length:100},d:13,bus:true},stops=[[2.5,-3.16]]
assert.equal(boardBus(bus,[[-2.5,-3.16]],0),Infinity)
for(const t of [0,4,5.1,9,12])assert.equal(boardBus(bus,stops,t),t<5?0:Infinity)
