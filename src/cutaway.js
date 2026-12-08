import * as T from './game/three.module.js';
import {createInteriorKit,batchInteriorFloor,themeFor} from './interior-kit.js';
import {roomsFor,buildingFor,floorLabel} from './company-data.js';
export const CUTAWAY_GAP=7.2;
const BAY_X=[-27,9,-18,18,-9,27]; // paired left/right slots, three rooms on each wing
// Preserve left/right order: each wing unfolds its depth into a readable front elevation.
export function cutawayBounds(levels){return {x:33,y:levels*CUTAWAY_GAP+5,z:6}}
export function createCutaway(scene,buildingId,selectedZones={}){
 const building=buildingFor(buildingId),theme=themeFor(buildingId),root=new T.Group();root.name='sia-front-cutaway';root.visible=false;scene.add(root);
 const floors=[],rooms=[],mats=new Map(),cube=new T.BoxGeometry(1,1,1),kit=createInteriorKit({buildingId,obstacles:building.levels.map(()=>[])});
 const material=color=>{if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.8}));return mats.get(color)};
 function box(g,color,x,y,z,w,h,d){const m=new T.Mesh(cube,material(color));m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m}
 function sign(g,text,x,y,z,w,h){const cv=document.createElement('canvas');cv.width=512;cv.height=96;const c=cv.getContext('2d');c.fillStyle='#f9faf1';c.fillRect(0,0,512,96);c.fillStyle='#28594d';c.font='700 43px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(text,256,48,484);const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,toneMapped:false}));m.position.set(x,y,z);g.add(m);return m}
 for(let f=0;f<building.levels.length;f++){
  const floor=new T.Group();floor.name='cutaway-floor-'+f;floor.position.y=f*CUTAWAY_GAP;floor.userData.floor=f;root.add(floor);floors.push(floor);
  box(floor,'#e9e7dc',0,-.2,0,64,.4,10);box(floor,theme.wood,0,.025,0,63.5,.05,9.6);
  for(let x=-31;x<=31;x+=2)box(floor,'#d3c6b3',x,.06,0,.025,.012,9.6);
  box(floor,'#f4f2e8',0,3.45,-4.8,64,6.9,.25);
  for(const x of [-31.8,-22.5,-13.5,-4.5,4.5,13.5,22.5,31.8]){const wall=box(floor,'#f8f6ed',x,3.45,0,.22,6.9,9.6);wall.userData.partition=true}
  box(floor,'#faf8ee',0,.16,4.9,64,.5,.35);box(floor,'#bda782',0,-.13,5.1,64,.12,.1);
  sign(floor,floorLabel(buildingId,f),-32.2,1.1,5.3,2.3,.9);
  const occupied=roomsFor(buildingId).filter(r=>r.floor===f&&r.zone===(selectedZones[f]??0));
  for(let slot=0;slot<6;slot++){
   const source=occupied.find(r=>r.slot===slot),r=source||{id:'shared-'+f+'-'+slot,name:'공용 사무실',color:theme.accent,vacant:true};
   const x=BAY_X[slot],g=new T.Group();g.position.set(x,0,0);g.name='cutaway-room-'+r.id;g.userData.roomSlot=slot;g.userData.roomId=source?.id;floor.add(g);rooms.push({...r,floor:f,x});
   box(g,slot%2?'#e5ece6':'#ede7dc',0,.065,0,8.3,.03,8.6);
   // Open front, real furniture, and a window on the back wall.
   box(g,'#aac9cb',0,4.1,-4.6,5.5,2.4,.06);for(const xx of [-2.8,0,2.8])box(g,'#faf9f1',xx,4.1,-4.5,.09,2.55,.1);box(g,'#faf9f1',0,4.1,-4.48,5.7,.09,.1);
   const furniture=new T.Group();furniture.scale.setScalar(.85);g.add(furniture);
   if(r.id==='meeting'||r.id==='council'){kit.desk(furniture,0,-.4,5,2.8,f);for(const xx of [-1.5,1.5]){kit.chair(furniture,xx,2,Math.PI);kit.chair(furniture,xx,-2.8,0)}}else{kit.desk(furniture,-.6,-1.4,4.8,2,f);kit.chair(furniture,-.6,.9,Math.PI);kit.monitor(furniture,-.6,-1.7);kit.shelf(furniture,3,-3.9,f,r.color)}
   kit.plant(furniture,-3.7,2.8,true);if(['haida','personal'].includes(r.id))kit.sofa(furniture,2.5,2.7);
   const plaque=sign(g,r.name,0,.65,5.15,8,.85);plaque.userData.roomId=source?.id;
   g.traverse(o=>{if(o.isMesh){o.userData.cutawayFloor=f;if(source)o.userData.cutawayRoom=source.id}});
  }
  // A visible switchback stair connects adjacent storeys in the central bay.
  const stairs=new T.Group();stairs.name='cutaway-central-stairs';floor.add(stairs);
  if(f<building.levels.length-1){for(let i=0;i<18;i++){const x=-3.5+(i+.5)*7/18,y=(i+1)*CUTAWAY_GAP/18;box(stairs,'#d4c2a4',x,y-.13,0,7/18+.02,.26,3.3);for(const z of [-1.7,1.7])if(i%3===0)box(stairs,theme.accent,x,y+.46,z,.045,.92,.045)}for(const z of [-1.7,1.7]){const rail=box(stairs,theme.accent,0,CUTAWAY_GAP/2+.95,z,Math.hypot(7,CUTAWAY_GAP),.07,.07);rail.rotation.z=Math.atan2(CUTAWAY_GAP,7)}}
  sign(stairs,'중앙 계단',0,.65,5.2,6,.85);floor.traverse(o=>{if(o.isMesh)o.userData.cutawayFloor=f});
 }
 const top=building.levels.length*CUTAWAY_GAP;
 box(root,'#f5f3e9',0,top-.2,0,65,.4,10.2);
 for(const side of [-1,1]){const roof=box(root,'#355749',side*16.4,top+2.25,0,33.4,.35,11.2);roof.rotation.z=-side*Math.atan2(4.5,32.8)}
 sign(root,'SIA COMPANY',0,top+1.1,5.7,15,1.5);
 floors.forEach(batchInteriorFloor);
 function draw2D(c,viewport,zoom=1){
  const {left,right,top:screenTop,bottom}=viewport,scale=Math.min((right-left)/80,(bottom-screenTop)/(top+8))*zoom,cx=(left+right)/2+16,base=(screenTop+bottom)/2+(top+5)*scale/2;
  c.save();c.translate(cx,base);c.scale(scale,-scale);
  c.fillStyle='#355749';c.beginPath();c.moveTo(-33,top);c.lineTo(0,top+5);c.lineTo(33,top);c.closePath();c.fill();
  for(let f=0;f<building.levels.length;f++){
   const y=f*CUTAWAY_GAP;c.fillStyle=f%2?'#f0eee3':'#e9eddf';c.fillRect(-32,y,64,CUTAWAY_GAP);c.fillStyle='#fdfbf0';c.fillRect(-32,y,64,.42);c.fillStyle='#b5a38a';c.fillRect(-32,y+.42,64,.10);
   for(const r of rooms.filter(r=>r.floor===f)){
    const x=r.x;c.fillStyle='#b8d3d0';c.fillRect(x-2.9,y+3.2,5.8,2.4);c.strokeStyle='#faf9ef';c.lineWidth=.1;c.strokeRect(x-2.9,y+3.2,5.8,2.4);c.beginPath();c.moveTo(x,y+3.2);c.lineTo(x,y+5.6);c.stroke();
    c.fillStyle='#b9956d';c.fillRect(x-2.4,y+1.7,4.8,.4);c.fillRect(x-2.2,y+.5,.16,1.3);c.fillRect(x+2,y+.5,.16,1.3);c.fillStyle='#33555a';c.fillRect(x-.8,y+2.1,1.5,1);c.fillStyle='#789892';c.fillRect(x-.9,y+.6,1.4,1.1);c.fillStyle='#849e77';c.beginPath();c.arc(x-3.3,y+1.8,.65,0,Math.PI*2);c.fill();c.fillStyle='#c6b190';c.fillRect(x-3.6,y+.6,.6,.6);
    c.save();c.translate(x,y+6.3);c.scale(1,-1);c.fillStyle='#35594c';c.textAlign='center';c.font='700 1px sans-serif';c.fillText(r.name,0,0,7.9);c.restore();
   }
   c.fillStyle='#faf8ef';for(const x of [-32,-22.5,-13.5,-4.5,4.5,13.5,22.5,32])c.fillRect(x-.13,y,.26,CUTAWAY_GAP);
   if(f<building.levels.length-1){c.strokeStyle='#748c78';c.lineWidth=.10;for(let i=0;i<18;i++){const sx=-3.5+i*7/18,sy=y+i*CUTAWAY_GAP/18;c.fillStyle='#c5b193';c.fillRect(sx,sy,.43,.3)}c.beginPath();c.moveTo(-3.5,y+1);c.lineTo(3.5,y+CUTAWAY_GAP+1);c.stroke()}
  }
  c.fillStyle='#faf8ee';c.fillRect(-32,top-.35,64,.35);c.restore();return {scale,cx,base};
 }
 function dispose(){const gs=new Set(),ms=new Set(),ts=new Set();root.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)gs.add(o.geometry);if(o.material)for(const m of(Array.isArray(o.material)?o.material:[o.material])){ms.add(m);if(m.map)ts.add(m.map)}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());ts.forEach(t=>t.dispose());kit.dispose();root.removeFromParent()}
 return {root,floors,rooms,draw2D,dispose,bounds:cutawayBounds(building.levels.length)};
}
