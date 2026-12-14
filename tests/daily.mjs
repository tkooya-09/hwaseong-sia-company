import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {routes,locate} from '../src/commute.js'
import {menu,spend,hours} from '../src/daily.js'
import {assignShops} from '../src/shop-map.js'
let wallet={balance:50000,history:[]}
for(const id of [10,0,20])wallet=spend(wallet,menu(id),[1,0,0],'매장',true)
assert.equal(wallet.balance,42300)
assert.equal(wallet.history.length,3)
for(const qty of [[-1,0,0],[0,0,0],[0,0,9],[0,1.5,0]])assert(!spend(wallet,menu(20),qty,'식당',true))
assert(!spend(wallet,menu(20),[1,0,0],'식당',false))
assert(hours(0,3).open&&!hours(10,3).open&&!hours(20,0).open&&hours(20,2).open)
const read=p=>{
 const buf=readFileSync(new URL('../data/'+p,import.meta.url))
 return JSON.parse(p.endsWith('.gz')?gunzipSync(buf):buf)
}
for(const district of ['dongtan','byeongjeom']){
 const east=district==='dongtan',data=read(east?'dongtan-game.gz':'byeongjeom-city.gz')
 const catalog=read('retail/'+district+'-names.json.gz')
 if(east){
  for(const [name,rows] of read('dongtan-apartment-names.json'))for(const [i] of rows)if(data.buildings[i])data.buildings[i].apartmentSign=[name]
 }else{
  const dir='byeongjeom-buildings/'
  for(const file of read(dir+'index.json').parts)data.buildings.push(...read(dir+file))
  for(const [i,lines] of Object.entries(read(dir+'apartment-labels.json')))data.buildings[i].apartmentSign=lines
 }
 for(const [i,lines] of Object.entries(catalog.apartments))if(data.buildings[i])data.buildings[i].apartmentSign=lines
 assignShops(data.buildings,district,catalog.stores)
 const paths=routes(data),links=new Set()
 for(const [,nodes] of data.roads)for(let i=1;i<nodes.length;i++)links.add([nodes[i-1],nodes[i]].join())
 assert(paths.length>0)
 assert(paths.some(r=>r.student)&&paths.some(r=>!r.student))
 for(const route of paths){
  const {path}=route
  for(let i=1;i<path.length;i++)assert(links.has([path[i-1],path[i]].join())||links.has([path[i],path[i-1]].join()))
  for(const f of [0,1]){
   const {x,z}=locate(route,f),[a,b]=data.points[path.at(-f)]
   assert(Math.hypot(x-a,z-b)<.001)
  }
 }
 console.log(district,paths.length,paths.filter(r=>r.student).length,'students')
}
