import * as T from './game/three.module.js';
import {roundedBoxGeometry} from './game/soft-shapes.js';

export const INTERIOR_THEMES={
 cityhall:{name:'시청 · 웜 우드',wood:'#b78e63',accent:'#496d68',wall:'#e3e6df',floor:'#dedfd7',fabric:'#647f79',metal:'#536166',rug:'#bdc8bd',light:'#fff0cd'},
 'ai-center':{name:'AI센터 · 스마트 블루',wood:'#b5a78b',accent:'#4a819a',wall:'#dfe8eb',floor:'#d4e0e4',fabric:'#52788b',metal:'#435a68',rug:'#a6c4d2',light:'#e3f6ff'},
 gibae:{name:'기배동 · 그린 라운지',wood:'#c7a16f',accent:'#698052',wall:'#e7e9dc',floor:'#e4dfce',fabric:'#85936c',metal:'#63715d',rug:'#c4d0aa',light:'#fff3d7'},
 stadium:{name:'경기타운 · 스포츠 오렌지',wood:'#ba926b',accent:'#ae7250',wall:'#e8e4dc',floor:'#e0ded7',fabric:'#727b83',metal:'#53616c',rug:'#d4c3ac',light:'#fff1de'}
};
export const themeFor=id=>INTERIOR_THEMES[id]||INTERIOR_THEMES.gibae;

