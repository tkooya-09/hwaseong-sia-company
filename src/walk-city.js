import {landData,streetLand} from './street-land29.js';
import {finish} from './surface-light.js';
import * as T from './game/three.module.js';
import {shore,islands} from './dongtan-lake.js?v=walk3';

let cache;
export function cityData(){
 return cache??=Promise.all([fetch('./data/walk-city.gz?v=school196').then(async r=>{
  if(!r.ok)throw Error('walk-city');
  return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
 }),fetch('./data/walk-local.json?v=school196').then(r=>r.json()),fetch('./data/walk-streets.json?v=school196').then(r=>r.json()),landData()]).catch(e=>{cache=null;throw e;});
}
export function track(points){
 const d=[0];
 for(let i=1;i<points.length;i++)d.push(d.at(-1)+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));
 function at(m){
  const s=Math.max(0,Math.min(d.at(-1),m));
  let j=1;while(j<d.length-1&&d[j]<s)j++;
  const k=(s-d[j-1])/(d[j]-d[j-1]||1);
  return points[j].map((v,i)=>v*k+points[j-1][i]*(1-k));
 }
 return {length:d.at(-1),at};
}
function texture(w,h,paint){
 const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'));
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;return t;
}
function facade(i){
 return texture(256,256,c=>{
  c.fillStyle=['#ede1ca','#dde2dc','#536370','#c0a28a','#ece6dd'][i];c.fillRect(0,0,256,256);
  c.fillStyle='#0002';c.fillRect(0,244,256,12);c.fillRect(0,0,5,256);
  for(let k=0;k<2;k++){
   const x=k*128+(i===2?3:14),w=i===2?122:99;
   c.fillStyle='#39495a';c.fillRect(x-4,32,w+8,164);
   const g=c.createLinearGradient(0,39,0,185);g.addColorStop(0,k?'#98bccb':'#b5d6e0');g.addColorStop(1,'#405a66');
   c.fillStyle=g;c.fillRect(x,38,w,150);
   c.fillStyle='#fff9';c.fillRect(x+w*.56,38,4,150);c.fillRect(x,136,w,4);
   c.fillStyle='#0003';c.fillRect(x-7,193,w+14,13);
   c.fillStyle='#fff9';c.fillRect(x-6,188,w+12,6);
  }
 });
}
function wall(points,uv,a,b,y,h,u,v){
 const [x,z]=a,[r,s]=b;
 points.push(x,y,z,r,y,s,r,y+h,s,x,y,z,r,y+h,s,x,y+h,z);
 uv.push(0,0,u,0,u,v,0,0,u,v,0,v);
}
function geom(pos,uv){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g;
}
function building(row,styles){
 const [x,z,kind,meters,name,shops]=row;
 const h=Math.min(145,Math.max(4,meters||[7,38,16,8][kind],shops.length?7:0));
 const base=shops.length?3.6:0,verts=[],uv=[],low=[],loUV=[],corners=[],edges=[];
 for(let i=6;i<row.length;i+=2)corners.push(new T.Vector2(row[i],row[i+1]));
 const root=new T.Group();root.position.set(x,0,z);
 for(let i=0;i<corners.length;i++){
  const a=corners[i],b=corners[(i+1)%corners.length],w=a.distanceTo(b);
  if(!w)continue;
  const u=Math.max(1,Math.round(w/5.4));
  wall(verts,uv,a,b,base,h-base,u,Math.max(1,Math.round((h-base)/3.2)));
  if(base)wall(low,loUV,a,b,0,base,u,1);
  edges.push({w,angle:-Math.atan2(b.y-a.y,b.x-a.x),x:(a.x+b.x)/2,z:(a.y+b.y)/2});
 }
 root.add(new T.Mesh(geom(verts,uv),styles[kind===0&&Math.abs(x)%2?4:kind]));
 if(base)root.add(new T.Mesh(geom(low,loUV),styles[5]));
 const roof=[];
 for(const tri of T.ShapeUtils.triangulateShape(corners,[]))for(const i of tri)roof.push(corners[i].x,h,corners[i].y);
 root.add(new T.Mesh(geom(roof),styles[6]));
 root.userData={h,edges:edges.filter(e=>e.w>=3),names:shops.length?shops:(name&&!/^\d+$/.test(name)?[name]:[])};
 return root;
}
function signFor(root,edge){
 const text=root.userData.names.join('  ·  ');
 const map=texture(768,112,c=>{
  c.fillStyle=['#005d57','#1b3b62','#853d24'][Math.abs(root.position.x)%3];c.fillRect(0,0,768,112);
  c.fillStyle='#ffcd66';c.fillRect(0,104,768,8);c.fillStyle='white';c.font='bold 65px system-ui';c.textAlign='center';c.fillText(text,384,76,728);
 });
 const mesh=new T.Mesh(new T.PlaneGeometry(Math.min(edge.w*.97,12),1.16),new T.MeshBasicMaterial({map}));
 root.add(mesh);return mesh;
}
function placeSign(mesh,e,x,z){
 let yaw=e.angle;
 if((x-e.x)*Math.sin(yaw)+(z-e.z)*Math.cos(yaw)<0)yaw+=Math.PI;
 mesh.rotation.y=yaw;mesh.position.set(e.x+.13*Math.sin(yaw),3.23,e.z+.13*Math.cos(yaw));
}
function remove(root){
 root.traverse(o=>{if(o.isInstancedMesh)o.dispose();o.geometry?.dispose();if(o.material?.isMeshBasicMaterial){o.material.map?.dispose();o.material.dispose();}});
 root.removeFromParent();
}
// Join mapped streets at common nodes. Keep crossings clear of raised curbs and paint.
function streetSection(group,streets,env,ribbon,instance){
 const nodes=new Map(),edges=[];
 function node(p){
  const key=p.map(x=>Math.round(x*10)).join(',');
  if(!nodes.has(key))nodes.set(key,{p,ends:[],radius:0});
  return nodes.get(key);
 }
 for(const [a,b,w] of streets){
  const l=Math.hypot(b[0]-a[0],b[1]-a[1]);
  if(l<.15)continue;
  const joint=(p,q)=>{
   const n=node(p),e={n,w,l,x:(q[0]-p[0])/l,z:(q[1]-p[1])/l,cut:0};
   n.ends.push(e);n.radius=Math.max(n.radius,w/2);return e;
  };
  edges.push([joint(a,b),joint(b,a),w]);
 }
 const curves=[],caps=new T.CylinderGeometry(.5,.5,1,24);
 for(const {ends,p,radius:r} of nodes.values()){
  const [a,b]=ends;
  if(ends.length===2&&a.w===b.w){
   const dot=a.x*b.x+a.z*b.z;
   if(dot<-.12&&dot>-.9998){
    const d=Math.min(9,a.l*.32,b.l*.32);
    if(d>.6&&d>r*Math.sqrt((1+dot)/(1-dot))){
     a.cut=b.cut=d;
     const points=Array.from({length:7},(_,i)=>{
      const t=i/6,u=d*(1-t)**2,v=d*t*t;
      return [p[0]+u*a.x+v*b.x,p[1]+u*a.z+v*b.z];
     });
     for(let j=1;j<points.length;j++)curves.push([points[j-1],points[j],a.w,0,0]);
     continue;
    }
   }
   if(dot<-.9998)continue;
  }
  if(ends.length>1)instance(0x525e68,p[0],.034,p[1],2*r,.011,2*r,0,caps);
 }
 const endpoint=e=>[e.n.p[0]+e.cut*e.x,e.n.p[1]+e.cut*e.z];
 const clearance=e=>e.n.ends.length>2?e.n.radius+1:e.n.ends.length===2&&!e.cut&&e.n.ends.some(b=>e.x*b.x+e.z*b.z>-.92&&e!==b)?1.3:0;
 const lanes=edges.map(([a,b,w])=>[endpoint(a),endpoint(b),w,clearance(a),clearance(b)]).concat(curves);
 ribbon(lanes,w=>w/2+1.3,.03,0xc6bfb2);
 ribbon(lanes,w=>w/2,.04,0x525e68);
 const crossings=env.items.filter(([k])=>k==='cross'||k==='signal');
 for(const [[x,z],[a,b],w,start,end] of lanes){
  const l=Math.hypot(a-x,b-z),dx=(a-x)/l,dz=(b-z)/l,yaw=Math.atan2(dx,dz),r=w/2;
  const gaps=[];
  for(const [,,u,v] of crossings){
   const at=(u-x)*dx+(v-z)*dz;
   if(at>-3&&at<l+3&&Math.abs((u-x)*dz-(v-z)*dx)<r+1)gaps.push(at);
  }
  function bar(c,s,t,offset,y,width,h){
   if(t-s<=.025)return;
   const mid=(s+t)/2;
   instance(c,x+mid*dx+offset*dz,y,z+mid*dz-offset*dx,width,h,t-s,yaw);
  }
  function span(s,t){
   if(t-s<.05)return;
   if(w>=6&&w<11)bar(0xffc449,s,t,0,.05,.15,.012);
   for(const sign of [-1,1]){
    if(w>=11){
     bar(0xffc449,s,t,sign*.14,.05,.12,.012);
     const count=Math.max(2,Math.round(w/6.5));
     for(let j=1;j<count;j++)for(let k=s;k<t;k+=8)
      bar(0xf6f6e9,k,Math.min(k+3,t),sign*r*j/count,.05,.13,.012);
    }
    if(w>=6)bar(0xf6f6e9,s,t,sign*(r-.38),.05,.11,.012);
    bar(0x384553,s,t,sign*(r-.12),.047,.22,.012);
    bar(0xdad7ca,s,t,sign*(r+.09),.083,.18,.112);
    bar(0xb7b3aa,s,t,sign*(r+.73),.073,1.1,.084);
    for(let k=s+1.2;k<t;k+=1.2)bar(0x928f87,k-.018,k+.018,sign*(r+.73),.118,1.09,.008);
    for(let k=s+8;k<t-.6;k+=24){
     bar(0x202d38,k,k+.58,sign*(r-.15),.057,.28,.007);
     for(let i=1;i<6;i++)bar(0x819097,k+i*.095,k+i*.095+.036,sign*(r-.15),.063,.26,.005);
    }
   }
  }
  let s=start;
  for(const k of gaps.sort((a,b)=>a-b)){
   span(s,Math.min(l-end,k-2.2));
   if(k-2.7>s&&k<l-end)bar(0xf6f6e9,k-2.68,k-2.32,-r/2,.052,r-.65,.012);
   if(k+2.7<l-end&&k>s)bar(0xf6f6e9,k+2.32,k+2.68,r/2,.052,r-.65,.012);
   s=Math.max(s,k+2.2);
  }
  span(s,l-end);
 }
}
export function cityLayer(parent,points,rows,roads,env){
 const group=new T.Group();
 const path=track(points),buildings=new Map(),scale=.6;
 group.position.y=400;group.scale.setScalar(scale);
 const styles=Array.from({length:7},(_,i)=>new T.MeshLambertMaterial({side:T.DoubleSide,color:i===6?0x8c9598:i===5?0x97b9bd:0xffffff,map:i===6?null:facade(i===5?2:i)}));
 const ground=new T.Mesh(new T.PlaneGeometry(305,305),new T.MeshBasicMaterial({color:0xacc394}));
 finish(ground.material,'grass');ground.rotation.x=-Math.PI/2;group.add(ground);
 const bounds=new T.Box2().setFromPoints(points.map(p=>new T.Vector2(...p))).expandByScalar(160);
 const nearby=rows.filter(r=>bounds.containsPoint(new T.Vector2(r[0],r[1])));
 const lake=ring=>ring.map(([x,z])=>new T.Vector2(x+8594.2,-z));
 const shape=new T.Shape(lake(shore));for(const ring of islands)shape.holes.push(new T.Path(lake(ring)));
 const water=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshBasicMaterial({color:0x569eb6}));water.rotation.x=-Math.PI/2;water.position.y=.025;group.add(water);
 function ribbon(lines,width,y,color){
  const vertices=[];
  for(const [[x,z],[a,b],size] of lines){
   const w=typeof width==="function"?width(size):width;
   const l=Math.hypot(a-x,b-z);if(l<.1)continue;
   const u=(b-z)*w/l,v=(x-a)*w/l;
   // Overlap short ends to prevent terrain showing through at street bends.
   const pad=Math.min(w*.21,.64),sx=(a-x)*pad/l,sz=(b-z)*pad/l;
   vertices.push(x-u-sx,y,z-v-sz,x+u-sx,y,z+v-sz,a+u+sx,y,b+v+sz,x-u-sx,y,z-v-sz,a+u+sx,y,b+v+sz,a-u+sx,y,b-v+sz);

  }
  const surface=new T.MeshBasicMaterial({color,side:T.DoubleSide});
  if(y===.04||y===.03||y===.143)finish(surface,y===.04?'road':'stone');
  group.add(new T.Mesh(geom(vertices),surface));
 }
 const streets=Array.isArray(roads)?roads.map(([x,y,u,v,w])=>[[x,y],[u,v],w||8]):[];
 if(roads?.points){
  const xy=roads.points.map(([x,y])=>[(x-127)*88600,(37.2-y)*111195]);

  for(const e of roads.edges){
   const a=xy[e.a],b=xy[e.b];
   if(a[0]<bounds.min.x||a[0]>bounds.max.x||a[1]<bounds.min.y||a[1]>bounds.max.y)continue;
   streets.push([a,b,e.width||8]);
  }
 }
 function inRoad(x,z,pad=0){
  return streets.some(([[a,b],[c,d],width])=>{
   const dx=c-a,dz=d-b,lim=width/2+pad;
   if(Math.abs(a-x)>Math.abs(dx)+lim||Math.abs(b-z)>Math.abs(dz)+lim)return false;
   const t=T.MathUtils.clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1),0,1);
   return (a+t*dx-x)**2+(b+t*dz-z)**2<lim*lim;
  });
 }
 const line=[];
 for(let m=0;m<path.length;m+=2){
  const a=path.at(m),b=path.at(m+2);
  const mid=path.at(m+1);
  if(!inRoad(...mid))line.push([a,b,inRoad(...mid,1.9)?1.12:2.15]);

 }
 ribbon(line,w=>w,.143,0xe1d1b9);
 ribbon(line,.14,.149,0xd1a13e);
 // Instanced street furniture and individual frontage details.
 // Cosmetic streetscape details, separate from mapped outlines.
 const bed=new T.CylinderGeometry(.5,.5,1,16);
 const batches=new Map(),stick=new T.BoxGeometry(),leaves=new T.DodecahedronGeometry(.5,1);
 function instance(c,x,y,z,w,h,d,yaw=0,geometry=stick){
  if(!batches.has(c))batches.set(c,{geometry,matrices:[]});
  const matrix=new T.Matrix4().makeRotationY(yaw).scale(new T.Vector3(w,h,d)).setPosition(x,y,z);
  batches.get(c).matrices.push(matrix);
 }
 // Keep long walks from rendering every distant tree on mobile.
 const chunks=[],occluders=[],hidden=new T.Matrix4().makeTranslation(0,-200,0);
 function flush(start){
  const chunk=new T.Group();
  for(const [color,{geometry,matrices}] of batches){
   const inst=new T.InstancedMesh(geometry,new T.MeshLambertMaterial({color}),matrices.length);
   matrices.forEach((m,i)=>inst.setMatrixAt(i,m));chunk.add(inst);
   if(geometry===leaves||color===0x795535||color===0x344655||color===0xffe9ac)
    occluders.push({inst,matrices,mask:new Uint8Array(matrices.length),chunk});
  }
  batches.clear();group.add(chunk);chunks.push({start,chunk});
 }
 streetSection(group,streets,env,ribbon,instance);
 const terrain=streetLand(group,env,path,streets,instance,ribbon,scale);
 // Keep mapped objects independent of the moving roadside detail window.
 flush(null);
 for(let i=0;i<path.length;i+=2){
  if(i && i%256===0)flush(i-256);
  const [x,z]=path.at(i),[u,v]=path.at(i+1),yaw=Math.atan2(u-x,v-z);
  if(!inRoad(x,z))instance(0xcfbea6,x,.148,z,inRoad(x,z,1.9)?2.21:4.25,.006,.026,yaw);
  if(i%4===0&&!inRoad(x,z))instance(0xf9cf62,x,.154,z,.31,.012,.62,yaw);
  if(i%8!==4)continue;
  for(const side of [-1,1]){
   let px,pz,off=3.05;
   for(;off<14;off+=1.4){
    px=x+Math.cos(yaw)*side*off;pz=z-Math.sin(yaw)*side*off;
    if(!inRoad(px,pz,1.55))break;
   }
   if(off>=14)continue;
   if(nearby.some(r=>(px-r[0])**2+(pz-r[1])**2<16))continue;
   if((i+4)%48===0&&side===-1){
    instance(0x213f51,px,2.3,pz,.14,4.6,.14);
    instance(0x213f51,px-.42*Math.cos(yaw)*side,4.56,pz+.42*Math.sin(yaw)*side,.98,.15,.18,yaw);
    instance(0xffebb8,px-.88*Math.cos(yaw)*side,4.49,pz+.88*Math.sin(yaw)*side,.55,.1,.44,yaw);
   }else if(i%64===20&&side===-1){
    for(let j=0;j<4;j++)instance(0xaa6d3d,px,.48+j*.012,pz,.55,.045,1.85,yaw);
    for(let j=0;j<3;j++)instance(0x975a31,px-.26*Math.cos(yaw),.71+j*.14,pz+.26*Math.sin(yaw),.07,.11,1.85,yaw);
    for(const k of [-1,1])instance(0x31464a,px+k*.72*Math.sin(yaw),.27,pz+k*.72*Math.cos(yaw),.48,.46,.11,yaw);
   }else if((i+4)%24===0&&side===1){
    instance(0x344655,px,1.8,pz,.12,3.6,.12);
    instance(0xffe9ac,px,3.63,pz,.46,.52,.46);
    instance(0x344655,px,3.95,pz,.58,.11,.58);
   }else{
    const size=3.65+Math.sin(i*5.68+side)*1.08;
    const fall=Math.cos(i*1.437+side)>.63;
    for(let j=0;j<5;j++){
     const a=j*2.4+i*3.781,b=size*.32;
     instance(fall?0xc98934:0x457447,px+b*Math.sin(a),3.21+.31*Math.cos(a*4),pz+b*Math.cos(a),size*.59,size*.56,size*.54,a,leaves);
    }
    if(i%32===12){
     for(let j=-3;j<=3;j++){
      const u=px+j*.65*Math.sin(yaw),w=pz+j*.65*Math.cos(yaw);
      instance(0x4b7c3a,u,.44,w,1.13,.81,.97,yaw,leaves);
      instance(j%2?0xffce64:0xf29c95,u,.78,w,.34,.26,.4,yaw,leaves);
     }
    }
    instance(0x6a8459,px+.36,.077,pz+.26,size*.92,.012,size*.75,yaw,bed);
    instance(0x795535,px,1.42,pz,.32,2.84,.32);
    instance(0x427640,px,3.3,pz,size,size,size,0,leaves);
    instance(fall?0xd8a13c:0x72a445,px+.45,4.16,pz-.17,size*.77,size*.75,size*.8,0,leaves);
    instance(fall?0xd18a3e:0x579243,px-.53,3.64,pz+.47,size*.8,size*.74,size*.81,0,leaves);
    instance(0x759564,px,.062,pz,1.8,.06,2.6,yaw);
   }

  }
 }
 flush((chunks.length-1)*256);
 const shade=new T.Mesh(new T.CircleGeometry(.54,22),new T.MeshBasicMaterial({color:0x1b302c,transparent:true,opacity:.35}));
 shade.rotation.x=-Math.PI/2;group.add(shade);
 const trimMat=new T.MeshLambertMaterial();
 function frontage(root,edge,dx,dz,shop){
  const poses=[],colors=[],h=root.userData.h;
  let yaw=edge.angle;
  if((dx-edge.x)*Math.sin(yaw)+(dz-edge.z)*Math.cos(yaw)<0)yaw+=Math.PI;
  const w=Math.min(edge.w-.16,48);
  const part=(c,u,y,v,b,a,d)=>{
   poses.push(new T.Matrix4().makeScale(b,a,d).setPosition(u,y,v));colors.push(new T.Color(c));
  };
  const dark=0x304550,cream=0xe6e0ce;
  part(dark,0,.23,.08,w,.46,.17);
  part(cream,0,h,.1,w,.34,.34);
  const count=Math.floor(w/4.6);
  for(let i=1;i<count;i++)part(cream,w*(i/count-.5),h*.5,.08,.14,h,.21);
  for(let i=1;i<Math.min(15,Math.floor(h/3.15));i++){
   const y=i*h/Math.floor(h/3.15);
   part(i%3?0xc1c7c6:0x677782,0,y,.1,w,.16,.32);
   if(h>22&&w>6&&i%2===0)for(const s of [-1,1]){
    part(0xe6e5db,s*w*.29,y,.38,w*.29,.18,.8);
    part(0x527484,s*w*.29,y+.56,.72,w*.29,.89,.09);
    part(dark,s*w*.29,y+1,.75,w*.29,.06,.12);
   }
  }
  part(dark,0,1.34,.23,2.21,2.68,.21);
  for(const side of [-1,1]){
   part(0x7096a0,side*.52,1.3,.36,.94,2.44,.07);
   part(cream,side*.13,1.2,.43,.045,.64,.08);
  }
  if(shop){
   for(let j=0;j<12;j++){
    const x=(j-5.5)*Math.min(w,10)/12;
    part(j%2?0xf6ddb7:0x227466,x,2.66,.58,Math.min(w,10)/12,.13,1.08);
    part(j%2?0xffe6c0:0x247865,x,2.54,1.07,Math.min(w,10)/12,.24,.08);
   }
  }else part(cream,0,2.81,.55,2.82,.25,1.12);
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),trimMat,poses.length);
  poses.forEach((m,i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,colors[i])});
  mesh.position.set(edge.x,0,edge.z);mesh.rotation.y=yaw;root.add(mesh);
  root.userData.front=edge;
 }
 let nearbyName="";
 let lastX=Infinity,lastZ=0,angle;
 function stream(x,z){
  lastX=x;lastZ=z;
  const dist=r=>(r[0]-x)**2+(r[1]-z)**2;
  const keep=new Set(nearby.filter(r=>dist(r)<155**2).sort((a,b)=>dist(a)-dist(b)).slice(0,78));
  for(const [r,root] of buildings)if(!keep.has(r)){remove(root);buildings.delete(r);}
  let signs=0;nearbyName="";
  for(const row of keep){
   if(!buildings.has(row)){const root=building(row,styles);buildings.set(row,root);group.add(root);}
   const root=buildings.get(row),d=root.userData,dx=x-row[0],dz=z-row[1];
   if(!d.edges.length||dist(row)>100**2)continue;
   if(!d.front){
    const best=d.edges.reduce((a,b)=>Math.hypot(dx-a.x,dz-a.z)-Math.min(a.w,12)*.52<Math.hypot(dx-b.x,dz-b.z)-Math.min(b.w,12)*.52?a:b);
    frontage(root,best,dx,dz,row[5].length>0);
   }
   if(!d.names.length||signs>=12)continue;
   if(!nearbyName&&row[5].length)nearbyName=row[5].join(" · ");
   if(!d.sign){d.sign=signFor(root,d.front);placeSign(d.sign,d.front,dx,dz);d.sign.position.y=3.4;}
   signs++;
  }
 }
 parent.add(group);
 return {group,path,terrain,dispose(){
  const materials=new Set([...styles,trimMat]),geos=new Set();
  group.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.material)materials.add(o.material);if(o.geometry)geos.add(o.geometry)});
  materials.forEach(m=>{m.map?.dispose();m.dispose()});geos.forEach(g=>g.dispose());group.removeFromParent();
 },map:{blocks:nearby,streets,points},get nearest(){return nearbyName;},draw(t,back,actor,camera,orbit=0,view=0,dt=.033,speed=1.45){
  const fast=T.MathUtils.smoothstep(speed,5,145),look=Math.min(path.length/3,5+fast*16);
  const m=t*path.length,[x,z]=path.at(m),a=path.at(m-look),b=path.at(m+look);
  for(const {start,chunk} of chunks)chunk.visible=start===null||Math.abs(m-start-128)<420;
  if(Math.hypot(x-lastX,z-lastZ)>14)stream(x,z);
  const target=Math.atan2(b[0]-a[0],b[1]-a[1])+(back?Math.PI:0);
  if(angle==null)angle=target;
  angle+=Math.atan2(Math.sin(target-angle),Math.cos(target-angle))*(1-Math.exp(-dt*(6+fast*4)));
  const altitude=400+terrain.level(x,z)*scale;
  ground.position.set(x,0,z);shade.position.set(x,.163,z);
  actor.position.set(x*scale,altitude+.1,z*scale);actor.rotation.y=angle;actor.visible=view!==1;
  const sx=Math.sin(angle+orbit),sz=Math.cos(angle+orbit);
  // Keep the sightline to the entire character clear even during a sideways swipe.
  for(const {inst,matrices,mask,chunk} of occluders){
   if(!chunk.visible)continue;
   for(let i=0;i<matrices.length;i++){
    const e=matrices[i].elements,dx=e[12]-x,dz=e[14]-z;
    const depth=Math.max(0,Math.min(5.8/scale,-dx*sx-dz*sz));
    const blocked=Number((dx+depth*sx)**2+(dz+depth*sz)**2<2.92**2);
    if(mask[i]===blocked)continue;
    mask[i]=blocked;inst.setMatrixAt(i,blocked?hidden:matrices[i]);inst.instanceMatrix.needsUpdate=true;
   }
  }
  const offset=view===1?0:view===2?10:3.65+fast*2;
  camera.position.set(x*scale-sx*offset,altitude+(view===1?1.08:view===2?26+fast*15:1.94+fast*2.7),z*scale-sz*offset);
  camera.lookAt(x*scale+sx*3,altitude+(view===1?1.02:.69),z*scale+sz*3);
  for(const root of buildings.values()){
   const dx=root.position.x-x,dz=root.position.z-z;
   const along=dx*sx+dz*sz,side=Math.abs(dx*sz-dz*sx);
   root.visible=view===2||!(along<0&&side<11&&along>-29);
  }
 }};
}
