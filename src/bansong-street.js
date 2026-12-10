import * as T from './game/three.module.js';

// Map centreline of the dedicated bus road, OSM ways 1256345090 and 1462811044.
const busLane=[[-2568,179],[-2572,152],[-2576,137],[-2602,45],[-2614,-2],[-2615,-9],[-2615,-24],[-2616,-34],[-2616,-43],[-2622,-88],[-2624,-99],[-2626,-114],[-2628,-124],[-2630,-144],[-2631,-165],[-2632,-179],[-2632,-193],[-2631,-196],[-2630,-217]];

export function bansongStreet(scene,stops){
 const parts=new Map(),unit=new T.BoxGeometry(1,1,1);
 function beam(a,b,w,h,color){
  const from=new T.Vector3(...a),to=new T.Vector3(...b),axis=to.clone().sub(from);
  const rotation=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),axis.clone().normalize());
  const matrix=new T.Matrix4().compose(from.lerp(to,.5),rotation,new T.Vector3(w,h,axis.length()));
  if(!parts.has(color))parts.set(color,[]);
  parts.get(color).push(matrix);
 }
 for(let i=1;i<busLane.length;i++){
  const [x,z]=busLane[i-1],[u,v]=busLane[i],length=Math.hypot(u-x,v-z);
  // Leave the markings in the intersection and at the crosswalk visible.
  const margin=i===1?9:0,end=i===busLane.length-1?7:0;
  beam([x+(u-x)*margin/length,.155,z+(v-z)*margin/length],[u-(u-x)*end/length,.155,v-(v-z)*end/length],3.2,.014,'#a9554b');
 }
 // Raised pedestrian crossing, OSM way 680046889. Clearances are visual estimates.
 const start=[-2625,46],dx=40,dz=-8,len=Math.hypot(dx,dz);
 const at=(t,side,y)=>[start[0]+(dx*t-dz*side)/len,y,start[1]+(dz*t+dx*side)/len];
 beam(at(0,0,5.9),at(len,0,5.9),3.35,.48,'#748992');
 for(const t of [1,len-1])beam(at(t,0,.2),at(t,0,5.7),.9,2,'#a1a9a5');
 for(const side of [-1.55,1.55]){
  beam(at(0,side,7.25),at(len,side,7.25),.12,.15,'#758f9b');
  beam(at(0,side,6.65),at(len,side,6.65),.08,.08,'#bcc8c7');
  for(let t=0;t<=len;t+=1.5)beam(at(t,side,6.1),at(t,side,7.25),.06,.06,'#82969c');
 }
 for(const [x,z,yaw,name,id] of stops){
  if(id!==9977377666&&id!==9977377667)continue;
  const p=(t,o,y)=>[x+Math.cos(yaw)*t+Math.sin(yaw)*o,y,z-Math.sin(yaw)*t+Math.cos(yaw)*o];
  beam(p(-2,-.8,2.83),p(2,-.8,2.83),1.5,.17,'#337d92');
  for(const t of [-1.78,1.78])beam(p(t,-1.35,.25),p(t,-1.35,2.8),.11,.11,'#52676b');
  beam(p(-1.5,-1.05,.72),p(1.5,-1.05,.72),.38,.14,'#a78e70');
 }
 for(const [color,matrices] of parts){
  const mesh=new T.InstancedMesh(unit,new T.MeshStandardMaterial({color,roughness:.72}),matrices.length);
  matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);
 }
}
