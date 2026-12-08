import {createInteriorKit,batchInteriorFloor} from './interior-kit.js';
import * as T from './game/three.module.js';
import {roomsFor,buildingFor,floorLabel,zonesFor,documentId} from './company-data.js';
export const FLOOR_GAP=14;
import {indoorAllowed} from './indoor-navigation.js';
export function createInterior(scene,buildingId='gibae',selectedZones={}){
 const definition=buildingFor(buildingId),levelCount=definition.levels.length;
 const ROOMS=roomsFor(buildingId).filter(r=>r.zone===(selectedZones[r.floor]??0));
 const root=new T.Group();root.name='sia-dollhouse';scene.add(root);const floors=[],obstacles=Array.from({length:levelCount},()=>[]),targets=[],roomDoors=[],mats=new Map(),geos=[],textures=[];
 const cube=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(1,1,1,12);let building=buildingId;
 const material=c=>{if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.75}));return mats.get(c)};
 function box(p,c,x,y,z,w,h,d,solid=false,floor=0){const m=new T.Mesh(cube,material(c));m.position.set(x,y,z);m.scale.set(w,h,d);p.add(m);if(solid)obstacles[floor].push({x,z,w,d});return m}
 function round(p,c,x,y,z,r,h){const m=new T.Mesh(cyl,material(c));m.position.set(x,y,z);m.scale.set(r,h,r);p.add(m);return m}
 function sign(p,text,x,y,z,w=8,h=1.2,color='#325b5b'){const cv=document.createElement('canvas');cv.width=1024;cv.height=192;const c=cv.getContext('2d');c.fillStyle='#173e43';c.fillRect(0,0,1024,192);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font='800 88px "Malgun Gothic",sans-serif';c.fillText(text,512,96,970);const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;textures.push(tex);const g=new T.PlaneGeometry(w,h);geos.push(g);const m=new T.Mesh(g,new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,toneMapped:false}));m.position.set(x,y,z);p.add(m);return m}
 const kit=createInteriorKit({buildingId,obstacles}),theme=kit.theme;
 const {desk,chair,monitor,shelf,plant}=kit;root.userData.interiorTheme=theme.name;
 function documentProp(p,r,index,x,z,y,approach){const g=new T.Group();g.name='collectible-document';g.position.set(x,y,z);g.userData.document={room:r.id,index};p.add(g);box(g,r.color,0,0,0,1,.13,.75);box(g,'#fffdf1',0,.09,.03,.86,.025,.6);for(let i=0;i<3;i++)box(g,'#a6b4b0',-.04,.108,-.16+i*.14,.58,.008,.022);const ring=new T.Mesh(new T.TorusGeometry(.72,.025,6,28),new T.MeshBasicMaterial({color:'#ffdc80',transparent:true,opacity:.7}));ring.rotation.x=-Math.PI/2;ring.position.y=.15;g.add(ring);targets.push({room:r.id,floor:r.floor,zone:r.zone,index,mesh:g,x,z,approach,...{y}})}
 for(let f=0;f<levelCount;f++){
  const g=new T.Group();g.position.y=f*FLOOR_GAP;g.name='floor-'+f;g.userData.floor=f;root.add(g);floors.push(g);
  box(g,'#c4c8c4',0,-.22,1,49,.45,28);box(g,theme.floor,0,.02,1,48,.06,27);
  // Tile seams, a rear wall and side walls create a dollhouse without blocking the view.
  for(let x=-24;x<=24;x+=3)box(g,'#d5dad4',x,.055,1,.022,.015,27);for(let z=-12;z<=14;z+=3)box(g,'#d5dad4',0,.055,z,48,.015,.022);
  box(g,theme.wall,0,.55,-13,48,1.1,.22,true,f);box(g,theme.wall,0,4.98,-13,48,.4,.25);for(const x of [-24,-12,0,12,24])box(g,theme.wall,x,2.8,-13,.3,4.6,.35);box(g,'#d6dfd7',-24,2.55,1,.22,5.1,28,true,f);box(g,'#d6dfd7',24,2.55,1,.22,5.1,28,true,f);box(g,'#e4e7df',0,2.55,-3,.25,5.1,20,true,f);
  box(g,theme.rug,0,.07,10.5,48,.035,6);box(g,theme.accent,0,.08,13,48,.02,.12);for(const x of [-18,-6,6,18])kit.plant(g,x,13.1,true);
  for(const r of ROOMS.filter(r=>r.floor===f)){
   const cx=r.side?12:-12;
   // The corridor partition has a genuine 4-unit doorway at each room centre.
   for(const s of [-1,1])box(g,r.color,cx+s*7,.6,7,10,1.2,.18,true,f);
   for(const side of [-1,1])kit.glassPartition(g,cx+side*7,7,9.8);
   kit.door(g,cx,7,r.id);sign(g,r.name,cx,5.9,7.2,13,2.2,theme.accent);
   for(const side of [-1,1])kit.window(g,cx+side*6,-12.85,10.5);
   kit.rug(g,cx,-3.2,19,15.5);
   roomDoors.push({room:r.id,floor:f,zone:r.zone,x:cx,z:7.7,target:{x:cx,z:3.5}});
   kit.ceilingLight(g,cx-5,-3);kit.ceilingLight(g,cx+5,-3);
   box(g,theme.wood,cx,5.1,-12.7,23,.2,.35);box(g,theme.accent,cx,5.15,7,23,.12,.2);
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
    desk(g,cx+5,-6,4.2,2,f);chair(g,cx+5,-8,0);monitor(g,cx+5,-6.2);shelf(g,cx-9.5,-9,f,r.color);shelf(g,cx+9.5,2,f,r.color);plant(g,cx-9,3);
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
  // The central lift serves every floor, with an open corridor approach.
  box(g,'#829994',0,.09,11,3.7,.12,3.2);sign(g,'↕  '+floorLabel(buildingId,f),0,1.5,12.3,3,1);for(const x of [-1.8,1.8])box(g,'#b3c5ba',x,1.2,11,.12,2.4,3.2);
  sign(g,definition.short+' · '+floorLabel(buildingId,f),0,6.5,-13,15,1.2,'#315e58');
  if(zonesFor(buildingId,f).length>1){for(const side of [-1,1]){const gate=box(g,'#639990',side*21.8,.12,11.2,2.1,.12,3.2);gate.userData.zoneStep=side;sign(g,side<0?'이전 구역':'다음 구역',side*20.8,2.2,12.3,4.6,.8)}}
 }
 floors.forEach(batchInteriorFloor);
 function setFloor(index,all=false){floors.forEach((g,i)=>{g.visible=all||i===index;g.position.y=all?i*FLOOR_GAP:0;g.traverse(o=>{if(o.userData.ceiling||o.userData.overviewHide)o.visible=!all})});root.position.set(0,0,0)}
 function setBuilding(id,found=[]){building=id;for(const t of targets){t.id=documentId(id,t.room,t.index);t.mesh.visible=!found.includes(t.id);t.mesh.userData.documentId=t.id;t.mesh.traverse(o=>o.userData.documentId=t.id)}}
 function animate(t,player={x:0,z:11},floor=0,dt=.016,overview=false){kit.animate(player,floor,dt,overview);for(const item of targets)if(item.mesh.visible){item.mesh.children.at(-1).rotation.z=t*.7;item.mesh.children.at(-1).material.opacity=.45+Math.sin(t*2)*.18}}
 function dispose(){const gs=new Set(),ms=new Set(),ts=new Set();root.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)gs.add(o.geometry);if(o.material)for(const m of(Array.isArray(o.material)?o.material:[o.material])){ms.add(m);if(m.map)ts.add(m.map)}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());ts.forEach(t=>t.dispose());kit.dispose();root.removeFromParent()}
 return {theme,drawFloor2D:kit.draw2D,root,floors,obstacles,targets,roomDoors,setFloor,setBuilding,animate,dispose,allowed:(x,z,f)=>indoorAllowed(x,z,obstacles[f]),spawn:{x:-12,z:3.5}};
}
