import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {simulationStep,roadBends,roundedFrame,sections} from '../src/road-curves.js'
import {roadFrame} from '../src/streetscape.js'
import {walkPose} from '../src/street-life.js'
import {read,sculpt,limit,glb} from '../sculta/live.js'
import {advance} from '../sculta/browse.js'
import {RoadNetwork} from '../src/road-network.js'
import {DongtanCar} from '../src/dongtan-car.js'
import {offsetMetres} from '../src/map-motion.js'
import {distanceMetres} from '../src/twin-data.js'
import {GLTFLoader} from '../src/game/vendor/loaders/GLTFLoader.js'
const hash=new Set()
for(let n=1;n<=100;n++){
 const o=read('곡선도로 '+n+'번')
 assert.equal(o.k,453);assert.equal(limit(o.k),100)
 assert.equal(read(advance(o,1,'number')).n,n%100+1)
 assert.equal(read(advance(o,-1,'number')).n,n===1?100:n-1)
 const model=sculpt(o),bytes=glb(model)
 const copy=await new GLTFLoader().parseAsync(bytes.buffer,'')
 for(const mesh of copy.scene.children)assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite))
 hash.add(createHash('sha256').update(model.children[0].geometry.attributes.position.array).digest('hex'))
}
assert.equal(hash.size,100)
assert.throws(()=>read('곡선도로 101번'))
console.log('100 unique road meshes, GLB import & wrapping')
for(const rate of [1,8,20,50,75,100]){
 const a=[127,37],goal=offsetMetres(a,0,5000)
 const car=new DongtanCar(a,null,new RoadNetwork({points:[a,offsetMetres(a,0,2500),goal],ways:[[1,[0,1,2]]]}))
 assert(car.targetAt(goal));car.destinationDrive=true;car.tripLimitKmh=120
 let frames=0
 const {steps,slice}=simulationStep(1/60,rate)
 assert(Math.abs(steps*slice-rate/60)<1e-6&&slice<=.1)
 while(frames++<16000&&car.target)for(let i=0;i<steps&&car.target;i++){
  car.signalGap=Math.max(0,car.targetEnd-car.distance)+.001
  car.pedals(slice,0,false,false,false,false,false)
 }
 assert(!car.target&&car.speed===0&&distanceMetres(car.point,goal)<.1)
 console.log(rate,frames)
}
assert.equal(simulationStep(.1,200).steps*simulationStep(.1,200).slice,10)
const p={at:(x,z)=>({x,z}),seed:43,length:12,depth:1.6,center:0}
let last=walkPose(p,0)
for(let i=1;i<9000;i++){
 const q=walkPose(p,i/60),d=Math.hypot(q.x-last.x,q.z-last.z)
 assert(d>.015&&d<.028&&Math.abs(q.x)<=6.001&&Math.abs(q.z)<=.21)
 last=q
}
console.log('Continuous sidewalk motion and clearance')
const points=[[-40,0],[0,0],[0,40]],roads=[[0,[0,1,2],8]],b=roadBends({points,roads})
assert.equal(b.size,1)
const frame=i=>roundedFrame(roadFrame(points[i],points[i+1],0,0,8),points,i,i+1,b)
for(const w of [-5,0,5])assert.deepEqual(frame(0)(40,w,.1),frame(1)(0,w,.1))
let pieces=0;sections(frame(0),0,40,()=>pieces++);assert(pieces>3)
assert.equal(roadBends({points,roads,crossings:new Set(['0,0'])}).size,0)
assert.equal(roadBends({points,roads},{hasSpan:()=>true}).size,0)
for(const name of ['dongtan-game','byeongjeom-city']){
 const data=JSON.parse(gunzipSync(readFileSync('data/'+name+'.gz')))
 const curves=roadBends({...data,crossings:null})
 console.log(name,curves.size,'eligible joins before exclusions')
 assert(curves.size>0)
}
import {footPose} from '../src/commute.js'
const route={length:40,edges:[{x:0,z:0,start:0,dx:1,dz:0,d:20,offset:4},{x:20,z:0,start:20,dx:0,dz:1,d:20,offset:4}]}
let prev=footPose(route,0)
for(let i=1;i<=400;i++){
 const pt=footPose(route,i/400),d=Math.hypot(pt.x-prev.x,pt.z-prev.z)
 assert(d>0&&d<.2)
 prev=pt
}
