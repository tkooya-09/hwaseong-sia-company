// node tests/field94.mjs   (run from project root)
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {buildPlaceIndex} from '../src/place-search.js'
import {exactAddress,matches,pairings,roadKey,fieldPoint} from '../src/drive-purpose93.js'
import {approach,lengthOf,planCourse,byRoad} from '../src/field-route94.js'
import {RoadNetwork} from '../src/road-network.js'
import {officeStart} from '../src/office-start.js'
import {driveSights} from '../src/sights.js'
import {visits} from '../src/town-guide.js'
import {insideHwaseong} from '../src/hwaseong-limit.js'
import {repair} from '../src/road-repairs.js'
import {DongtanCar} from '../src/dongtan-car.js'
import {GEO_LOCATIONS} from '../src/game/geo-locations.js'
const gz=id=>JSON.parse(gunzipSync(readFileSync('data/'+id+'.json.gz')))
const ring=JSON.parse(readFileSync('data/hwaseong-boundary.geojson')).geometry.coordinates[0]
const rows=['dongtan','byeongjeom'].flatMap(r=>buildPlaceIndex({},gz('retail/'+r+'-addresses'),gz('retail/'+r+'-names'),ring))
const addresses=rows.filter(r=>r.kind==='주소')
for(const row of addresses){
 assert.ok(roadKey(row.label),row.label)
 assert.equal(roadKey('경기도 화성특례시 '+row.label),roadKey(row.label))
}
assert.equal(roadKey(GEO_LOCATIONS.cityhall.address),'시청로159')
assert.equal(roadKey('동탄구 동탄대로181'),'동탄대로181')
assert.equal(roadKey('동탄대로 181-1'),'동탄대로181-1')
assert.equal(roadKey('경기 화성시 경기동로 493-24'),'경기동로493-24')
assert.equal(roadKey('병점동로 74'),'병점동로74')
assert.equal(exactAddress(rows,'경기도 화성시 동탄구 동탄대로181').length,1)
assert.equal(exactAddress(rows,'서동탄로 71').length,1)
assert.deepEqual(matches(rows,'issue','동탄대로 18',officeStart),[])
const sample=buildPlaceIndex({},[['A로 42',officeStart],['A로 42',[127.05,37.2]],['A로 42-1',[127.055,37.2]]])
assert.equal(exactAddress(sample,'A로42').length,2)
assert.equal(exactAddress(sample,'A로42-1').length,1)
assert.equal(fieldPoint('37.563,126.98',ring),false)
assert.deepEqual(fieldPoint('37.199565,126.8314048',ring),[126.8314048,37.199565])
// An apparently reachable branch which cannot be left must not be selected.
const tiny=new RoadNetwork({points:[[127,37],[127.001,37],[127.002,37],[127.003,37]],ways:[[0,[0,1]],[1,[1,2]],[0,[2,3]]]})
const pos={edge:tiny.edges[0],t:.5}
assert.equal(approach(tiny,pos,tiny.points[3],50),null)
assert.equal(approach(tiny,pos,tiny.points[1],20).edge,tiny.edges[0])
assert.equal(lengthOf(pos,[{edge:pos.edge,end:.5,sign:1}]),0)
assert.equal(planCourse(tiny,pos,[{coords:[127.02,37]}]),null)

const data=gz('hwaseong-roads')
repair(data,([lng,lat])=>[(lng-127.097)*88600,(37.2-lat)*111195])
const net=new RoadNetwork(data),car=new DongtanCar(officeStart,null,net)
const western=JSON.parse(readFileSync('data/region/food94.json')).map(([label,coords,category])=>({kind:'상호',label,coords,category}))
assert.ok(western.length>300&&western.every(r=>insideHwaseong(r.coords,ring)))
const shops=rows.concat(western)
const spots=[...driveSights,...visits].map(s=>({label:s.name,coords:s.point,scenic:true}))
for(const spot of spots){
 const picks=pairings(shops,spot)
 assert.ok(picks.length>0,spot.label)
 assert.ok(picks.every((r,i)=>r.meters<=15000&&(!i||picks[i-1].meters<=r.meters)))
 const plan=planCourse(net,car.position,[spot,picks[0]])
 assert.ok(plan&&plan[0].gap<=500&&plan[1].gap<=200,spot.label)
}
const lake=spots.find(s=>s.label==='동탄호수공원')
const ranked=await byRoad(net,car.position,lake,pairings(shops,lake))
assert.ok(ranked.length>1&&ranked.every((r,i)=>!i||r.roadMetres>=ranked[i-1].roadMetres))
assert.deepEqual(await byRoad(net,car.position,lake,ranked,()=>false),[])
const island=spots.find(s=>s.label==='제부도')
for(const dest of [exactAddress(rows,'동탄대로 181')[0],exactAddress(rows,'병점동로 74')[0],island,pairings(shops,island,'식사')[0],pairings(shops,lake,'카페')[0],lake]){
 const point=approach(net,car.position,dest.coords,dest.scenic?500:200)
 assert.ok(point,dest.label)
 car.target=net.route(car.position,point,Infinity)
 assert.ok(car.target)
 car.destinationDrive=true
 const end=car.distance+lengthOf(car.position,car.target)
 let steps=0
 while(car.target&&steps++<200000)car.pedals(.08,0,false,false,false,false,false)
 assert.ok(!car.target&&Math.abs(car.distance-end)<.2,dest.label)
}
console.log('OK',new Set(addresses.map(r=>r.label)).size,'unique addresses,',spots.length,'attractions,',western.length,'regional food POIs')
