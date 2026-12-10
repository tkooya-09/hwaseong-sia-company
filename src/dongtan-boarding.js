import * as T from './game/three.module.js';

// Atlas labels keep mapped stop names readable without one texture per pole.
export function boardingSigns(scene,items){
 if(!items.length)return;
 const cols=Math.min(8,items.length),rows=Math.ceil(items.length/cols);
 const canvas=document.createElement('canvas');canvas.width=cols*256;canvas.height=rows*128;
 const g=canvas.getContext('2d'),pos=[],uv=[],ids=[];
 const poles=new T.InstancedMesh(new T.CylinderGeometry(.065,.085,2.85,8),new T.MeshStandardMaterial({color:'#839395',metalness:.35,roughness:.66}),items.length);
 const matrix=new T.Matrix4();
 items.forEach(([x,z,yaw,name],i)=>{
  const col=i%cols,row=Math.floor(i/cols),a=col*256,b=row*128;
  g.fillStyle='#e2e8e4';g.fillRect(a,b,256,128);g.fillStyle='#145665';g.fillRect(a+4,b+4,248,53);
  g.fillStyle='#fff';g.textAlign='center';g.font='bold 32px sans-serif';g.fillText('버스 정류장',a+128,b+43);
  g.fillStyle='#1b373e';g.font='bold 31px sans-serif';g.fillText(name||'버스 승차 위치',a+128,b+100,232);
  matrix.makeTranslation(x,1.5,z);poles.setMatrixAt(i,matrix);
  const nx=Math.sin(yaw),nz=Math.cos(yaw),dx=Math.cos(yaw),dz=-Math.sin(yaw);
  for(const face of [-1,1]){
   const k=pos.length/3;
   for(const [t,h,u,v] of [[-.54,2.23,0,1],[.54,2.23,1,1],[.54,2.77,1,0],[-.54,2.77,0,0]]){
    pos.push(x+nx*.08*face+dx*t*face,h,z+nz*.08*face+dz*t*face);
    uv.push((col+u)/cols,1-(row+v)/rows);
   }
   ids.push(k,k+1,k+2,k,k+2,k+3);
  }
 });
 const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geom.setIndex(ids);geom.computeVertexNormals();
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.userData.owned=true;
 const boards=new T.Mesh(geom,new T.MeshLambertMaterial({map:tex}));
 poles.castShadow=true;boards.castShadow=true;scene.add(poles,boards);
}
