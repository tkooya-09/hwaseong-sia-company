import assert from 'node:assert/strict';
import fs from 'node:fs';
import {Window} from 'happy-dom';
import {CITY_BOUNDS,CITY_CENTER,PLACES,REGIONS,initialView,providerLinks,viewUrl} from '../src/twin-data.js';
import {addCityBoundary} from '../src/city-boundary.js';
import {initProviders} from '../src/map-providers.js';
const geo=JSON.parse(fs.readFileSync('data/hwaseong-boundary.geojson'));
assert.equal(geo.geometry.type,'Polygon');assert.equal(geo.properties.license,'ODbL-1.0');
for(const ring of geo.geometry.coordinates){assert.deepEqual(ring[0],ring.at(-1));for(const [lon,lat] of ring){assert(lon>=CITY_BOUNDS[0][0]&&lon<=CITY_BOUNDS[1][0]);assert(lat>=CITY_BOUNDS[0][1]&&lat<=CITY_BOUNDS[1][1]);}}
assert.equal(new Set(PLACES.map(p=>p.id)).size,PLACES.length);
for(const id of ['gukhwado','ipado','jebudo','dongtan-station','bongdam','hyangnam','namyang','byeongjeom'])assert(PLACES.some(p=>p.id===id));
for(const r of REGIONS)assert(PLACES.some(p=>p.id===r.id));
for(const p of PLACES){const links=providerLinks(p.center,p.name);assert(links);const url=new URL(links.google);assert.equal(url.searchParams.get('center'),p.center[1].toFixed(6)+','+p.center[0].toFixed(6));assert.equal(url.searchParams.get('basemap'),'satellite');assert(links.roadview.endsWith(p.center[1].toFixed(6)+','+p.center[0].toFixed(6)));const target=new URL(viewUrl('vworld.html',p.center,p.zoom),'https://example.org');assert(initialView(target.search).center.every((v,i)=>Math.abs(v-p.center[i])<0.000001));}
assert.deepEqual(initialView('?lon=0&lat=0').center,CITY_CENTER);assert.deepEqual(initialView('?lon=127.1&lat=37.2&zoom=Infinity').zoom,19);assert.equal(providerLinks([0,0]),null);
const sources={},layers=[];const originalFetch=globalThis.fetch;globalThis.fetch=async()=>({ok:true,json:async()=>geo});assert(await addCityBoundary({addSource:(id,s)=>sources[id]=s,addLayer:l=>layers.push(l)},null));assert.equal(sources['city-outside'].data.geometry.coordinates.length,2);assert.equal(layers.length,3);globalThis.fetch=originalFetch;
const w=new Window({url:'https://example.org/twin.html'});globalThis.document=w.document;const open=initProviders(()=>({center:[127.097,37.2],zoom:16,name:'동탄역'}));open();const d=w.document.querySelector('dialog');assert(d.open);assert(d.querySelector('#provider-vworld').href.includes('lon=127.097000'));assert(d.querySelector('[data-provider=naver]').href.includes(encodeURIComponent('화성시 동탄역')));for(const link of d.querySelectorAll('[data-provider]'))assert.equal(link.target,'_blank');d.querySelector('button').click();assert(!d.open);delete globalThis.document;await w.happyDOM.abort();
console.log('PASS: all-city boundary bounds and provenance, island destinations, coordinate round trips, external provider links and dialog interaction.');
