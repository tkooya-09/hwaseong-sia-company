import assert from 'node:assert/strict'
import {RoadNetwork} from '../src/road-network.js'
import {dispatch,canBoard} from '../src/pickup.js'
const points=[0,12,24,36,48,60].map(x=>[127.097+x/88600,37.2])
for(const dir of [1,-1,0]){
 const net=new RoadNetwork({points,ways:[[dir,[0,1,2,3,4,5]]]})
 const p={x:30,z:1,rise:0}
 const ride=dispatch(net,p,()=>0)
 assert.ok(ride)
 let a=ride.sample(0)
 for(let i=1;i<=100;i++){
  const b=ride.sample(i/100)
  assert.ok(b.remaining<a.remaining)
  assert.ok(Math.abs(b.x-a.x)<.5)
  if(dir)assert.ok((b.x-a.x)*dir>0)
  a=b
 }
 p.px=a.x;p.pz=a.z;p.level=0;p.parked=false
 assert.ok(!canBoard(p))
 p.parked=true
 assert.ok(canBoard(p))
 assert.ok(!canBoard({...p,rise:5}))
 assert.ok(!canBoard({...p,z:9}))
 assert.ok(!dispatch(net,{...p,z:100},()=>0))
 assert.ok(!dispatch(net,p,()=>8))
}
console.log('pickup ok')
import {Window} from 'happy-dom'
import {onFoot} from '../src/on-foot.js'
const win=new Window()
globalThis.window=win
globalThis.document=win.document
win.HTMLCanvasElement.prototype.getContext=()=>new Proxy({},{get:()=>()=>{}})
const canvas=document.createElement('canvas'),scene={traverseVisible(){}}
const net=new RoadNetwork({points,ways:[[0,[0,1,2,3,4,5]]]})
let rides=0,arrivals=0
const park=()=>({x:30,z:0,net,position:{edge:net.edges[2],t:.5},yaw:Math.PI/2,scene,level:0})
const walk=onFoot(canvas,park,()=>rides++,()=>{},{phase:()=>0},[],{arrive:()=>arrivals++,elevation:()=>0})
const ride=document.getElementById('ride')
assert.ok(walk.disembark(false,true))
assert.equal(ride.textContent,'차 부르기')
const {x,z}=walk.state
ride.click()
assert.ok(walk.state.approach)
ride.click()
assert.equal(walk.state.approach,null)
assert.equal(arrivals,0)
ride.click()
for(let i=0;i<50;i++)walk.move(.1,i*100,scene)
assert.equal(arrivals,1)
assert.deepEqual([walk.state.x,walk.state.z],[x,z])
assert.equal(ride.textContent,'타기')
ride.click()
assert.equal(rides,1)
assert.equal(walk.state,null)
walk.disembark()
walk.state.x+=12
walk.move(.1,8000,scene)
assert.equal(ride.textContent,'차 부르기')
ride.click()
assert.equal(rides,1)
for(let i=0;i<50;i++)walk.move(.1,9000+i*100,scene)
assert.equal(ride.textContent,'타기')
assert.equal(arrivals,2)
console.log('walk, call, cancel, ride, exit, recall ok')
// A delayed frame must not stretch a short approach into a long wait.
walk.state.x-=12
ride.click()
const timer=globalThis.performance
try{
 globalThis.performance={now:()=>timer.now()+5000}
 walk.move(.1,15000,scene)
 assert.equal(arrivals,3)
 assert.equal(ride.textContent,'타기')
}finally{globalThis.performance=timer}
