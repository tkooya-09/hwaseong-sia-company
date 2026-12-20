import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {match,titles} from '../scripts/sync-titles89.mjs'
import {loadRegister,applyRegister} from '../src/register84.js'
import {RoadNetwork} from '../src/road-network.js'
import {DongtanCar} from '../src/dongtan-car.js'
import {MapDriver} from '../src/map-drive.js'

const buildings=JSON.parse(gunzipSync(readFileSync('data/dongtan-game.gz'))).buildings
const file=JSON.parse(readFileSync('data/register84.json'))
const original=globalThis.fetch
globalThis.fetch=async()=>({ok:true,json:async()=>file})
try{assert.equal(await loadRegister(),file.records.length)}finally{globalThis.fetch=original}
buildings.forEach(applyRegister)
const mall=buildings[8956]
assert.equal(mall[1],59.28)
assert.equal(mall.register.floors,8)
assert.equal(buildings.filter(b=>b.register).length,file.records.length)
assert.equal(applyRegister([[...mall[0].slice(1),mall[0][0]],10]).register,undefined)
const site={x:50,z:-65,pk:'fixture',anchor:[37,-10,20],sigunguCd:'00000',bjdongCd:'00000',platGbCd:'0',bun:'0000',ji:'0000'}
const rows=await titles(site,'mock',async url=>{
 const item=url.searchParams.get('pageNo')==='1'?{mgmBldrgstPk:'skip'}:{mgmBldrgstPk:'fixture',heit:'59.28',grndFlrCnt:8,extra:'ignore'}
 return {ok:true,json:async()=>({response:{header:{resultCode:'00'},body:{totalCount:2,items:{item}}}})}
})
assert.deepEqual(match(site,rows,buildings),[50,-65,59.28,8,'',site.anchor])
assert.throws(()=>match(site,rows.concat(rows),buildings))
assert.throws(()=>match(site,rows,[mall,mall]))
assert.throws(()=>match(site,[],buildings))
assert.throws(()=>match(site,[{...rows[1],heit:0}],buildings))

const net=new RoadNetwork({points:[[127,37.2],[127.0001,37.2],[127.000101,37.2],[127.0002,37.2]],ways:[[0,[0,1,2,3]]]})
const driver=new MapDriver(net.points[1],null,net,Math.PI/2)
driver.position={edge:net.edges[0],t:1}
driver.speed=20
const joins=[]
driver.drive(.08,[0,1],false,0,false,{onTransition:(a,d,b)=>joins.push([a.a,b.a])})
assert.deepEqual(joins,[[0,1],[1,2]])
net.tourExcluded=new Set([net.edges[0]])
const car=new DongtanCar(net.points[1],null,net)
car.continuousTour=true
car.position={edge:net.edges[0],t:1}
assert.ok(car.beginTour())
assert.equal(car.position.edge,net.edges[1])
car.position={edge:net.edges[0],t:.99}
assert.equal(car.beginTour(),false)
console.log('PASS register, API paging, footprint, consecutive joins, shared endpoint')
