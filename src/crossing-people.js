import * as T from './game/three.module.js';

// Vehicle green/amber ends at second 11 of the intersection's 26 s cycle.
export function walkState(clock,rule,index){
 const phase=(clock+rule.offset+rule.axis*13)%26;
 const progress=Math.min(1,Math.max(0,(phase-12.25-index*.72)/11.45));
 return {progress,walking:progress>0&&progress<1,cycle:Math.floor((clock+rule.offset+rule.axis*13)/26)};
}
export function crossingPeople(scene,sites){
 const max=24,body=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),max*16);
 const heads=new T.InstancedMesh(new T.SphereGeometry(.5,10,7),body.material,max*2);
 for(const m of [body,heads]){
  m.name='횡단보도 보행자';m.frustumCulled=false;m.count=0;m.castShadow=true;scene.add(m);
 }
 const root=new T.Object3D(),piece=new T.Object3D(),mat=new T.Matrix4(),color=new T.Color();
 const jackets=[0xf0b340,0x2e7e98,0xc95050,0x417562,0xa385bb,0xe3e8e5];
 function part(c,x,y,z,w,h,d,rot=0,m=body){
  piece.position.set(x,y,z);piece.scale.set(w,h,d);piece.rotation.x=rot;piece.updateMatrix();
  m.setMatrixAt(m.count,mat.multiplyMatrices(root.matrix,piece.matrix));m.setColorAt(m.count++,color.setHex(c));
 }
 return (clock,point)=>{
  body.count=heads.count=0;
  if(!point)return;
  const x=(point[0]-127.097)*88600,z=(37.2-point[1])*111195;
  const nearby=sites.filter(p=>Math.hypot(p.x-x,p.z-z)<115&&!p.edge.level);
  nearby.sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z));
  for(const p of nearby.slice(0,max/2))for(let i=0;i<2;i++){
   const {progress,walking,cycle}=walkState(clock,p.rule,i);
   const dir=(cycle+i)%2?-1:1,along=dir*(progress-.5)*(p.width+1.35),lane=i?.54:-.54;
   const swing=walking?Math.sin(clock*7+i)*.54:0;
   root.position.set(p.x-p.dz*along+p.dx*lane,.23+Math.abs(swing)*.06,p.z+p.dx*along+p.dz*lane);
   root.rotation.y=Math.atan2(-p.dz*dir,p.dx*dir);
   root.scale.setScalar(i?.93:1);root.updateMatrix();
   const coat=jackets[(p.node+i)%jackets.length],skin=0xe7b28e;
   part(coat,0,1.07,0,.42,.59,.27);
   part(0x293546,0,1.09,-.18,.28,.39,.15);
   part(skin,0,1.53,.02,.315,.37,.3,0,heads);
   part(0x342b2a,0,1.63,-.014,.33,.23,.32,0,heads);
   for(const side of [-1,1]){
    const a=swing*side;
    part(0x30435e,side*.115,.81-.34*Math.cos(a),-.34*Math.sin(a),.165,.7,.18,a);
    part(0x202737,side*.115,.81-.71*Math.cos(a),.04-.71*Math.sin(a),.18,.14,.28,a);
    part(coat,side*.275,1.29-.235*Math.cos(a),.235*Math.sin(a),.12,.5,.16,-a);
    part(skin,side*.275,1.29-.52*Math.cos(a),.52*Math.sin(a),.105,.14,.13);
   }
  }
  for(const m of [body,heads])if(m.count){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;}
 };
}
