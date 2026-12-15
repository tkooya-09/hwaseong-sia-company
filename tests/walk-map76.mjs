import assert from 'node:assert/strict'
import {traceMap} from '../src/walk-trace.js'
const calls=[]
const g=new Proxy({}, {get(_,key){return (...args)=>{
 for(const n of args)if(typeof n==='number')assert.ok(Number.isFinite(n),key)
 calls.push([key,...args])
}}})
const draw=traceMap({width:480,height:480,getContext:()=>g})
let time=0
for(const distance of [0,1,23,24,29,50,120,186,199,240,283,12000]){
 for(let i=0;i<32;i++){
  const yaw=i*Math.PI/16
  calls.length=0
  draw({x:0,z:0,yaw,parked:true,px:distance*Math.sin(yaw),pz:distance*Math.cos(yaw)},[],null,time+=200)
  assert.ok(calls.some(([name,x,y])=>name==='translate'&&x===120&&y===120))
  assert.ok(calls.some(([name,label])=>name==='fillText'&&/^\d+m$/.test(label)))
  assert.ok(calls.some(([name,label])=>name==='fillText'&&label==='P'))
  const radius=calls.find(([name,x,y])=>name==='translate'&&y===0)[1]
  assert.ok(radius>=53&&radius<=72)
 }
}
console.log('384 walking map positions passed')
