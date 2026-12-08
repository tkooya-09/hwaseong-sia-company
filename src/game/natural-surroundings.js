import {DONGTAN_LAWNS,inDistrictLawn} from './district-plan.js';
import * as T from './three.module.js';
import {WORLD_EXPANSION,MAP,toWorld,toMap} from './layout.js';
import {onDongtanStreet,overlapsObstacle} from './dongtan-streets.js';
import {onLand,distanceToRoad} from './hwaseong-map.js';
export function paintNeighborhood(g){
 g.save();let seed=412;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 // Soft meadow patches bridge the city edge into the surrounding landscape.
 for(let i=0;i<100;i++){const x=920+rand()*460,y=125+rand()*600,r=20+rand()*65;const grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,i%3?'#97b58535':'#afc39b44');grad.addColorStop(1,'#b9c9a500');g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)}
 // Broad, uncluttered lawn panels replace five redundant building footprints.
 for(const [x,y,w,h]of DONGTAN_LAWNS){g.fillStyle='#c2d3ab';g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,8);g.fill();g.strokeStyle='#b4c79a';g.lineWidth=1;g.stroke()}
 // One direct walkway connects the opened lakeside lawn with the streets.
 g.strokeStyle='#e4dcc3';g.lineWidth=8;g.beginPath();g.moveTo(1080,465);g.lineTo(1146,465);g.lineTo(1146,494);g.stroke();
 // Small paved courtyards use muted stone rather than one large city platform.
 for(const [x,y,w,h]of [[1100,246,48,15],[1210,263,58,14],[1150,375,78,20],[1250,384,70,17]]){g.fillStyle='#d6d6c477';g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,6);g.fill()}
 g.restore();
}
export function createNaturalSurroundings({scene,town,groundCanvas,tree,flowers,obstacles,doors,landmarks}){
 const farCanvas=document.createElement('canvas');farCanvas.width=2048;farCanvas.height=1792;const g=farCanvas.getContext('2d'),W=1800,H=1575,s=farCanvas.width/W;
 g.fillStyle='#dce5ce';g.fillRect(0,0,farCanvas.width,farCanvas.height);
 // Continue the western sea and eastern mainland beyond the playable map.
 g.fillStyle='#80c4d0';g.beginPath();g.moveTo(0,0);g.lineTo((W/2-75)*s,0);g.bezierCurveTo((W/2-180)*s,H*.3*s,(W/2-90)*s,H*.65*s,(W/2-45)*s,H*s);g.lineTo(0,H*s);g.closePath();g.fill();
 let seed=902;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<130;i++){const x=(W/2-40+rand()*600)*s,y=rand()*H*s,r=(20+rand()*75)*s,grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,'#9fb98b50');grad.addColorStop(1,'#c7d7ba00');g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r)}
 const mw=MAP.width*MAP.scale,mh=MAP.height*MAP.scale;g.drawImage(groundCanvas,(W-mw)/2*s,(H-mh)/2*s,mw*s,mh*s);
 const tex=new T.CanvasTexture(farCanvas);tex.colorSpace=T.SRGBColorSpace;const plane=new T.Mesh(new T.PlaneGeometry(W,H,36,32),new T.MeshStandardMaterial({map:tex,roughness:1}));plane.name='continuous-surrounding-ground';plane.rotation.x=-Math.PI/2;plane.position.y=-.09;plane.receiveShadow=true;scene.add(plane);
 const hillGeo=new T.SphereGeometry(1,20,12),hillMat=new T.MeshStandardMaterial({color:'#a7bf94',roughness:1});
 const hills=[[148,-52,25,37,3.8],[163,12,36,30,5],[137,63,29,35,3.2],[85,112,40,24,4],[36,-119,42,26,5.5],[-10,-124,37,30,4],[195,-95,55,44,10]].map(([x,z,rx,rz,h])=>[x*WORLD_EXPANSION,z*WORLD_EXPANSION,rx*WORLD_EXPANSION,rz*WORLD_EXPANSION,h]);
 for(const [x,z,rx,rz,h]of hills){const m=new T.Mesh(hillGeo,hillMat);m.position.set(x,-.1,z);m.scale.set(rx,h,rz);town.add(m)}
 const added=[];
 // Trees are clustered on free land. Roads, entrances and lake promenades stay clear.
 for(let i=0;i<210;i++){const x=990+rand()*340,y=155+rand()*490,v=toWorld(x,y);if(inDistrictLawn(x,y,8)||!onLand(x,y)||onDongtanStreet(x,y,22)||distanceToRoad(x,y)<43)continue;if(obstacles.some(b=>overlapsObstacle(v.x,v.z,b,2.5)))continue;if([...doors,...landmarks].some(d=>Math.hypot(v.x-d.x,v.z-d.z)<5))continue;tree(x,y,.65+rand()*.45,false,true,i%11===0);added.push({x,y});if(added.length>=32)break}
 // Distant groves use the same lightweight batched tree geometry and no walking obstacles.
 for(let i=0;i<80;i++){const side=i%3;const v=side===0?{x:136+rand()*58,z:-90+rand()*190}:side===1?{x:-5+rand()*135,z:-105-rand()*35}:{x:50+rand()*120,z:102+rand()*25};v.x*=WORLD_EXPANSION;v.z*=WORLD_EXPANSION;const p=toMap(v.x,v.z);(()=>{const t=tree(p.x,p.y,.7+rand()*.8,false,false);if(t)t.position.y=Math.max(0,...hills.map(([x,z,rx,rz,h])=>{const rr=((v.x-x)/rx)**2+((v.z-z)/rz)**2;return rr<1?h*Math.sqrt(1-rr)-.1:0}))})()}
 for(let i=0;i<38;i++){const a=i*2.399,r=13+rand()*5,x=450+Math.cos(a)*r/MAP.scale,y=510+Math.sin(a)*r*.8/MAP.scale,v=toWorld(x,y);if(onLand(x,y)&&!obstacles.some(b=>overlapsObstacle(v.x,v.z,b,1.5))&&distanceToRoad(x,y)>30)flowers(x,y,i%3?'#d5c8a6':'#c6cea7')}
 return {planted:added.length};
}
