import assert from 'node:assert/strict'
import {Window} from 'happy-dom'
import {RoadNetwork} from '../src/road-network.js'
import {onFoot} from '../src/on-foot.js'

const win=globalThis.window=new Window()
globalThis.document=win.document
globalThis.innerWidth=384
win.HTMLCanvasElement.prototype.getContext=()=>new Proxy({},{get:()=>()=>{}})
const canvas=document.createElement('canvas'),scene={traverseVisible(){}}
const points=[0,12,24,36,48,60].map(x=>[127.097+x/88600,37.2])
const net=new RoadNetwork({points,ways:[[0,[0,1,2,3,4,5]]]})
const home={x:30,z:0,net,position:{edge:net.edges[2],t:.5},yaw:Math.PI/2,scene,level:0}
const walk=onFoot(canvas,()=>home,()=>{},()=>{},{phase:()=>0},[],{elevation:()=>0})
assert.ok(walk.disembark(false,true))
const key=(type,k)=>win.dispatchEvent(new win.KeyboardEvent(type,{key:k}))
const auto=document.getElementById('auto-foot')
const p=walk.state,original=p.yaw
key('keydown','ArrowLeft')
key('keyup','ArrowLeft')
assert.equal(auto.getAttribute('aria-pressed'),'false')
assert.ok(p.yaw<original)
key('keydown','ArrowRight')
key('keyup','ArrowRight')
assert.ok(Math.abs(p.yaw-original)<1e-6)
key('keydown','d')
let start=p.yaw
walk.move(.05,50,scene)
const first=p.yaw-start
for(let i=2;i<=11;i++)walk.move(.05,i*50,scene)
start=p.yaw
walk.move(.05,600,scene)
assert.ok(p.yaw-start>first*2)
key('keyup','d')
start=p.yaw
document.getElementById('turn-back').click()
assert.ok(Math.abs(p.yaw-start-Math.PI)<1e-6)
const stick=document.getElementById('walk-stick')
stick.setPointerCapture=()=>{}
stick.getBoundingClientRect=()=>({left:0,top:0,width:100,height:100})
const press={pointerId:1,clientX:51,clientY:49}
stick.onpointerdown(press)
const pose=()=>[p.x,p.z,p.yaw]
const before=pose()
walk.move(.1,700,scene)
assert.deepEqual(pose(),before)
stick.onpointermove({...press,clientX:70,clientY:25})
walk.move(.1,800,scene)
assert.ok(p.yaw===before[2]&&Math.hypot(p.x-before[0],p.z-before[1])>.05)
stick.onpointercancel(press)
const stopped=pose()
walk.move(.1,900,scene)
assert.deepEqual(pose(),stopped)
console.log('Tap, hold, U-turn, stick dead zone, diagonal travel and cancel passed')

// A full circle of input uses a fixed camera basis, including shallow angles.
for(let i=0;i<32;i++){
 const angle=i*Math.PI/16
 p.x=before[0];p.z=before[1];p.bodyYaw=p.yaw;p.neck=0
 stick.onpointerdown({...press,clientX:50+32*Math.sin(angle),clientY:50-32*Math.cos(angle)})
 walk.move(.05,1000+i*50,scene)
 assert.ok(Math.abs(p.x-before[0]-.12*Math.sin(before[2]+angle))<1e-6)
 assert.ok(Math.abs(p.z-before[1]+.12*Math.cos(before[2]+angle))<1e-6)
 assert.equal(p.yaw,before[2])
 assert.ok(Math.abs(p.neck)<=.55&&Math.abs(p.bodyYaw-p.yaw)<=.401)
 if(i===8)assert.ok(p.bodyYaw>p.yaw&&p.neck>0)
 stick.onpointerup(press)
}
for(let i=0;i<20;i++)walk.move(.05,3000+i*50,scene)
assert.ok(Math.abs(p.neck)<.001)
canvas.setPointerCapture=()=>{}
function point(type,pointerId,clientX){
 canvas.dispatchEvent(new win.PointerEvent(type,{pointerId,clientX,clientY:200}))
}
const yaw=p.yaw
point('pointerdown',1,120);point('pointerdown',2,180)
point('pointermove',2,300);walk.move(.1,4500,scene)
assert.ok(p.zoom>1&&walk.followDistance()<3.3)
point('pointermove',2,143);walk.move(.1,4600,scene)
assert.ok(p.zoom<1&&walk.followDistance()===3.3&&walk.viewAngle>75)
point('pointerup',1,120);point('pointermove',2,144);point('pointercancel',2,144)
assert.equal(p.yaw,yaw)
assert.equal(p.zoomGoal,.5)
console.log('32 directions, fixed camera, neck limits, zoom bounds and finger release passed')
const lastDirection=p.facing
document.getElementById('turn-back').click()
assert.equal(p.facing,lastDirection+Math.PI)
assert.equal(p.yaw,p.facing)
