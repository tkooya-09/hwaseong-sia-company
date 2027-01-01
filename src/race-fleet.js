import * as T from './game/three.module.js';
import {elevation,slope} from './road-levels.js';

// Each visible part is shared by all ten cars in a single instanced draw.
export function opponents(source,group,colors){
 const parts=[],base=new T.Object3D(),matrix=new T.Matrix4();
 source.updateMatrixWorld(true);
 source.traverseVisible(o=>{
  if(!o.isMesh)return;
  const painted=o.material.isMeshPhysicalMaterial&&o.material.clearcoat>0;
  const mat=painted?new T.MeshStandardMaterial({roughness:.32,metalness:.4}):o.material;
  const mesh=new T.InstancedMesh(o.geometry,mat,10);
  mesh.frustumCulled=false;mesh.castShadow=painted;mesh.receiveShadow=true;
  if(painted)for(let i=0;i<10;i++)mesh.setColorAt(i,new T.Color(colors[i+1]));
  group.add(mesh);parts.push({mesh,part:o.matrixWorld.clone()});
 });
 return race=>{
  for(let i=0;i<10;i++){
   const r=race.racers[i+1],gap=r.s-race.player.s;
   if(r.done||gap < -12||gap>260)base.position.set(0,-10000,0);
   else{
    const p=race.pose(r.s,r.lane*race.at(r.s).span);
    base.position.set(p.x,.23+elevation(p.edge,p.t),p.z);
    base.rotation.set(-slope(p.edge,p.t,p.sign),Math.PI-p.h,0,'YXZ');
   }
   base.updateMatrix();
   for(const {mesh,part} of parts)mesh.setMatrixAt(i,matrix.multiplyMatrices(base.matrix,part));
  }
  for(const {mesh} of parts)mesh.instanceMatrix.needsUpdate=true;
 };
}
export function customize(car,index,color){
 const paint=new T.MeshStandardMaterial({color,roughness:.28,metalness:.42});
 const dark=new T.MeshStandardMaterial({color:0x18212e,roughness:.5});
 function add(mat,x,y,z,w,h,d){
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);
  m.position.set(x,y,z);car.add(m);return m;
 }
 if(index&&index<4){
  car.traverse(o=>{if(o.material?.isMeshPhysicalMaterial&&o.material.clearcoat>0)o.material=paint});
  const height=[0,1.04,1.17,1.29][index];
  for(const k of [-1,1]){
   add(dark,k*.65,(height+.84)/2,-1.94,.052,height-.84,.17);
   add(paint,k*1.02,.25,0,.088,.12,2.08);
   if(index>1)add(paint,k*.99,height,-1.94,.045,.17,.33);
   if(index===3)add(dark,k*.8,.29,1.98,.53,.08,.32);
  }
  add(index===1?paint:dark,0,height,-1.94,2.02,.064,.27).rotation.x=.1;
  if(index===2)for(const k of [-1,1])add(dark,k*.16,1.418,-.23,.18,.014,.52);
 }
 const glow=new T.MeshBasicMaterial({color:0x5feaff,toneMapped:false});
 const jets=[-1,1].map(k=>{
  const m=new T.Mesh(new T.ConeGeometry(.12,1,10),glow);
  m.rotation.x=-Math.PI/2;m.position.set(k*.67,.31,-2.7);car.add(m);return m;
 });
 return (r,t)=>jets.forEach(j=>{j.visible=r.boosting;j.scale.y=1+.22*Math.sin(t*57);});
}
