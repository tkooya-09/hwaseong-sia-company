import * as T from './game/three.module.js';

// The source photograph documents both surfaces, not their exact dimensions.
// The mapped north and south crossings are at z=324 and 358 on both carriageways.
export function sibeomJunction(scene){
 const group=new T.Group(),parts=new Map(),object=new T.Object3D();
 function instance(key,geometry,color,x,y,z,w,h,d,yaw=0){
  if(!parts.has(key))parts.set(key,{geometry:geometry(),color,matrices:[]});
  object.position.set(x,y,z);object.scale.set(w,h,d);object.rotation.set(0,yaw,0);
  object.updateMatrix();parts.get(key).matrices.push(object.matrix.clone());
 }
 const box=()=>new T.BoxGeometry(1,1,1),pole=()=>new T.CylinderGeometry(.5,.5,1,10);
 const slab=(key,c,x,y,z,w,h,d)=>instance(key,box,c,x,y,z,w,h,d);
 const shrub=()=>new T.IcosahedronGeometry(.5,1);
 for(const [from,to] of [[202,316],[366,489]]){
  const middle=(from+to)/2,length=to-from;
  slab('curb','#b9b8ab',159.5,.22,middle,9.1,.39,length);
  slab('soil','#665848',159.5,.435,middle,8.4,.085,length-.65);
  for(let z=from+1;z<to-1;z+=1.6)for(const side of [-1,1]){
   const dx=Math.sin(z*2.8)*.23;
   instance('shrubs',shrub,'#41643c',159.5+side*3.22+dx,.86,z,1.65,1.05,2.1,z);
  }
 }
 const paint=new T.MeshBasicMaterial({color:'#f3f0dc',side:T.DoubleSide});
 const triangles=[];
 for(const crossZ of [324,358])for(const [x,w] of [[147,12],[172,13]]){
  const side=crossZ===324?-1:1;
  slab('table','#494b4a',x,.237,crossZ,w,.08,5.8);
  slab('cycle','#487eab',x,.247,crossZ+side*3.7,w,.08,1.65);
  for(let p=-w/2+.45;p<w/2-.2;p+=1.1){
   slab('stripe','#eae7da',x+p,.286,crossZ,.52,.025,5.25);
   const tip=crossZ-side*3.07;
   triangles.push(x+p-.28,.202,tip-side*.9,x+p+.28,.202,tip-side*.9,x+p,.202,tip);
  }
 }
 const marks=new T.BufferGeometry();
 marks.setAttribute('position',new T.Float32BufferAttribute(triangles,3));group.add(new T.Mesh(marks,paint));
 for(const z of [322,360])for(const x of [156.3,162.7]){
  instance('post',pole,'#424945',x,.64,z,.17,1.18,.17);
  instance('reflector',pole,'#d9dbb5',x,.96,z,.175,.13,.175);
 }
 // Median push-button post, with the crossing face directed toward pedestrians.
 instance('button-pole',pole,'#acb4af',158,.86,320.4,.18,1.7,.18);
 slab('button-case','#768181',158,1.24,320.52,.34,.58,.17);
 slab('button-face','#c5c9bb',158,1.26,320.615,.27,.39,.02);
 for(const {geometry,color,matrices} of parts.values()){
  const m=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({color,roughness:.85}),matrices.length);
  matrices.forEach((matrix,i)=>m.setMatrixAt(i,matrix));m.receiveShadow=true;m.castShadow=true;group.add(m);
 }
 scene.add(group);
}
