import {hwaseongTourArea} from '../src/hwaseong-limit.js'
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFileSync as read} from 'node:fs'
import {repair} from '../src/road-repairs.js'
import {RoadNetwork} from '../src/road-network.js'
import {DongtanCar} from '../src/dongtan-car.js'
import {applyProfile} from '../src/district-streets.js'
import {attachLevels,levelIndex} from '../src/road-levels.js'
import {stops,origin,localPoint,exitSpot,stroll} from '../src/roam.js'
const unpack=file=>JSON.parse(gunzipSync(read('data/'+file)))
import {wallDistance} from '../src/on-foot.js'
const cells=new Map()
const key=(x,z)=>Math.floor(x/50)*10000+Math.floor(z/50)
function addBuilding(ring){
 const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1])
 const b={ring,l:Math.min(...xs)-.4,r:Math.max(...xs)+.4,t:Math.min(...zs)-.4,b:Math.max(...zs)+.4}
 for(let i=Math.floor(b.l/50);i<=Math.floor(b.r/50);i++)for(let j=Math.floor(b.t/50);j<=Math.floor(b.b/50);j++){
  const k=i*10000+j
  if(!cells.has(k))cells.set(k,[])
  cells.get(k).push(b)
 }
}
for(const id of [...Array.from({length:16},(_,i)=>'block'+i),'extra']){
 for(let [x,z,,,,,...delta] of unpack('region/'+id+'.gz')){
  const ring=[[x/4,z/4]]
  for(let i=0;i<delta.length;i+=2){
   x+=delta[i];z+=delta[i+1];ring.push([x/4,z/4])
  }
  addBuilding(ring)
 }
}
for(const [ring] of unpack('dongtan-game.gz').buildings)addBuilding(ring)
function outside(u,v){
 return !(cells.get(key(u,v))||[]).some(b=>u>b.l&&u<b.r&&v>b.t&&v<b.b&&wallDistance(b.ring,u,v)<.38)
}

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
const report={sites:0,exits:0,returns:0,drive:0,walk:0,blocked:[],short:[]}
// --long repeats 12 outings per site, varying each drive from 300 to 570 m.
const long=process.argv.includes('--long')
const cycles=long?12:3
const run=Number(process.argv[2])||0
for(const site of stops){
 const point=origin(net,site.point)
 assert(point,site.id)
 car.heading=point.edge.heading+(run%2?Math.PI:0)
 car.place(net.point(point.edge,Math.max(.1,Math.min(.9,point.t))))
 car.visits?.clear();car.visitedNodes?.clear()
 const start=car.distance
 assert(car.beginTour(),site.id)
 report.sites++
 for(let j=0;j<cycles;j++){
  const last=car.distance
  for(let t=0;t<2500&&car.distance-last<300+((long?j:run)%4)*90;t++){
   car.pedals(.05,0,true,false,false,false,false)
   assert(!car.tourRelocated)
   if(car.blocked)break
  }
  car.touring=false;car.halt()
  if(car.blocked){report.blocked.push([site.id,j,Math.round(car.distance-last)]);break}
  const [x,z]=localPoint(car.point),yaw=car.heading
  const free=(u,v)=>outside(u,v)&&(Math.abs((u-x)*Math.cos(yaw)+(v-z)*Math.sin(yaw))>=1.26||Math.abs((u-x)*Math.sin(yaw)-(v-z)*Math.cos(yaw))>=2.65)
  const spot=exitSpot({x,z,yaw},free,net,car.position)
  assert(spot&&free(spot.x,spot.z))
  report.exits++
  const p={...spot,yaw},walk=stroll(net,p,free,{position:car.position,limit:80})
  for(let i=0;i<2000&&walk.mode!=='done';i++){
   const a=p.x,b=p.z
   walk.move(.42)
   assert(Math.hypot(p.x-a,p.z-b)<=.42001&&free(p.x,p.z),site.id)
  }
  assert.equal(walk.mode,'done',site.id)
  assert(Math.hypot(p.x-spot.x,p.z-spot.z)<.01)
  assert.deepEqual(localPoint(car.point),[x,z])
  if(walk.distance<159)report.short.push([site.id,j,walk.distance])
  report.walk+=walk.distance;report.returns++
  assert(car.beginTour())
  if(process.argv.includes('--details'))console.log('TRIP',site.id,j+1,(car.distance-last).toFixed(2),walk.distance.toFixed(2),Math.hypot(spot.x-x,spot.z-z).toFixed(2))
 }
 car.touring=false
 report.drive+=car.distance-start
 console.log(site.id,Math.round(point.distance),Math.round(car.distance-start))
}
console.log(JSON.stringify(report))
assert.equal(report.sites,44)
assert.equal(report.returns,report.sites*cycles)
assert.equal(report.short.length,0)
