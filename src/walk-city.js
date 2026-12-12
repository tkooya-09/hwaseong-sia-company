import {finish} from './surface-light.js';
import * as T from './game/three.module.js';
import {shore,islands} from './dongtan-lake.js?v=walk3';

let cache;
export function cityData(){
 return cache??=Promise.all([fetch('./data/walk-city.gz?v=school196').then(async r=>{
  if(!r.ok)throw Error('walk-city');
  return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
 }),fetch('./data/walk-local.json?v=school196').then(r=>r.json()),fetch('./data/walk-streets.json?v=school196').then(r=>r.json())]).catch(e=>{cache=null;throw e;});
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
 root.userData={edges:edges.filter(e=>e.w>=3),names:shops.length?shops:(name&&!/^\d+$/.test(name)?[name]:[])};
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
 root.traverse(o=>{o.geometry?.dispose();if(o.material?.isMeshBasicMaterial){o.material.map?.dispose();o.material.dispose();}});
 root.removeFromParent();
}
export function cityLayer(parent,points,rows,roads){
 const group=new T.Group();parent.add(group);
 const path=track(points),buildings=new Map(),scale=.6;
 group.position.y=400;group.scale.setScalar(scale);
 const styles=Array.from({length:7},(_,i)=>new T.MeshLambertMaterial({side:T.DoubleSide,color:i===6?0x8c9598:i===5?0x97b9bd:0xffffff,map:i===6?null:facade(i===5?2:i)}));
 const ground=new T.Mesh(new T.PlaneGeometry(620,620),new T.MeshBasicMaterial({color:0xacc394}));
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
   vertices.push(x-u,y,z-v,x+u,y,z+v,a+u,y,b+v,x-u,y,z-v,a+u,y,b+v,a-u,y,b-v);
  }
  const surface=new T.MeshBasicMaterial({color,side:T.DoubleSide});
  if(y===.04||y===.03||y===.08)finish(surface,y===.04?'road':'stone');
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
 ribbon(streets,w=>w/2+1.05,.03,0xc5bfb1);ribbon(streets,w=>w/2,.04,0x606b75);ribbon(streets.filter(s=>s[2]>=6),.075,.05,0xffce55);
 const line=points.slice(1).map((b,i)=>[points[i],b]);
 ribbon(line,2.15,.08,0xebddc3);ribbon(line,.13,.092,0x049878);
 // Cosmetic streetscape details, separate from mapped outlines.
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
 for(let i=0;i<path.length;i+=2){
  if(i && i%256===0)flush(i-256);
  const [x,z]=path.at(i),[u,v]=path.at(i+1),yaw=Math.atan2(u-x,v-z);
  instance(0xcfbea6,x,.085,z,4.25,.006,.026,yaw);
  if(i%8!==4)continue;
  for(const side of [-1,1]){
   const px=x+Math.cos(yaw)*side*3.05,pz=z-Math.sin(yaw)*side*3.05;
   // Keep the decorative trees out of mapped intersections.
   if(Array.isArray(roads)&&streets.some(([[ax,az],[bx,bz],width])=>{
    const dx=bx-ax,dz=bz-az;
    if(Math.abs(ax-px)>Math.abs(dx)+width||Math.abs(az-pz)>Math.abs(dz)+width)return false;
    const t=Math.min(1,Math.max(0,((px-ax)*dx+(pz-az)*dz)/(dx*dx+dz*dz||1)));
    return (px-ax-t*dx)**2+(pz-az-t*dz)**2<(width/2+.8)**2;
   }))continue;
   if((i+4)%24===0&&side===1){
    instance(0x344655,px,1.8,pz,.12,3.6,.12);
    instance(0xffe9ac,px,3.63,pz,.46,.52,.46);
    instance(0x344655,px,3.95,pz,.58,.11,.58);
   }else{
    const size=3.4+Math.sin(i+side)*.55;
    instance(0x795535,px,1.42,pz,.32,2.84,.32);
    instance(0x427640,px,3.3,pz,size,size,size,0,leaves);
    instance(0x72a445,px+.45,4.16,pz-.17,size*.77,size*.75,size*.8,0,leaves);
    instance(0x579243,px-.53,3.64,pz+.47,size*.8,size*.74,size*.81,0,leaves);
    instance(0x759564,px,.062,pz,1.8,.06,2.6,yaw);
   }
   instance(0xddd8c9,x+Math.cos(yaw)*side*2.19,.095,z-Math.sin(yaw)*side*2.19,.18,.12,8,yaw);
  }
 }
 flush(chunks.length*256);
 const shade=new T.Mesh(new T.CircleGeometry(.65,22),new T.MeshBasicMaterial({color:0x1b302c,transparent:true,opacity:.35}));
 shade.rotation.x=-Math.PI/2;group.add(shade);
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
   if(!d.names.length||!d.edges.length||signs>=12||dist(row)>95**2)continue;
   if(!nearbyName&&row[5].length)nearbyName=row[5].join(" · ");
   const score=e=>Math.hypot(e.x-dx,e.z-dz)-Math.min(e.w,12)*.6;
   const e=d.edges.reduce((a,b)=>score(a)<score(b)?a:b);
   d.sign??=signFor(root,e);placeSign(d.sign,e,dx,dz);signs++;
  }
 }
 return {group,path,map:{blocks:nearby,streets,points},get nearest(){return nearbyName;},draw(t,back,actor,camera,orbit=0){
  const m=t*path.length,[x,z]=path.at(m),a=path.at(m-5),b=path.at(m+5);
  for(const {start,chunk} of chunks)chunk.visible=Math.abs(m-start-128)<420;
  if(Math.hypot(x-lastX,z-lastZ)>14)stream(x,z);
  const target=Math.atan2(b[0]-a[0],b[1]-a[1])+(back?Math.PI:0);
  if(angle==null)angle=target;
  angle+=Math.atan2(Math.sin(target-angle),Math.cos(target-angle))*.15;
  ground.position.set(x,0,z);shade.position.set(x,.11,z);
  actor.position.set(x*scale,400.1,z*scale);actor.rotation.y=target;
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
  camera.position.set(x*scale-sx*5.8,403.25,z*scale-sz*5.8);
  camera.lookAt(x*scale+sx*2,400.72,z*scale+sz*2);
  for(const root of buildings.values()){
   const dx=root.position.x-x,dz=root.position.z-z;
   const along=dx*sx+dz*sz,side=Math.abs(dx*sz-dz*sx);
   root.visible=!(along<0&&side<11&&along>-29);
  }
 }};
}
