import {hwaseongTourArea} from '../src/hwaseong-limit.js'
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFileSync as read} from 'node:fs'
import {repair} from '../src/road-repairs.js'
import {RoadNetwork} from '../src/road-network.js'
import {DongtanCar} from '../src/dongtan-car.js'
import {applyProfile} from '../src/district-streets.js'
import {attachLevels,levelIndex} from '../src/road-levels.js'
import {localPoint} from '../src/roam.js'
const unpack=file=>JSON.parse(gunzipSync(read('data/'+file)))
const data=unpack('hwaseong-roads.json.gz')
repair(data,localPoint)
const net=new RoadNetwork(data)
net.regional=true
const widths=new Map()
for(const [first,count,w,n] of unpack('region/streets.gz')[0]){
 for(let i=first;i<first+count;i++){
  const [a,b]=data.ways[i][1]
  widths.set(a*1000000+b,[w,n])
 }
}
applyProfile(net,{widths})
attachLevels(net,localPoint,levelIndex(JSON.parse(read('data/road-levels.json'))))
const bounds=JSON.parse(read('data/tour-area.json'))
if(bounds.count===net.edges.length)net.tourExcluded=new Set(bounds.blocked.map(i=>net.edges[i]))
else net.tourArea=hwaseongTourArea(net.points,net.edges,JSON.parse(read("data/hwaseong-boundary.geojson")).geometry.coordinates[0])
const car=new DongtanCar(net.points[0],null,net)
car.continuousTour=true;car.speedLimitKmh=60
// Split the narrow-road samples across independently repeatable batches.
const all=process.argv.includes('--all')
const reverse=process.argv.includes('--reverse')
for(let batch=all?0:Number(process.argv[2]||0),end=all?60:batch+1;batch<end;batch++){
const edges=net.edges.filter(e=>e.width<=6&&e.forward&&e.backward&&!e.level&&car.inTourArea(e))
assert(edges.length>1000)
let turns=0,travel=0,shortPaths=0,confined=0,repeated=0,escapable=0
const count=all?Math.ceil(edges.length/60):120,ids=[]
for(let i=0;i<count;i++){
 const j=all?i*60+batch:Math.floor((i+(batch%60+.5)/60)*edges.length/count)
 if(j>=edges.length)break
 const edge=edges[j],sign=((batch+i)%2?-1:1)*(reverse?-1:1)
 ids.push(j)
 Object.assign(car,{position:{edge,t:.5},heading:edge.heading+(sign<0?Math.PI:0),sign,point:net.point(edge,.5),speed:0,touring:false,lastCorner:null,steer:0,offset:0,assistUntil:0,pendingTurn:0})
 car.alignLane();car.visits?.clear();car.visitedNodes?.clear()
 assert(car.beginTour())
 const start=car.distance,seen=new Set([edge]),beforeTurns=turns
 for(let tick=0;tick<1000&&car.distance-start<240;tick++){
  const prev=car.position.edge,side=car.sign,at=localPoint(car.point)
  car.pedals(.08,0,true,false,false,false,false)
  const cur=car.position.edge,now=localPoint(car.point)
  assert(!car.tourRelocated&&!car.blocked&&car.inTourArea(cur),String(j))
  assert(Math.hypot(at[0]-now[0],at[1]-now[1])<1.5,JSON.stringify({tick,at,now,speed:car.speed,j,dist:car.distance-start}))
  if(prev===cur&&side!==car.sign)turns++
  seen.add(cur)
 }
 assert(car.distance-start>=240,String(j))
 if(seen.size<=2){
  shortPaths++
  if(turns-beforeTurns>1){
   repeated++
   const {best,group}=car.regions
   if(best[group[edge.a]]<=3)confined++
   else escapable++
  }
 }
 travel+=car.distance-start
}
console.log(JSON.stringify({batch,count:ids.length,narrow:edges.length,turns,shortPaths,repeated,confined,escapable,travel}))
}
