import {stops,origin} from '../src/roam.js'
import {RoadNetwork} from '../src/road-network.js'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {repair} from '../src/road-repairs.js'
import {localPoint} from '../src/roam.js'
const read=file=>JSON.parse(gunzipSync(readFileSync('./data/'+file+'.gz')))
const data=read('hwaseong-roads.json'),patches=repair(data,localPoint),net=new RoadNetwork(data)
const limits=JSON.parse(readFileSync('./data/tour-area.json'))
if(limits.count!==net.edges.length)throw Error('network mismatch')
net.tourExcluded=new Set(limits.blocked.map(i=>net.edges[i]))
const [ranges]=read('region/streets')
import {lanesFor} from '../src/drive-layout.js'
for(const e of net.edges){e.width=8;e.lanes=2}
for(const [i,n,w,l] of ranges)for(let j=i;j<i+n;j++)Object.assign(net.edges[j],{width:w,lanes:l})
for(let i=0;i<patches.length;i++)Object.assign(net.edges[net.edges.length-1-i],{width:5,lanes:1})
import {DongtanCar} from '../src/dongtan-car.js'
import {exitSpot,stroll} from '../src/roam.js'
import {install,alt,roadGradient} from '../src/landscape4.js'
install([JSON.parse(readFileSync('./data/sia-relief.json')),{},{}])
net.regional=true
const cells=new Map(),key=(x,z)=>Math.floor(x/50)*10000+Math.floor(z/50)
function index(ring,kind){
 const x=ring.map(p=>p[0]),z=ring.map(p=>p[1])
 for(let i=Math.floor(Math.min(...x)/50);i<=Math.floor(Math.max(...x)/50);i++)for(let j=Math.floor(Math.min(...z)/50);j<=Math.floor(Math.max(...z)/50);j++){
  const k=i*10000+j;if(!cells.has(k))cells.set(k,[])
  cells.get(k).push({ring,kind})
 }
}
import {applyDistrictSurvey} from '../src/district-survey.js'
globalThis.fetch=async file=>new Response(readFileSync(file))
for(const file of ['dongtan-game','byeongjeom-city']){
 const d=read(file)
 const west=file==='byeongjeom-city'
 if(west)for(let i=0;i<5;i++)d.buildings.push(...read('byeongjeom-buildings/outlines-'+i))
 await applyDistrictSurvey(d,west?'byeongjeom':'dongtan')
 for(const [r] of d.buildings)index(r,'building')
 for(const r of d.water)index(r,'water')
}
for(const file of [...Array.from({length:16},(_,i)=>'block'+i),'extra'])for(const row of read('region/'+file)){
 let [x,z]=row;const r=[[x/4,z/4]]
 for(let i=6;i<row.length;i+=2){x+=row[i];z+=row[i+1];r.push([x/4,z/4])}
 index(r,'building')
}
for(const [type,...a] of read('region/land'))if(type==='water'){
 const r=[];for(let i=0;i<a.length;i+=2)r.push([a[i],a[i+1]]);index(r,type)
}
function hit(x,z){
 for(const {ring,kind} of cells.get(key(x,z))||[]){
  let inside=false
  for(let j=ring.length-1,i=0;i<ring.length;j=i++){
   const [a,b]=ring[i],[c,d]=ring[j]
   if(b>z!==d>z&&x<a+(c-a)*(z-b)/(d-b))inside=!inside
  }
  if(inside)return kind
 }
}
const free=(x,z)=>!hit(x,z)
for(const e of net.edges){
 const n=lanesFor(!(e.forward&&e.backward),e.width,e.lanes),off=n>1&&n%2===0?e.width/n/2:0
 e.driveLines=[off,off]
}
const out=[]
import {guardTour} from '../src/tour-clearance84.js'
if(!process.env.BASELINE)guardTour(net)
for(const s of stops){
 const p=s.id==='yeoul'?[127.097-786/88600,37.2+7/111195]:s.point
 const r=origin(net,p)
 if(!r)throw Error(s.id)
 const q=net.point(r.edge,Math.max(.1,Math.min(.9,r.t)))
 const d=Math.hypot((q[0]-p[0])*88600,(q[1]-p[1])*111195)
 const car=new DongtanCar(q,null,net,0)
 car.continuousTour=true;car.speedLimitKmh=40
 let slope=0,last=localPoint(car.point),rise=alt(...last),grade=0,obstacles=0,water=0,jump=0
 const spot=exitSpot({x:last[0],z:last[1],yaw:car.heading},free,net,car.position)
 const home=spot&&{...spot}
 const walk=spot&&stroll(net,spot,free,{position:car.position,limit:80})
 for(let k=0;k<400&&walk&&['out','back'].includes(walk.mode);k++)walk.move(1)
 const returned=walk?.mode==='done'&&Math.hypot(spot.x-home.x,spot.z-home.z)<.1
 if(car.beginTour())for(let i=0;i<1600&&car.distance<500;i++){
  car.pedals(.1,0,true,false,false,false,true)
  const here=localPoint(car.point),distance=Math.hypot(here[0]-last[0],here[1]-last[1])
  if(!here.every(Number.isFinite))throw Error(s.id)
  const y=alt(...here)
  if(distance>.25){const g=roadGradient(...here,(here[0]-last[0])/distance,(here[1]-last[1])/distance);slope=Math.max(slope,Math.abs(g.grade))}
  if(distance>.25)grade=Math.max(grade,Math.abs(y-rise)/distance)
  jump=Math.max(jump,distance)
  const obstacle=hit(...here)
  if(obstacle&&process.env.VERBOSE)console.error(s.id,obstacle,here,car.position.edge.a,car.position.edge.b,car.position.t,car.distance)
  if(obstacle==='building')obstacles++
  if(obstacle==='water')water++
  last=here;rise=y
 }
 out.push({id:s.id,name:s.name,offset:Math.round(d),drive:Math.floor(car.distance),walk:Math.floor(walk?.distance||0),returned:!!returned,buildingSamples:obstacles,waterSamples:water,maxRoadGradePct:+(slope*100).toFixed(2),maxStep:+jump.toFixed(2),terrainPct:Math.round(grade*100)})
}
console.log(JSON.stringify(out,null,2))
if(out.length!==44||out.some(v=>!v.returned||v.drive<500||v.walk<158||v.maxRoadGradePct>8||v.maxStep>4||v.buildingSamples||v.waterSamples))process.exitCode=1
