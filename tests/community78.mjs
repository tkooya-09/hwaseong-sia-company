import assert from 'node:assert/strict'
import {world,agenda,stage} from '../src/community78.js'
import {simulation} from '../src/citizens-10000.js'
const {roster,citizens,sample}=simulation()
const saved=JSON.stringify(roster)
for(const y of [0,1,5,10,20]){
 const w=world(roster,y)
 assert.equal(w.towns.size,29)
 assert.equal(w.households,4441-w.marriages)
 assert.equal(w.byId.size,10000+w.births)
 assert.equal(w.people.length,w.byId.size)
 const lunch=new Map()
 for(const p of w.people){
  assert.ok(!p.name.includes('undefined')&&p.links.length)
  assert.equal(p.stage,stage(p.age))
  assert.ok(p.family.includes(p.id)&&p.type>=0&&p.type<200)
  if(p.age>=65)assert.ok(!p.job)
  for(const id of p.family){
   const q=w.byId.get(id)
   assert.equal(p.family,q.family)
   assert.equal(p.housing,q.housing)
   assert.equal(p.day.at(-3)[0],q.day.at(-3)[0])
  }
  for(const id of p.links){
   const q=w.byId.get(id)
   assert.equal(q.group,p.group)
   assert.ok(!p.family.includes(id)&&q.links.includes(p.id))
  }
  const a=agenda(p,false)
  assert.ok(a.every((e,i)=>e.m<1440&&(!i||e.m>a[i-1].m)),p.id+' '+y)
  if(!y)assert.equal(sample(citizens[p.id],a.at(-3).m).state,a.at(-3).label)
  if(p.spouse!=null)assert.equal(w.byId.get(p.spouse).spouse,p.id)
  if(p.parents.length)assert.ok(p.parents.every(id=>w.byId.get(id).family.includes(p.id)))
  const lunchEvent=a.find(e=>e.m===750)
  if(p.peers.length)assert.deepEqual(lunchEvent?.who,p.peers,'lunch '+p.id+' year '+y)
  lunch.set(p.id,lunchEvent)
  assert.deepEqual(agenda(p,true).find(e=>e.m===600).who,p.links)
 }
 for(const p of w.people)for(const id of p.peers){
  assert.ok(w.byId.get(id).peers.includes(p.id))
  assert.equal(lunch.get(id).place,lunch.get(p.id).place)
 }
 console.log(y,w.people.length,w.households,w.marriages,w.births)
}
assert.equal(saved,JSON.stringify(roster))
