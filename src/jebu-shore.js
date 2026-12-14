import {islandDetails} from './west-islands.js?v=voyage6'
import * as T from './game/three.module.js';
import {bay} from './coast-map.js'
import {marine,shape} from './harbors.js?v=voyage6'
import {coast} from './jebu-outline.js';
import {rippleSurface} from './dongtan-lake.js?v=walk3';

const flat=ring=>new T.ShapeGeometry(new T.Shape(ring.map(([x,z])=>new T.Vector2(x,-z))));
export function islandView(scene){
 const group=new T.Group();scene.add(group);
 const ocean=rippleSurface(shape(bay.sea),false,.64);
 ocean.position.y=.055;group.add(ocean);
 for(const polygon of coast.beaches){
  const sand=new T.Mesh(flat(polygon),new T.MeshLambertMaterial({color:0xd9b981,side:T.DoubleSide}));
  sand.rotation.x=-Math.PI/2;sand.position.y=.079;sand.receiveShadow=true;group.add(sand);
 }
 const crag=new T.InstancedMesh(new T.DodecahedronGeometry(1),new T.MeshStandardMaterial({flatShading:true}),42);
 const o=new T.Object3D(),c=new T.Color();
 for(let i=0;i<42;i++){
  const t=i%14,k=Math.floor(i/14),r=(1-t/20)*(k===1?11:8);
  o.position.set(-42462+k*18+Math.sin(i*7)*2+(t>10?2:0),t*(k===1?2.1:1.05),4852+Math.cos(i*3)*3);
  o.scale.set(r,4,r*.9);o.rotation.set(.08,i,.16);o.updateMatrix();crag.setMatrixAt(i,o.matrix);crag.setColorAt(i,c.setHex([0x835b43,0x9b7558,0x765541][i%3]));
 }
 group.add(crag);
 const animate=marine(group),islands=islandDetails(group);
 const n=coast.west.length;
 const foam=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({transparent:true,opacity:.62,color:0xf0ffff,depthWrite:false}),2*n);
 foam.frustumCulled=false;group.add(foam);
 const shade=new T.InstancedMesh(new T.ConeGeometry(1.85,.95,12),new T.MeshLambertMaterial(),22);
 const poles=new T.InstancedMesh(new T.CylinderGeometry(.046,.046,2.4,6),new T.MeshLambertMaterial({color:0x836746}),22);
 o.rotation.set(0,0,0);o.scale.setScalar(1);
 for(let i=0;i<22;i++){
  const [x,z]=coast.west[94+i*3];o.position.set(x+8+i%3*2,2.78,z);o.updateMatrix();
  shade.setMatrixAt(i,o.matrix);shade.setColorAt(i,c.setHex([0xe66f46,0xf4ead8,0x268c99][i%3]));
  o.position.y=1.27;o.updateMatrix();poles.setMatrixAt(i,o.matrix);
 }
 group.add(shade,poles);
 return (x,z)=>{
  group.visible=x< -27500&&z> -11800&&z<20000;
  if(!group.visible)return;
  const t=performance.now()*.001;
  ocean.material.uniforms.clock.value=t;
  ocean.material.uniforms.night.value=scene.backgroundIntensity<.5?1:0;
  animate(x,z,t);islands(x,z);
  foam.visible=Math.abs(x+42500)<1600&&Math.abs(z-3850)<1900;
  if(!foam.visible)return;
  o.rotation.set(-Math.PI/2,0,0);
  for(let i=0;i<n*2;i++){
   const [a,b]=coast.west[i%n],k=i<n?0:1;
   o.position.set(a-1.6-k*4+Math.sin(t*.89+i*.32)*1.15,.094,b);o.scale.set(.8+.52*Math.sin(t+i*.43),7.9,1);o.updateMatrix();foam.setMatrixAt(i,o.matrix);
  }
  foam.instanceMatrix.needsUpdate=true;
 };
}
