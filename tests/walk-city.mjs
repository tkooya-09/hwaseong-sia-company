import {facilities} from '../src/facilities.js';
import {visits,guide} from '../src/town-guide.js';
import {civic} from '../src/civic-places.js';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {track} from '../src/walk-city.js';
import {sights} from '../src/sights.js';

const city = JSON.parse(gunzipSync(readFileSync('data/walk-city.gz')));
const paths = JSON.parse(readFileSync('data/walk-local.json'));
const streets = JSON.parse(readFileSync('data/walk-streets.json'));
assert.deepEqual(Object.keys(paths).sort(), [...sights,...civic,...visits,...facilities].map(s=>s.id).sort());
for(const row of city){
  assert(row.length>=12 && row.length%2===0);
  assert(row.slice(6).every(Number.isFinite));
  assert(row[5].every(name=>typeof name==='string' && name.trim()));
}
for(const [id,points] of Object.entries(paths)){
  assert(streets[id].every(edge=>edge.length===5 && edge[4]>0 && edge.every(Number.isFinite)));
  const path=track(points);
  assert(path.length>0);
  let nearest=Infinity;
  for(let m=0;m<=path.length;m+=30){
    const [x,z]=path.at(m);
    for(const [a,b] of city) nearest=Math.min(nearest, Math.hypot(x-a,z-b));
  }
  assert(nearest<(id.startsWith('visit-')?200:150),id+' '+nearest);
}
assert.equal(new Set(guide.map(g=>g.town)).size,29);
console.log(Object.keys(paths).length,city.length,city.reduce((n,row)=>n+row[5].length,0));
