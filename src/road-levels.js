import {junctions,lanePaint} from './junctions.js'
import {sculpt} from '../sculta/live.js'
import {gradeNames} from './grade-names.js'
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
 // Match metre-grid tags, but build the actual deck on the unrounded driving line.
 const exact=net.points.map(local),points=exact.map(p=>p.map(Math.round)),ids=points.map(String);
 const incident=new Map(),segments=[];
 for(const e of net.edges){
  const kind=tags.get(key(ids[e.a],ids[e.b]));
  if(!kind)continue;
  e.gradeName=gradeNames[key(ids[e.a],ids[e.b])]
  e.level=kind;segments.push(e);
  for(const id of [e.a,e.b]){
   if(!incident.has(id))incident.set(id,[]);
   incident.get(id).push(e);
  }
 }
 // Distance along the whole structure, not the length of individual map fragments.
 // Incoming one-way approaches are absent from outgoing[]. They must also meet grade.
 const groundNodes=new Set();
 for(const edge of net.edges)if(!edge.level){
  if(incident.has(edge.a))groundNodes.add(edge.a);
  if(incident.has(edge.b))groundNodes.add(edge.b);
 }
 // Walk outwards on each side. At a split, join or surface connection
 // the ramp must meet the ground. Beyond 130 m the profile is already flat.
 function approach(node,previous){
  let d=0;
  while(d<130&&!groundNodes.has(node)){
   const list=incident.get(node);
   if(list.length!==2||list[0].level!==list[1].level)break;
   const next=list[0]===previous?list[1]:list[0];
   if(next===previous)break;
   d+=next.length;
   node=next.a===node?next.b:next.a;previous=next;
  }
  return Math.min(130,d);
 }
 // Close the outside wedge at bends without adding any traversable links.
 // Only degree-two internal joints on a single level may receive a cap.
 const cells=new Map();
 for(const e of segments){
  e.deckJoint=null;
  for(const node of [e.a,e.b]){
   const legs=incident.get(node);
   if(groundNodes.has(node)||legs.length!==2||legs[0]!==e||legs[1].level!==e.level)continue;
   const other=legs[1],o=exact[node];
   const unit=leg=>{
    const p=exact[leg.a===node?leg.b:leg.a],l=Math.hypot(p[0]-o[0],p[1]-o[1]);
    return l>0?[(p[0]-o[0])/l,(p[1]-o[1])/l]:null;
   };
   const a=unit(e),b=unit(other);
   if(!a||!b)continue;
   const dot=a[0]*b[0]+a[1]*b[1];
   if(dot>-.5||dot<-.99999)continue;
   (e.deckJoint??=[]).push({node,otherWidth:other.width,turn:Math.acos(clamp(-dot)),axis:[a[0]-b[0],a[1]-b[1]]});
  }
  e.rise=[approach(e.a,e),approach(e.b,e)];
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
 for(const e of segments){
  const width=Math.max(5.6,e.deckWidth||e.width||8);
  if(e.driveLines)e.driveLines=e.driveLines.map(v=>Math.sign(v)*Math.min(Math.abs(v),width/2-1.52));
 }
 return {points,exact,cells,segments};
}
export function elevation(e,t){
 if(!e?.rise||!(e.length>0))return 0;
 const left=e.rise[0]+t*e.length,right=e.rise[1]+(1-t)*e.length;
 // Round off the meeting point of the two ramps without altering either endpoint.
 const radius=Math.min(24,(left+right)/2);
 const blend=radius-Math.abs(left-right)/2;
 const d=Math.min(left,right)-(blend>0?blend*blend/(2*radius):0);
 const f=clamp(d/72);
 return e.level*6.6*f*f*(3-2*f);
}
export function slope(e,t,sign){
 if(!(e?.length>0))return 0;
 const delta=Math.min(.1,2/e.length),a=clamp(t-delta),b=clamp(t+delta);
 return Math.atan2(sign*(elevation(e,b)-elevation(e,a)),e.length*(b-a));
}
// Remove the surface only at the open cuts. Cross streets over the roof stay visible.
const slots=12;
// Transform terrain back to the local road datum for portal cuts.
const plane=new T.Vector3()
export function gradeDatum(scene){
 const m=scene.matrix.elements
 plane.set(m[1],m[9],m[13])
}
function supportClear(net,X,Z,edge){
 const index=net.streetIndex
 if(!index)return false
 const i=Math.floor(X/index.tile),j=Math.floor(Z/index.tile)
 for(let a=i-1;a<=i+1;a++)for(let b=j-1;b<=j+1;b++){
  for(const road of index.cells.get(a*10000+b)||[]){
   if(road===edge||road.level<0)continue
   const [x,z]=index.points[road.a],[u,v]=index.points[road.b],dx=u-x,dz=v-z
   const t=clamp(((X-x)*dx+(Z-z)*dz)/(dx*dx+dz*dz||1))
   if(elevation(road,t)>2.6)continue
   if(Math.hypot(x+t*dx-X,z+t*dz-Z)<(road.width||8)/2+2.5)return false
  }
 }
 return true
}
function openings(){
 const holes=Array.from({length:slots},()=>new T.Vector4(0,0,0,-1));
 const axes=holes.map(()=>new T.Vector2());
 const seen=new WeakSet();
 function patch(mesh){
  const m=mesh.material;
  if(mesh.userData.gradeSign||!mesh.isMesh||(mesh.isInstancedMesh&&!mesh.userData.roadBase)||mesh.isSkinnedMesh||!m||m.transparent||m.isShaderMaterial||Array.isArray(m)||seen.has(m))return;
  if(!mesh.geometry.attributes.position||mesh.geometry.attributes.position.count<4)return;
  seen.add(m);
  const key=m.customProgramCacheKey();
  m.customProgramCacheKey=()=>key+'-open-cut';
  const original=m.onBeforeCompile;
  m.onBeforeCompile=function(shader,r){
   original.call(this,shader,r);
   if(!shader.vertexShader.includes('#include <project_vertex>'))return;
   shader.uniforms.roadDatum={value:plane};shader.uniforms.cutPlanes={value:holes};shader.uniforms.cutAxes={value:axes};
   shader.vertexShader='uniform vec3 roadDatum;varying vec3 levelPos;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 gradeSite=vec4(transformed,1.);\n#ifdef USE_INSTANCING\ngradeSite=instanceMatrix*gradeSite;\n#endif\nlevelPos=(modelMatrix*gradeSite).xyz;levelPos.y-=dot(roadDatum,vec3(levelPos.xz,1.));');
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
// Retain luminous markers at dusk while the concrete and asphalt darken.
const reflective=new Set([0xfff7d5,0xffca57,0xffda67,0x79e5c5,0xf2ead7,0xf8bb4b,0xf6f4e9,0xffbf43,0xf2fcff]);
export function nightFactor(c){
 if(reflective.has(c))return 1;
 return c===0x434c57?.66:c===0x515b66?.34:.28;
}
export function headlights(night,height,weather){
 return night||height< -1||weather==='tunnel'||weather==='rain';
}
export function structure(points,e,add,cuts,sign=()=>{},allowPier=()=>true){

 const [x,z]=points[e.a],[u,v]=points[e.b],len=Math.hypot(u-x,v-z);
 if(!len)return;
 const dx=(u-x)/len,dz=(v-z)/len,w=Math.max(5.6,e.deckWidth||e.width||8),r=w/2;
 const count=Math.max(2,Math.ceil(len/4.5)),step=len/count;
 const yeoul=e.level<0&&Math.abs(x+783)<11&&Math.abs(u+783)<11&&z>=-220&&z<=685;
 // Surface links at Dongtan Cheonggye-ro cross both southern ramps.
 // Preserve a deck under their traffic when the surface shader cuts the ramp.
 if(yeoul&&Math.min(z,v)<620&&Math.max(z,v)>636){
  for(const cross of [621,635.5]){
   const cx=x+(u-x)*(cross-z)/(v-z);
   add(0x525b60,cx,-.075,cross,w+.85,.36,10,0,1,0);
   add(0xbeb7a5,cx,-.17,cross+4.95,w+.9,.48,.24,0,1,0);
   if(dz<0&&cross>630)sign('여울지하차도',cx,-.47,cross+5.1,0,5.1);
  }
 }
 const lanes=yeoul?2:Math.max(1,Math.min(6,e.deckWidth?Math.floor(w/3.15):e.lanes||Math.floor(w/3.15)));
 const tunnel=e.level<0;
 for(const {node,otherWidth,turn,axis} of e.deckJoint||[]){
  const [X,Z]=points[node],norm=Math.hypot(...axis);
  const width=Math.min(w,Math.max(5.6,otherWidth||8));
  const deck=elevation(e,node===e.a?0:1);
  if(norm<.01||Math.abs(deck)<.1)continue;
  const depth=width*Math.sin(turn/2)+.12;
  add(tunnel&&deck< -6.16?0x434c57:0x515b66,X,deck-.067,Z,width*Math.cos(turn/2),.49,depth,axis[0]/norm,axis[1]/norm,0);
 }
 let entry=null;
 for(let i=0;i<count;i++){
  const a=elevation(e,i/count),b=elevation(e,(i+1)/count),h=(a+b)/2;
  const y=h+.205,t=(i+.5)*step,px=x+dx*t,pz=z+dz*t;
  function box(c,offset,up,width,height,length=step+.05,gradient=(b-a)/step){
   add(c,px-offset*dz,y+up,pz+offset*dx,width,height,length,dx,dz,gradient);
  }
  const covered=tunnel&&Math.max(a,b)< -6.16;
  // Check adjacent fragments too when the roof threshold falls at an edge boundary.
  const portal=covered&&((i>0||e.rise[0]>0)&&elevation(e,(i-1)/count)>=-6.16||
   (i+1<count||e.rise[1]>0)&&elevation(e,(i+2)/count)>=-6.16);
  if(tunnel&&!covered){
   entry??=i;
   if(i===count-1||(b< -6.16&&elevation(e,(i+2)/count)< -6.16)){
    const mid=(entry+i+1)*step/2;
    cuts.push({x:x+dx*mid,z:z+dz*mid,l:(i-entry+1)*step/2+.18,w:r+.18,dx,dz});
    entry=null;
   }
  }
  box(covered?0x434c57:0x515b66,0,-.25,w+.08,.5);
  for(let j=1;j<lanes;j++){
   const center=e.forward&&e.backward&&j===lanes/2;
   box(center?0xf8bb4b:0xf6f4e9,-r+j*w/lanes,.018,.115,.02,center||yeoul?step+.04:step*.54);
  }
  for(const side of [-1,1]){
   box(yeoul&&side===-1?0xf8bb4b:0xf2ead7,side*(r-.4),.02,.135,.02);
   const wall=tunnel?Math.max(1.05,covered?5.9:-h+.85):.86;
   box(tunnel?0x929ca1:0xbac0bf,side*r,wall/2,.38,wall,step+.05,tunnel&&!covered&&h<-.3?(b-a)/step/2:(b-a)/step);
   box(0x465963,side*(r-.21),.48,.08,.34);
   box(0xffbf43,side*(r-.25),.69,.055,.08);
   if(!tunnel){
    // Alternating steel screens and open river railings.
    if(h>.3){
     box(0x435868,side*(r+.02),-.48,.31,.16)
     box(0x738790,side*r,1.02,.075,.08)
     for(const shift of [-.34,.34])add(0x94afb5,px-side*r*dz+dx*step*shift,y+1.02+shift*(b-a),pz+side*r*dx+dz*step*shift,.065,.37,.075,dx,dz,0)
     if(i%3===1)box(0xfff7d5,side*(r-.14),1.21,.1,.13,.26,0)
    }
    if(h>1.7&&w<7.8&&side===1&&i%6===2){
     box(0x4b626f,r+.08,3.03,.11,6,.12,0)
     box(0x65818d,r-.66,6.02,1.59,.12,.14,0)
     box(0xfff7d5,r-1.16,5.92,.71,.09,.32,0)
    }
    // Longitudinal concrete girders and outward-facing acoustic screens.
    if(h>1.9){
     box(0x888986,side*r*.64,-.76,.57,.66);
     box(0x626e75,side*r*.64,-1.09,.96,.13);
     if(i%4===0)box(0x788489,side*r*.33,-.77,r*.63,.38,.22,0);
    }
    const outer=e.forward&&e.backward||side===(e.forward?1:-1);
    if(outer&&w>=7.8&&h>2.5&&len>36){
     const span=side*(r+.04);
     box(0x607f88,span,1.46,.15,1.18);
     box(0x99b3b6,span,1.54,.17,.11);
     box(0x8ebecd,span,2.69,.07,1.32);
     // Frame the upper glazing, cap the sill and break up the lower panels.
     box(0x405869,span,2.08,.16,.092);
     box(0xbad2d5,span,3.21,.09,.064);
     if(step>2.6)for(const k of [-.49,.49]){
      add(0x627883,px-span*dz+k*dx*step,y+2.69+k*(b-a),pz+span*dx+k*dz*step,.14,1.37,.07,dx,dz,0);
     }
     box(0xcbdcdd,span,3.4,.21,.14);
     // Graduated glazing dots and lower acoustic panel joints.
     for(const y of [2.28,2.51,2.74])box(0xd4e4e9,span-side*.046,y,.025,.034,step*.89)
     for(const y of [1.1,1.29,1.77])box(0x435868,span-side*.08,y,.035,.04)
     box(0xfff7d5,span-side*.15,.95,.06,.12,.44,0)
     box(0x536c7c,span,2.1,.24,2.68,.15,0);
     if(i%7===3){
      box(0x546a78,span,4.91,.14,3.14,.14,0);
      box(0x546a78,span-side*.85,6.47,1.83,.12,.2,0);
      box(0xfff7d5,span-side*1.45,6.36,.72,.13,.38,0);
     }
    }
    box(0xe1e9ea,side*r,1.17,.14,.14);
    box(0x487889,side*r,-.29,.24,.51);
    box(0xd4e4e9,side*r,-.07,.29,.09);
    box(0x647989,side*r,.96,.095,.45,.12,0);
   }else if(!covered){
    box(0x526473,side*(r-.218),.24,.09,.23)
    box(0x303d46,side*(r-.35),.023,.18,.026)
    for(let j=0;j<4;j++)add(0x83919a,px-dz*side*(r-.35)+dx*(j-1.5)*.17,y+.04+(j-1.5)*.17*(b-a)/step,pz+dx*side*(r-.35)+dz*(j-1.5)*.17,.18,.025,.055,dx,dz,0)
    box(0xffca57,side*(r-.23),.79,.08,.12,.39,0)
    if(wall>1.9){
     box(0xe3e1d5,side*(r-.204),1.54,.03,.58)
     box(0x517888,side*(r-.23),1.17,.06,.14)
     box(0x687981,side*(r-.21),wall*.5,.06,wall-.18,.08,0)
    }
    box(0xd4d8d6,side*r,wall+.14,.15,.14);
    if(i%6===2&&h> -3){
     box(0x697887,side*r,wall+2.7,.13,5.4,.13,0);
     box(0x697887,side*r,wall+5.4,2.64,.1,.18,0);
     box(0xf2fcff,side*(r-.95),wall+5.29,.76,.13,.28,0);
    }
   }else if(covered){
    // Linear cable tray and reflective lower kerb follow the deck gradient.
    box(0x354353,side*(r-.31),4.86,.20,.13);
    box(0x91acaf,side*(r-.34),.36,.09,.045);
    // Recessed seams between precast wall panels and a high lighting tray.
    if(i%2===0){
     box(0x63747b,side*(r-.24),3.42,.058,2.15,.064,0);
     box(0xe3e6dd,side*(r-.245),3.44,.059,.07,step*.63);
    }
    if(i%4===0)box(0x40586a,side*r*.68,5.21,.63,.065,.125,0);
    box(0x233c4c,side*(r-.24),.25,.19,.19)
    box(0x8cabb0,side*(r-.24),4.61,.12,.14)
    box(0x79e5c5,side*(r-.28),.99,.065,.07,step*.62)
    if(i%8===4){
     box(0x425968,side*(r-.26),2.25,.12,1.62,1.02)
     box(0xc84d38,side*(r-.34),2.18,.08,1.15,.72)
     box(0xfff7d5,side*(r-.385),2.48,.03,.12,.33)
    }
    if(yeoul){
     box(0x545960,side*(r-.2),3.32,.08,4.44);
     box(0xb4b3aa,side*(r-.24),.58,.14,1.1);
    }else{
    box(0x298583,side*(r-.21),2.3,.05,.33);
    box(0xe0e8e7,side*(r-.21),2.57,.06,.09);
    }
    box(0x364551,side*r*.68,5.44,.55,.18);
    box(0xfff7d5,side*r*.68,5.31,.32,.14,step*(yeoul?.25:.68));
    if(!yeoul)box(0xc4d9de,side*(r-.22),1.54,.06,.86);
    box(0x45606e,side*(r-.23),3.8,.07,2.23,.09,0);
    if(portal){
     for(let j=0;j<12;j++)box(j%2?0xffca57:0x233c4c,side*(r-.27),.55+j*.41,.16,.415,.46,0)
     box(0xfff7d5,side*r*.52,5.03,r*.78,.095,.33,0)
    }
   }
   box(0xffda67,side*(r-.26),.78,.06,.17,.23,0);
  }
  if(!tunnel&&len>=36&&w>=5.6&&h<.5){
   for(const dir of [1,-1]){
    if(!(dir>0?e.forward:e.backward)||(dir>0?i!==1:i!==count-2))continue;
    const d=dir*(r+.15);
    box(0x758998,d,3.02,.14,6.04,.14,0);
    box(0x758998,d-dir*1.55,5.96,3.3,.12,.13,0);
    sign(e.gradeName||'교량 구간',px-dz*(d-dir*1.62)-dir*dx*.12,y+5.83,pz+dx*(d-dir*1.62)-dir*dz*.12,Math.atan2(-dir*dx,-dir*dz),3.8);
   }
  }
  if(!tunnel&&len>18&&((i===0&&!e.rise[0])||(i===count-1&&!e.rise[1]))){
   box(0x303c45,0,.017,w-.55,.024,.23)
   box(0x94a6ab,0,.033,w-.55,.012,.05)
  }
  if(portal){
   const dir=a>b?1:-1;
   for(const side of [-1,1]){
    box(0x354756,side*(r-.02),2.64,.48,5.28,.73,0);
    box(0xdee9e8,side*(r-.20),3.57,.17,2.25,.81,0);
   }
   for(const side of [-1,1]){
    box(0x415565,side*(r+.32),2.94,.52,5.91,1.26,0)
    for(let stripe=0;stripe<5;stripe++)box(stripe%2?0x364551:0xffca57,side*(r-.19),.43+stripe*.44,.26,.42,1.07,0)
    box(0x79e5c5,side*r*.35,4.7,.68,.1,.45,0)
   }
   // Return the cladding around each entrance, leaving the sign plane clear.
   for(const k of [-1,1]){
    box(0x6b7f86,k*(r+.58),3.1,.16,6.31,1.39,0);
    for(let j=0;j<4;j++)box(0xa6ada9,k*(r+.37),2.57+.79*j,.53,.7,1.31,0);
    box(0x476978,k*(r+.28),5.96,.83,.31,1.55,0);
    box(0xdce6e0,k*(r+.28),6.19,.86,.12,1.67,0);
   }
   box(0xd4c7a7,0,5.62,w+.56,1.62,.5,0);
   for(const k of [-1,1])box(0xd4c7a7,k*r,2.58,.55,5.2,.55,0);
   if(!(yeoul&&pz>600)&&(dir===1?e.forward:e.backward))
    sign(e.gradeName||(yeoul?'여울지하차도':'지하차도'),px-dir*dx*.32,y+5.57,pz-dir*dz*.32,Math.atan2(-dir*dx,-dir*dz),Math.min(w*.84,6.5));
  }
  if(covered){
   box(0x535e68,0,5.69,w+.36,.46);
   box(0x384451,0,5.41,.64,.15);
   if(i%5===0||portal)box(0x677887,0,5.18,w,.23,.28);
   if(portal)box(0x79e5c5,0,5.01,w*.62,.12,.3);
  }else if(!tunnel&&h>3&&i%6===3&&allowPier(px,pz)){
   // Pier plinth, edge chamfers and bearing seats inside the approved pier envelope.
   box(0x9ca8a8,0,-h+.41,2.12,.27,2.08,0);
   for(const side of [-1,1]){
    box(0x708088,side*.68,-h/2-.21,.14,h-.85,1.78,0);
    box(0x586a73,side*w*.28,-1.08,.86,.16,1.81,0);
    box(0xc7cec9,side*w*.28,-1.24,.96,.18,1.84,0);
   }
   box(0x657680,0,-h+.05,2.55,.5,2.55,0)
   box(0xb7bdb8,0,-1.34,Math.min(w*.61,4.3),.46,1.81,0)
   for(const k of [-1,1])box(0x364551,k*w*.28,-.63,.65,.31,1.53,0)
   box(0x8d9597,0,-h/2-.24,1.45,h-.4,1.7,0);
   box(0x758389,0,-.82,w*.8,.64,1.85);
  }
 }
}
function board(label){
 const c=document.createElement('canvas');c.width=768;c.height=160;
 const g=c.getContext('2d');
 g.fillStyle='#105189';g.fillRect(0,0,768,160);
 g.strokeStyle=g.fillStyle='#fff';g.lineWidth=5;g.strokeRect(6,6,756,148);
 g.font='bold 88px system-ui';g.textBaseline='middle';g.textAlign='center';
 g.fillText('↑  '+label,384,80,716);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 return new T.MeshBasicMaterial({map,toneMapped:false});
}
export function gradeScene(local,tags){
 const panels=new Map(),face=new T.PlaneGeometry(1,1);
 const screen=new T.MeshBasicMaterial({transparent:true,opacity:.43,depthWrite:false});
 let lastNight,lastWeather,features
 const islands=new Map()
 function island(site){
  const n=1+Math.max(0,Math.min(9,Math.round(site.radius-6)))+(site.radius>8?10:0)
  if(!islands.has(n))islands.set(n,sculpt({k:454,n,hd:false,islandOnly:true}))
  const obj=islands.get(n).clone(),ratio=site.radius/(6+(n-1)%10+Math.floor((n-1)/10)*.4)
  obj.name='회전교차로 중앙섬';obj.position.set(site.x,.11,site.z)
  obj.scale.set(ratio,Math.min(1,ratio+.2),ratio)
  return obj
 }
 let last,graph,area,mesh,stamp=-1,portals=[],anchorX=Infinity,anchorZ=Infinity;
 const cuts=openings(),material=new T.MeshBasicMaterial();
 const unit=new T.BoxGeometry(),matrix=new T.Matrix4(),color=new T.Color();
 function draw(scene,roads,x,z,time,night=false,weather="clear"){
  const col=Math.floor(x/200),row=Math.floor(z/200),cell=col*10000+row;
  if(roads!==graph){graph=roads;area=attachLevels(roads,local,tags);features=junctions(roads,area.exact);last=null;}
  if(last!==cell||mesh?.parent!==scene||night!==lastNight||weather!==lastWeather){
   lastWeather=weather;
   lastNight=night;mesh?.children.forEach(child=>{if(child.isInstancedMesh)child.dispose();});
   last=cell;mesh?.removeFromParent();mesh?.dispose();
   const entries=[],glass=[],signs=[],list=new Set();portals=[];anchorX=Infinity;
   for(let a=col-2;a<=col+2;a++)for(let b=row-2;b<=row+2;b++)
    for(const e of area.cells.get(a*10000+b)||[])list.add(e);
   for(const e of list)structure(area.exact,e,(...args)=>(args[0]===0x8ebecd?glass:entries).push(args),portals,(...args)=>signs.push(args),(X,Z)=>supportClear(roads,X,Z,e));
   function batch(parts,mat){
    const group=new T.InstancedMesh(unit,mat,parts.length);
    for(const [i,[c,a,h,b,w,height,l,dx,dz,g]] of parts.entries()){
     matrix.set(-dz*w,0,-dx*l,a,0,height,-g*l,h,dx*w,0,-dz*l,b,0,0,0,1);
     // Exposed decks share the travel weather. Covered pavement stays dry.
     const tint=c===0x515b66?(weather==='snow'?0xb6c6d2:weather==='rain'?0x34475a:c):c;
     group.setMatrixAt(i,matrix);group.setColorAt(i,color.setHex(tint).multiplyScalar(night?nightFactor(c):1));
    }
    return group;
   }
   const near=features.filter(p=>Math.hypot(p.x-x,p.z-z)<540)
   for(const p of near)if(p.type!=='ring')lanePaint(p,(...a)=>entries.push(a))
   mesh=batch(entries,material);
   for(const p of near)if(p.type==='ring')mesh.add(island(p))
   if(glass.length)mesh.add(batch(glass,screen));
   for(const [label,x,y,z,yaw,w] of signs){
    if(!panels.has(label))panels.set(label,board(label));
    const plate=new T.Mesh(face,panels.get(label));
    plate.userData.gradeSign=true;plate.position.set(x,y,z);plate.rotation.y=yaw;plate.scale.set(w,Math.min(1.19,w*.21),1);mesh.add(plate);
   }
   mesh.name='교량 및 지하차도';scene.add(mesh);stamp=-1;
  }
  // Reselect the nearest cuts as the car moves within a dense interchange.
  if(Math.hypot(anchorX-x,anchorZ-z)>12){
   anchorX=x;anchorZ=z;
   const gap=p=>Math.max(0,Math.hypot(p.x-x,p.z-z)-p.l);
   portals.sort((a,b)=>gap(a)-gap(b));cuts.set(portals);
  }
  if(time-stamp>.4||stamp<0){scene.traverse(cuts.patch);stamp=time;}
 };

 draw.patch=cuts.patch;
 return draw;
}
