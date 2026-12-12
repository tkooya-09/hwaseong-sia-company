import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {project} from '../src/walk-link.js';
import {lots} from '../src/parking-data.js';
import {sights} from '../src/sights.js';
const links=JSON.parse(readFileSync('data/walk-links.json'));
assert.equal(Object.keys(links).length,92);
assert.equal(links['park-25'].id,'lake');
assert.equal(links['park-38'].id,'jebu');
for(const [key,link] of Object.entries(links)){
 assert(lots.some(l=>l.id===key)&&sights.some(s=>s.id===link.id));
 assert(link.gap[0]<=200&&link.gap[1]<=400&&link.m>=10);
 const {sample,line}=project(link);
 assert(link.cross.every(i=>line[i]));
 for(let i=0;i<=100;i++){
  const p=sample(i/100);
  assert(p.every(Number.isFinite));
  assert(p.slice(0,2).every(v=>v>=106&&v<=918));
 }
 assert.deepEqual(sample(0).slice(0,2),line[0]);
 assert(sample(1).slice(0,2).every((x,i)=>Math.abs(x-line.at(-1)[i])<.001));
}
