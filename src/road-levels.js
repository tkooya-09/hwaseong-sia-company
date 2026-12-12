// Road tags from OpenStreetMap via Geofabrik (ODbL). Heights are game estimates.
import * as T from './game/three.module.js';
const key=(a,b)=>a<b?a+';'+b:b+';'+a;
const clamp=t=>Math.max(0,Math.min(1,t));
export function levelIndex(rows){
 const tags=new Map();
 for(const [kind,path] of rows)for(let i=1;i<path.length;i++)tags.set(key(String(path[i-1]),String(path[i])),kind);
 tags.hasSpan=(a,b)=>tags.has(key(a.map(Math.round).join(','),b.map(Math.round).join(',')));
 return tags;
}
export function attachLevels(net,local,tags){
 const points=net.points.map(p=>local(p).map(Math.round)),ids=points.map(String);
 const incident=new Map(),segments=[];
 for(const e of net.edges){
  const kind=tags.get(key(ids[e.a],ids[e.b]));
  if(!kind)continue;
  e.level=kind;segments.push(e);
  for(const id of [e.a,e.b]){
   if(!incident.has(id))incident.set(id,[]);
   incident.get(id).push(e);
  }
 }
 // Distance along the whole structure, not the length of individual map fragments.
 const ends=new Map(),queue=[];
 for(const [id,list] of incident){
  if(list.length!==2||list[0].level!==list[1].level||net.outgoing[id].some(o=>!o.edge.level)){
   ends.set(id,0);queue.push(id);
  }
 }
 for(let i=0;i<queue.length;i++){
  const id=queue[i];
  for(const e of incident.get(id)){
   const other=e.a===id?e.b:e.a,d=ends.get(id)+e.length;
   if(d<(ends.get(other)??80)){ends.set(other,d);queue.push(other);}
  }
 }
 const cells=new Map();
 for(const e of segments){
  e.rise=[ends.get(e.a)??80,ends.get(e.b)??80];
  const [x,z]=points[e.a],[u,v]=points[e.b];
  for(let i=Math.floor(Math.min(x,u)/200);i<=Math.floor(Math.max(x,u)/200);i++)
   for(let j=Math.floor(Math.min(z,v)/200);j<=Math.floor(Math.max(z,v)/200);j++){
    const k=i*10000+j;
    if(!cells.has(k))cells.set(k,[]);
    cells.get(k).push(e);
   }
 }
 // Opposite tubes sometimes have the combined carriageway width in the export.
 for(const e of segments){
  if(e.forward&&e.backward)continue;
  const [a,b]=points[e.a],[u,v]=points[e.b];
  const x=(a+u)/2,z=(b+v)/2;
  for(const other of cells.get(Math.floor(x/200)*10000+Math.floor(z/200))||[]){
   if(other===e||other.level!==e.level||Math.abs(Math.cos(e.heading-other.heading))<.96)continue;
   const [px,pz]=points[other.a],[qx,qz]=points[other.b],dx=qx-px,dz=qz-pz;
   const t=((x-px)*dx+(z-pz)*dz)/(dx*dx+dz*dz);
   if(t<0||t>1)continue;
   const gap=Math.hypot(px+t*dx-x,pz+t*dz-z);
   if(gap>4&&gap<e.width)e.deckWidth=Math.min(e.deckWidth??e.width,Math.max(5.6,gap-.2));
  }
 }
 return {points,cells,segments};
}
export function elevation(e,t){
 if(!e?.rise)return 0;
 const d=Math.min(e.rise[0]+t*e.length,e.rise[1]+(1-t)*e.length);
 const f=clamp(d/72);
 return e.level*6.6*f*f*(3-2*f);
}
export function slope(e,t,sign){
 const delta=Math.min(.1,2/e.length),a=clamp(t-delta),b=clamp(t+delta);
 return Math.atan2(sign*(elevation(e,b)-elevation(e,a)),e.length*(b-a));
}
// Remove the surface only at the open cuts. Cross streets over the roof stay visible.
const slots=12;
function openings(){
 const holes=Array.from({length:slots},()=>new T.Vector4(0,0,0,-1));
 const axes=holes.map(()=>new T.Vector2());
 const seen=new WeakSet();
 function patch(mesh){
  const m=mesh.material;
  if(!mesh.isMesh||mesh.isInstancedMesh||mesh.isSkinnedMesh||!m||m.transparent||m.isShaderMaterial||Array.isArray(m)||seen.has(m))return;
  if(!mesh.geometry.attributes.position||mesh.geometry.attributes.position.count<4)return;
  seen.add(m);
  const original=m.onBeforeCompile;
  m.onBeforeCompile=function(shader,r){
   original.call(this,shader,r);
   if(!shader.vertexShader.includes('#include <project_vertex>'))return;
   shader.uniforms.cutPlanes={value:holes};shader.uniforms.cutAxes={value:axes};
   shader.vertexShader='varying vec3 levelPos;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nlevelPos=(modelMatrix*vec4(transformed,1.)).xyz;');
   shader.fragmentShader='varying vec3 levelPos;uniform vec4 cutPlanes[12];uniform vec2 cutAxes[12];\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
    #include <clipping_planes_fragment>
    if(levelPos.y<.36&&levelPos.y> -1.){
     for(int i=0;i<12;i++){
      vec4 p=cutPlanes[i];if(p.w<0.)break;
      vec2 d=levelPos.xz-p.xy,axis=cutAxes[i];
      if(abs(dot(d,axis))<p.z&&abs(dot(d,vec2(-axis.y,axis.x)))<p.w)discard;
     }
    }`);
  };
  m.needsUpdate=true;
 }
 return {patch,set(list){
  for(let i=0;i<slots;i++){
   const p=list[i];
   if(!p){holes[i].w=-1;continue;}
   holes[i].set(p.x,p.z,p.l,p.w);axes[i].set(p.dx,p.dz);
  }
 }};
}
function structure(points,e,add,cuts){
 const [x,z]=points[e.a],[u,v]=points[e.b],len=Math.hypot(u-x,v-z);
 if(!len)return;
 const dx=(u-x)/len,dz=(v-z)/len,w=Math.max(5.6,e.deckWidth||e.width||8),r=w/2;
 const count=Math.ceil(len/6),step=len/count;
 const lanes=Math.max(1,Math.min(6,e.deckWidth?Math.floor(w/3.15):e.lanes||Math.floor(w/3.15)));
 const tunnel=e.level<0;
 let entry=null;
 for(let i=0;i<count;i++){
  const a=elevation(e,i/count),b=elevation(e,(i+1)/count),h=(a+b)/2;
  const y=h+.205,t=(i+.5)*step,px=x+dx*t,pz=z+dz*t;
  function box(c,offset,up,width,height,length=step+.05,gradient=(b-a)/step){
   add(c,px-offset*dz,y+up,pz+offset*dx,width,height,length,dx,dz,gradient);
  }
  const covered=tunnel&&h< -5.9;
  if(tunnel&&!covered){
   entry??=i;
   if(i===count-1||elevation(e,(i+1)/count)< -5.9){
    const mid=(entry+i+1)*step/2;
    cuts.push({x:x+dx*mid,z:z+dz*mid,l:(i-entry+1)*step/2+.18,w:r+.18,dx,dz});
    entry=null;
   }
  }
  box(covered?0x323940:0x50555b,0,-.25,w+.08,.5);
  for(let j=1;j<lanes;j++){
   const center=e.forward&&e.backward&&j===lanes/2;
   box(center?0xf8bb4b:0xf6f4e9,-r+j*w/lanes,.018,.115,.02,center?step+.04:step*.54);
  }
  for(const side of [-1,1]){
   box(0xf2ead7,side*(r-.4),.02,.135,.02);
   const wall=tunnel?Math.max(1.05,covered?5.9:-h+.85):.86;
   box(tunnel?0x929ca1:0xbac0bf,side*r,wall/2,.38,wall,step+.05,tunnel&&!covered&&h<-.3?(b-a)/step/2:(b-a)/step);
   box(0x465963,side*(r-.21),.48,.08,.34);
   box(0xffbf43,side*(r-.25),.69,.055,.08);
   if(!tunnel){
    box(0x526474,side*r,1.17,.14,.14);
    box(0x647989,side*r,.96,.095,.45,.12,0);
   }else if(covered){
    box(0x298583,side*(r-.21),2.3,.05,.33);
    box(0xe0e8e7,side*(r-.21),2.57,.06,.09);
    box(0xfff7d5,side*r*.68,5.34,.31,.14,step*.8);
   }
   box(0xffda67,side*(r-.26),.78,.06,.17,.23,0);
  }
  if(covered){
   box(0x535e68,0,5.69,w+.36,.46);
   box(0x384451,0,5.41,.64,.15);
   if(i%5===0)box(0x677887,0,5.24,w,.23,.28);
  }else if(!tunnel&&h>3&&i%6===3){
   box(0x8d9597,0,-h/2-.24,1.45,h-.4,1.7,0);
   box(0x758389,0,-.82,w*.8,.64,1.85);
  }
 }
}
export function gradeScene(local,tags){
 let last,graph,area,mesh,stamp=-1;
 const cuts=openings(),material=new T.MeshBasicMaterial();
 const unit=new T.BoxGeometry(),matrix=new T.Matrix4(),color=new T.Color();
 return (scene,roads,x,z,time)=>{
  const col=Math.floor(x/200),row=Math.floor(z/200),cell=col*10000+row;
  if(roads!==graph){graph=roads;area=attachLevels(roads,local,tags);last=null;}
  if(last!==cell||mesh?.parent!==scene){
   last=cell;mesh?.removeFromParent();mesh?.dispose();
   const entries=[],portals=[],list=new Set();
   for(let a=col-2;a<=col+2;a++)for(let b=row-2;b<=row+2;b++)
    for(const e of area.cells.get(a*10000+b)||[])list.add(e);
   for(const e of list)structure(area.points,e,(...args)=>entries.push(args),portals);
   portals.sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z));cuts.set(portals);
   mesh=new T.InstancedMesh(unit,material,entries.length);
   for(const [i,[c,a,h,b,w,height,l,dx,dz,g]] of entries.entries()){
    matrix.set(-dz*w,0,-dx*l,a,0,height,-g*l,h,dx*w,0,-dz*l,b,0,0,0,1);
    mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color.setHex(c));
   }
   mesh.name='교량 및 지하차도';scene.add(mesh);stamp=-1;
  }
  if(time-stamp>.4||stamp<0){scene.traverse(cuts.patch);stamp=time;}
 };
}
