import {bay} from './coast-map.js'
import {coast} from './jebu-outline.js'
// Rebuild the DEM on its original 120 m grid. Scanline clipping keeps out neighbouring cities.
export function landscape(T,scene,ring,alt){
 const w=526,h=331,step=120
 const geo=new T.PlaneGeometry((w-1)*step,(h-1)*step,w-1,h-1)
 geo.rotateX(-Math.PI/2);geo.translate(-54000+(w-1)*60,0,-18000+(h-1)*60)
 const pos=geo.attributes.position,indices=[],colors=new Float32Array(w*h*3)
 const low=new T.Color('#e1e8cf'),mid=new T.Color('#97bd83'),high=new T.Color('#477555'),c=new T.Color()
 for(let j=0;j<h;j++){
  const z=j*step-18000,edges=[]
  for(let i=0;i<ring.length;i++){
   const [x,y]=ring[i],[u,v]=ring[(i+1)%ring.length]
   if((y>z+60)!==(v>z+60))edges.push(x+(u-x)*(z+60-y)/(v-y))
  }
  edges.sort((a,b)=>a-b)
  let n=0
  for(let i=0;i<w;i++){
   const k=i+j*w,x=i*step-54000,a=alt(x,z)
   pos.setY(k,a)
   c.copy(low).lerp(mid,Math.min(a/95,1)).lerp(high,Math.min(1,Math.max(0,(a-85)/160))).toArray(colors,k*3)
   while(n<edges.length&&x+60>edges[n])n++
   if(n%2&&i<w-1&&j<h-1)indices.push(k,k+w,k+1,k+1,k+w,k+w+1)
  }
 }
 geo.setIndex(indices);geo.setAttribute('color',new T.BufferAttribute(colors,3));geo.computeVertexNormals()
 scene.add(new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,toneMapped:false})))
 const path=r=>r.map(([a,b])=>new T.Vector2(a,-b))
 function layer([outer,...holes],color,order){
  const s=new T.Shape(path(outer));s.holes=holes.map(r=>new T.Path(path(r)))
  const m=new T.Mesh(new T.ShapeGeometry(s),new T.MeshBasicMaterial({color,toneMapped:false,depthTest:false,depthWrite:false,side:T.DoubleSide}))
  m.rotation.x=-Math.PI/2;m.renderOrder=order;scene.add(m)
 }
 layer(bay.sea,0x76b7c7,1)
 for(const r of bay.mud)layer(r,0x9eb7aa,2)
 for(const r of [...bay.sand,...coast.beaches])layer([r],0xe4d2a7,3)
}
// A north-up orthographic camera shares the driving renderer while simulation is paused.
export function cityRelief(T,renderer,ring,roads,district,refresh,isOpen,alt=()=>0){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,1,260000);
 scene.background=new T.Color('#cde6ed');
 const sun=new T.DirectionalLight(0xfff6e3,2.1);
 sun.position.set(-3,5,2);scene.add(sun,new T.HemisphereLight(0xf4fbff,0xe2dbbc,1.58));
 if(ring.length>2)landscape(T,scene,ring,alt);
 const points=roads.streetIndex.points;
 for(const major of [false,true]){
  const steps=e=>{const [x,z]=points[e.a],[u,v]=points[e.b];return Math.max(1,Math.ceil(Math.hypot(u-x,v-z)/85))};
  let count=0;
  for(const e of roads.edges)if((e.width>=10)===major)count+=steps(e);
  const pos=new Float32Array(count*6);
  let offset=0;
  for(const e of roads.edges){
   if((e.width>=10)!==major)continue;
   const [x,z]=points[e.a],[a,b]=points[e.b],y=major?1:0;
   const n=steps(e);
   let X=x,Z=z,Y=alt(x,z)+y+2;
   for(let i=1;i<=n;i++){
    const u=x+(a-x)*i/n,v=z+(b-z)*i/n,h=alt(u,v)+y+2;
    pos.set([X,Y,Z,u,h,v],offset);offset+=6;X=u;Y=h;Z=v;
   }
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.BufferAttribute(pos,3));
  const lines=new T.LineSegments(geometry,new T.LineBasicMaterial({color:major?0x526a7e:0x96a89b,toneMapped:false,depthTest:false,depthWrite:false}));lines.renderOrder=major?5:4;scene.add(lines);
 }
 const box=new T.BoxGeometry(),mat=new T.MeshLambertMaterial({toneMapped:false});
 const palette=[0xd9bca6,0xe4d7bf,0x9ab4c3,0xd4e2e8,0x9dbdc4].map(c=>new T.Color(c));
 const obj=new T.Object3D();
 function addBlock(rows,compact){
  const mesh=new T.InstancedMesh(box,mat,rows.length);
  let n=0;
  for(const row of rows){
   let x,z,type,height,outline;
   if(compact){
    x=row[0]/4;z=row[1]/4;type=row[2];
    height=Math.max(1,row[3]||1)*(type===2?4.5:type===4?3.65:3.12)+.52;
    outline=[[x,z]];
    for(let j=6;j+1<row.length;j+=2){x+=row[j]/4;z+=row[j+1]/4;outline.push([x,z])}
   }else{
    [outline,height]=row;type=height>24?3:1;
   }
   if(!outline?.length||!Number.isFinite(height))continue;
   let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
   for(const [a,v] of outline){l=Math.min(l,a);r=Math.max(r,a);t=Math.min(t,v);b=Math.max(b,v)}
   if(r-l<2||b-t<2||r-l>300||b-t>300)continue;
   const ground=alt((l+r)/2,(t+b)/2);
   obj.position.set((l+r)/2,ground+height/2,(t+b)/2);
   obj.scale.set((r-l)*.82,height,(b-t)*.82);obj.updateMatrix();
   mesh.setMatrixAt(n,obj.matrix);mesh.setColorAt(n++,palette[type]||palette[1]);
  }
  mesh.count=n;mesh.renderOrder=6;
  if(n){scene.add(mesh)}else mesh.dispose();
 }
 addBlock(district.buildings,false);
 const remaining=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
 let busy=false;
 async function populate(){
  if(busy)return;
  busy=true;
  try{
   while(isOpen()&&remaining.length){
    const id=remaining.shift();
    try{
     const res=await fetch('./data/region/block'+id+'.gz');
     if(!res.ok)throw Error('block '+id);
     const rows=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).json();
     addBlock(rows,true);refresh();
    }catch(e){console.warn('광역 건물',e)}
    await new Promise(resolve=>setTimeout(resolve,60));
   }
  }finally{busy=false}
 }
 return function render(ctx,w,h,cx,cy,scale,tilt){
  const sin=Math.sqrt(1-tilt*tilt);
  const mid=cy+24/(scale*tilt)-alt(cx,cy)*sin/tilt;
  camera.position.set(cx,110000*tilt,mid+110000*sin);
  camera.lookAt(cx,0,mid);
  camera.right=w/(2*scale);camera.left=-camera.right;
  camera.top=h/(2*scale);camera.bottom=-camera.top;camera.updateProjectionMatrix();
  renderer.render(scene,camera);
  ctx.drawImage(renderer.domElement,0,0,w,h);
  if(remaining.length)void populate();
 };
}