// Shared geometry/materials within one interior. Each rebuild owns and disposes its kit.
export function createInteriorKit({buildingId,obstacles,palette}){
 const theme={...themeFor(buildingId),...palette},materials=new Map(),textures=[],geometries=new Set(),props=[],doors=[];
 const cube=new T.BoxGeometry(1,1,1),soft=roundedBoxGeometry(.12,4),sphere=new T.SphereGeometry(1,10,7),cylinder=new T.CylinderGeometry(1,1,1,12);
 [cube,soft,sphere,cylinder].forEach(g=>geometries.add(g));
 function texture(kind){const cv=document.createElement('canvas');cv.width=cv.height=128;const c=cv.getContext('2d');c.fillStyle=kind==='wood'?'#e4c5a2':'#d6d6cf';c.fillRect(0,0,128,128);for(let i=0;i<90;i++){c.strokeStyle=kind==='wood'?(i%3?'#8e68431c':'#fff1d232'):'#ffffff22';c.lineWidth=kind==='wood'?.6:1;c.beginPath();if(kind==='wood'){const y=i*1.6;c.moveTo(0,y);c.bezierCurveTo(30,y+Math.sin(i)*2,90,y-1,128,y+1)}else{c.moveTo(i*2,0);c.lineTo(i*2,128)}c.stroke()}const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;textures.push(t);return t}
 const woodTex=texture('wood'),fabricTex=texture('fabric');
 function mat(color,kind='solid'){const key=color+kind;if(!materials.has(key)){const opts={color,roughness:kind==='metal'?.38:kind==='fabric'?.94:.68,metalness:kind==='metal'?.55:0};if(kind==='wood')opts.map=woodTex;if(kind==='fabric')opts.map=fabricTex;if(kind==='glass')Object.assign(opts,{transparent:true,opacity:.16,depthWrite:false,roughness:.18,metalness:.1,side:T.DoubleSide});if(kind==='light')Object.assign(opts,{emissive:color,emissiveIntensity:.35});materials.set(key,new T.MeshStandardMaterial(opts))}return materials.get(key)}
 function mesh(p,geo,color,x,y,z,w,h,d,kind='solid'){const m=new T.Mesh(geo,mat(color,kind));m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=kind!=='glass'&&kind!=='light';m.receiveShadow=true;p.add(m);return m}
 const box=(p,color,x,y,z,w,h,d,kind='solid')=>mesh(p,kind==='glass'?cube:soft,color,x,y,z,w,h,d,kind);
 const round=(p,color,x,y,z,r,h,kind='solid')=>mesh(p,cylinder,color,x,y,z,r,h,r,kind);
 function level(p){while(p&&!Number.isInteger(p.userData.floor))p=p.parent;return p?.userData.floor??0}
 function object(p,kind,x,z,w,d,color){const g=new T.Group();g.name='prop-'+kind;g.position.set(x,0,z);g.userData.propKind=kind;p.add(g);const f=level(p),record={kind,x,z,w,d,color:color||theme.accent,group:g,f};(props[f]??=[]).push(record);return {g,f,record}}
 function solid(f,x,z,w,d){obstacles[f].push({x,z,w,d})}
 function rug(p,x,z,w,d){const {g}=object(p,'rug',x,z,w,d,theme.rug);box(g,theme.rug,0,.09,0,w,.035,d,'fabric');for(const sign of [-1,1])box(g,theme.accent,sign*(w/2-.16),.112,0,.035,.01,d-.3)}
 function desk(p,x,z,w=5,d=2,f=level(p)){
  const {g}=object(p,'desk',x,z,w,d,theme.wood);solid(f,x,z,w,d);box(g,theme.wood,0,1.65,0,w,.18,d,'wood');box(g,'#f0ede5',0,1.52,0,w-.12,.08,d-.08);box(g,theme.metal,0,1.08,d*.32,w-.35,.75,.06,'metal');
  for(const a of [-1,1])for(const b of [-1,1]){box(g,theme.metal,a*(w/2-.18),.78,b*(d/2-.18),.08,1.5,.08,'metal');round(g,'#29373d',a*(w/2-.18),.05,b*(d/2-.18),.08,.08)}
  if(w>=4&&d<3){box(g,'#e2e4df',w/2-.65,.88,0,.9,1.35,d*.65);for(const y of [.58,1.03])box(g,theme.metal,w/2-.65,y,d*.34,.3,.035,.035,'metal');box(g,'#4c5e60',-w/2+.45,1.76,-d/2+.3,.3,.035,.12)}
 }
 function chair(p,x,z,yaw=0){const {g,f,record}=object(p,'chair',x,z,1.25,1.25,theme.fabric);g.rotation.y=yaw;record.yaw=yaw;solid(f,x,z,.9,.9);
  box(g,theme.fabric,0,.94,0,1.1,.22,1,'fabric');box(g,theme.fabric,0,1.63,-.43,1.05,1.2,.17,'fabric');box(g,theme.metal,0,1.61,-.54,.12,1.1,.07,'metal');round(g,'#b5bfc0',0,.49,0,.065,.75,'metal');
  for(const side of [-1,1]){box(g,theme.metal,side*.62,1.2,0,.1,.6,.09,'metal');box(g,'#344650',side*.62,1.46,.03,.15,.1,.7)}
  for(let i=0;i<5;i++){const a=i*Math.PI*2/5;const leg=box(g,theme.metal,Math.sin(a)*.26,.17,Math.cos(a)*.26,.07,.08,.63,'metal');leg.rotation.y=a;const wheel=round(g,'#29393e',Math.sin(a)*.53,.12,Math.cos(a)*.53,.1,.12);wheel.rotation.z=Math.PI/2}
 }
 function monitor(p,x,z){const {g}=object(p,'monitor',x,z,1.7,.8);box(g,'#263640',0,2.38,0,1.75,1.05,.12);box(g,'#79b5c6',0,2.38,.075,1.58,.88,.025,'light');box(g,'#d5eceb',-.49,2.55,.095,.32,.12,.015);for(let i=0;i<3;i++)box(g,i===1?theme.accent:'#c3e0dc',.14,2.58-i*.18,.095,.75,.045,.012);box(g,theme.metal,0,1.95,0,.11,.5,.11,'metal');box(g,theme.metal,0,1.78,.06,.72,.05,.43,'metal');box(g,'#4d6169',0,1.78,.58,1.05,.05,.35);for(let i=0;i<8;i++)box(g,'#bcc8c5',-.42+i*.12,1.812,.58,.055,.012,.2);box(g,'#a4b7b9',.82,1.78,.6,.22,.08,.32)}
 function shelf(p,x,z,f=level(p),color=theme.accent){const {g}=object(p,'shelf',x,z,3.6,1.2,theme.wood);solid(f,x,z,3.6,1.2);
  box(g,theme.wood,0,1.8,-.51,3.6,3.6,.13,'wood');for(const sx of [-1.72,1.72])box(g,theme.wood,sx,1.8,0,.16,3.6,1.15,'wood');
  for(const y of [.15,1.25,2.35,3.5])box(g,theme.wood,0,y,0,3.6,.14,1.15,'wood');for(let row=0;row<3;row++)for(let i=0;i<6;i++){const xx=-1.4+i*.49,yy=.65+row*1.1;box(g,[color,'#e3d9c0','#6f8894'][i%3],xx,yy,.12,.3,.8,.65);box(g,'#f0eee3',xx,yy+.17,.46,.18,.09,.015)}
 }
 function plant(p,x,z,tall=false){const {g,f}=object(p,tall?'tree':'plant',x,z,tall?1.7:1.1,tall?1.7:1.1);solid(f,x,z,tall?1.1:.8,tall?1.1:.8);round(g,'#eee9dc',0,.46,0,tall?.62:.48,.92);round(g,'#685c47',0,.91,0,tall?.54:.4,.03);round(g,'#7c7054',0,tall?1.9:1.3,0,.055,tall?2.3:1.1);
  for(let i=0;i<(tall?11:7);i++){const a=i*2.4,r=tall?.65:.38,y=1.2+i*(tall?.18:.12);const leaf=mesh(g,sphere,i%2?'#5f9068':'#83ab77',Math.sin(a)*r,y,Math.cos(a)*r,.22,.55,.32);leaf.rotation.z=Math.sin(a)*.65;leaf.rotation.y=a}
 }
 function window(p,x,z,w=9){const {g}=object(p,'window',x,z,w,.4);box(g,'#c5e2e8',0,2.9,-.1,w,3.4,.08,'light');box(g,'#b6d6de',0,2.9,.05,w,3.4,.06,'glass');
  for(const a of [-1,1]){box(g,theme.metal,a*w/2,2.9,.12,.09,3.55,.13,'metal');box(g,theme.metal,0,2.9+a*1.72,.12,w,.09,.13,'metal')}for(const xx of [-w/6,w/6])box(g,theme.metal,xx,2.9,.15,.06,3.4,.1,'metal');box(g,theme.wood,0,1.14,.2,w+.3,.15,.55,'wood');
  for(let j=0;j<5;j++){const slat=box(g,'#f2efe4',0,4.45-j*.16,.24,w-.15,.08,.24);slat.rotation.x=-.2}
  for(const xx of [-w*.26,w*.25]){box(g,'#94b8b0',xx,1.8,-.04,w*.14,1.1,.025);box(g,'#bad1c0',xx+.5,2.05,-.03,w*.11,1.35,.02)}
 }
 function glassPartition(p,x,z,w){const g=new T.Group();g.name='glass-partition';g.userData.overviewHide=true;p.add(g);box(g,'#b8d6db',x,2.95,z,w,3.4,.065,'glass');for(const sx of [-1,1])box(g,theme.metal,x+sx*w/2,2.9,z,.07,3.5,.1,'metal');box(g,theme.metal,x,4.66,z,w,.07,.1,'metal');box(g,'#d6e4df',x,2.2,z+.05,w,.09,.015)}
 function door(p,x,z,room){const {g,f,record}=object(p,'door',x,z,4.2,.18);g.userData.dynamic=true;g.userData.roomDoor=room;for(const sx of [-1,1])box(g,theme.metal,sx*2.05,2.4,0,.12,4.8,.18,'metal');box(g,theme.metal,0,4.8,0,4.25,.15,.2,'metal');const leaves=[];
  for(const sx of [-1,1]){const leaf=new T.Group();leaf.position.x=sx*.98;g.add(leaf);box(leaf,'#a4cdd4',0,2.35,0,1.92,4.6,.07,'glass');for(const a of [-1,1])box(leaf,theme.metal,a*.93,2.35,0,.05,4.6,.09,'metal');box(leaf,'#cedfdf',0,2.05,.045,1.9,.12,.015);box(leaf,'#4e7279',-sx*.67,2.2,.09,.06,.55,.06,'metal');leaves.push({leaf,sx})}g.traverse(o=>{o.userData.roomDoor=room;o.castShadow=false});doors.push({f,x,z,g,record,leaves,open:0});return g;
 }
 function sofa(p,x,z){const {g,f}=object(p,'sofa',x,z,3.5,1.7,theme.fabric);solid(f,x,z,3.5,1.7);box(g,theme.fabric,0,.72,0,3.5,1.1,1.7,'fabric');box(g,theme.fabric,0,1.4,-.63,3.5,1.15,.38,'fabric');for(const xx of [-1.1,0,1.1])box(g,'#c5d1c1',xx,1.3,-.32,.95,.65,.22,'fabric');for(const xx of [-1.65,1.65])box(g,theme.wood,xx,1,0,.2,.85,1.8,'wood')}
 // Modular closed storage: recessed fronts, ventilation, handles and numbered plates.
 function locker(p,x,z,f=level(p),color=theme.accent){
  const {g}=object(p,'locker',x,z,3.6,1.2,color);solid(f,x,z,3.6,1.2);
  box(g,theme.metal,0,.13,0,3.45,.26,1.05,'metal');
  box(g,'#e7e9e2',0,2.15,0,3.6,3.95,1.2);
  box(g,theme.wood,0,4.18,0,3.7,.14,1.26,'wood');
  for(let col=0;col<3;col++)for(let row=0;row<2;row++){
   const xx=(col-1)*1.16,yy=1.2+row*1.91;
   box(g,(col+row)%3===0?'#c6d1c6':color,xx,yy,.64,1.09,1.81,.09);
   box(g,theme.metal,xx+.36,yy-.05,.72,.055,.32,.06,'metal');
   box(g,'#f9f5e7',xx-.18,yy+.52,.702,.43,.23,.018);
   // Raised numeric marks remain legible at 1st-person distance without unique textures.
   for(let n=0;n<col+1;n++)box(g,theme.metal,xx-.31+n*.12,yy+.52,.717,.025,.13,.012);
   for(let v=0;v<3;v++)box(g,'#344e4c',xx,yy-.52+v*.09,.704,.65,.025,.018);
  }
  return g;
 }
 function cabinet(p,x,z,kind='printer'){
  const {g,f}=object(p,kind,x,z,2,1.2);solid(f,x,z,2,1.2);
  box(g,theme.metal,0,.12,0,1.85,.23,1.05,'metal');box(g,theme.wood,0,.75,0,2,1.3,1.2,'wood');
  for(const xx of [-.49,.49]){box(g,'#e2e7e0',xx,.77,.63,.93,1.15,.07);box(g,theme.metal,xx+(.49-xx)*.35,.85,.69,.06,.25,.05,'metal')}
  box(g,theme.wood,0,1.44,0,2.12,.1,1.3,'wood');box(g,'#eef0eb',0,1.85,0,1.7,.72,1);
  box(g,'#324f5c',0,2.22,0,1.4,.07,.65);box(g,'#dae5df',0,1.58,.6,1.1,.08,.55);
  box(g,theme.accent,.58,1.99,.52,.25,.15,.04,'light');
 }
 function fileCabinet(p,x,z,f=level(p)){
  const {g}=object(p,'filing-cabinet',x,z,2.4,1.2,'#b6c3bf');solid(f,x,z,2.4,1.2);
  box(g,'#63766f',0,.12,0,2.25,.24,1.05,'metal');box(g,'#d5ddda',0,2,0,2.4,3.75,1.2,'metal');
  box(g,'#eff2ed',0,3.94,0,2.48,.12,1.27);
  for(const side of [-1,1]){
   const xx=side*.58;box(g,'#e5eae5',xx,2,.64,1.11,3.5,.08,'metal');
   box(g,'#4f6862',side*.16,2,.72,.065,.55,.07,'metal');
   box(g,'#f9f7ea',xx,3.2,.696,.7,.3,.02);for(let i=0;i<2;i++)box(g,'#7e9187',xx,3.25-i*.1,.713,.44,.025,.01);
   round(g,'#657872',side*.17,1.6,.73,.055,.04,'metal').rotation.x=Math.PI/2;
  }
  return g;
 }
 function podium(p,x,z){const {g,f}=object(p,'podium',x,z,2.4,1.3);solid(f,x,z,2.4,1.3);box(g,theme.wood,0,1.25,0,2.1,2.5,1.15,'wood');box(g,theme.metal,0,2.55,0,2.5,.15,1.5,'metal');round(g,'#263c43',.7,2.9,0,.035,.6,'metal');box(g,theme.accent,0,1.7,.6,1.2,.5,.06)}
 function rack(p,x,z,control=false){const {g,f}=object(p,control?'display':'server-rack',x,z,1.8,.8);solid(f,x,z,1.8,.8);box(g,'#263d48',0,2.2,0,1.8,4,.8);for(let i=0;i<6;i++){box(g,control?'#73b8c5':'#506976',0,.7+i*.55,.43,1.55,.35,.04,control?'light':'metal');box(g,'#a5d89b',.58,.7+i*.55,.47,.07,.05,.02,'light')}}
 function ceilingLight(p,x,z){const g=new T.Group();g.name='ceiling-light';g.userData.ceiling=true;p.add(g);box(g,theme.metal,x,5.55,z,5,.13,.5,'metal');box(g,theme.light,x,5.47,z,4.8,.04,.37,'light');for(const sx of [-1,1])box(g,theme.metal,x+sx*2,6.8,z,.035,2.5,.035,'metal')}
 function animate(player,floor,dt,overview=false){for(const d of doors){const target=overview||d.f===floor&&Math.hypot(player.x-d.x,player.z-d.z)<6.5?1:0;d.open+=(target-d.open)*Math.min(1,dt*8);d.record.open=d.open;for(const {leaf,sx}of d.leaves)leaf.position.x=sx*(.98+d.open*2.05)}}
 function draw2D(c,f){const list=(props[f]||[]).slice().sort((a,b)=>(a.kind==='rug'?-1:0)-(b.kind==='rug'?-1:0));for(const p of list){c.save();c.translate(p.x,p.z);if(p.yaw)c.rotate(p.yaw);const w=p.w,d=p.d;
  if(p.kind==='plant'||p.kind==='tree'){c.fillStyle='#ede7db';c.beginPath();c.arc(0,0,w*.45,0,Math.PI*2);c.fill();for(let i=0;i<6;i++){c.fillStyle=i%2?'#68936c':'#8eae77';c.beginPath();c.ellipse(Math.sin(i*2.4)*w*.26,Math.cos(i*2.4)*w*.26,w*.22,w*.4,i,0,Math.PI*2);c.fill()}}
  else if(p.kind==='door'){c.fillStyle='#8db8c4';const shift=(p.open||0)*2.05;for(const sx of [-1,1])c.fillRect(sx*(.98+shift)-.96,-.06,1.92,.12)}
  else{c.fillStyle=p.kind==='rug'?theme.rug:'#243d4922';c.fillRect(-w/2+.12,-d/2+.18,w,d);c.fillStyle=p.kind==='monitor'?'#355d6b':p.kind==='window'?'#9ec7d6':p.color;c.fillRect(-w/2,-d/2,w,d);c.strokeStyle=p.kind==='rug'?theme.accent:'#516c6844';c.lineWidth=.05;c.strokeRect(-w/2,-d/2,w,d);if(p.kind==='desk'){c.strokeStyle='#e8cfab';c.lineWidth=.025;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-w/2+.1,-d/2+.2+i*d/6);c.lineTo(w/2-.1,-d/2+.2+i*d/6);c.stroke()}}if(p.kind==='filing-cabinet'){c.strokeStyle='#506b60';c.lineWidth=.055;c.strokeRect(-w/2,-d/2,w,d);c.beginPath();c.moveTo(0,-d/2);c.lineTo(0,d/2);c.stroke();c.fillStyle='#496a5b';for(const xx of [-.18,.12])c.fillRect(xx,.2,.06,.27)}if(p.kind==='locker'){c.strokeStyle='#edf1e8';for(let i=0;i<3;i++){c.strokeRect(-1.8+i*1.2,-.6,1.2,1.2);c.fillStyle='#d6dacf';c.fillRect(-1+i*1.2,.18,.08,.25)}}if(p.kind==='shelf'){for(let i=0;i<7;i++){c.fillStyle=i%2?theme.accent:'#eee6d5';c.fillRect(-1.5+i*.45,-.38,.25,.7)}}if(p.kind==='sofa'){c.strokeStyle='#dde4d5';for(let i=-1;i<=1;i++)c.strokeRect(i,-.5,.9,1)}if(p.kind==='window'){c.strokeStyle=theme.metal;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(i*w/3,-.2);c.lineTo(i*w/3,.2);c.stroke()}}}c.restore()}}
 function dispose(){geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose())}
 return {theme,desk,chair,monitor,shelf,plant,window,glassPartition,door,rug,sofa,cabinet,locker,fileCabinet,podium,rack,ceilingLight,animate,draw2D,props,dispose};
}

// Batch only stationary opaque decoration. Doors, glass, signs and documents stay separate.
export function batchInteriorFloor(floor,{mapped=false}={}){floor.updateWorldMatrix(true,true);const inverse=floor.matrixWorld.clone().invert(),buckets=new Map();floor.traverse(o=>{if(!o.isMesh||o.material.transparent||(!mapped&&o.material.map)||o.isInstancedMesh)return;let p=o;while(p&&p!==floor){if(p.userData.dynamic||p.userData.ceiling||p.userData.overviewHide||p.name==='collectible-document')return;p=p.parent}const key=o.geometry.uuid+o.material.uuid;const list=buckets.get(key)||[];list.push(o);buckets.set(key,list)});
 for(const list of buckets.values()){if(list.length<3)continue;const batch=new T.InstancedMesh(list[0].geometry,list[0].material,list.length);batch.name='interior-static-batch';batch.castShadow=true;batch.receiveShadow=true;list.forEach((m,i)=>{batch.setMatrixAt(i,inverse.clone().multiply(m.matrixWorld));m.removeFromParent()});floor.add(batch)}
}
