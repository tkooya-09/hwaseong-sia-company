import assert from 'node:assert/strict'
import {makeRace} from '../src/race-drive.js'
import {drivetrain,tyreCloud,motor} from '../src/race-effects99.js'
import * as T from '../src/game/three.module.js'
function track(width=9){
 const edge={width,length:1500}
 const roads={nearest:()=>({edge,t:0}),reachableFrom:()=>true,route:()=>[{edge,end:1,sign:1}],point:(_,t)=>[0,-1500*t]}
 const race=makeRace(0,roads,x=>x)
 race.racers.slice(2).forEach(r=>r.done=1)
 return race
}
for(const width of [3.4,9]){
 const race=track(width),[me,other]=race.racers
 Object.assign(me,{s:20,v:70,lane:0})
 Object.assign(other,{s:25,v:15,lane:0})
 race.step(.025,0,true,false)
 assert(me.hits===1&&me.v<16&&other.v>16&&other.s-me.s>=4.44)
 for(let j=0;j<10;j++)race.step(.025,0,true,false)
 assert.equal(me.hits,1)
}
{
 const race=track(),[me,other]=race.racers
 Object.assign(me,{s:20,v:50,lane:-.8})
 Object.assign(other,{s:26,v:18,lane:.8})
 for(let i=0;i<20;i++)race.step(.025,0,true,false)
 assert(me.passes===1&&me.hits===0)
}
{
 const race=track(),[me,other]=race.racers
 Object.assign(me,{s:20,v:25,lane:.5})
 Object.assign(other,{s:34,v:25,lane:.5})
 for(let i=0;i<20;i++)race.step(.025,0,true,false)
 assert(me.draft>.5)
}
{
 const race=track(),[me,other]=race.racers
 Object.assign(me,{s:35,v:21,lane:.25})
 Object.assign(other,{s:20,v:40,lane:.25})
 race.step(.025,0,true,false)
 assert(other.pass>0&&other.target<0)
}
const g=new T.Group(),cloud=tyreCloud(g,false,false),p={x:1,z:1,h:0}
cloud(.04,p,0,{drift:1,v:35})
assert(g.children[0].visible)
for(let i=0;i<25;i++)cloud(.04,p,0,{drift:0,v:0})
assert(!g.children[0].visible)
assert.equal(drivetrain(75,75,1,false).gear,6)
assert.equal(drivetrain(75,75,1,true).gear,1)
assert.equal(drivetrain(0,75,6,false).gear,1)
let events=0
const param={setTargetAtTime(v){assert(Number.isFinite(v));events++},cancelScheduledValues(){},setValueAtTime(){events++}}
const node=()=>({connect(){},start(){},gain:param,frequency:param,Q:{}})
globalThis.AudioContext=class{
 sampleRate=8000;currentTime=0;createGain=node;createOscillator=node;createBufferSource=node;createBiquadFilter=node
 createBuffer(){return {getChannelData:()=>new Float32Array(16000)}}
 async resume(){}
}
for(let i=0;i<10;i++){
 const engine=motor(i,70)
 assert(engine.toggle())
 engine.update({v:64,drift:.6,boosting:false,hits:1,impact:.8},true)
 assert(!engine.toggle())
}
assert(events>60)
console.log('Contact, clean pass, drafting, AI pass, smoke decay, shifting, mocked audio controls passed')
