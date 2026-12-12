import {RoadNetwork} from '../src/road-network.js';
import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>JSON.parse(gunzipSync(readFileSync('data/'+f)));
const regional=new RoadNetwork(read('hwaseong-roads.json.gz')),spawn=[127.096186,37.19678];
import {lots} from '../src/parking-data.js';
import {ranked} from '../src/parking.js';
const start=regional.nearest(spawn,160),eligible=regional.reachableFrom(start);
assert.equal(new Set(lots.map(s=>s.id)).size,119);
assert.equal(ranked(spawn,'제부도').length,3);
for(const s of lots){
 const g=regional.nearest(s.point,250,eligible);
 assert(g&&regional.route(start,g,Infinity),s.name);
 assert.equal(ranked(s.point)[0].m,0);
}
