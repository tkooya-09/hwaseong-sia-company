import {floorStyle} from './building-design.js';
import {createInteriorKit,batchInteriorFloor,themeFor} from './interior-kit.js';
import * as T from './game/three.module.js';
import {roomsFor,buildingFor,floorLabel,zonesFor,documentId} from './company-data.js';
export const FLOOR_GAP=14;
import {indoorAllowed} from './indoor-navigation.js';
import {layoutFor,ROOM_SCALE,ROOMS_PER_ZONE,roomPose,roomPoint,roomLocal,roomObstacle,stairHeight,stairTransition,STAIR_RISE,STAIR_X,CORRIDOR_SPAWN} from './interior-layout.js';
export function createInterior(scene,buildingId='gibae',selectedZones={}){
 const definition=buildingFor(buildingId),levelCount=definition.levels.length,layout=layoutFor(buildingId);
 const ROOMS=roomsFor(buildingId).filter(r=>r.zone===(selectedZones[r.floor]??0));
 const root=new T.Group();root.name='sia-dollhouse';scene.add(root);const floors=[],obstacles=Array.from({length:levelCount},()=>[]),targets=[],roomDoors=[],mats=new Map(),geos=[],textures=[];
 obstacles.forEach(o=>o.bounds=layout.bounds);
 let currentObstacles=obstacles;const roomKits=[],stairTargets=[],officeSlots=[];
 const cube=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(1,1,1,12);let building=buildingId;
 const material=c=>{if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.75}));return mats.get(c)};
 function box(p,c,x,y,z,w,h,d,solid=false,floor=0){const m=new T.Mesh(cube,material(c));m.position.set(x,y,z);m.scale.set(w,h,d);p.add(m);if(solid)currentObstacles[floor].push({x,z,w,d});return m}
 function round(p,c,x,y,z,r,h){const m=new T.Mesh(cyl,material(c));m.position.set(x,y,z);m.scale.set(r,h,r);p.add(m);return m}
 function sign(p,text,x,y,z,w=8,h=1.2,color='#325b5b'){const cv=document.createElement('canvas');cv.width=768;cv.height=144;const c=cv.getContext('2d');c.fillStyle='#173e43';c.fillRect(0,0,768,144);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font='800 66px "Malgun Gothic",sans-serif';c.fillText(text,384,72,730);const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;textures.push(tex);const g=new T.PlaneGeometry(w,h);geos.push(g);const m=new T.Mesh(g,new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,toneMapped:false}));m.position.set(x,y,z);p.add(m);return m}
 const CEIL=5.25; // first-person ceiling height (world units)
 // Procedural surface finishes: one small canvas per finish, repeated by surface size.
 const patterns={};
 function pattern(kind){if(patterns[kind])return patterns[kind];const S=256,cv=document.createElement('canvas');cv.width=cv.height=S;const c=cv.getContext('2d');let seed=kind.length*977+13;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  if(kind==='terrazzo'){c.fillStyle='#e7e6df';c.fillRect(0,0,S,S);for(let i=0;i<1400;i++){c.fillStyle=['#d2cdc3','#bfb9ae','#f6f4ee','#aeb8b0','#dbd1c1'][i%5];c.beginPath();c.arc(rnd()*S,rnd()*S,.5+rnd()*1.7,0,7);c.fill()}c.strokeStyle='#cbcac1';c.lineWidth=2.5;c.strokeRect(0,0,S,S);c.beginPath();c.moveTo(S/2,0);c.lineTo(S/2,S);c.moveTo(0,S/2);c.lineTo(S,S/2);c.stroke()}
  else if(kind==='carpet'){c.fillStyle='#dfe5e2';c.fillRect(0,0,S,S);for(let t=0;t<4;t++){const ox=(t%2)*S/2,oy=(t>>1)*S/2,h=(t===0||t===3);c.fillStyle=h?'#dae1de':'#e3e8e5';c.fillRect(ox,oy,S/2,S/2);c.strokeStyle='#cdd6d2';c.lineWidth=1;for(let k=4;k<S/2;k+=6){c.beginPath();if(h){c.moveTo(ox,oy+k);c.lineTo(ox+S/2,oy+k)}else{c.moveTo(ox+k,oy);c.lineTo(ox+k,oy+S/2)}c.stroke()}c.strokeStyle='#c6d0cb';c.lineWidth=1.5;c.strokeRect(ox+.5,oy+.5,S/2-1,S/2-1)}for(let i=0;i<2200;i++){c.fillStyle=rnd()<.5?'#ffffff30':'#8a9c9420';c.fillRect(rnd()*S,rnd()*S,1.3,1.3)}}
  else{c.fillStyle='#f4f4ef';c.fillRect(0,0,S,S);for(let i=0;i<1800;i++){c.fillStyle='#c9cbc355';c.fillRect(rnd()*S,rnd()*S,1,1)}c.strokeStyle='#e0e1da';c.lineWidth=2;for(let k=0;k<=S;k+=S/4){c.beginPath();c.moveTo(k,0);c.lineTo(k,S);c.moveTo(0,k);c.lineTo(S,k);c.stroke()}}
  const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return patterns[kind]=t}
 function finish(kind,rx,ry,opts={}){const t=pattern(kind).clone();t.repeat.set(rx,ry);t.needsUpdate=true;return new T.MeshStandardMaterial({color:'#ffffff',map:t,roughness:.8,...opts})}
 function surface(p,mat,x,y,z,w,h,d){const m=new T.Mesh(cube,mat);m.position.set(x,y,z);m.scale.set(w,h,d);m.receiveShadow=true;p.add(m);return m}
 // Diorama base: keeps the view from ending in empty background at the floor edge.
 const layoutBase=layoutFor(buildingId),base=surface(scene,new T.MeshStandardMaterial({color:'#aebfb0',roughness:.9}),0,-.8,0,layoutBase.halfX*2+26,.5,layoutBase.halfZ*2+26);base.userData.basePlate=true;
 function plate(p,text,x,y,z,w,h,bg,fg='#ffffff',glow=false){const cv=document.createElement('canvas');cv.width=256;cv.height=Math.max(32,Math.round(256*h/w));const c=cv.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,cv.width,cv.height);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.font='800 '+Math.round(cv.height*.52)+'px "Malgun Gothic",sans-serif';c.fillText(text,128,cv.height/2+2,236);const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;const g=new T.PlaneGeometry(w,h);const m=new T.Mesh(g,new T.MeshBasicMaterial({map:tex,toneMapped:!glow}));m.position.set(x,y,z);p.add(m);return m}
 const theme=themeFor(buildingId);root.userData.interiorTheme=theme.name;root.userData.roomsPerZone=ROOMS_PER_ZONE;root.userData.floorBounds={x:layout.halfX,z:layout.halfZ};
 function documentProp(p,r,index,x,z,y,approach){const g=new T.Group();g.name='collectible-document';g.position.set(x,y,z);g.userData.document={room:r.id,index};p.add(g);box(g,r.color,0,0,0,1,.13,.75);box(g,'#fffdf1',0,.09,.03,.86,.025,.6);for(let i=0;i<3;i++)box(g,'#a6b4b0',-.04,.108,-.16+i*.14,.58,.008,.022);const ring=new T.Mesh(new T.TorusGeometry(.72,.025,6,28),new T.MeshBasicMaterial({color:'#ffdc80',transparent:true,opacity:.7}));ring.rotation.x=-Math.PI/2;ring.position.y=.15;g.add(ring);targets.push({room:r.id,floor:r.floor,zone:r.zone,index,mesh:g,...roomPoint(r,x,z),approach:roomPoint(r,approach.x,approach.z),y:y*ROOM_SCALE})}
 for(let f=0;f<levelCount;f++){
  const g=new T.Group();g.position.y=f*FLOOR_GAP;g.name='floor-'+f;g.userData.floor=f;root.add(g);floors.push(g);
  // The circulation slab leaves a real opening for the descending flight.
  for(const [x,z,w,d]of [[-(layout.halfX+2.4)/2,0,layout.halfX-2.4,layout.halfZ*2-1],[(layout.halfX+2.4)/2,0,layout.halfX-2.4,layout.halfZ*2-1],[0,-(layout.halfZ+4.6)/2,4.8,layout.halfZ-5.6],[0,(layout.halfZ+4.6)/2,4.8,layout.halfZ-5.6]]){
   box(g,'#c4c8c4',x,-.22,z,w,.45,d);surface(g,finish('terrazzo',w/4,d/4,{roughness:.42}),x,.02,z,w,.06,d);
  }
  for(const x of (buildingId==='cityhall'?[-4.1,4.1]:[-3.2,3.2])){box(g,theme.rug,x,.07,0,buildingId==='cityhall'?2.7:1.7,.035,layout.halfZ*2-2);for(let z=-layout.halfZ+4;z<=layout.halfZ-4;z+=3)box(g,'#d5dad4',x,.09,z,1.7,.015,.022)}
  for(const x of [-layout.halfX+.3,layout.halfX-.3])box(g,theme.accent,x,.12,0,.18,.24,layout.halfZ*2-1);
  makeStairs(g,f);
  buildShell(g);
  corridorEquipment(g,f);
  const occupied=ROOMS.filter(r=>r.floor===f);
  for(let slot=0;slot<ROOMS_PER_ZONE;slot++){
   const r=occupied.find(r=>r.slot===slot)||{id:'shared-'+f+'-'+slot,name:'공용 사무실',buildingId,floor:f,slot,side:slot%2,row:Math.floor(slot/2),color:theme.accent,group:'공용 공간',vacant:true};
   const localObstacles=Array.from({length:levelCount},()=>[]),kit=createInteriorKit({buildingId,obstacles:localObstacles,palette:floorStyle(f)});
   officeSlots.push({...r,...roomPose(r)});
   const pose=roomPose(r),roomGroup=new T.Group();roomGroup.name='office-'+r.id;roomGroup.userData.roomSlot=slot;roomGroup.userData.vacant=!!r.vacant;roomGroup.position.set(pose.x,0,pose.z);roomGroup.rotation.y=pose.yaw;roomGroup.scale.setScalar(ROOM_SCALE);g.add(roomGroup);
   currentObstacles=localObstacles;
   buildRoom(roomGroup,r,kit);
   for(const obstacle of localObstacles[f])obstacles[f].push(roomObstacle(r,obstacle));
   roomKits.push({r,kit,group:roomGroup});currentObstacles=obstacles;
  }
  sign(g,definition.short+' · '+floorLabel(buildingId,f),0,4.4,-layout.halfZ+1,11,1.1,theme.accent);
  if(zonesFor(buildingId,f).length>1){for(const side of [-1,1]){const gate=box(g,'#639990',side*2,.12,layout.gateZ,2,.12,2);gate.userData.zoneStep=side;sign(g,side<0?'← 이전 구역':'다음 구역 →',side*2.45,.95,layout.gateZ+.6,4.4,1.05).rotation.x=-.8}}
 }
 // Visible only in first person, so the top-down and cutaway views stay open.
 function fpGroup(p){const fp=new T.Group();fp.name='first-person-shell';fp.userData.fpOnly=true;fp.userData.dynamic=true;fp.visible=false;p.add(fp);return fp}
 function buildShell(g){
  const fp=fpGroup(g),hx=layout.halfX,hz=layout.halfZ,hole={x:2.4,z:5.6},cw=layout.centerX-layout.front*ROOM_SCALE,rh=layout.halfWidth*ROOM_SCALE;
  for(const [x,z,w,d]of [[-(hx+hole.x)/2,0,hx-hole.x,hz*2],[(hx+hole.x)/2,0,hx-hole.x,hz*2],[0,-(hz+hole.z)/2,hole.x*2,hz-hole.z],[0,(hz+hole.z)/2,hole.x*2,hz-hole.z]]){const m=finish('ceiling',w/2.4,d/2.4,{roughness:.95,emissive:'#efefe8',emissiveIntensity:.55});m.emissiveMap=m.map;surface(fp,m,x,CEIL+.05,z,w,.1,d)}
  const panel=new T.MeshBasicMaterial({color:'#fffaf0'});for(let z=-hz+4;z<=hz-4;z+=5.5){if(Math.abs(z)<hole.z+1)continue;surface(fp,panel,0,CEIL-.01,z,1,.02,2);for(const x of [-cw-8,cw+8])if(Math.abs(x)<hx-2)surface(fp,panel,x,CEIL-.01,z,1.2,.02,1.2)}
  for(const z of [-hz+.12,hz-.12]){box(fp,theme.wall,0,CEIL/2,z,cw*2+.5,CEIL,.24);box(fp,theme.accent,0,.12,z+(z<0?.14:-.14),cw*2+.5,.24,.04)}
  for(const sz of [-1,1])for(const sx of [-1,1]){box(fp,'#7b8b8d',sx*1.25,1.8,sz*(hz-.27),1.9,3.6,.06);const ind=plate(fp,'▲ ▼',sx*1.25,3.95,sz*(hz-.31),.55,.22,'#1b2326','#ff9b4a',true);if(sz>0)ind.rotation.y=Math.PI}
  for(const sz of [-1,1]){const ex=plate(fp,'비상구 EXIT',0,CEIL-.45,sz*(hz-.32),1.4,.42,'#14a04b','#ffffff',true);if(sz>0)ex.rotation.y=Math.PI}
  {const bw=Math.min(1.6,cw-2.4);if(bw>.7){const d=plate(fp,'층별 안내 · '+definition.short,-(cw+2.2)/2,2.3,-hz+.27,bw,.34,'#2d4d52');box(fp,'#f4f1e6',-(cw+2.2)/2,1.55,-hz+.26,bw,1.1,.02);for(let i=0;i<levelCount;i++)box(fp,i===0?theme.accent:'#9fb2ad',-(cw+2.2)/2,1.95-i*.19,-hz+.28,bw*.8,.07,.01)}}
  {const dev=new T.CylinderGeometry(.07,.07,.04,10),mat=new T.MeshStandardMaterial({color:'#f6f6f1',roughness:.6}),pts=[];for(let x=-hx+2;x<=hx-2;x+=3.2)for(let z=-hz+2;z<=hz-2;z+=3.2){if(Math.abs(x)<hole.x+.5&&Math.abs(z)<hole.z+.5)continue;pts.push([x,z])}
   const inst=new T.InstancedMesh(dev,mat,pts.length),o=new T.Object3D();pts.forEach(([x,z],i)=>{o.position.set(x,CEIL-.02,z);o.updateMatrix();inst.setMatrixAt(i,o.matrix)});fp.add(inst);
   for(let z=-hz+6;z<=hz-6;z+=7){if(Math.abs(z)<hole.z+1)continue;for(const x of [-cw+1.2,cw-1.2]){box(fp,'#dfe1dc',x,CEIL-.015,z,.6,.03,.6);for(let k=-2;k<=2;k++)box(fp,'#b9bdb8',x,CEIL-.035,z+k*.1,.5,.01,.03)}}}
  const rows=layout.rows,edges=[-hz,...rows.flatMap(z=>[z-rh,z+rh]),hz];for(let i=0;i<edges.length;i+=2){const a=edges[i],b=edges[i+1];if(b-a>.05)for(const x of [-cw,cw]){box(fp,theme.wall,x,CEIL/2,(a+b)/2,.24,CEIL,b-a);box(fp,'#5c6664',x-Math.sign(x)*.13,.07,(a+b)/2,.03,.14,b-a)}}
  for(const z of [-hz+.12,hz-.12])box(fp,'#5c6664',0,.07,z-Math.sign(z)*.14,cw*2+.4,.14,.03);
  for(const x of [-hole.x,hole.x])box(fp,theme.wall,x,CEIL+2.5,0,.12,5,hole.z*2);for(const z of [-hole.z,hole.z])box(fp,theme.wall,0,CEIL+2.5,z,hole.x*2,5,.12);surface(fp,panel,0,CEIL+5,0,hole.x*2,.05,hole.z*2);
 }
 // Everyday Korean office corridor: extinguishers at each room gap, water purifier and recycling corner, end-of-corridor plants.
 function corridorEquipment(g,f){
  const hz=layout.halfZ,cw=layout.centerX-layout.front*ROOM_SCALE,rh=layout.halfWidth*ROOM_SCALE;
  for(const z of [(layout.rows[0]+layout.rows[1])/2,(layout.rows[1]+layout.rows[2])/2])for(const side of [-1,1]){
   const x=side*(cw-.28);round(g,'#c8312b',x,.34,z,.13,.56);round(g,'#26292b',x,.68,z,.06,.12);box(g,'#f4f1e6',x-side*.01,.42,z+.135,.16,.1,.01);
   const tag=plate(g,'소화기',x-side*.02,1.35,z,.5,.2,'#c8312b');tag.rotation.y=-side*Math.PI/2;
   obstacles[f].push({x,z,w:.4,d:.4});
  }
  const px=cw-.55,pz=-hz+1.3;box(g,'#f1f2ef',px,.65,pz,.42,1.3,.42);box(g,'#3b7fb5',px-.22,1.05,pz,.02,.28,.2);round(g,'#9fd0ea',px,1.42,pz,.13,.25);
  ['#3a76b8','#e2b33c','#3b8c5a'].forEach((c,i)=>box(g,c,px-1.1-i*.52,.4,pz-.1,.46,.8,.46));
  obstacles[f].push({x:px-.8,z:pz,w:2.4,d:.7});
  for(const side of [-1,1]){const x=side*(cw-.6),z=hz-1.2;round(g,'#ece6d6',x,.3,z,.32,.6);round(g,'#5e7f4b',x,1.05,z,.38,.95);round(g,'#79a065',x,1.5,z,.28,.45);obstacles[f].push({x,z,w:.8,d:.8});}
 }
 function buildRoom(g,r,kit){
   const f=r.floor,cx=0,{desk,chair,monitor,shelf,plant}=kit,theme=kit.theme;
   const hw=layout.halfWidth,back=layout.back,front=layout.front,depth=front-back,mid=(front+back)/2;
   if(buildingId==='cityhall')box(g,theme.floor,0,.03,mid,hw*2,.06,depth);else surface(g,finish('carpet',hw/2,depth/4,{color:theme.floor,roughness:.95}),0,.03,mid,hw*2,.06,depth);
   box(g,theme.wall,0,.55,back,hw*2,1.1,.22,true,f);box(g,theme.wall,0,4.98,back,hw*2,.4,.25);
   for(const x of [-hw,0,hw])box(g,theme.wall,x,2.8,back,.3,4.6,.35);
   for(const x of [-hw,hw]){const wall=box(g,theme.wall,x,2.55,mid,.22,5.1,depth,true,f);wall.userData.dynamic=true;wall.userData.cutawayWall=true}
   for(const side of [-1,1]){box(g,r.color,side*(hw+2)/2,.6,front,hw-2,1.2,.18,true,f);kit.glassPartition(g,side*(hw+2)/2,front,hw-2.2)}
   {const fp=fpGroup(g),top=CEIL/ROOM_SCALE;for(const x of [-hw,hw])box(fp,theme.wall,x,(5.1+top)/2,mid,.22,top-5.1,depth);box(fp,theme.wall,0,(4.85+top)/2,front-.02,hw*2+.2,top-4.85,.2);box(fp,theme.wall,0,(5.18+top)/2,back,hw*2,top-5.18,.25)}
   kit.door(g,0,front,r.id);sign(g,r.name,0,5.9,front+.2,13,2.2,theme.accent);
   for(const side of [-1,1])kit.window(g,side*hw/2,back+.15,hw-1.5);
   if(buildingId!=='cityhall')kit.rug(g,0,-3.2,19,15.5);
   if(!r.vacant)roomDoors.push({room:r.id,floor:f,zone:r.zone,...roomPoint(r,0,front+.7),target:roomPoint(r,0,front-3.5)});
   kit.ceilingLight(g,-hw*.42,-3);kit.ceilingLight(g,hw*.42,-3);
   box(g,theme.wood,0,5.1,back+.3,hw*2-1,.2,.35);box(g,theme.accent,0,5.15,front,hw*2-1,.12,.2);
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
  surface(g,finish('carpet',31.5/4,25.5/4,{roughness:.95}),0,.08,-4,31.5,.02,25.5);
  surface(g,finish('terrazzo',6/4,25/4,{roughness:.45}),0,.1,-4,6,.012,25);
  kit.shelf(g,13,-15.2,f,'#77958b');kit.cabinet(g,-13,-15.2);
  kit.fileCabinet(g,-9.8,-15.5,f);kit.shelf(g,-6.8,-15.5,f,'#7c9488');
  box(g,'#334d52',3.2,3.7,-16.55,7.2,2.25,.12);
  {const rim=round(g,'#2f3a3d',-3.6,4.4,-16.6,.62,.08);rim.rotation.x=Math.PI/2;const face=round(g,'#fbfaf4',-3.6,4.4,-16.54,.54,.06);face.rotation.x=Math.PI/2;box(g,'#2f3a3d',-3.6,4.55,-16.5,.05,.32,.02);box(g,'#2f3a3d',-3.47,4.4,-16.49,.26,.04,.02)}
  box(g,'#b98a5b',-9.6,3.4,-16.55,3.6,1.8,.1);['#fff8dc','#e8f1f6','#fce3d6','#fff8dc','#e3f0de'].forEach((c,i)=>box(g,c,-10.9+i*.66,3.4+(i%2?.3:-.25),-16.48,.5,.62,.02));sign(g,meeting?'회의 · 보고':r.name+' · 업무 현황',3.2,3.8,-16.45,6.7,.8);
  if(meeting){
   kit.desk(g,0,-3,5.6,8.5,f);
   for(const z of [-6,-3,0]){kit.chair(g,-4.2,z,-Math.PI/2);kit.chair(g,4.2,z,Math.PI/2)}
   kit.chair(g,0,-8.8,0);kit.chair(g,0,2,Math.PI);
   box(g,'#456b69',0,1.78,-3,1.2,.07,6.7); // conference table cable strip
   for(const z of [-5.8,-3,-.2]){box(g,'#353e44',-1.6,1.9,z,.9,.11,.6);box(g,'#e2e9e4',1.6,1.82,z,.8,.03,.6)}
   if(!r.vacant)documentProp(g,r,0,-2.3,0,1.83,{x:-5.8,z:1.5});
  }else{
   for(const x of [-7,7])for(const z of [-11,-4,3]){
    kit.desk(g,x,z,4.8,1.8,f);kit.chair(g,x,z+1.9,Math.PI);kit.monitor(g,x,z-.25);
    box(g,'#a5bcb4',x,2.05,z-.94,4.8,.9,.075); // low acoustic screen, no aisle obstruction
    box(g,'#f0f3ed',x-1.6,1.8,z+.25,.75,.04,.55);
    box(g,'#607d78',x+1.8,1.95,z-.3,.3,.5,.45);
    round(g,['#f2efe6','#3d6e8c','#c9573f'][Math.abs(x+z)%3],x+1.15,1.86,z+.35,.11,.24);box(g,'#2b3236',x-.55,1.79,z-.45,.42,.07,.3);
    if((x+z)%2===0){round(g,'#d9cdb6',x-2,1.88,z-.5,.16,.26);round(g,'#5f8a52',x-2,2.15,z-.5,.24,.32)}
   }
   if(!r.vacant)documentProp(g,r,0,-4.85,3.2,1.83,{x:-3.1,z:3.3});
   if(['민원여권과','세정과','징수과'].includes(r.name)){
    // Short service counter along the outer wall; the entrance/central aisle stays open.
    kit.desk(g,-13,-6,1.5,5.4,f);sign(g,'민원 상담',-13,2.6,-5.9,1.4,.5);
   }
  }
  kit.locker(g,-13,1.5,f,theme.accent);kit.plant(g,13.5,6.5);
  sign(g,'개인 사물함',-13,4.65,2.15,3.7,.55);
  if(!r.vacant)documentProp(g,r,1,13,-14.55,1.5,{x:13,z:-12.9});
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
  for(const {r,kit}of roomKits){if(r.floor!==f)continue;const p=roomPose(r);c.save();c.translate(p.x,p.z);c.rotate(-p.yaw);c.scale(ROOM_SCALE,ROOM_SCALE);c.fillStyle=theme.floor;c.fillRect(-layout.halfWidth,layout.back,layout.halfWidth*2,layout.front-layout.back);c.strokeStyle=r.color;c.lineWidth=.28;c.strokeRect(-layout.halfWidth,layout.back,layout.halfWidth*2,layout.front-layout.back);kit.draw2D(c,f);c.restore()}
  for(const x of [-STAIR_X,STAIR_X]){c.fillStyle='#c0cdc0';c.fillRect(x-.95,-4.4,1.9,8.8);c.strokeStyle='#6c8775';c.lineWidth=.06;for(let i=0;i<=16;i++){c.beginPath();c.moveTo(x-.95,-4.4+i*.55);c.lineTo(x+.95,-4.4+i*.55);c.stroke()}}
  c.fillStyle='#315a4a';c.font='1px sans-serif';c.textAlign='center';c.fillText('중앙 계단',0,7);
 }
 floors.forEach(f=>batchInteriorFloor(f,{mapped:buildingId==='cityhall'}));
 function setFirstPersonDetail(on){root.traverse(o=>{if(o.userData.fpOnly)o.visible=!!on})}
 function setFloor(index,all=false){base.visible=!all;floors.forEach((g,i)=>{g.visible=all||i===index;g.position.y=all?i*FLOOR_GAP:0;g.traverse(o=>{if(o.userData.ceiling||o.userData.overviewHide)o.visible=!all})});root.position.set(0,0,0)}
 function setOverview(enabled){root.traverse(o=>{if(o.userData.ceiling||o.userData.overviewHide)o.visible=!enabled;if(o.userData.cutawayWall){o.scale.y=enabled?1.1:5.1;o.position.y=enabled?.55:2.55}})}
 function setBuilding(id,found=[]){building=id;for(const t of targets){t.id=documentId(id,t.room,t.index);t.mesh.visible=!found.includes(t.id);t.mesh.userData.documentId=t.id;t.mesh.traverse(o=>o.userData.documentId=t.id)}}
 function animate(t,player=CORRIDOR_SPAWN,floor=0,dt=.016,overview=false){for(const {r,kit}of roomKits)kit.animate(roomLocal(r,player.x,player.z),floor,dt,overview);for(const item of targets)if(item.mesh.visible){item.mesh.children.at(-1).rotation.z=t*.7;item.mesh.children.at(-1).material.opacity=.45+Math.sin(t*2)*.18}}
 function dispose(){const gs=new Set(),ms=new Set(),ts=new Set();root.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)gs.add(o.geometry);if(o.material)for(const m of(Array.isArray(o.material)?o.material:[o.material])){ms.add(m);if(m.map)ts.add(m.map)}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());ts.forEach(t=>t.dispose());roomKits.forEach(({kit})=>kit.dispose());Object.values(patterns).forEach(t=>t.dispose());base.material.dispose();base.removeFromParent();root.removeFromParent()}
 return {theme,bounds:{x:layout.halfX,z:layout.halfZ},corridorSpawn:layout.spawn,gateZ:layout.gateZ,drawFloor2D,root,floors,obstacles,targets,roomDoors,stairTargets,officeSlots,setFloor,setOverview,setFirstPersonDetail,setBuilding,animate,dispose,
 heightAt:(x,z,f)=>stairHeight(x,z,f,levelCount),stairTransition:(x,z,f)=>stairTransition(x,z,f,levelCount),
 allowed:(x,z,f)=>indoorAllowed(x,z,obstacles[f]),spawn:roomPoint(ROOMS.find(r=>r.id==='meeting')||ROOMS[0],0,layout.front-3.5)};
}
