import {located} from './geo-locations.js';
import {buildPhotoBuilding} from './photo-buildings.js';
import {inDistrictLawn} from './district-plan.js';
import {REGIONAL_PLACES,buildRegionalPlace} from './regional-places.js';
import {nearStream,inStreamWater,paintStream,createStream} from './osan-stream.js';
import {paintNeighborhood,createNaturalSurroundings} from './natural-surroundings.js';
import {baseMap,drawCityOutline,onLand,inside,JEBU,REGIONS,DOCK,distanceToRoad} from "./hwaseong-map.js";
import {createCameraVisibility} from "./camera-visibility.js";
import * as T from "./three.module.js";
import {roundedBoxGeometry,softRoofGeometry} from "./soft-shapes.js";
import {OUTDOOR_BUILDING_SCALE,MAP,ROAD_BRANCHES,LABELS,readLayout,toWorld,toMap,traceSpine,spinePoints} from "./layout.js";

import {createArchitectureKit} from './city-architecture.js';
import {drawDongtanStreets,onDongtanStreet,overlapsObstacle} from './dongtan-streets.js';
import {createCityDetails} from './city-details.js';

export function createLandscape(scene,storage){
 const architecture=createArchitectureKit();
 const layout=readLayout(storage),town=new T.Group();town.name='landscape';scene.add(town);
 const cube=new T.BoxGeometry(1,1,1),softCube=roundedBoxGeometry(.12,6),ball=new T.SphereGeometry(1,16,12),tube=new T.CylinderGeometry(1,1,1,16),roof=softRoofGeometry();
 const labelAnchors=[],mats=new Map(),obstacles=[],cameraBlocks=[],water=[],boats=[],clouds=[],doors=[],landmarks=[],spine=spinePoints(),tacticalTrees=[],treasurePlants=[],sightTrees=[];let seed=771;
 const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 const mat=c=>{if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.84}));return mats.get(c)};
 function mesh(p,g,c,x,y,z,w,h,d){const m=new T.Mesh(g,mat(c));m.position.set(x,y,z);m.scale.set(w,h,d);p.add(m);return m}
 const box=(p,c,x,y,z,w,h,d)=>mesh(p,w>=.8&&h>=.5&&d>=.07&&w<30?softCube:cube,c,x,y,z,w,h,d);
 const orb=(p,c,x,y,z,w,h,d)=>mesh(p,ball,c,x,y,z,w,h,d);
 function group(x,y,parent=town){const p=new T.Group(),v=toWorld(x,y);p.position.set(v.x,0,v.z);parent.add(p);return p}
 function block(x,y,w,d,h=8){const v=toWorld(x,y),b={x:v.x,z:v.z,w:w/2,d:d/2,h};obstacles.push(b);if(h>3)cameraBlocks.push(b)}
 // Resize a complete structure and its interaction geometry about the same origin.
 function beginStructure(p){const obstacleStart=obstacles.length,doorStart=doors.length,landmarkStart=landmarks.length;return ()=>{
  const s=OUTDOOR_BUILDING_SCALE,c=p.position;p.scale.multiplyScalar(s);p.userData.outdoorBuildingScale=s;
  for(const b of obstacles.slice(obstacleStart)){b.x=c.x+(b.x-c.x)*s;b.z=c.z+(b.z-c.z)*s;for(const k of ['w','d','h','r','rx','rz','minY'])if(Number.isFinite(b[k]))b[k]*=s}
  for(const d of [...doors.slice(doorStart),...landmarks.slice(landmarkStart)]){d.x=c.x+(d.x-c.x)*s;d.z=c.z+(d.z-c.z)*s}
 }}
 function roundBlock(x,y,r,h=0){const v=toWorld(x,y);obstacles.push({x:v.x,z:v.z,r,h})}
 function label(p,text,x,y,z,width=7,color='#275b54'){
  if(width>=6||['용주사','융건릉','지하역 출입구'].includes(text)){if(text==='지하역 출입구')return;labelAnchors.push({parent:p,text,x,y,z,region:REGIONS.some(r=>r[0]===text)||['제부도','궁평항','전곡항'].includes(text)});return}
  if(width>1.5)width*=.72;
  const canvas=document.createElement('canvas');canvas.width=768;canvas.height=128;const c=canvas.getContext('2d');c.fillStyle=color;c.beginPath();c.roundRect(0,0,768,128,42);c.fill();c.strokeStyle='#ffffff66';c.lineWidth=4;c.beginPath();c.roundRect(10,10,748,108,34);c.stroke();c.fillStyle='#fffdf2';c.textAlign='center';c.textBaseline='middle';c.font='bold 58px "Malgun Gothic","Noto Sans CJK KR",sans-serif';c.fillText(text,384,68,720);
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(width,width/6),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide}));m.position.set(x,y,z);p.add(m);return m;
 }
 function bench(x,y,rotation=0){const p=group(x,y);p.rotation.y=rotation;for(const s of [-1,1]){box(p,'#425d62',s*.95,.4,0,.14,.8,.8);box(p,'#425d62',s*.95,.9,-.32,.12,1,.12)}for(let i=0;i<4;i++)box(p,'#c68b57',0,.73,-.3+i*.2,2.3,.12,.16);for(let i=0;i<3;i++)box(p,'#dfaa76',0,1+i*.2,-.37,2.3,.14,.12);roundBlock(x,y,1.15)}
 function lamp(x,y){const p=group(x,y);mesh(p,tube,'#486466',0,1.65,0,.07,3.3,.07);box(p,'#486466',.23,3.3,0,.6,.09,.09);orb(p,'#ffe9ad',.48,3.17,0,.2,.23,.2);box(p,'#497576',.48,3.43,0,.55,.1,.5)}
 function tree(x,y,size=1,blossom=false,solid=true,autumn=false){if(onDongtanStreet(x,y,14)||nearStream(x,y,12)||inDistrictLawn(x,y,5))return;tacticalTrees.push(toWorld(x,y));treasurePlants.push(toWorld(x,y));const p=group(x,y);p.scale.setScalar(size);mesh(p,tube,'#86654d',0,1.6,0,.17,3.2,.23);for(let k=0;k<5;k++){const a=k*2.4,r=k===4?0:.85;orb(p,autumn?['#bb734e','#c29a52','#aa5948'][k%3]:blossom?['#f6bad0','#ffdae5','#efadc7'][k%3]:['#91bd7c','#6ba789','#b0ce87'][k%3],Math.cos(a)*r,3+(k===4?.9:rand()*.4),Math.sin(a)*r,1.3,1.4,1.3)}const sightId=sightTrees.length;sightTrees.push({...toWorld(x,y),size});p.traverse(o=>{if(o.isMesh)o.userData.sightTree=sightId});if(solid)roundBlock(x,y,.3*size);return p;}
 function flowers(x,y,color='#f5bc89'){treasurePlants.push(toWorld(x,y));const p=group(x,y);for(let i=0;i<9;i++){const a=i*2.4,r=.25+rand()*.8;orb(p,'#73945d',Math.cos(a)*r,.18,Math.sin(a)*r,.35,.25,.3);orb(p,i%3?color:'#fff5c5',Math.cos(a)*r,.4,Math.sin(a)*r,.14,.12,.13)}}
 function fence(o){const p=group(o.x,o.y);p.rotation.y=o.rot?Math.PI/2:0;for(let i=-2;i<=2;i++)box(p,'#fff5dd',i*.7,.65,0,.13,1.3,.15);for(let i=-2;i<=2;i++)orb(p,'#fff5dd',i*.7,1.3,0,.11,.12,.11);box(p,'#e9d8b4',0,.45,0,3.5,.12,.12);box(p,'#e9d8b4',0,1.05,0,3.5,.12,.12)}
 const missionObjects=ROAD_BRANCHES.map((s,i)=>({...layout.find(o=>o.type==='bldg'&&o.stage===i),key:s.key,label:LABELS[i],index:i})).filter(o=>Number.isFinite(o.x));
 const bigObjects=layout.filter(o=>['office','bldg','goal','gtx','tomb','house','tower','lake','fossils','memorial','fortress','temple','wetlands','vineyard','agcenter'].includes(o.type));
 const connections=bigObjects.filter(o=>o.type!=='lake'&&o.x<1010).map(o=>{const y=o.y+(o.type==='shop'?-25:o.type==='arcade'?22:34),x=o.x;const end=spine.reduce((a,b)=>Math.hypot(a.x-x,a.y-y)<Math.hypot(b.x-x,b.y-y)?a:b);return {x,y,end}});
 // The ground uses the exact two Bézier segments and branches of the 2D map.
 const groundCanvas=document.createElement('canvas');groundCanvas.width=MAP.width*2;groundCanvas.height=MAP.height*2;const g=groundCanvas.getContext('2d');g.scale(2,2);baseMap(g,MAP.width,MAP.height);paintNeighborhood(g);paintStream(g);
 const branch=(x,y,endX=MAP.width/2,endY=y)=>{g.beginPath();g.moveTo(endX,endY);g.lineTo(x,y)};g.lineCap='round';g.lineJoin='round';

 for(const p of connections){g.strokeStyle='#c3b999';g.lineWidth=21;branch(p.x,p.y,p.end.x,p.end.y);g.stroke();g.strokeStyle='#eadfc0';g.lineWidth=16;branch(p.x,p.y,p.end.x,p.end.y);g.stroke()}
 g.strokeStyle='#c7cbb7';g.lineWidth=62;traceSpine(g);g.stroke();g.strokeStyle='#f6ead2';g.lineWidth=55;traceSpine(g);g.stroke();g.strokeStyle='#646e78';g.lineWidth=46;traceSpine(g);g.stroke();g.strokeStyle='#717b82';g.lineWidth=38;traceSpine(g);g.stroke();g.strokeStyle='#f5d479';g.lineWidth=2;g.setLineDash([16,14]);traceSpine(g);g.stroke();g.setLineDash([]);
 // Harbor access and southern regional roads connect the playable city.
 const regionalRoads=[[[210,560],[270,395]],[[540,385],[650,500],[740,570]],[[540,385],[500,700],[650,725],[740,570]],[[1240,400],[1235,519],[1160,494]]];
 for(const road of regionalRoads){g.beginPath();road.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.strokeStyle='#f3e5c5';g.lineWidth=16;g.stroke();g.strokeStyle='#c7bc98';g.lineWidth=1;g.stroke()}
 drawDongtanStreets(g);
 // A clear crossing links the tomb approach to the north-facing shop entrance.
 g.fillStyle='#f7efd9';for(let y=334;y<=376;y+=6)g.fillRect(922,y,16,3);

 g.font='700 25px "Malgun Gothic",sans-serif';g.textAlign='center';for(const [name,x,y] of REGIONS){g.fillStyle='#ffffffcc';g.beginPath();g.roundRect(x-43,y-19,86,34,10);g.fill();g.fillStyle='#3a6956';g.fillText(name,x,y+6)}
 g.font='700 18px sans-serif';g.fillStyle='#357685';for(const [name,x,y] of [['제부도',77,495],['궁평항',205,605],['전곡항',160,302],['화성호',450,514]])g.fillText(name,x,y);
 drawCityOutline(g);
 const groundTex=new T.CanvasTexture(groundCanvas);groundTex.colorSpace=T.SRGBColorSpace;groundTex.anisotropy=4;
 const ground=new T.Mesh(new T.PlaneGeometry(MAP.width*MAP.scale,MAP.height*MAP.scale),new T.MeshStandardMaterial({map:groundTex,roughness:1}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;town.add(ground);
 // The ground continues into a landscape instead of ending at a raised slab.
 // Harbor boardwalk, scaled for the game's expanded coast.
 for(let y=545;y<590;y+=7){const p=group(205,y);box(p,'#d5b888',0,.09,0,4,.18,1.22)}
 function civic(o){const p=group(o.x,o.y),i=o.index,finish=beginStructure(p);p.userData.entryKey=o.key;
  if(i===0){
   const model=buildPhotoBuilding(p,'cityhall',{box,orb,label});
   for(const b of model.blocks)block(o.x+b.x/MAP.scale,o.y+b.z/MAP.scale,b.w,b.d,b.h);
   const v=toWorld(o.x,o.y);doors.push({key:o.key,label:o.label,index:i,x:v.x+model.entrance.x,z:v.z+model.entrance.z,bx:v.x,bz:v.z,mapX:o.x,mapY:o.y,kind:'mission'});finish();return;
  }
  if(i===2){
   p.name='hwaseong-sports-complex';
   mesh(p,tube,'#b78a70',0,.12,0,6.3,.24,4.6);
   for(const [r,t,y,c] of [[4.8,.9,1.15,'#bfc9cc'],[4.8,.28,2.2,'#e6efec']]){const ring=new T.Mesh(new T.TorusGeometry(r,t,8,48),mat(c));ring.rotation.x=-Math.PI/2;ring.scale.set(1.25,.87,1);ring.position.y=y;p.add(ring)}
   box(p,'#4f985f',0,.28,0,7.5,.1,4.3);
   for(const x of [-3.6,3.6]){box(p,'#f6f4df',x,.35,0,.04,.04,4);box(p,'#eef3ea',x,1.05,0,.08,1.4,1.7)}
   for(const z of [-2,2])box(p,'#f6f4df',0,.35,z,7.2,.04,.04);box(p,'#f6f4df',0,.35,0,.04,.04,4);
   const circle=new T.Mesh(new T.TorusGeometry(.75,.025,4,32),mat('#f6f4df'));circle.rotation.x=-Math.PI/2;circle.position.y=.35;p.add(circle);
   for(const x of [-5.6,5.6])for(const z of [-3.5,3.5]){mesh(p,tube,'#718188',x,3.2,z,.075,6.4,.075);box(p,'#fff5cb',x,6.35,z,1.3,.5,.18)}
   box(p,'#41636b',0,1.4,4.4,5.2,2.8,.6);label(p,'화성종합경기타운',0,2.25,4.8,9,'#345e77');
   block(o.x,o.y,13,10,6.6);const v=toWorld(o.x,o.y);doors.push({key:o.key,label:o.label,index:i,x:v.x,z:v.z+7,bx:v.x,bz:v.z,mapX:o.x,mapY:o.y,kind:'mission'});finish();return;
  }
  const {w,d,h}=architecture.civic(p,i);
  label(p,o.label,0,Math.min(h-1,4.8),d/2+.22,i===8||i===10?6.4:8.2,'#3e666c');
  block(o.x,o.y,w,d,h);const v=toWorld(o.x,o.y);doors.push({key:o.key,label:o.label,index:i,x:v.x,z:v.z+d/2+2.3,bx:v.x,bz:v.z,mapX:o.x,mapY:o.y,kind:'mission'});
  lamp(o.x-w/MAP.scale/2-7,o.y+20);flowers(o.x+w/MAP.scale/2+9,o.y+20,i%2?'#d6acb2':'#d8c7a1');finish();
 }
 missionObjects.forEach(civic);
 const descriptions={temple:'정조의 효심과 사도세자 추모의 역사를 지닌 용주사를 테마로 한 전통 건축입니다. 기와 처마·단청·창호를 표현한 게임 모형으로, 실제 건축의 정밀 복원은 아닙니다.',fortress:'서신면 구봉산의 화성 당성을 테마로 한 산성입니다. 클릭하면 당항성과의 관계와 역사 안내를 볼 수 있어요. 게임 배치는 실제 위치·축척과 다릅니다.',fossils:'송산의 공룡알 화석과 지질 탐방을 테마로 한 장소예요. 도시 운영에서 탐방로와 화석 보호시설을 관리할 수 있어요.',memorial:'독립운동의 역사와 희생자를 기억하는 제암리 순국 유적이에요. 보존·관람 환경과 역사 해설을 운영할 수 있어요.',goal:'동쪽 동탄에 자리한 꿈의 아파트예요.',gtx:'동탄역은 SRT와 GTX-A를 이용하는 지하역입니다. 게임에서는 출입구와 환승광장으로 표현했어요.',tomb:'융릉과 건릉의 봉분, 전통 건축, 숲길을 테마로 만든 역사 산책 공간이에요.',tower:'서쪽 전곡항·궁평항을 테마로 만든 해안 전망대예요.'};
 let towerNumber=0;
 for(const o of layout){const p=group(o.x,o.y),v=toWorld(o.x,o.y),finish=beginStructure(p);
  const isStructure=['office','fortress','fossils','memorial','goal','gtx','temple','tomb','tower','house','agcenter'].includes(o.type);
  if(REGIONAL_PLACES[o.type]){buildRegionalPlace(o,p,{architecture,box,orb,block,label});landmarks.push({key:o.type+'-place',label:REGIONAL_PLACES[o.type].name,kind:'landmark',x:v.x,z:v.z+8,mapX:o.x,mapY:o.y,description:REGIONAL_PLACES[o.type].description});
  }else if(o.type==='office'){
   p.name=o.id;p.userData.entryKey=o.id;
   if(o.id==='ai-center'){
    const model=buildPhotoBuilding(p,'ai-center',{box,orb,label});for(const b of model.blocks)block(o.x+b.x/MAP.scale,o.y+b.z/MAP.scale,b.w,b.d,b.h);
    doors.push({key:o.id,label:o.name,kind:'office',x:v.x+model.entrance.x,z:v.z+model.entrance.z,bx:v.x,bz:v.z,mapX:o.x,mapY:o.y});finish();continue;
   }
   architecture.building(p,{w:7.6,d:5.6,h:o.id==='ai-center'?6.8:5,style:'glass'});architecture.canopy(p,4.2,2,3.4,2.8);architecture.storefront(p,3.5,2.88);block(o.x,o.y,7.6,5.6,7);label(p,o.name,0,7.8,0,8);doors.push({key:o.id,label:o.name,kind:'office',x:v.x,z:v.z+4.5,bx:v.x,bz:v.z,mapX:o.x,mapY:o.y});
  }else if(o.type==='fortress'){
   p.name='dangseong-fortress';orb(p,'#78926c',0,0,0,5,.7,3.5);
   for(let i=0;i<24;i++){if(i===5||i===6)continue;const a=i*Math.PI/12,x=Math.cos(a)*4.6,z=Math.sin(a)*3;const wall=box(p,i%2?'#a19b88':'#8c8d80',x,.75,z,1.1,.8,.55);wall.rotation.y=-a+Math.PI/2}
   label(p,'화성 당성(당항성)',0,2.8,3.7,11,'#666e55');block(o.x,o.y,10,7,2);
  }else if(o.type==='fossils'){
   p.name='fossil-visitor-centre';box(p,'#d0b28e',0,.1,0,10,.2,7);box(p,'#dcd5c2',0,1.4,-1.5,7,2.8,3);box(p,'#80917c',0,2.9,-1.5,7.5,.3,3.6);
   for(const [x,z]of [[-2,1.4],[0,1.9],[2,1.4]])orb(p,'#ccb999',x,.7,z,.6,.85,.5);for(let i=0;i<8;i++)box(p,'#b59b79',-4+i*1.1,.22,3.4,1,.15,1.1);
   label(p,'공룡알화석산지',0,2.4,2.8,10,'#756243');block(o.x,o.y,10,7,3.5);
  }else if(o.type==='memorial'){
   p.name='jeamri-memorial';box(p,'#d2d5c9',0,.1,0,9,.2,7);box(p,'#7e8b8a',0,2,0,1.1,4,.8);box(p,'#b5bcb4',0,4.1,0,1.6,.2,1.1);
   for(const x of [-3,3]){orb(p,'#71906b',x,.6,0,1,.65,1);box(p,'#bba98a',x,.4,2,1.5,.2,.65)}label(p,'제암리 순국 유적',0,2.8,3.6,10,'#55695e');block(o.x,o.y,9,7,4.5);
  }else if(o.type==='goal'){
   p.name='dongtan-apartment-courtyard';
   for(const [x,h,accent] of [[-4.5,24,'#6d818a'],[4.5,29,'#4d7185']]){architecture.apartment(p,{x,h,w:5.2,d:6,accent});block(o.x+x/MAP.scale,o.y,5.2,6,h+1)}
   architecture.box(p,'#ccc9ba',0,.07,0,2.8,.14,12);architecture.canopy(p,2.6,1.7,5,2.7);
   label(p,'동탄 신도시 아파트',0,3.2,5.9,8,'#4b6570');
  }else if(o.type==='gtx'){
   p.name='dongtan-station-entrance';architecture.box(p,'#c4cbd0',0,.1,0,16,.2,10);
   architecture.building(p,{w:10.5,d:6.5,h:3,style:'glass'});architecture.storefront(p,6,3.3);architecture.canopy(p,13,8,0,3.5);
   for(const x of [-4.8,4.8])architecture.box(p,'#78929a',x,1.6,3.7,.17,3.2,.17);
   label(p,'동탄역 · SRT / GTX-A',0,3.15,4.1,11,'#365d81');label(p,'지하역 출입구',0,1.9,3.5,5,'#456e7d');block(o.x,o.y,10.5,6.5,4);
  }else if(o.type==='temple'){
   p.name='yongjusa-temple';const shape=architecture.temple(p);block(o.x,o.y,shape.w,shape.d,shape.h);label(p,'용주사',0,3.7,3.4,3.2,'#465d50');
  }else if(o.type==='tomb'){
   orb(p,'#7baf62',0,.5,-2,5,2.8,4);orb(p,'#8bb76e',5,.4,-4,3.8,2.2,3.2);for(const s of [-1,1]){box(p,'#a45342',s*3.4,2.3,4,.3,4.6,.3);box(p,'#874539',s*3.4,.2,4,.65,.4,.65)}box(p,'#a7503f',0,4.3,4,7.5,.35,.4);box(p,'#555b62',0,4.6,4,8,.35,1.3);label(p,'융건릉',0,3.7,4.25,3.5,'#854a3c');for(const x of [-1.5,1.5])box(p,'#995842',x,1,0,.18,2,.18);architecture.tiledRoof(p,5.8,3.4,2.1,.9);block(o.x,o.y-12,11,8,3);for(const s of [-1,1])mesh(p,tube,'#d7d3bd',s*2.7,.6,2,.4,1.2,.4);
  }else if(o.type==='tower'){
   for(const s of [-1,1])for(const z of [-1.3,1.3])box(p,'#9f805c',s*1.3,3,z,.18,6,.18);box(p,'#d8bb87',0,5.7,0,3.4,.35,3.4);mesh(p,roof,'#567b79',0,7,0,3,2,3);for(const z of [-1.6,1.6])box(p,'#b29467',0,6.25,z,3.2,.12,.12);block(o.x,o.y,3.5,3.5,8);
  }else if(o.type==='lake'){
   const r=Math.max(25,Math.min(90,Number(o.r)||52))*MAP.scale;mesh(p,tube,'#d0d5b4',0,.04,0,r+.55,.14,r*.8+.55);const geo=new T.CircleGeometry(r,64);geo.rotateX(-Math.PI/2);geo.scale(1,1,.8);const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:'#69bdc8',roughness:.25,metalness:.2}));m.position.set(v.x,.15,v.z);scene.add(m);water.push({mesh:m,base:new Float32Array(geo.attributes.position.array)});obstacles.push({x:v.x,z:v.z,rx:r,rz:r*.8,kind:'lake'});
   for(let i=0;i<(o.name==='동탄호수공원'?0:8);i++){const a=i*2.4;orb(p,'#aaa98b',Math.cos(a)*(r+.6),.25,Math.sin(a)*(r*.8+.6),.4,.4,.45)}
   for(let i=0;i<(o.name==='동탄호수공원'?0:7);i++){const a=i*2.4;mesh(p,tube,'#82ae75',Math.cos(a)*r*.65,.22,Math.sin(a)*r*.5,.35,.025,.29);orb(p,'#f1b4c5',Math.cos(a)*r*.65,.3,Math.sin(a)*r*.5,.12,.09,.12)}
   if(o.name!=='동탄호수공원')bench(o.x-(r+3)/MAP.scale,o.y,-Math.PI/2);
   label(p,o.name==='동탄호수공원'?'동탄호수공원 · 루나쇼':o.name||'화성의 호수',0,2,r*.8+.7,9,'#2e7485');
   if(o.name==='동탄호수공원'){
    const path=new T.Shape();path.absellipse(0,0,r+2.1,r*.8+2.1,0,Math.PI*2,false,0);const hole=new T.Path();hole.absellipse(0,0,r+.65,r*.8+.65,0,Math.PI*2,true,0);path.holes.push(hole);const deck=new T.Mesh(new T.ShapeGeometry(path,96),mat('#c6b79c'));deck.rotation.x=-Math.PI/2;deck.position.y=.18;p.add(deck);
    for(let j=0;j<36;j++){const a=j*Math.PI/18;architecture.box(p,'#e0d3b9',Math.cos(a)*(r+1.35),.2,Math.sin(a)*(r*.8+1.35),.1,.025,.75).rotation.y=-a}
    for(const [x,y]of [[1094,492],[1155,492],[1094,578],[1155,578]])lamp(x,y);
   }
   landmarks.push({key:'lake-'+landmarks.length,label:o.name||'호수',kind:'landmark',x:v.x,z:v.z+r+1.6,mapX:o.x,mapY:o.y,description:o.name==='동탄호수공원'?'호수와 수변 산책로, 분수를 테마로 표현한 동탄의 공원이에요.':'화성 서부의 넓은 호수와 습지 경관을 테마로 표현했어요.'});

  }else if(o.type==='tree'){tree(o.x,o.y,Math.max(.6,Math.min(1.6,o.s||1)),o.y>450&&o.y<700&&o.x<480)}
  else if(o.type==='bench')bench(o.x,o.y);
  else if(o.type==='lamp')lamp(o.x,o.y);
  else if(o.type==='flower')flowers(o.x,o.y,/^#[0-9a-f]{6}$/i.test(o.col)?o.col:'#f3b1be');
  else if(o.type==='fence')fence(o);
  else if(o.type==='bridge'){for(let i=0;i<15;i++)box(p,'#bf9a68',-3+i*.43,.3,0,.4,.5,2.7);for(const z of [-1.35,1.35]){box(p,'#9c7a52',0,1.1,z,6.5,.12,.12);for(let i=0;i<6;i++)box(p,'#9c7a52',-3+i*1.2,.8,z,.12,1.5,.12)}}
  else if(o.type==='boat2'){const boat=new T.Group();boat.position.copy(p.position);scene.add(boat);mesh(boat,roof,'#c88458',0,.27,0,1.3,.7,2.3);box(boat,'#f5e8cf',0,.7,0,1.3,.4,2.5);mesh(boat,tube,'#947c59',0,1.8,0,.045,2.8,.045);const sail=new T.Mesh(new T.PlaneGeometry(1.3,1.8),new T.MeshStandardMaterial({color:'#fff4d0',side:T.DoubleSide}));sail.position.set(.6,2,0);boat.add(sail);boats.push(boat)}
  else if(o.type==='car'){box(p,'#e4b854',0,.65,0,1.7,.7,3);box(p,'#9fc7c9',0,1.2,-.1,1.4,.65,1.5);for(const x of [-.85,.85])for(const z of [-.95,.95])orb(p,'#425263',x,.35,z,.22,.3,.3);roundBlock(o.x,o.y,1.6)}
  else if(o.type==='signpost'){box(p,'#927957',0,1,0,.12,2,.12);label(p,String(o.label||'산책길').slice(0,24),0,1.9,.1,3.4,'#547b68')}
  else if(o.type==='house'){box(p,'#efe0c1',0,2,0,5,4,4);mesh(p,roof,'#d8977e',0,5,0,4.1,2.5,3.4);box(p,'#6c9ca5',-1.2,2,2.05,1,1.3,.1);box(p,'#92765b',.8,1.1,2.05,1,2.2,.1);block(o.x,o.y,5.5,4.5,6)}
  else if(o.type==='worker'&&o.kind==='farm'){for(let row=0;row<5;row++){box(p,'#947351',0,.06,-2+row*.8,4,.12,.45);for(let j=0;j<6;j++)orb(p,'#90b867',-1.7+j*.65,.27,-2+row*.8,.23,.22,.23)}}
  if(['goal','gtx','tomb','tower','fossils','memorial','fortress','temple'].includes(o.type)){const names={temple:'용주사',fortress:'화성 당성(당항성)',fossils:'고정리 공룡알화석산지',memorial:'제암리 3·1운동 순국 유적',goal:'동탄 신도시 아파트',gtx:'동탄역 · SRT / GTX-A',tomb:'융건릉',tower:o.name||'해안 전망대 '+(o.type==='tower'?++towerNumber:'')};p.userData.entryKey=o.type+'-'+landmarks.length;landmarks.push({key:o.type+'-'+landmarks.length,label:names[o.type],kind:'landmark',x:v.x,z:v.z+(o.type==='tower'?3.5:6.5),mapX:o.x,mapY:o.y,description:descriptions[o.type]})}
  if(isStructure)finish();
 }
 const stream=createStream({town,group,box,label,landmarks});
 // Additional planting follows the original roads and keeps all entrances clear.
 function reserved(x,y,pad=0){if(inDistrictLawn(x,y,8)||nearStream(x,y,22)||!onLand(x,y)||distanceToRoad(x,y)<42||onDongtanStreet(x,y,20+pad))return true;if(bigObjects.some(o=>Math.hypot(x-o.x,y-o.y)<(o.type==='lake'?(o.r||52)+25:60)+pad))return true;if(spine.some(s=>Math.hypot(x-s.x,y-s.y)<40+pad))return true;return false}
 for(let i=0;i<175;i++){const x=230+rand()*1060,y=140+rand()*650;if(!reserved(x,y))tree(x,y,.7+rand()*.65,i%9===0)}
 for(let i=0;i<180;i++){const x=230+rand()*1060,y=140+rand()*650;if(!reserved(x,y,-12))flowers(x,y,['#efb7c9','#faf2b6','#bbd2ef'][i%3])}
 for(let i=10;i<spine.length;i+=25){const s=spine[i];if(onLand(s.x,s.y+32))lamp(s.x,s.y+32)}
 // Regional signboards are visible from the opening city overview.
 for(const [name,x,y] of REGIONS){const p=group(x,y);label(p,name,0,2.8,0,10,'#356c5e')}
 for(const [name,x,y] of [['제부도',77,485],['궁평항',205,615],['전곡항',150,300]]){const p=group(x,y);label(p,name,0,3,0,8,'#3c7f91')}
 const details=createCityDetails({scene,town,architecture,group,block,label,lamp,tree,beginStructure});
 const naturalContext=createNaturalSurroundings({scene,town,groundCanvas,tree,flowers,obstacles,doors,landmarks});
 const start=toWorld(1000,390);
 town.updateMatrixWorld(true);const sceneLabels=labelAnchors.map(a=>{const v=a.parent.localToWorld(new T.Vector3(a.x,a.y,a.z)),bounds=new T.Box3().setFromObject(a.parent);return {text:a.text,region:a.region,x:v.x,z:v.z,y:Math.max(v.y,bounds.isEmpty()?v.y:bounds.max.y+.65)}});
 // The ceremonial gate is visual geometry, not a solid pedestrian wall.
 const tombLocation=located('tomb'),gate=toWorld(tombLocation.x,tombLocation.y),bs=OUTDOOR_BUILDING_SCALE;cameraBlocks.push({x:gate.x,z:gate.z+4*bs,w:4.1*bs,d:.7*bs,minY:4.05*bs,h:4.95*bs});for(const side of [-1,1])cameraBlocks.push({x:gate.x+side*3.4*bs,z:gate.z+4*bs,w:.25*bs,d:.25*bs,minY:0,h:4.8*bs});
 // Batch repeated meshes to keep the enlarged landscape inexpensive to draw.
 town.traverse(o=>{if(!o.isMesh)return;let p=o;while(p&&!p.userData.entryKey)p=p.parent;if(p)o.userData.entryKey=p.userData.entryKey});
 const visibility=createCameraVisibility(sightTrees);town.updateMatrixWorld(true);const batches=new Map();town.traverse(o=>{if(!o.isMesh||o.material.map||o.parent?.name==='osan-water-flow')return;const k=o.geometry.uuid+o.material.uuid+(o.userData.sightTree!==undefined?':tree':'');if(!batches.has(k))batches.set(k,[]);batches.get(k).push(o)});
 for(const list of batches.values()){const batch=new T.InstancedMesh(list[0].geometry,list[0].material,list.length);batch.userData.entryKeys=list.map(o=>o.userData.entryKey||null);list.forEach((o,i)=>{batch.setMatrixAt(i,o.matrixWorld);o.removeFromParent()});if(list[0].userData.sightTree!==undefined)visibility.bind(batch,list);batch.castShadow=true;batch.receiveShadow=true;scene.add(batch)}
 function allowed(x,z){const p=toMap(x,z);if(p.x<12||p.x>MAP.width-12||p.y<12||p.y>MAP.height-12||!onLand(p.x,p.y)||inStreamWater(p.x,p.y))return false;return !obstacles.some(b=>overlapsObstacle(x,z,b))}
 function safeSpawn(point){if(allowed(point.x,point.z))return point;for(let r=1;r<=14;r+=.75)for(let a=0;a<Math.PI*2;a+=Math.PI/12){const p={x:point.x+Math.cos(a)*r,z:point.z+Math.sin(a)*r};if(allowed(p.x,p.z))return p}return start}
 for(const d of [...doors,...landmarks]){const point=safeSpawn(d);d.x=point.x;d.z=point.z;}
 function animate(t,reduced){stream.animate(t,reduced);details.animate(t,reduced);if(reduced)return;for(const w of water){const a=w.mesh.geometry.attributes.position;for(let i=0;i<a.count;i++){const x=w.base[i*3],z=w.base[i*3+2];a.array[i*3+1]=w.base[i*3+1]+Math.sin(x*.6+z*.25+t*1.25)*(w.ocean?.035:.018)}a.needsUpdate=true}boats.forEach((b,i)=>{b.position.y=.15+Math.sin(t*1.2+i)*.07;b.rotation.z=Math.sin(t+i)*.035});clouds.forEach((c,i)=>{c.position.x+=Math.sin(t*.02+i)*.0008})}
 function region(x,z){const p=toMap(x,z);if(inside(p.x,p.y,JEBU))return '제부도 · 서해 바닷길';if(p.x<270)return p.y>480?'궁평항 · 서해안':'전곡항 · 서해안';const near=REGIONS.reduce((a,b)=>Math.hypot(a[1]-p.x,a[2]-p.y)<Math.hypot(b[1]-p.x,b[2]-p.y)?a:b);return near[0]+' · 화성 탐험길'}

 return {naturalContext,sceneLabels,setNight:night=>{architecture.setNight(night);details.setNight(night)},dock:toWorld(DOCK.x,DOCK.y),bounds:{minX:(12-MAP.width/2)*MAP.scale,maxX:(MAP.width/2-12)*MAP.scale,minZ:(12-MAP.height/2)*MAP.scale,maxZ:(MAP.height/2-12)*MAP.scale},isWater:(x,z)=>{const p=toMap(x,z);return (p.x<280&&!onLand(p.x,p.y))||inStreamWater(p.x,p.y)},visibility,layout,treasurePlants,tacticalTrees,doors,landmarks,obstacles,cameraBlocks,start:safeSpawn(start),allowed,safeSpawn,animate,region,groundCanvas};
}
