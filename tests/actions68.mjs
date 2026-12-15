import assert from 'node:assert/strict'
import {Window} from 'happy-dom'
import {RoadNetwork} from '../src/road-network.js'
import {onFoot} from '../src/on-foot.js'
import {lowRail,leap} from '../src/rest68.js'
import * as T from '../src/game/three.module.js'
import {GLTFLoader} from '../src/game/vendor/loaders/GLTFLoader.js'
import {companion} from '../src/koriyo-walk.js'
import {readFileSync} from 'node:fs'

const bytes=readFileSync('assets/koriyo-sculpt/koriyo.glb')
const model=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
const loader=GLTFLoader.prototype.loadAsync
GLTFLoader.prototype.loadAsync=async()=>model
const draw=companion(),world=new T.Scene()
function frame(m={}){draw(world,0,0,0,0,true,0,m,1/60)}
frame();await Promise.resolve()
GLTFLoader.prototype.loadAsync=loader
const eye=model.scene.getObjectByName('Left_eye'),lip=model.scene.getObjectByName('Smile_opening'),arm=model.scene.getObjectByName('Right_shoulder')
const y=eye.scale.y,w=lip.scale.x
for(let i=0;i<156;i++)frame()
assert.ok(eye.scale.y<.1*y)
for(let i=0;i<20;i++)frame()
assert.equal(eye.scale.y,y)
frame({wave:1})
assert.ok(arm.rotation.z>1&&lip.scale.x>w)
frame()
assert.equal(arm.rotation.z,0);assert.equal(lip.scale.x,w)
const win=globalThis.window=new Window()
globalThis.document=win.document
win.HTMLCanvasElement.prototype.getContext=()=>new Proxy({},{get:()=>()=>{}})
const points=[0,12,24,36,48].map(x=>[127.097+x/88600,37.2])
const net=new RoadNetwork({points,ways:[[0,[0,1,2,3,4]]]})
const seat={x:0,z:0,fx:0,fz:1}
const social={seats:[seat],people:[{seed:213,x:1,z:2}]}
const scene={traverseVisible(){},userData:{walkSocial:social}}
const walk=onFoot(document.createElement('canvas'),()=>({x:30,z:0,scene,net,position:{edge:net.edges[2],t:.5},yaw:0,level:0}),()=>{},()=>{},{phase:()=>0})
walk.disembark()
const p=walk.state
const click=id=>document.getElementById(id+'68').click()
let time=0
function tick(n){for(let i=0;i<n;i++)walk.move(.02,time+=20,scene)}
Object.assign(p,{x:0,z:1,yaw:0})
tick(1);click('seat');tick(30);assert.ok(p.sit>.99)
click('wave');tick(5);assert.equal(social.reply.seed,213);assert.ok(p.wave>1)
click('seat');tick(30);assert.ok(p.sit<.01)
p.x=1.75;p.z=.5;p.yaw=0
const key=ev=>win.dispatchEvent(new win.KeyboardEvent(ev,{key:'ArrowUp'}))
key('keydown');tick(20)
assert.ok(p.z>=.19&&p.z<.25)
assert.ok(lowRail([seat],p.x,0))
click('jump');tick(15);assert.ok(p.air>.6&&p.z<0)
tick(45);key('keyup');assert.equal(p.air,0);assert.equal(leap(1),0)
assert.equal(p.wave,0)
console.log('Blink, smile, wave reset, citizen reply, sit, stand, obstacle, jump and landing passed')
