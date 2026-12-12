import {sights} from '../src/sights.js';
import {MapDriver} from '../src/map-drive.js';
import {RoadNetwork} from '../src/road-network.js';
import {makeDriveNetwork} from '../src/dongtan-nav.js';
import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>JSON.parse(gunzipSync(readFileSync('data/'+f)));
const net=new RoadNetwork(read('hwaseong-roads.json.gz')),spawn=[127.096186,37.19678];
let car;
for(const s of sights){
 car=new MapDriver(spawn,null,net);
 const p=net.nearest(s.point,1500,net.reachableFrom(car.position));
 console.log(s.name,Math.round(p?.distance),car.targetAt(s.point,1500),Math.round(car.targetEnd));
 assert(car.target);
 for(let i=0;car.target&&i<15000;i++)car.drive(.1,[0,0],true,0,false,{speedLimit:Math.min(480/3.6,Math.sqrt(60*Math.max(.01,car.targetEnd-car.distance))),acceleration:52});
 assert(!car.target&&Math.abs(car.distance-car.targetEnd)<.2,s.name);
}
for(const district of ['dongtan','byeongjeom']){
 const data=read(district==='dongtan'?'dongtan-game.gz':'byeongjeom-city.gz');
 if(district==='dongtan'){
  const {tunnels}=JSON.parse(readFileSync('data/station-lanes.json'));
  data.roads=data.roads.filter((_,i)=>!tunnels.includes(i));
 }
 const roads=makeDriveNetwork(data,[],([x,z])=>[127.097+x/88600,37.2-z/111195]);
 const c=new MapDriver(district==='dongtan'?spawn:data.spawn,null,roads);
 for(const s of sights.filter(s=>s.district===district)){
  const p=roads.nearest(s.point,1200,roads.reachableFrom(c.position));
  console.log(district,s.name,Math.round(p?.distance));assert(p&&roads.route(c.position,p,Infinity));
 }
}
