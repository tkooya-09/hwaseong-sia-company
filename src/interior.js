import {floorStyle} from './building-design.js';
import {createInteriorKit,batchInteriorFloor,themeFor} from './interior-kit.js';
import * as T from './game/three.module.js';
import {roomsFor,buildingFor,floorLabel,zonesFor,documentId} from './company-data.js';
export const FLOOR_GAP=14;
import {indoorAllowed} from './indoor-navigation.js';
import {ROOM_SCALE,ROOMS_PER_ZONE,roomPose,roomPoint,roomLocal,roomObstacle,stairHeight,stairTransition,STAIR_RISE,STAIR_X,CORRIDOR_SPAWN} from './interior-layout.js';
export function createInterior(scene,buildingId='gibae',selectedZones={}){
 const definition=buildingFor(buildingId),levelCount=definition.levels.length;
 const ROOMS=roomsFor(buildingId).filter(r=>r.zone===(selectedZones[r.floor]??0));
 const root=new T.Group();root.name='sia-dollhouse';scene.add(root);const floors=[],obstacles=Array.from({length:levelCount},()=>[]),targets=[],roomDoors=[],mats=new Map(),geos=[],textures=[];
 let currentObstacles=obstacles;const roomKits=[],stairTargets=[],officeSlots=[];
 const cube=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(1,1,1,12);let building=buildingId;
 const material=c=>{if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.75}));return mats.get(c)};
 function box(p,c,x,y,z,w,h,d,solid=false,floor=0){const m=new T.Mesh(cube,material(c));m.position.set(x,y,z);m.scale.set(w,h,d);p.add(m);if(solid)currentObstacles[floor].push({x,z,w,d});return m}
 function round(p,c,x,y,z,r,h){const m=new T.Mesh(cyl,material(c));m.position.set(x,y,z);m.scale.set(r,h,r);p.add(m);return m}
 function sign(p,text,x,y,z,w=8,h=1.2,color='#325b5b'){const cv=document.createElement('canvas');cv.width=768;cv.height=144;const c=cv.getContext('2d');c.fillStyle='#173e43';c.fillRect(0,0,768,144);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font='800 66px "Malgun Gothic",sans-serif';c.fillText(text,384,72,730);const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;textures.push(tex);const g=new T.PlaneGeometry(w,h);geos.push(g);const m=new T.Mesh(g,new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,toneMapped:false}));m.position.set(x,y,z);p.add(m);return m}
 const theme=themeFor(buildingId);root.userData.interiorTheme=theme.name;root.userData.roomsPerZone=ROOMS_PER_ZONE;
 function documentProp(p,r,index,x,z,y,approach){const g=new T.Group();g.name='collectible-document';g.position.set(x,y,z);g.userData.document={room:r.id,index};p.add(g);box(g,r.color,0,0,0,1,.13,.75);box(g,'#fffdf1',0,.09,.03,.86,.025,.6);for(let i=0;i<3;i++)box(g,'#a6b4b0',-.04,.108,-.16+i*.14,.58,.008,.022);const ring=new T.Mesh(new T.TorusGeometry(.72,.025,6,28),new T.MeshBasicMaterial({color:'#ffdc80',transparent:true,opacity:.7}));ring.rotation.x=-Math.PI/2;ring.position.y=.15;g.add(ring);targets.push({room:r.id,floor:r.floor,zone:r.zone,index,mesh:g,...roomPoint(r,x,z),approach:roomPoint(r,approach.x,approach.z),y:y*ROOM_SCALE})}
 for(let f=0;f<levelCount;f++){
  const g=new T.Group();g.position.y=f*FLOOR_GAP;g.name='floor-'+f;g.userData.floor=f;root.add(g);floors.push(g);
  // The circulation slab leaves a real opening for the descending flight.
  for(const [x,z,w,d]of [[-10.2,0,15.6,55],[10.2,0,15.6,55],[0,-16.3,4.8,22.4],[0,16.3,4.8,22.4]]){
   box(g,'#c4c8c4',x,-.22,z,w,.45,d);box(g,theme.floor,x,.02,z,w,.06,d);
  }
  for(const x of [-3.2,3.2]){box(g,theme.rug,x,.07,0,1.7,.035,54);for(let z=-24;z<=24;z+=3)box(g,'#d5dad4',x,.09,z,1.7,.015,.022)}
  box(g,theme.accent,-17.7,.12,0,.18,.24,55);box(g,theme.accent,17.7,.12,0,.18,.24,55);
  makeStairs(g,f);
  const occupied=ROOMS.filter(r=>r.floor===f);
  for(let slot=0;slot<ROOMS_PER_ZONE;slot++){
   const r=occupied.find(r=>r.slot===slot)||{id:'shared-'+f+'-'+slot,name:'공용 사무실',floor:f,slot,side:slot%2,row:Math.floor(slot/2),color:theme.accent,group:'공용 공간',vacant:true};
   const localObstacles=Array.from({length:levelCount},()=>[]),kit=createInteriorKit({buildingId,obstacles:localObstacles,palette:floorStyle(f)});
   officeSlots.push({...r,...roomPose(r)});
   const pose=roomPose(r),roomGroup=new T.Group();roomGroup.name='office-'+r.id;roomGroup.userData.roomSlot=slot;roomGroup.userData.vacant=!!r.vacant;roomGroup.position.set(pose.x,0,pose.z);roomGroup.rotation.y=pose.yaw;roomGroup.scale.setScalar(ROOM_SCALE);g.add(roomGroup);
   currentObstacles=localObstacles;
   buildRoom(roomGroup,r,kit);
   for(const obstacle of localObstacles[f])obstacles[f].push(roomObstacle(r,obstacle));
   roomKits.push({r,kit,group:roomGroup});currentObstacles=obstacles;
  }
  sign(g,definition.short+' · '+floorLabel(buildingId,f),0,4.4,-27,11,1.1,theme.accent);
  if(zonesFor(buildingId,f).length>1){for(const side of [-1,1]){const gate=box(g,'#639990',side*2,.12,25.5,2,.12,2);gate.userData.zoneStep=side;sign(g,side<0?'이전 구역':'다음 구역',side*2.6,1.4,26,4.5,.8)}}
 }
 function buildRoom(g,r,kit){
   const f=r.floor,cx=0,{desk,chair,monitor,shelf,plant}=kit,theme=kit.theme;
   box(g,theme.floor,0,.03,-3,24,.06,20);
   for(let x=-12;x<=12;x+=3)box(g,'#d5dad4',x,.07,-3,.022,.015,20);
   for(let z=-12;z<=6;z+=3)box(g,'#d5dad4',0,.07,z,24,.015,.022);
   box(g,theme.wall,0,.55,-13,24,1.1,.22,true,f);box(g,theme.wall,0,4.98,-13,24,.4,.25);
   for(const x of [-12,0,12])box(g,theme.wall,x,2.8,-13,.3,4.6,.35);
   for(const x of [-12,12]){const wall=box(g,theme.wall,x,2.55,-3,.22,5.1,20,true,f);wall.userData.dynamic=true;wall.userData.cutawayWall=true}
   // The corridor partition has a genuine 4-unit doorway at each room centre.
   for(const s of [-1,1])box(g,r.color,cx+s*7,.6,7,10,1.2,.18,true,f);
   for(const side of [-1,1])kit.glassPartition(g,cx+side*7,7,9.8);
   kit.door(g,cx,7,r.id);sign(g,r.name,cx,5.9,7.2,13,2.2,theme.accent);
   for(const side of [-1,1])kit.window(g,cx+side*6,-12.85,10.5);
   if(buildingId!=='cityhall')kit.rug(g,cx,-3.2,19,15.5);
   if(!r.vacant)roomDoors.push({room:r.id,floor:f,zone:r.zone,...roomPoint(r,cx,7.7),target:roomPoint(r,cx,3.5)});
   kit.ceilingLight(g,cx-5,-3);kit.ceilingLight(g,cx+5,-3);
   box(g,theme.wood,cx,5.1,-12.7,23,.2,.35);box(g,theme.accent,cx,5.15,7,23,.12,.2);
   if(buildingId==='cityhall'){buildCityOffice(g,r,kit);return}
   if(r.vacant){desk(g,-3,-3,5,2,f);chair(g,-3,-5.1,0);monitor(g,-3,-3.25);plant(g,8,3,true);kit.locker(g,8,-9,f,theme.accent);return}
   if(r.id==='meeting'){
    desk(g,cx-5,-4,2,10,f);desk(g,cx+5,-4,2,10,f);desk(g,cx,-9,12,2,f);
    for(const z of [-7,-4,-1]){chair(g,cx-7,z,-Math.PI/2);chair(g,cx+7,z,Math.PI/2)}for(const x of [cx-3,cx,cx+3])chair(g,x,-11,0);
    box(g,'#3a5359',cx+9,2.8,-8,4.7,3.2,.16);box(g,'#eff5ed',cx+9,2.8,-7.9,4.4,2.9,.02);sign(g,'SIA · 회의',cx+9,3,-7.85,3.8,.8);box(g,'#d4dada',cx,5.25,-1,1.3,.4,1);round(g,'#657c7b',cx,5.7,-1,.04,.7);box(g,'#6fa4a3',cx,5.22,-.47,.35,.2,.04);
    // Glass entrance, monitor trolley and whiteboard.
    const glass=box(g,'#bdcfca',cx-10,2.1,-8,.1,4,6);glass.material=new T.MeshStandardMaterial({color:'#b8d7d4',transparent:true,opacity:.28});for(const z of [-10,-7,-5])box(g,'#839a94',cx-9.9,1.8,z,.05,.12,1.8);
    shelf(g,cx-9.6,2,f,r.color);plant(g,cx+9.8,3.7,true);kit.cabinet(g,cx+9.4,-3);
    documentProp(g,r,0,cx-5,-3,1.8,{x:cx-3.4,z:-3});documentProp(g,r,1,cx-9.6,2.8,1.5,{x:cx-9.5,z:4.5});
   }else{
    desk(g,cx-3,-3,5,2,f);chair(g,cx-3,-5.1,0);monitor(g,cx-3,-3.25);
    desk(g,cx+5,-6,4.2,2,f);chair(g,cx+5,-8,0);monitor(g,cx+5,-6.2);kit.locker(g,cx-9.5,-9,f,theme.accent);shelf(g,cx+9.5,2,f,r.color);plant(g,cx-9,3);
    box(g,'#f8faf3',cx+3,3.25,-12.8,8,2.2,.12);sign(g,r.id==='haida'?'H-AIDA':r.id==='challenge'?'AI · CHALLENGE':r.id==='council'?'SIA · COUNCIL':r.id==='press'?'SIA · PRESS':r.id==='personal'?'SIA · IMPROVEMENT':r.name,cx+3,3.5,-12.7,7.5,.85);
    for(let i=0;i<5;i++)box(g,r.color,cx+.3+i*1.2,2.8,-12.6,.8,.13,.04);
    if(r.id==='server'||r.id==='control')for(let j=0;j<3;j++)kit.rack(g,cx-8+j*2.4,-10,r.id==='control');
    if(r.group==='재정국'||r.group==='자치행정국'){box(g,r.color,cx+4,1.1,-10,8,2.2,1.2,true,f);sign(g,'안내 · '+r.name,cx+4,1.8,-9.35,6,.7)}
    if(r.id==='personal'||r.id==='haida')kit.sofa(g,cx-7,0);
    if(r.id==='council')kit.podium(g,cx+1,-10);
    if(!['server','control'].includes(r.id))kit.cabinet(g,cx+9.5,-10);
    if(r.id==='press'){box(g,'#263d49',cx-8,2.2,-10,2.5,1.7,.15);sign(g,'NEWS',cx-8,2.2,-9.9,2,.6)}
    if(r.id==='challenge'){for(let i=0;i<3;i++){box(g,['#e4b16d','#89b4a0','#b0a5cc'][i],cx+7+i*.7,1.9,-6,.4,.4,.4)}}
    documentProp(g,r,0,cx-3,-2.7,1.8,{x:cx-3,z:-.9});documentProp(g,r,1,cx+9.5,2.8,1.5,{x:cx+9.5,z:4.5});
   }
  }
 // City hall work floor: six staff stations, a clear middle aisle and shared records.
 function buildCityOffice(g,r,kit){
  const f=r.floor,theme=kit.theme,meeting=['meeting','council'].includes(r.id);
  g.userData.officeType=meeting?'conference':'staff-office';g.userData.workSeats=meeting?8:6;
  // Neutral commercial finishes, wall-mounted department board and storage.
  box(g,'#edf0ee',0,.08,-3,23.5,.02,19.5);
  for(let x=-10;x<=10;x+=2)for(let z=-12;z<=6;z+=2){box(g,'#d4dbd8',x,.099,z,.018,.012,2);box(g,'#d4dbd8',x,.099,z,2,.012,.018)}
  box(g,'#d7e0dd',0,.102,-3,4.2,.012,19);
  kit.shelf(g,9.6,-10.8,f,'#77958b');kit.cabinet(g,-9.6,-10.8);
  box(g,'#e2e8e5',-5,1.1,-11.5,6,2.1,1.1,true,f);
  for(const x of [-7,-5,-3]){box(g,'#f5f6f2',x,1.1,-10.92,1.9,1.9,.06);box(g,'#62756d',x+.65,1.15,-10.85,.08,.35,.04)}
  box(g,'#334d52',3.2,3.7,-12.55,7.2,2.25,.12);sign(g,meeting?'회의 · 보고':r.name+' · 업무 현황',3.2,3.8,-12.45,6.7,.8);
  if(meeting){
   kit.desk(g,0,-3,5.6,8.5,f);
   for(const z of [-6,-3,0]){kit.chair(g,-4.2,z,-Math.PI/2);kit.chair(g,4.2,z,Math.PI/2)}
   kit.chair(g,0,-8.8,0);kit.chair(g,0,2,Math.PI);
   box(g,'#456b69',0,1.78,-3,1.2,.07,6.7); // conference table cable strip
   for(const z of [-5.8,-3,-.2]){box(g,'#353e44',-1.6,1.9,z,.9,.11,.6);box(g,'#e2e9e4',1.6,1.82,z,.8,.03,.6)}
   if(!r.vacant)documentProp(g,r,0,-2.3,0,1.83,{x:-5.8,z:1.5});
  }else{
   for(const x of [-5.4,5.4])for(const z of [-8,-3,2]){
    kit.desk(g,x,z,4.8,1.8,f);kit.chair(g,x,z+1.9,Math.PI);kit.monitor(g,x,z-.25);
    box(g,'#a5bcb4',x,2.05,z-.94,4.8,.9,.075); // low acoustic screen, no aisle obstruction
    box(g,'#f0f3ed',x-1.6,1.8,z+.25,.75,.04,.55);
    box(g,'#607d78',x+1.8,1.95,z-.3,.3,.5,.45);
   }
   if(!r.vacant)documentProp(g,r,0,-3.25,2.2,1.83,{x:-1.5,z:2.3});
   if(['민원여권과','세정과','징수과'].includes(r.name)){
    // Short service counter along the outer wall; the entrance/central aisle stays open.
    kit.desk(g,-9.6,-2,1.5,5.4,f);sign(g,'민원 상담',-9.6,2.6,-1.9,1.4,.5);
   }
  }
  kit.plant(g,10.3,4.8);
  if(!r.vacant)documentProp(g,r,1,9.6,-10.15,1.5,{x:9.6,z:-8.5});
 }
 function makeStairs(g,f){
  const stair=new T.Group();stair.name='central-staircase';stair.userData.propKind='stairs';g.add(stair);
  const title=sign(stair,'중앙 계단',0,.14,7.4,3.6,1);title.rotation.x=-Math.PI/2;
  const steps=16,run=8.8/steps;
  for(const direction of [1,-1]){
   const enabled=direction>0?f<levelCount-1:f>0,x=direction>0?-STAIR_X:STAIR_X;
   if(!enabled){box(stair,theme.floor,x,.035,0,2,.07,9.4);obstacles[f].push({x,z:0,w:2,d:9.4});sign(stair,direction>0?'최상층':'최하층',x,1.2,direction>0?4.5:-4.5,1.8,.5);continue}
   for(let i=0;i<steps;i++){
    const z=direction>0?4.4-(i+.5)*run:-4.4+(i+.5)*run,y=direction*(i+1)/steps*STAIR_RISE;
    box(stair,i%2?'#d9ded6':'#e7e9df',x,y-.12,z,1.9,.24,run+.02);
    box(stair,'#9caea1',x,y+.015,z+(direction>0?run/2:-run/2),1.9,.03,.045);
    for(const railX of [x-.98,x+.98]){
     if(i%3===0)box(stair,theme.accent,railX,y+.46,z,.055,.92,.055);
     const rail=box(stair,theme.wood,railX,y+.94,z,.08,.08,Math.hypot(run,STAIR_RISE/steps)+.05);rail.rotation.x=Math.atan(STAIR_RISE/8.8);
    }
   }
   const entryZ=direction>0?5.4:-5.4,endZ=direction>0?-4.6:4.6;
   box(stair,theme.floor,x,direction*STAIR_RISE-.13,endZ,2,.26,.5);
   obstacles[f].push({x,z:direction>0?-5.05:5.05,w:2,d:.16});
   const target={floor:f,direction,x,z:entryZ,label:(direction>0?'↑ ':'↓ ')+floorLabel(buildingId,f+direction)};stairTargets.push(target);
   const plaque=sign(stair,target.label,x,1.4,entryZ,2,.65);plaque.userData.stairDirection=direction;
  }
  // Solid rail footprints stop side entry, so climbing always starts at a landing.
  for(const x of [-2.17,0,2.17])obstacles[f].push({x,z:0,w:.1,d:9.8});
 }
 function drawFloor2D(c,f){
  for(const {r,kit}of roomKits){if(r.floor!==f)continue;const p=roomPose(r);c.save();c.translate(p.x,p.z);c.rotate(-p.yaw);c.scale(ROOM_SCALE,ROOM_SCALE);c.fillStyle=theme.floor;c.fillRect(-12,-13,24,20);c.strokeStyle=r.color;c.lineWidth=.28;c.strokeRect(-12,-13,24,20);kit.draw2D(c,f);c.restore()}
  for(const x of [-STAIR_X,STAIR_X]){c.fillStyle='#c0cdc0';c.fillRect(x-.95,-4.4,1.9,8.8);c.strokeStyle='#6c8775';c.lineWidth=.06;for(let i=0;i<=16;i++){c.beginPath();c.moveTo(x-.95,-4.4+i*.55);c.lineTo(x+.95,-4.4+i*.55);c.stroke()}}
  c.fillStyle='#315a4a';c.font='1px sans-serif';c.textAlign='center';c.fillText('중앙 계단',0,7);
 }
 floors.forEach(f=>batchInteriorFloor(f,{mapped:buildingId==='cityhall'}));
 function setFloor(index,all=false){floors.forEach((g,i)=>{g.visible=all||i===index;g.position.y=all?i*FLOOR_GAP:0;g.traverse(o=>{if(o.userData.ceiling||o.userData.overviewHide)o.visible=!all})});root.position.set(0,0,0)}
 function setOverview(enabled){root.traverse(o=>{if(o.userData.ceiling||o.userData.overviewHide)o.visible=!enabled;if(o.userData.cutawayWall){o.scale.y=enabled?1.1:5.1;o.position.y=enabled?.55:2.55}})}
 function setBuilding(id,found=[]){building=id;for(const t of targets){t.id=documentId(id,t.room,t.index);t.mesh.visible=!found.includes(t.id);t.mesh.userData.documentId=t.id;t.mesh.traverse(o=>o.userData.documentId=t.id)}}
 function animate(t,player=CORRIDOR_SPAWN,floor=0,dt=.016,overview=false){for(const {r,kit}of roomKits)kit.animate(roomLocal(r,player.x,player.z),floor,dt,overview);for(const item of targets)if(item.mesh.visible){item.mesh.children.at(-1).rotation.z=t*.7;item.mesh.children.at(-1).material.opacity=.45+Math.sin(t*2)*.18}}
 function dispose(){const gs=new Set(),ms=new Set(),ts=new Set();root.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)gs.add(o.geometry);if(o.material)for(const m of(Array.isArray(o.material)?o.material:[o.material])){ms.add(m);if(m.map)ts.add(m.map)}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());ts.forEach(t=>t.dispose());roomKits.forEach(({kit})=>kit.dispose());root.removeFromParent()}
 return {theme,drawFloor2D,root,floors,obstacles,targets,roomDoors,stairTargets,officeSlots,setFloor,setOverview,setBuilding,animate,dispose,
 heightAt:(x,z,f)=>stairHeight(x,z,f,levelCount),stairTransition:(x,z,f)=>stairTransition(x,z,f,levelCount),
 allowed:(x,z,f)=>indoorAllowed(x,z,obstacles[f]),spawn:roomPoint(ROOMS.find(r=>r.id==='meeting')||ROOMS[0],0,3.5)};
}
