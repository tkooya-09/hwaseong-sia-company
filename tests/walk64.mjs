import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../src/game/three.module.js'
import {GLTFLoader} from '../src/game/vendor/loaders/GLTFLoader.js'
import {companion} from '../src/koriyo-walk.js'
import {flightFor,stairSampler,slopeAt,groundMotion} from '../src/foot-ground.js'
import {install,alt,relief,resetRelief} from '../src/landscape4.js'

const paths=JSON.parse(gunzipSync(readFileSync('data/dongtan-active-paths.json.gz')))
const stairs=paths.filter(p=>p[2]==='steps')
assert.ok(stairs.length)
let count=0
for(const path of stairs){
 const f=flightFor(path),sample=stairSampler([path])
 for(const sign of [-1,1]){
  let prev=0,peak=0
  for(let j=0;j<f.count;j++){
   const i=sign>0?j:f.count-j-1,t=(i+.5)*f.depth
   const {on,lift}=sample(f.x+t*f.nx,f.z+t*f.nz)
   assert.ok(on&&lift===f.height(i)&&Math.abs(lift-prev)<.106)
   peak=Math.max(peak,lift);prev=lift;count++
  }
  assert.ok(peak>0&&prev===0)
 }
}
install([JSON.parse(readFileSync('data/sia-relief.json')),{},{}])
let slopes=0
for(const path of stairs){
 const [x,z]=path[0],plane=slopeAt(alt,x,z)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera()
 const up=relief(scene,camera,x,z,1,0,false,plane),m=scene.matrix.clone()
 const down=relief(scene,camera,x,z,-1,0,false,plane)
 assert.ok(scene.matrix.equals(m)&&Math.abs(up+down)<1e-9)
 resetRelief(scene)
 if(Math.abs(up)>.001)slopes++
}
assert.ok(slopes>0)
const p={}
groundMotion(p,.05,.1,0,{gx:.12,lift:.105,on:true})
assert.ok(p.slope>0&&p.onSteps&&p.cameraLift<p.ground&&p.ground<.105)
groundMotion(p,.1,-.1,0,{gx:.12})
assert.ok(p.slope<0&&!p.onSteps)
console.log(stairs.length,'flights,',count,'tread samples,',slopes,'non-flat east-west slopes')
const buf=readFileSync('assets/koriyo-sculpt/koriyo.glb')
const gltf=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
const orig=GLTFLoader.prototype.loadAsync
GLTFLoader.prototype.loadAsync=async()=>gltf
const draw=companion(),world=new T.Scene()
try{
 draw(world,0,0,0,0,true)
 await Promise.resolve()
 const pose=pace=>{
  let arm=0,tail=0
  for(let i=0;i<90;i++){
   assert.ok(draw(world,0,0,-i*pace/60,0,true,.1,{pace},1/60))
   const left=world.getObjectByName('Left_shoulder'),right=world.getObjectByName('Right_shoulder')
   assert.ok(Math.abs(left.rotation.x+right.rotation.x)<.00001)
   arm=Math.max(arm,Math.abs(left.rotation.x))
   tail=Math.max(tail,Math.abs(world.getObjectByName('Curved_striped_tail').parent.rotation.y))
  }
  return {arm,tail}
 }
 const walk=pose(2.4),run=pose(5.4)
 assert.ok(run.arm>walk.arm&&run.tail>walk.tail&&walk.arm>.2&&walk.tail>.1)
 console.log({walk,run})
}finally{GLTFLoader.prototype.loadAsync=orig}
