import assert from 'node:assert/strict'
import {aerialCamera} from '../src/aerial.js'
import {edges} from '../src/satellite.js'
import {coversView} from '../src/high-country.js'
import {flightBuildings} from '../src/flight-buildings.js'
import * as T from '../src/game/three.module.js'
const canvas=new EventTarget()
canvas.setPointerCapture=()=>{}
const cam=aerialCamera(canvas,()=>true,()=>true,()=>{},()=>{})
for(const height of [12,38,190,379,380,1500,6200,21000,49000]){
 cam.atHeight(height)
 assert.ok(Math.abs(height-cam.height)<.01)
}
cam.frameCity()
assert.ok(Math.abs(cam.height-50000)<.01)
cam.zoom(.625)
for(let i=0;i<15;i++)cam.tick(.1)
assert.ok(cam.height<32000)
cam.reset()
assert.equal(Math.round(cam.height),380)
const touch=(type,id,x)=>canvas.dispatchEvent(Object.assign(new Event(type),{button:0,pointerId:id,clientX:x,clientY:20}))
const settle=()=>{for(let i=0;i<20;i++)cam.tick(.1)}
touch('pointerdown',1,50);touch('pointerdown',2,100)
touch('pointermove',2,250);settle()
assert.equal(Math.round(cam.height),95)
touch('pointerup',2,250);touch('pointerup',1,50)
cam.zoom(.01);settle()
assert.equal(Math.round(cam.height),12)
assert.equal(cam.closest,true)
canvas.dispatchEvent(Object.assign(new Event('wheel'),{deltaY:150,deltaMode:0}))
settle()
assert.ok(cam.height>12&&cam.height<380)
cam.reset()
assert.equal(Math.round(cam.height),380)
const tiles=[]
for(let i=1744;i<=1746;i++)for(let j=794;j<=796;j++){
 const [a,b]=edges(i,j,11),[u,v]=edges(i+1,j+1,11)
 tiles.push({userData:{a,b,u,v}})
}
const {a,b}=tiles[0].userData,{u,v}=tiles[8].userData
assert.ok(coversView(tiles,a,b,u,v))
assert.ok(!coversView(tiles,a-1,b,u,v))
tiles.splice(4,1)
assert.ok(!coversView(tiles,a,b,u,v))
assert.ok(coversView(tiles,a,b,tiles[0].userData.u,tiles[0].userData.v))
const root=new T.Scene(),district=new T.Group(),view=new T.Scene()
root.add(district)
district.userData.surveyPlot={buildings:[[[[1,1],[20,1],[20,18],[1,18]],12,0]]}
const draw=flightBuildings(T,view,()=>20)
draw(root,0,0,2200,true)
const mesh=view.children[0]
assert.equal(mesh.count,1)
const matrix=new T.Matrix4()
mesh.getMatrixAt(0,matrix)
assert.equal(matrix.elements[13],26)
draw(root,0,0,21000,true)
assert.equal(mesh.visible,false)
draw(root,0,0,2200,false)
assert.equal(mesh.visible,false)
console.log('PASS: altitude, zoom, partial tile rejection, building height and layer isolation')
