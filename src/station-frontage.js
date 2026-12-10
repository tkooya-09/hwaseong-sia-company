import * as T from './game/three.module.js';

// Metres in the district frame, rounded from OSM station entrance/platform nodes.
export const exits=[
 [1,-93,-47],[2,-92,37],[3,-173,-28],[4,-172,35]
];
export const stops=[
 ['동탄역(동측)',-67,39,1],['동탄역(서측)',-84,39,-1]
];

export function stationFrontage(scene){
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
 for(const [n,x,z] of exits){
  const g=group(x,z);
  solid(g,0,1.7,0,.25,3.4,.24,steel);
  board(g,'동탄역','출구  '+n,3.35,1.38,3.65,'#1c3842','#ffda61');
 }
 // Advance sign on the northbound approach (game wayfinding).
 const guide=group(-63,310);
 solid(guide,0,3.65,0,.26,7.3,.26,steel);
 solid(guide,-4.25,7.15,0,8.5,.22,.22,steel);
 const approachPanel=group(-71.5,310);
 board(approachPanel,'동탄역  ↑','1·2·3·4번 출구',6.5,2.2,6.3,'#185542','#d5f2df',false);

 function bench(g,x,z){
  for(const leg of [-.86,.86])solid(g,x+leg,.22,z,.12,.44,.52,steel);
  for(const slat of [-.19,0,.19])solid(g,x,.48,z+slat,2.2,.09,.16,wood);
  solid(g,x,.8,z-.24,2.2,.30,.09,wood);
 }
 for(const [name,x,z,side] of stops){
  // Put the shelter on the waiting side of the mapped boarding point.
  const g=group(x+side*1.9,z,side>0?-Math.PI/2:Math.PI/2);
  for(const k of [-2.15,2.15])solid(g,k,1.29,-.66,.12,2.58,.12,steel);
  solid(g,0,2.62,0,4.8,.19,1.82,'#426775');
  const glass=new T.Mesh(new T.BoxGeometry(4.25,1.76,.045),new T.MeshStandardMaterial({color:'#98c7cb',transparent:true,opacity:.38,depthWrite:false}));
  glass.position.set(0,1.42,-.67);g.add(glass);
  bench(g,0,-.24);
  board(g,name,'버스 정류장',3.4,.79,2.98,'#144f61','#bceadf');
 }
 // Approximate planters on the mall frontage. Individual planting beds are not mapped.
 for(const z of [-62,-38,-17]){
  const g=group(-49,z,Math.PI/2);
  solid(g,0,.23,0,4.6,.46,1.24,stone);solid(g,0,.48,0,4.38,.07,1.05,'#574739');
  for(let i=0;i<6;i++)solid(g,-1.78+i*.71,.79,(i%2-.5)*.16,.49,.37+(i%3)*.07,.46,i%2?'#55784c':'#759055',shrub);
 }
 for(const {geometry,color,matrices} of solids.values()){
  const mesh=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({color,roughness:.78}),matrices.length);
  matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);
 }
}
