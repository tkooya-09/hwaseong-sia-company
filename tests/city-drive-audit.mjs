import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {RoadNetwork} from '../src/road-network.js';
import {levelIndex,attachLevels,elevation,slope,headlights,nightFactor,structure} from '../src/road-levels.js';
const data=JSON.parse(gunzipSync(read('data/hwaseong-roads.json.gz'))),roads=new RoadNetwork(data);
const tags=levelIndex(JSON.parse(read('data/road-levels.json'))),local=([x,y])=>[(x-127.097)*88600,(37.2-y)*111195];

import {MapDriver} from '../src/map-drive.js';
import {applyProfile} from '../src/district-streets.js';
import assert from 'node:assert/strict';
const widths=new Map();
for(const [start,n,w,l] of JSON.parse(gunzipSync(read('data/region/streets.gz')))[0])
 for(let i=start;i<start+n;i++){
  const [a,b]=data.ways[i][1];widths.set(a*1000000+b,[w,l]);
 }
applyProfile(roads,{widths});
const {segments,exact:points}=attachLevels(roads,local,tags);
const car=new MapDriver(roads.points[0],null,roads);
const arcs=roads.outgoing.flat();
const metrics={jumps:0,edges:roads.edges.length,arcs:arcs.length,bridges:0,tunnels:0,highLane:0,hardCrest:0,offsetOver40cm:0};
for(const arc of arcs)for(const out of roads.outgoing[arc.next])if(Math.abs(elevation(arc.edge,+(arc.sign>0))-elevation(out.edge,+(out.sign<0)))>.001)metrics.jumps++;
for(const e of segments){
 metrics[e.level>0?'bridges':'tunnels']++;
 if(e.driveLines[0]+1.12>(e.deckWidth||e.width)/2)metrics.highLane++;
 if([e.a,e.b].some(i=>Math.hypot(...local(roads.points[i]).map((c,j)=>c-points[i][j]))>.4))metrics.offsetOver40cm++;
 const apex=(e.rise[1]-e.rise[0]+e.length)/2;
 if(apex>1&&apex<e.length-1&&Math.abs(slope(e,(apex-1)/e.length,1)-slope(e,(apex+1)/e.length,1))>.09)metrics.hardCrest++;
}
console.log(metrics);
assert.ok(metrics.bridges>0&&metrics.tunnels>0);
for(const key of ["jumps","highLane","hardCrest","offsetOver40cm"])assert.equal(metrics[key],0,key);
// Exercise the same night palette and headlight switch used by the live renderer.
const night=process.argv.includes('--night');
if(night){
 const totals={fixtures:0,screens:0,signs:0,panels:0};
 assert.ok(!headlights(false,0)&&headlights(false,-2));
 for(const edge of segments){
  structure(points,edge,(c,...args)=>{
   assert.ok(args.every(Number.isFinite)&&args[3]>0&&args[4]>0&&args[5]>0);
   const f=nightFactor(c);
   assert.ok(f>0&&f<=1);
   if(c===0xfff7d5||c===0xf2fcff){totals.fixtures++;assert.equal(f,1);}
   if(c===0x8ebecd){totals.screens++;assert.ok(edge.level>0);}
   totals.panels++;
  },[],(label,...args)=>{assert.ok(label&&args.every(Number.isFinite));totals.signs++;});
 }
 assert.ok(totals.fixtures&&totals.screens&&totals.signs);
 console.log('Night geometry',totals);
}
const accelerated=process.argv.includes('--100x')
const {simulationStep}=await import('../src/road-curves.js')
const tick=simulationStep(1/60,100)
const km=arcs.reduce((sum,a)=>sum+a.edge.length,0)/1000;
// Cover every permitted direction even on disconnected islands. Each chain is a separate trip.
for(let pass=1;pass<=(accelerated?1:10);pass++){
 let seed=pass,chains=0,visited=0,frames=0;
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const order=arcs.slice(),used=new Set();
 for(let i=order.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
 car.distance=0;
 for(let arc of order){
  if(used.has(arc))continue;
  const legs=[];
  while(arc&&legs.length<128){
   const {edge,sign,next}=arc;
   used.add(arc);legs.push({edge,sign,end:sign>0?1:0});
   const exits=roads.outgoing[next].filter(a=>!used.has(a));
   const onward=exits.filter(a=>a.edge!==edge);
   const choices=onward.length?onward:exits;
   arc=choices[Math.floor(random()*choices.length)];
   if(arc){
    assert.equal(arc.sign>0?arc.edge.a:arc.edge.b,next);
    assert.ok(Math.abs(elevation(edge,+(sign>0))-elevation(arc.edge,+(arc.sign<0)))<.001);
   }
  }
  chains++;visited+=legs.length;
  const {edge,sign}=legs[0];
  car.position={edge,t:sign>0?0:1};car.target=legs;car.speed=accelerated?90/3.6:(40+pass*12)/3.6;
  while(car.target){
   frames++
   for(let k=0;k<(accelerated?tick.steps:1)&&car.target;k++){
   const d=car.distance;
   car.drive(accelerated?tick.slice:.1,[0,0],false,0,false,{acceleration:0});

   const {edge:e,t}=car.position;
   if(night&&!headlights(night,elevation(e,t)))throw Error("unlit vehicle");
   if(car.blocked||car.distance<=d||!(t>=0&&t<=1)||!Number.isFinite(car.point[0]+car.point[1]+elevation(e,t)))throw Error('invalid traversal');
   }
  }
 }
 assert.equal(visited,arcs.length);assert.ok(Math.abs(car.distance/1000-km)<.001);
 console.log({rate:accelerated?100:1,pass,chains,visited,frames,km:Math.round(km*10)/10});
}

// Exercise the actual exploration controller as well as the full directed coverage above.
import {DongtanCar} from '../src/dongtan-car.js';
roads.regional=true;
const traveller=new DongtanCar(roads.points[0],null,roads);
traveller.continuousTour=true;
traveller.speedLimitKmh=90;
for(let i=0;i<10;i++){
 const e=segments[Math.floor((i+.5)*segments.length/10)];
 traveller.place(roads.point(e,.5));
 const start=traveller.distance;
 assert.ok(traveller.beginTour());
 for(let j=0;j<2400&&!traveller.blocked;j++){
  const prev=traveller.position.edge;
  traveller.pedals(.05,0,true,false,false,false,false);
  const cur=traveller.position.edge;
  assert.ok(!traveller.tourRelocated);
  if(prev!==cur)assert.ok([prev.a,prev.b].some(n=>n===cur.a||n===cur.b));
 }
 assert.ok(traveller.distance>start);
 console.log('explore',i+1,Math.round(traveller.distance-start),traveller.blocked?'end':'moving');
 traveller.touring=false;
}

// A long one-way exit to a boundary must not lure the explorer away from a loop.
const fork=new RoadNetwork({points:[[127,37],[127,37.001],[127,37.002],[127,37.003],[127.001,37.001],[127.001,37]],ways:[[1,[0,1,2,3]],[1,[1,4,5,0]]]});
const explorer=new DongtanCar(fork.points[0],null,fork);
explorer.continuousTour=true;
assert.ok(explorer.beginTour());
assert.equal(explorer.tourExit(fork.outgoing[1],0).next,4);
for(let j=0;j<2000;j++)explorer.pedals(.05,0,true,false,false,false,false);
assert.ok(explorer.distance>450&&!explorer.blocked&&!explorer.tourRelocated);
