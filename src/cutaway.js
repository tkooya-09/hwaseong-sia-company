import {floorStyle,roomUse} from './building-design.js';
import * as T from './game/three.module.js';
import {createInteriorKit,batchInteriorFloor,themeFor} from './interior-kit.js';
import {roomsFor,buildingFor,floorLabel} from './company-data.js';
export const CUTAWAY_GAP=7.2;
const BAY_X=[-27,9,-18,18,-9,27]; // paired left/right slots, three rooms on each wing
// Preserve left/right order: each wing unfolds its depth into a readable front elevation.
export function cutawayBounds(levels){return {x:33,y:levels*CUTAWAY_GAP+5,z:6}}
export function createCutaway(scene,buildingId,selectedZones={}){
 const building=buildingFor(buildingId),theme=themeFor(buildingId),root=new T.Group();root.name='sia-front-cutaway';root.visible=false;scene.add(root);
 const floors=[],rooms=[],mats=new Map(),cube=new T.BoxGeometry(1,1,1),kits=[];
 const material=color=>{if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.8}));return mats.get(color)};
 function box(g,color,x,y,z,w,h,d){const m=new T.Mesh(cube,material(color));m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m}
 function sign(g,text,x,y,z,w,h){const cv=document.createElement('canvas');cv.width=512;cv.height=96;const c=cv.getContext('2d');c.fillStyle='#f9faf1';c.fillRect(0,0,512,96);c.fillStyle='#28594d';c.font='700 43px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(text,256,48,484);const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,toneMapped:false}));m.position.set(x,y,z);g.add(m);return m}
 for(let f=0;f<building.levels.length;f++){
  const style=floorStyle(f),kit=createInteriorKit({buildingId,obstacles:building.levels.map(()=>[]),palette:style});kits.push(kit);
  const floor=new T.Group();floor.name='cutaway-floor-'+f;floor.position.y=f*CUTAWAY_GAP;floor.userData.floor=f;floor.userData.assetId=buildingId+':floor:'+f;floor.userData.style=style.name;root.add(floor);floors.push(floor);
  box(floor,'#e9e7dc',0,-.2,0,64,.4,10);box(floor,style.floor,0,.025,0,63.5,.05,9.6);
  for(let x=-31;x<=31;x+=2)box(floor,'#d3c6b3',x,.06,0,.025,.012,9.6);
  box(floor,style.wall,0,3.45,-4.8,64,6.9,.25);
  // Architectural details stay behind the open viewing plane.
  box(floor,style.accent,0,6.66,-4.57,63.3,.18,.12);
  box(floor,style.accent,0,1.2,-4.56,63.3,.055,.14);
  for(const x of [-31.8,-22.5,-13.5,-4.5,4.5,13.5,22.5,31.8]){const wall=box(floor,'#f8f6ed',x,3.45,0,.22,6.9,9.6);wall.userData.partition=true}
  box(floor,'#faf8ee',0,.16,4.9,64,.5,.35);box(floor,style.accent,0,-.13,5.1,64,.16,.1);
  sign(floor,floorLabel(buildingId,f),-32.2,1.1,5.3,2.3,.9);
  const occupied=roomsFor(buildingId).filter(r=>r.floor===f&&r.zone===(selectedZones[f]??0));
  for(let slot=0;slot<6;slot++){
   const source=occupied.find(r=>r.slot===slot),r=source||{id:'shared-'+f+'-'+slot,name:'공용 사무실',color:theme.accent,vacant:true};
   const x=BAY_X[slot],g=new T.Group();g.position.set(x,0,0);g.name='cutaway-room-'+r.id;g.userData.roomSlot=slot;g.userData.roomId=source?.id;g.userData.assetId=buildingId+':room:'+r.id;g.userData.roomUse=roomUse(r);floor.add(g);rooms.push({...r,floor:f,x});
   box(g,style.floor,0,.065,0,8.3,.03,8.6);
   // Wainscot, window reveal and recessed light strip frame each open-front office.
   box(g,style.accent,0,1,-4.6,8.5,1.8,.08);
   box(g,'#faf8ef',0,4.2,-4.48,6.6,3.3,.13);
   box(g,'#b0d0d5',0,4.2,-4.37,6.25,2.95,.07);
   for(const xx of [-3.15,0,3.15])box(g,theme.metal,xx,4.2,-4.27,.075,3,.09);
   box(g,theme.wood,0,2.65,-4.12,6.7,.13,.5);
   for(let slat=0;slat<4;slat++)box(g,'#ede9dc',0,5.53-slat*.12,-4.15,6.35,.055,.22);
   box(g,'#fff3d3',0,6.4,-1.1,5.2,.055,.3);
   const furniture=new T.Group();furniture.scale.setScalar(.85);g.add(furniture);
   const use=roomUse(r);
   kit.rug(furniture,0,.3,7.5,5.8);
   if(use==='meeting'){
    kit.desk(furniture,0,-.4,5,2.8,f);
    for(const xx of [-1.5,1.5]){kit.chair(furniture,xx,2,Math.PI);kit.chair(furniture,xx,-2.8,0)}
    kit.cabinet(furniture,3.6,-3.9);
   }else if(use==='technology'){
    for(const xx of [-2.8,0,2.8])kit.rack(furniture,xx,-3.7,r.id==='control');
    kit.desk(furniture,-.6,.2,4.8,2,f);kit.monitor(furniture,-.6,-.1);kit.chair(furniture,-.6,2.5,Math.PI);
   }else if(use==='collaboration'){
    kit.sofa(furniture,-1.9,-2.6);kit.desk(furniture,.2,.5,3,1.8,f);kit.chair(furniture,2.8,.7,-Math.PI/2);
    kit.locker(furniture,2.7,-3.9,f,style.accent);
   }else{
    kit.desk(furniture,-.7,-.1,4.8,2,f);kit.chair(furniture,-.7,2.3,Math.PI);kit.monitor(furniture,-.7,-.4);
    const storage=kit.locker(furniture,2.6,-3.9,f,style.accent);storage.scale.setScalar(.92);
    if(use==='studio'){
     box(g,'#fafbf3',-2.5,3.9,-3.95,2.1,1.8,.12);
     for(let i=0;i<4;i++)box(g,['#cba56e','#78a798','#9b8ab9','#cf9b8b'][i],-3.1+(i%2)*.8,3.55+Math.floor(i/2)*.7,-3.86,.5,.4,.03);
    }
   }
   kit.plant(furniture,-3.6,3.1,true);
   const plaque=sign(g,r.name,0,.65,5.15,8,.85);plaque.userData.roomId=source?.id;
   g.traverse(o=>{if(o.isMesh){o.userData.cutawayFloor=f;if(source)o.userData.cutawayRoom=source.id}});
  }
  // A visible switchback stair connects adjacent storeys in the central bay.
  const stairs=new T.Group();stairs.name='cutaway-central-stairs';floor.add(stairs);
  if(f<building.levels.length-1){for(let i=0;i<18;i++){const x=-3.5+(i+.5)*7/18,y=(i+1)*CUTAWAY_GAP/18;box(stairs,'#d7c5aa',x,y-.13,0,7/18+.02,.26,3.3);for(const z of [-1.7,1.7])if(i%3===0)box(stairs,theme.accent,x,y+.46,z,.045,.92,.045)}for(const z of [-1.7,1.7]){const rail=box(stairs,theme.accent,0,CUTAWAY_GAP/2+.95,z,Math.hypot(7,CUTAWAY_GAP),.07,.07);rail.rotation.z=Math.atan2(CUTAWAY_GAP,7)}}
  box(stairs,style.accent,0,5.9,-4.42,7,.8,.09);sign(stairs,floorLabel(buildingId,f)+' · '+style.name,0,5.9,-4.34,6.5,.55);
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
   const y=f*CUTAWAY_GAP,style=floorStyle(f);c.fillStyle=style.wall;c.fillRect(-32,y,64,CUTAWAY_GAP);c.fillStyle='#fdfbf0';c.fillRect(-32,y,64,.42);c.fillStyle=style.accent;c.fillRect(-32,y+.42,64,.15);
   for(const r of rooms.filter(r=>r.floor===f)){
    const x=r.x;c.fillStyle=style.accent;c.fillRect(x-4.25,y+.55,8.5,1.1);c.fillStyle='#b8d3d0';c.fillRect(x-2.9,y+3.2,5.8,2.4);c.strokeStyle='#faf9ef';c.lineWidth=.1;c.strokeRect(x-2.9,y+3.2,5.8,2.4);c.beginPath();c.moveTo(x,y+3.2);c.lineTo(x,y+5.6);c.stroke();
    c.fillStyle='#b9956d';c.fillRect(x-2.4,y+1.7,4.8,.4);c.fillRect(x-2.2,y+.5,.16,1.3);c.fillRect(x+2,y+.5,.16,1.3);c.fillStyle='#33555a';c.fillRect(x-.8,y+2.1,1.5,1);c.fillStyle='#789892';c.fillRect(x-.9,y+.6,1.4,1.1);c.fillStyle='#849e77';c.beginPath();c.arc(x-3.3,y+1.8,.65,0,Math.PI*2);c.fill();c.fillStyle='#c6b190';c.fillRect(x-3.6,y+.6,.6,.6);
    // Modular six-door lockers and differentiated room silhouettes in fallback too.
    if(!['meeting','technology'].includes(roomUse(r))){
     c.fillStyle='#eceee7';c.fillRect(x+1.9,y+.65,2.05,3.5);
     for(let col=0;col<3;col++)for(let row=0;row<2;row++){
      c.fillStyle=style.accent;c.fillRect(x+1.96+col*.66,y+.73+row*1.65,.60,1.55);
      c.fillStyle='#ecebdc';c.fillRect(x+2.06+col*.66,y+1.9+row*1.65,.2,.13);
      c.fillStyle='#334d4c';c.fillRect(x+2.4+col*.66,y+1.2+row*1.65,.045,.25);
     }
    }
    if(roomUse(r)==='technology'){for(let i=0;i<3;i++){c.fillStyle='#344e5a';c.fillRect(x-2.8+i*1.9,y+.65,1.5,3.8);for(let n=0;n<5;n++){c.fillStyle='#82bdbe';c.fillRect(x-2.6+i*1.9,y+1+n*.6,1.1,.25)}}}
    if(roomUse(r)==='collaboration'){c.fillStyle=style.fabric;c.fillRect(x-2.4,y+.7,3.4,1.5);c.fillStyle='#dce3d7';c.fillRect(x-2.2,y+1.7,3,.35)}
    c.save();c.translate(x,y+6.05);c.scale(1,-1);c.fillStyle='#35594c';c.textAlign='center';c.font='700 .86px sans-serif';c.fillText(r.name,0,0,7.9);c.restore();
   }
   c.fillStyle='#faf8ef';for(const x of [-32,-22.5,-13.5,-4.5,4.5,13.5,22.5,32])c.fillRect(x-.13,y,.26,CUTAWAY_GAP);
   if(f<building.levels.length-1){c.strokeStyle='#748c78';c.lineWidth=.10;for(let i=0;i<18;i++){const sx=-3.5+i*7/18,sy=y+i*CUTAWAY_GAP/18;c.fillStyle='#c5b193';c.fillRect(sx,sy,.43,.3)}c.beginPath();c.moveTo(-3.5,y+1);c.lineTo(3.5,y+CUTAWAY_GAP+1);c.stroke()}
  }
  c.fillStyle='#faf8ee';c.fillRect(-32,top-.35,64,.35);c.restore();return {scale,cx,base};
 }
 function dispose(){const gs=new Set(),ms=new Set(),ts=new Set();root.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)gs.add(o.geometry);if(o.material)for(const m of(Array.isArray(o.material)?o.material:[o.material])){ms.add(m);if(m.map)ts.add(m.map)}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());ts.forEach(t=>t.dispose());kits.forEach(kit=>kit.dispose());root.removeFromParent()}
 return {root,floors,rooms,draw2D,dispose,bounds:cutawayBounds(building.levels.length)};
}
