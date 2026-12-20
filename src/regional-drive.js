import {alignRuns} from './road-runs91.js'
import {extendProfile} from './profile90.js'
import {points60} from './matched60.js?v=visit60'
import {repair} from './road-repairs.js?v=46'
import {finish} from './surface-light.js?v=sky6';
import {islandView} from './jebu-shore.js?v=city84';
import {skyline} from './streetscape.js';
import {districtDetail,streetProfile,applyProfile} from './district-streets.js?v=street91';
import * as T from './game/three.module.js';
import {RoadNetwork} from './road-network.js';

export async function loadRegion(local){
 const res=await fetch('./data/hwaseong-roads.json.gz');
 if(!res.ok)throw Error('도로 다운로드 실패');
 const data=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).json();
 const patches=repair(data,local);
 const roads=new RoadNetwork(data);
 roads.regional=true;
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),3500);
 const labels=fetch('./data/drive-roads.gz',{signal:controller.signal}).then(async response=>{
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
  return true;
 }).catch(()=>false);
 const profile=await streetProfile(data);
 extendProfile(data,profile.widths);
 for(const [a,b] of patches)profile.widths.set(a*1000000+b,[5,1]);
 // Optional names use the original hwaseong-roads way indices, not edge indices.
 const points=roads.points.map(local);
 const ready=await labels;
 clearTimeout(timeout);
 roads.profileStats=alignRuns(roads,points,profile.widths,ready===true);
 applyProfile(roads,profile);
 const cells=new Map();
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
 // Reject a stale index after any change to the road export.
 for(const [id,x,z] of points60){
  const p=points[id]
  if(p&&Math.round(p[0])===x&&Math.round(p[1])===z&&Math.hypot(p[0]-x,p[1]-z)<=.71)roads.crossings.add(id)
 }
 roads.streetIndex={cells,points,tile,key};
 return roads;
}

// Keep only nearby road surfaces and illustrative scenery in the GPU buffers.
export function regionalScene(roads,local,source,car,sun,city,texture){
 const scene=new T.Scene(),{cells,points,tile,key}=roads.streetIndex;
 const skyFill=new T.HemisphereLight(0xe2f0ff,0xe4d1b9,1.22);
 scene.add(skyFill);
 const ground=new T.Mesh(new T.PlaneGeometry(36000,36000,64,64),new T.MeshLambertMaterial({color:0x93af74}));
 finish(ground.material,'grass');ground.rotation.x=-Math.PI/2;ground.renderOrder=-10;ground.material.depthWrite=false;ground.receiveShadow=true;scene.add(ground);
 const drawIsland=islandView(scene);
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
 const pave=batch(0x525961,box,22000);
 const centre=batch(0xe1b84f,box,4600),margin=batch(0xe1e3d9,box,9000);
 const node=batch(0x525961,new T.CylinderGeometry(1,1,1,10),7000);
 batches[0].userData.roadBase=true;
 finish(batches[0].material,'road');
 const skylineGroup=new T.Group();scene.add(skylineGroup);
 const horizon=texture.ridges?.(skylineGroup)??skyline(T,skylineGroup);
 scene.userData.hasTerrainHorizon=!!skylineGroup.userData.hasTerrainHorizon;
 const drawDetail=districtDetail(scene,roads,city,{...texture,groundHeight:()=>0});
 let last=null;
 return (x,z,height=0)=>{
  skylineGroup.visible=height<1100;
  drawDetail(x,z);if(skylineGroup.visible)horizon(x,z);drawIsland(x,z,height);
  scene.backgroundIntensity=source.backgroundIntensity;scene.environmentIntensity=source.environmentIntensity;
  skyFill.intensity=source.backgroundIntensity<.5?.55:1.22;
  scene.background=source.background;scene.environment=source.environment;scene.fog=source.fog;
  const a=Math.floor(x/tile),b=Math.floor(z/tile);
  if(key(a,b)===last)return scene;
  last=key(a,b);ground.position.set(a*tile,0,b*tile);
  for(const m of batches)m.count=0;
  const seen=new Set(),joins=new Map();
  for(let r=0;r<=8;r++)for(let i=a-r;i<=a+r;i++)for(let j=b-r;j<=b+r;j++){
   if(Math.max(Math.abs(i-a),Math.abs(j-b))!==r)continue;
   for(const e of cells.get(key(i,j))||[]){
    if(seen.has(e))continue;
    seen.add(e);
    const [x,z]=points[e.a],[u,v]=points[e.b],dx=u-x,dz=v-z,L=Math.hypot(dx,dz);
    const m=(x+u)/2,p=(z+v)/2,yaw=Math.atan2(dx,dz);
    pave(m,.05,p,e.width,.1,L+1.2,yaw);
    if(batches[0].count>=22000)continue;
    for(const index of [e.a,e.b])joins.set(index,Math.max(joins.get(index)||0,e.width/2));
    // Low-detail markings sit below the near-field asphalt as it streams in.
    if(e.width>=7&&L>6&&r<=6){
     const end=Math.min(e.width*.42,L*.29);
     if(e.forward&&e.backward&&e.lanes!==1)centre(m,.109,p,.18,.012,L-2*end,yaw);
     for(const side of [-1,1]){
      const off=side*(e.width/2-.3)/L;
      margin(m+dz*off,.108,p-dx*off,.15,.01,L-2*end,yaw);
     }
    }
   }
  }
  for(const [index,radius] of joins){
   const [u,v]=points[index];node(u,.049,v,radius,.1,radius);
  }
  for(const mesh of batches)mesh.instanceMatrix.needsUpdate=true;
  return scene;
 };
}
