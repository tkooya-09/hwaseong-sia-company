import assert from 'node:assert/strict'
import {modes,matches} from '../src/drive-purpose93.js'
import {buildPlaceIndex} from '../src/place-search.js'
import {gunzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
const origin=[127.097,37.2]
assert.equal(Object.keys(modes).length,5)
const sites=['화성시청 별관','동탄구청','화성시청'].map((label,i)=>({label,place:true,coords:[127.097+i*.003,37.2]}))
for(const row of sites)assert.equal(matches(sites,'work',row.label,origin)[0].label,row.label)
for(const region of ['dongtan','byeongjeom']){
 const read=type=>JSON.parse(gunzipSync(readFileSync('data/retail/'+region+'-'+type+'.json.gz')))
 const rows=buildPlaceIndex({},read('addresses'),read('names'))
 const food=matches(rows,'food','',origin)
 assert.equal(food.length,20)
 assert.ok(food.every((r,i)=>r.kind==='상호'&&(!i||food[i-1].meters<=r.meters)))
 assert.ok(matches(rows,'food','국밥',origin).length)
 const address=region==='dongtan'?'동탄대로 181':'병점동로 74'
 for(const task of ['permit','issue'])assert.equal(matches(rows,task,address,origin)[0].label,address)
 console.log(region,food.length,address)
}
import {fieldPoint} from '../src/drive-purpose93.js'
const ring=JSON.parse(readFileSync('data/hwaseong-boundary.geojson')).geometry.coordinates[0]
assert.deepEqual(fieldPoint('37.199565, 126.8314048',ring),[126.8314048,37.199565])
assert.deepEqual(fieldPoint('126.8314048 37.199565',ring),[126.8314048,37.199565])
assert.equal(fieldPoint('37.5665,126.9780',ring),false)
assert.equal(fieldPoint('37.199565,126.8314048',null),false)
assert.equal(fieldPoint('동탄대로 181',ring),null)
