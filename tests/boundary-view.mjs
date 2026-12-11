import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';import {gunzipSync} from 'node:zlib';
import {makeDriveNetwork} from '../src/dongtan-nav.js';
import {insideHwaseong} from '../src/hwaseong-limit.js';
import {boundaryCrossings} from '../src/boundary-view.js';
const geo=([x,z])=>[127.097+x/88600,37.2-z/111195],local=([a,b])=>[(a-127.097)*88600,(37.2-b)*111195];
const raw=JSON.parse(gunzipSync(readFileSync(new URL('../data/dongtan-game.gz',import.meta.url))));
const nav=JSON.parse(readFileSync(new URL('../data/dongtan-nav.json',import.meta.url)));
const ring=JSON.parse(readFileSync(new URL('../data/hwaseong-boundary.geojson',import.meta.url))).geometry.coordinates[0];
const net=makeDriveNetwork(raw,nav.names,geo),inside=p=>insideHwaseong(p,ring);
const crossings=boundaryCrossings(net,inside,local);
assert(crossings.length>=50,'roads crossing the boundary found');
let right=0;
for(const {point:[x,z],inward:[ix,iz]} of crossings){
 assert(Math.abs(Math.hypot(ix,iz)-1)<1e-6);
 if(inside(geo([x+ix*4,z+iz*4]))&&!inside(geo([x-ix*4,z-iz*4])))right++;
}
assert(right/crossings.length>.9,'welcome signs stand outside, goodbye signs inside ('+right+'/'+crossings.length+')');
console.log('PASS: boundary view —',crossings.length,'road crossings with city-limit signs, welcome signs outside and goodbye signs inside.');
