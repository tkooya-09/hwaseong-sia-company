import assert from 'node:assert/strict'
import {Window} from 'happy-dom'
import {outings} from '../src/outing.js'
import {stops,exitSpot,stroll} from '../src/roam.js'

const win=new Window()
globalThis.document=win.document
document.body.innerHTML='<button id="outing-open"></button>'
globalThis.Option=function(text,value){
 const el=document.createElement('option')
 el.textContent=text;el.value=value;return el
}
let message='',exits=0
const badge=()=>document.getElementById('outing-status')
const driver={distance:100,position:{edge:{level:0}},halt(){this.halted=true}}
const walking={state:null,disembark(pair){
 assert.equal(pair,true)
 this.state={};driver.touring=false;exits++;return true
}}
const session=outings({driver,walking,setTour:on=>driver.touring=on,notice:s=>message=s,selected:stops[0]})
assert.equal(document.querySelectorAll('#outing-start option').length,44)
assert.equal(new Set(stops.map(s=>s.id)).size,44)
assert.equal(session.gap(),300)
driver.position.edge.level=1
driver.distance+=300
assert.equal(session.gap(),Infinity)
session.frame(1)
assert.equal(exits,0)
driver.position.edge.level=0
assert.equal(session.gap(),40)
driver.distance+=40
document.body.classList.add('mapOn')
session.frame(2)
assert.equal(exits,0)
document.body.classList.remove('mapOn')
for(let i=1;i<=4;i++){
 session.frame(i*1000)
 assert.equal(exits,i)
 assert.equal(session.gap(),Infinity)
 walking.state=null;session.resume(160)
 assert.equal(session.gap(),300)
 session.frame(i*1000+1)
 assert.equal(badge().dataset.returns,String(i))
 if(i<4)driver.distance+=300
}
badge().click()
assert(driver.halted&&!driver.touring&&badge().hidden)
assert(message.includes('1.24km')&&message.includes('640m'))
assert.equal(exitSpot({x:0,z:0,yaw:0},()=>false),null)
const p={x:4,z:1,yaw:0}
const back=stroll(null,p,()=>false,{trace:[{x:1,z:1}],returning:true})
assert.equal(back.move(8),'blocked')
assert.equal(p.x,4)
await win.happyDOM.abort()
console.log('PASS: 44 choices, bridge delay, map pause, 4 cycles, totals and blocked exits')
