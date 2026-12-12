import {westBuildings} from './west-buildings.js';
import * as T from './game/three.module.js';
import {RoadNetwork} from './road-network.js';

export async function loadRegion(local){
 const res=await fetch('./data/hwaseong-roads.json.gz');
 if(!res.ok)throw Error('도로 다운로드 실패');
 const data=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).json();
 const roads=new RoadNetwork(data);
 roads.regional=true;
 const lanes=[1.8,1.8];
 for(const e of roads.edges){e.width=8;e.driveLines=lanes;}
 // Optional names use the original hwaseong-roads way indices, not edge indices.
 fetch('./data/drive-roads.gz').then(async response=>{
  if(!response.ok)return;
  const [names,spans]=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
  for(let i=0;i<spans.length;i+=3){
   const end=spans[i]+spans[i+1];
   for(let j=spans[i];j<end;j++){
    const [a,b]=data.ways[j][1];
    const edge=roads.outgoing[a].find(o=>o.next===b)?.edge||roads.outgoing[b].find(o=>o.next===a)?.edge;
    if(edge)edge.name=names[spans[i+2]];
   }
  }
 }).catch(()=>{});
 const cells=new Map(),points=roads.points.map(local);
 const tile=240,key=(x,z)=>x*10000+z;
 for(const edge of roads.edges){
  const [x,z]=points[edge.a],[u,v]=points[edge.b];
  for(let i=Math.floor(Math.min(x,u)/tile);i<=Math.floor(Math.max(x,u)/tile);i++)
   for(let j=Math.floor(Math.min(z,v)/tile);j<=Math.floor(Math.max(z,v)/tile);j++){
    const k=key(i,j);
    if(!cells.has(k))cells.set(k,[]);
    cells.get(k).push(edge);
   }
 }
 // Share the existing road index with both navigation canvases.
 roads.nearbyStreets=(cx,cz,rad)=>{
  const found=new Set();
  for(let i=cx-rad;i<=cx+rad;i++)for(let j=cz-rad;j<=cz+rad;j++)
   for(const e of cells.get(key(i,j))||[])found.add(e);
  return Array.from(found,e=>({type:3,w:e.width,name:e.name,points:[points[e.a],points[e.b]]}));
 };
 roads.streetIndex={cells,points,tile,key};
 return roads;
}

// Keep only nearby road surfaces and illustrative scenery in the GPU buffers.
export function regionalScene(roads,local,source,car,sun){
 const scene=new T.Scene(),{cells,points,tile,key}=roads.streetIndex;
 scene.add(car,sun,sun.target,new T.HemisphereLight(0xfffcf5,0xc2d1b8,1.5));
 const ground=new T.Mesh(new T.PlaneGeometry(6000,6000,64,64),new T.MeshLambertMaterial({color:0x93af74}));
 ground.rotation.x=-Math.PI/2;ground.renderOrder=-10;ground.material.depthWrite=false;ground.receiveShadow=true;scene.add(ground);
 // Approximate water strip along the Jebu causeway. Routing stays on the source graph.
 const west=-41400,east=-39300;
 const overWater=(x,z)=>x>west&&x<east&&z>1750&&z<3550;
 const sea=new T.Mesh(new T.PlaneGeometry(east-west,1800,32,32),new T.MeshPhongMaterial({color:0x3194ab,shininess:55}));
 sea.rotation.x=-Math.PI/2;sea.position.set((east+west)/2,.025,2650);scene.add(sea);
 const obj=new T.Object3D(),box=new T.BoxGeometry(),batches=[];
 function batch(color,geometry=box,n=16000){
  const mesh=new T.InstancedMesh(geometry,new T.MeshLambertMaterial({color}),n);
  mesh.count=0;mesh.frustumCulled=false;mesh.receiveShadow=true;
  scene.add(mesh);batches.push(mesh);
  return (x,y,z,w,h,l,yaw=0)=>{
   if(mesh.count>=n)return;
   obj.position.set(x,y,z);obj.scale.set(w,h,l);obj.rotation.y=yaw;obj.updateMatrix();
   mesh.setMatrixAt(mesh.count++,obj.matrix);
  };
 }
 const pave=batch(0x525961),line=batch(0xffc44a),white=batch(0xf8f7ec,box,32000);
 const trunk=batch(0x735039),tree=batch(0x39734d,new T.DodecahedronGeometry(1)),pine=batch(0x285e49,new T.ConeGeometry(1,2,7));
 const hill=batch(0x75966d,new T.SphereGeometry(1,14,8,0,Math.PI*2,0,Math.PI/2),180);
 const drawBuildings=westBuildings(scene);
 let last=null;
 return (x,z)=>{
  drawBuildings(x,z);
  scene.background=source.background;scene.environment=source.environment;scene.fog=source.fog;
  const a=Math.floor(x/tile),b=Math.floor(z/tile);
  if(key(a,b)===last)return scene;
  last=key(a,b);ground.position.set(a*tile,0,b*tile);
  for(const m of batches)m.count=0;
  const seen=new Set(),occupied=new Set(),trees=[];
  const cell=(x,z)=>key(Math.floor(x/6),Math.floor(z/6));
  for(let r=0;r<=5;r++)for(let i=a-r;i<=a+r;i++)for(let j=b-r;j<=b+r;j++){
   if(Math.max(Math.abs(i-a),Math.abs(j-b))!==r)continue;
   for(const e of cells.get(key(i,j))||[]){
    if(seen.has(e))continue;
    seen.add(e);
    const [x,z]=points[e.a],[u,v]=points[e.b],dx=u-x,dz=v-z,L=Math.hypot(dx,dz);
    const m=(x+u)/2,p=(z+v)/2,yaw=Math.atan2(dx,dz),nx=dz/L,nz=-dx/L;
    pave(m,.06,p,8,.12,L+2.8,yaw);
    line(m,.13,p,.15,.012,L+.1,yaw);
    for(const side of [-3.65,3.65])white(m+nx*side,.13,p+nz*side,.12,.01,L,yaw);
    for(let d=0;d<L+4;d+=4)occupied.add(cell(x+dx*d/L,z+dz*d/L));
    if(overWater(m,p)){
     for(const side of [-4,4]){
      white(m+nx*side,.64,p+nz*side,.13,.14,L+.1,yaw);
      for(let d=0;d<L;d+=10)white(x+dx*d/L+nx*side,.4,z+dz*d/L+nz*side,.15,.68,.15,yaw);
     }
     continue;
    }
    for(let d=8;d<L;d+=24){
     const side=(e.a%2?1:-1)*(14+e.a%12);
     trees.push([x+dx*d/L+nx*side,z+dz*d/L+nz*side,e.a]);
    }
   }
  }
  for(const [x,z,id] of trees){
   let clear=true;
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(occupied.has(cell(x+i*6,z+j*6)))clear=false;
   if(!clear)continue;
   occupied.add(cell(x,z));
   trunk(x,1.5,z,.42,3,.42);
   (id%3?tree:pine)(x,4,z,2.1,2.4+id%4*.42,2.1);
  }
  for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
   if(Math.max(Math.abs(i),Math.abs(j))<4)continue;
   const h=Math.abs(Math.sin((a+i)*33+(b+j)*9));
   if(overWater((a+i)*tile,(b+j)*tile))continue;
   hill((a+i)*tile,0,(b+j)*tile,260,25+65*h,240);
  }
  for(const mesh of batches)mesh.instanceMatrix.needsUpdate=true;
  return scene;
 };
}
