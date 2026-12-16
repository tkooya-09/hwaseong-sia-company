import {details} from './station-details.js';
import * as T from './game/three.module.js';

// Metres in the district frame, rounded from OSM station entrance/platform nodes.
export const exits=[
 [1,-93,-47],[2,-92,37],[3,-173,-28],[4,-172,35]
];
export const stops=[
 ['동탄역(동측)',-67,39,1],['동탄역(서측)',-84,39,-1]
];

export function stationFrontage(scene,night={value:0}){
 const solids=new Map(),unit=new T.BoxGeometry(1,1,1),shrub=new T.IcosahedronGeometry(1,1);
 function solid(group,x,y,z,w,h,d,color,geometry=unit){
  const key=color+geometry.type;
  if(!solids.has(key))solids.set(key,{geometry,color,matrices:[]});
  const o=new T.Object3D();o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();
  group.updateMatrixWorld();solids.get(key).matrices.push(group.matrixWorld.clone().multiply(o.matrix));
 }
 function group(x,z,yaw=0){
  const g=new T.Group();g.position.set(x,.28,z);g.rotation.y=yaw;scene.add(g);return g;
 }
 const palette={
  limestone:'#d8d4c9',ivory:'#e7e4d8',coal:'#253034',sandstone:'#bcb3a0',basalt:'#686d6a',bronze:'#81786a',
  zinc:'#a7adae',mist:'#a7bec4',brass:'#bb9c63',aqua:'#81a4ab',charcoal:'#36454b',teal:'#446a70',graphite:'#40484b',
  pearl:'#fff1ce',sand:'#cecabf',grey:'#9c9d97',ochre:'#dfa944',amber:'#f1bf55',stone:'#abb1ae',navy:'#294853',
  steel:'#54666c',wood:'#a77348',honey:'#c59463',bark:'#654c3a',moss:'#516e43',sage:'#95a96b',mauve:'#a16c91',blush:'#d8a1a9',straw:'#aeab70'
 };
 function graphic(g,x,y,z,w,h,kind){
  const c=document.createElement('canvas');c.width=512;c.height=256;
  const ctx=c.getContext('2d');ctx.fillStyle=kind==='screen'?'#244745':'#ece8db';ctx.fillRect(0,0,512,256);
  if(kind==='screen'){
   for(let j=0;j<11;j++){
    ctx.strokeStyle=['#338e9d','#8abf60','#5d6ab6','#e4ba54','#a54c82'][j%5];ctx.lineWidth=19;
    ctx.beginPath();ctx.moveTo(-20,18+j*24);ctx.bezierCurveTo(190,240-j*7,260,-90+j*10,545,j*28);ctx.stroke();
   }
  }else{
   ctx.fillStyle='#235660';ctx.fillRect(0,0,512,63);ctx.fillStyle='white';ctx.font='bold 38px system-ui';ctx.fillText('승차 안내',24,45);
   ctx.fillStyle='#667778';for(let j=0;j<4;j++)ctx.fillRect(42,90+j*37,415-j*41,5);
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  const plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));
  plane.position.set(x,y,z);g.add(plane);
 }
 function decorate(g,kit){
  for(const [,x,y,z,w,h,d,color,form] of details[kit]){
   if(color==='screen'||color==='timetable')graphic(g,x,y,z+d/2,w,h,color);
   else solid(g,x,y,z,w,h,d,palette[color],form==='leaf'?shrub:unit);
  }
 }
 // East is +x, south is +z. West frontage faces the station road.
 for(const [kit,z] of [['stone',-74],['atrium',-54],['media',-36]])decorate(group(-39.4,z,-Math.PI/2),kit);
 const entrance=group(-31,-5,.19);
 decorate(entrance,'door');
 // Recessed lobby and metal reveals. Heights and lighting are visual approximations.
 for(const side of [-1,1]){
  solid(entrance,side*2.72,2.13,.44,.15,4.25,.34,palette.bronze)
  solid(entrance,side*1.27,1.61,.44,.055,3.22,.08,palette.zinc)
  solid(entrance,side*.17,1.32,.55,.045,1,.09,palette.brass)
  solid(entrance,side*2.6,4.28,1.9,.07,.055,2.65,palette.pearl)
 }
 for(let i=-6;i<=6;i++)solid(entrance,i*.46,4.265,1.91,.035,.065,2.68,palette.bronze)
 // Layer the west-facing glazing with real mullion depth, spandrels and illuminated fins.
 const lobby=group(-39.4,-54,-Math.PI/2)
 for(let i=-6;i<=6;i++){
  solid(lobby,i*1.5,16,.91,.10,22,.21,palette.charcoal)
  solid(lobby,i*1.5+.054,16,1.025,.03,22,.04,palette.zinc)
  if(i%3===0)solid(lobby,i*1.5,16,1.07,.055,21.6,.05,palette.pearl)
 }
 for(let i=0;i<=6;i++){
  solid(lobby,0,5.8+i*3.5,.96,19.4,.19,.36,palette.zinc)
  solid(lobby,0,5.67+i*3.5,1.12,19.4,.07,.08,palette.charcoal)
 }
 const canopy=group(-39.4,-54,-Math.PI/2)
 solid(canopy,0,4.04,2.42,23,.30,3.48,palette.charcoal)
 solid(canopy,0,4.05,4.19,23,.09,.05,palette.pearl)
 for(let i=-5;i<=5;i++){
  solid(canopy,i*2.1,3.87,2.5,.09,.06,3.05,palette.pearl)
  solid(canopy,i*2.1,4.24,2.5,.12,.12,3.2,palette.zinc)
 }
 for(const z of [-80,-74,-68]){
  const g=group(-39.4,z,-Math.PI/2)
  for(let i=-3;i<=3;i++){
   const h=9+Math.cos(i*.51+z)*2.8
   solid(g,i*.72,16+h/2,.67,.085,h,.14,palette.bronze)
   solid(g,i*.72,16+h/2,.76,.04,h,.04,palette.pearl)
  }
 }
 // Tiled threshold and tactile approach in front of the photographed glazed entrance.
 solid(entrance,0,-.08,6.7,13,.14,13.4,'#b7b1a6');
 for(let x=-5.4;x<6.5;x+=1.8)solid(entrance,x,.003,6.7,.035,.014,13.4,'#918c83');
 for(let z=1.6;z<13.4;z+=1.6)solid(entrance,0,.004,z,13,.014,.035,'#918c83');
 solid(entrance,-.7,.024,7,.38,.035,11.8,'#e1b333');
 solid(entrance,-.7,.025,1.05,.74,.035,.62,'#e1b333');
 for(const z of [-68,-50,-27])decorate(group(-52,z),'walk');
 const steel='#435860',stone='#a8aaa1',wood='#a77348';
 function board(g,top,bottom,w,h,y,background,accent,bothSides=true){
  const c=document.createElement('canvas');c.width=768;c.height=256;
  const ctx=c.getContext('2d');ctx.fillStyle=background;ctx.fillRect(0,0,768,256);
  ctx.fillStyle=accent;ctx.fillRect(0,0,14,256);ctx.textAlign='center';
  ctx.font='bold 90px system-ui';ctx.fillStyle='#ffffff';ctx.fillText(top,386,119,716);
  ctx.font='600 54px system-ui';ctx.fillStyle=accent;ctx.fillText(bottom,386,208,716);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
  const mat=new T.MeshBasicMaterial({map:tex});
  const geom=new T.PlaneGeometry(w,h);
  for(const side of bothSides?[-1,1]:[1]){
   const face=new T.Mesh(geom,mat);face.position.set(0,y,side*.10);face.rotation.y=side<0?Math.PI:0;g.add(face);
  }
  solid(g,0,y,0,w+.12,h+.12,.16,steel);
 }
 // Letter faces stand clear of the stone panels and the entrance canopy.
 function wallLetters(text,x,y,z,width,height,yaw,color){
  const c=document.createElement('canvas');c.width=1024;c.height=128;
  const ctx=c.getContext('2d');ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font='500 84px system-ui';ctx.fillStyle=color;ctx.fillText(text,512,64,990);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  const letters=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
  letters.position.set(x,y,z);letters.rotation.y=yaw;scene.add(letters);
 }
 wallLetters('LOTTE DEPARTMENT STORE',-40.5,30,-95,34,3.3,-Math.PI/2,'#3d3936');
 wallLetters('롯데백화점',-31,5.08,-2.1,7.3,1.55,.19,'#fff9eb');
 for(const [n,x,z] of exits){
  const g=group(x,z);
  decorate(g,'exit');
  // Keep the opening clear: two edge supports instead of a central pole.
  for(const side of [-1,1]){
   solid(g,side*1.72,1.69,.16,.14,3.38,.14,steel)
   solid(g,side*1.67,1.22,-1.28,.08,.08,2.95,palette.zinc)
   solid(g,side*1.67,.6,-1.28,.08,.08,2.95,palette.zinc)
  }
  solid(g,0,1.48,-2.78,3.25,2.89,.06,palette.coal)
  for(let i=0;i<7;i++)solid(g,0,.045+i*.012,-2.52+i*.34,3.2,.014,.055,palette.zinc)
  solid(g,0,3.98,0,3.54,.055,.24,palette.pearl)
  board(g,'동탄역','출구  '+n,3.35,1.38,3.65,'#1c3842','#ffda61');
 }
 // Advance sign on the northbound approach (game wayfinding).
 const guide=group(-63,310);
 solid(guide,0,3.65,0,.26,7.3,.26,steel);
 solid(guide,-4.25,7.15,0,8.5,.22,.22,steel);
 const approachPanel=group(-71.5,310);
 decorate(approachPanel,'guide');
 board(approachPanel,'동탄역  ↑','1·2·3·4번 출구',6.5,2.2,6.3,'#185542','#d5f2df',false);

 function bench(g,x,z){
  for(const leg of [-.86,.86])solid(g,x+leg,.22,z,.12,.44,.52,steel);
  for(const slat of [-.19,0,.19])solid(g,x,.48,z+slat,2.2,.09,.16,wood);
  solid(g,x,.8,z-.24,2.2,.30,.09,wood);
 }
 for(const [name,x,z,side] of stops){
  // Put the shelter on the waiting side of the mapped boarding point.
  const g=group(x+side*(side>0?12:2.1),z,side>0?-Math.PI/2:Math.PI/2);
  decorate(g,'stop');decorate(g,'seat');
  for(const k of [-2.15,2.15])solid(g,k,1.29,-.66,.12,2.58,.12,steel);
  solid(g,0,2.62,0,4.8,.19,1.82,'#426775');
  const glass=new T.Mesh(new T.BoxGeometry(4.25,1.76,.045),new T.MeshStandardMaterial({color:'#98c7cb',transparent:true,opacity:.38,depthWrite:false}));
  glass.position.set(0,1.42,-.67);g.add(glass);
  bench(g,0,-.24);
  for(const side of [-1,1]){
   solid(g,side*1.12,1.34,-.61,.045,2.28,.06,steel)
   solid(g,side*2.09,1.29,.73,.07,2.57,.07,steel)
  }
  for(let i=-8;i<=8;i++)solid(g,i*.24,1.15,-.625,.105,.068,.06,palette.straw)
  solid(g,0,2.54,.875,4.66,.045,.045,palette.pearl)
  board(g,name,'버스 정류장',3.4,.79,2.98,'#144f61','#bceadf');
 }
 // Approximate planters on the mall frontage. Individual planting beds are not mapped.
 for(const z of [-62,-38,-17]){
  const g=group(-49,z,Math.PI/2);
  decorate(g,'garden');
  solid(g,0,.23,0,4.6,.46,1.24,stone);solid(g,0,.48,0,4.38,.07,1.05,'#574739');
  for(let i=0;i<6;i++)solid(g,-1.78+i*.71,.79,(i%2-.5)*.16,.49,.37+(i%3)*.07,.46,i%2?'#55784c':'#759055',shrub);
 }
 for(const {geometry,color,matrices} of solids.values()){
  const mesh=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({color,roughness:.78}),matrices.length);
  if(color===palette.pearl){
   mesh.material.emissive.set('#ffdb9c')
   mesh.onBeforeRender=()=>{mesh.material.emissiveIntensity=night.value?2.2:.12}
  }
  matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);
 }
}
