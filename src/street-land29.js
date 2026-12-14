// © OpenStreetMap contributors (ODbL), Geofabrik Korea. Elevation: Mapzen SRTM.
// footways29.txt is base64(gzip(JSON)): mapped features, per-route indices,
// nearby named ways, 41 profile samples, adjusted lines and 120 m relief grid.
import * as T from './game/three.module.js';
export async function landData(){
 const res=await fetch('./data/footways29.txt');
 if(!res.ok)throw Error('street data');
 const bytes=Uint8Array.from(atob(await res.text()),b=>b.charCodeAt(0));
 const [items,sets,index]=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
 return Object.fromEntries(Object.entries(index).map(([id,i])=>{
  const [refs,roads,profile,patch,hills,extra]=sets[i];
  return [id,{i,roads,profile,patch,hills,extra,items:refs.map(k=>items[k])}];
 }));
}
export function streetLand(group,env,path,streets,instance,ribbon,scale){
 const [cx,cz,...values]=env.hills;
 const sample=(x,z)=>{
  const u=T.MathUtils.clamp((x-cx)/120+5.5,0,10.999),v=T.MathUtils.clamp((z-cz)/120+5.5,0,10.999);
  const i=Math.floor(u),j=Math.floor(v),k=i+12*j;
  return T.MathUtils.lerp(T.MathUtils.lerp(values[k],values[k+1],u-i),T.MathUtils.lerp(values[k+12],values[k+13],u-i),v-j);
 };
 // Locally grade the path, keeping vertical walls upright. Ease toward sampled hills outside the street.
 const grade=(a,b)=>T.MathUtils.clamp((a-b)/120,-.055,.055);
 const gx=grade(sample(cx+60,cz),sample(cx-60,cz)),gz=grade(sample(cx,cz+60),sample(cx,cz-60));
 const level=(x,z)=>gx*(x-cx)+gz*(z-cz);
 group.matrixAutoUpdate=false;group.matrix.set(scale,0,0,0,scale*gx,scale,scale*gz,400+scale*level(0,0),0,0,scale,0,0,0,0,1);
 group.matrixWorldNeedsUpdate=true;
 const hill=new T.PlaneGeometry(1,1,88,88),p=hill.attributes.position,c=[],rgb=new T.Color();
 const origin=sample(cx,cz);
 for(let i=0;i<p.count;i++){
  const x=cx+15*(i%89-44),z=cz+15*(Math.floor(i/89)-44),h=sample(x,z);
  const t=T.MathUtils.smoothstep(Math.hypot(x-cx,z-cz),path.length*.5+85,path.length*.5+210);
  p.setXYZ(i,x,(h-origin-level(x,z))*t-.65,z);
  rgb.set(0x75974e).lerp(new T.Color(0x285e49),Math.min(1,h/110));c.push(...rgb.toArray());
 }
 hill.setAttribute('color',new T.Float32BufferAttribute(c,3));hill.computeVertexNormals();
 group.add(new T.Mesh(hill,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})));
 const paint={wood:0x608950,park:0x8cbb61,water:0x5da6b8,farm:0xbcc96d};
 const labels=[];
 const segments=[];
 for(let m=0;m<=path.length;m+=2)segments.push(path.at(m));
 const clear=(x,z,r=2.9)=>!segments.some(([a,b])=>(x-a)**2+(z-b)**2<r*r);
 const crown=new T.IcosahedronGeometry(.5,1);
 for(const [type,name,...v] of env.items){
  if(paint[type]){
   const ring=[];for(let i=0;i<v.length;i+=2)ring.push(new T.Vector2(v[i],-v[i+1]));
   const zone=new T.Mesh(new T.ShapeGeometry(new T.Shape(ring)),new T.MeshLambertMaterial({color:paint[type],side:T.DoubleSide}));
   zone.rotation.x=-Math.PI/2;zone.position.y={wood:.011,park:.015,water:.021,farm:.013}[type];group.add(zone);
   if(type==='wood'||type==='park'){
    for(let i=0;i<ring.length;i+=Math.max(1,Math.ceil(ring.length/48))){
     const x=ring[i].x,z=-ring[i].y;
     if(!clear(x,z,5))continue;
     const s=5+2*Math.cos(i*3.61);
     instance(0x694937,x,s*.31,z,.29,s*.62,.29);
     instance(0x376d45,x,s*.77,z,s*.74,s*.82,s*.72,0,crown);
     instance(0x578d41,x+.5,s*.93,z,s*.59,s*.7,s*.6,0,crown);
    }
   }
   continue;
  }
  if(type==='stream'){
   const arr=[];for(let i=2;i<v.length;i+=2)arr.push([v.slice(i-2,i),v.slice(i,i+2)]);
   ribbon(arr,3,.022,0x62a6af);continue;
  }
  const [x,z]=v;
  let best=Infinity,yaw=0,width=7;
  for(const [[a,b],[u,w],size] of streets){
   const dx=u-a,dz=w-b,t=T.MathUtils.clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1),0,1);
   const d=Math.hypot(x-a-t*dx,z-b-t*dz);
   if(d<best){best=d;yaw=Math.atan2(dx,dz);width=size}
  }
  const put=(color,r,y,s,w,h,d)=>instance(color,x+r*Math.cos(yaw)+s*Math.sin(yaw),y,z-r*Math.sin(yaw)+s*Math.cos(yaw),w,h,d,yaw);
  if(type==='cross'||type==='signal'){
   if(best>6)continue;
   for(let r=-width/2+.45;r<width/2;r+=.83)put(0xfaf5e8,r,.066,0,.42,.018,3.4);
   if(type==='signal'){
    const r=width/2+.67;
    if(!clear(x+r*Math.cos(yaw),z-r*Math.sin(yaw)))continue;
    put(0x334852,r,2.45,0,.16,4.9,.16);put(0x334852,r-1.7,4.7,0,3.6,.14,.17);
    put(0x172934,r-2.3,4.43,0,1.56,.53,.38);
    for(let j=0;j<3;j++)put(j===2?0x4cc78b:0x57606d,r-2.8+j*.5,4.43,.21,.29,.29,.08);
   }
  }else if(type==='bus'){
   if(name)labels.push({name,x,z});
   if(!clear(x,z))continue;
   put(0x224b60,0,1.65,0,.13,3.3,.13);put(0x107892,0,2.74,0,.19,.9,.85);
   if(best>width/2+.55&&clear(x,z,5)){
    put(0x214757,0,2.7,0,2,.22,4.8);put(0x95c5c8,.8,1.4,0,.1,2.5,4.6);
    for(const s of [-2,0,2])put(0x294959,.74,1.4,s,.12,2.6,.12);
    put(0x985533,.34,.54,0,.55,.12,3.6);
   }
  }
 }
 return {level,labels};
}
