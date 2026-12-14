// A north-up orthographic camera shares the driving renderer while simulation is paused.
export function cityRelief(T,renderer,ring,roads,district,refresh,isOpen){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,1,260000);
 scene.background=new T.Color('#cde6ed');
 const sun=new T.DirectionalLight(0xfff6e3,2.1);
 sun.position.set(-3,5,2);scene.add(sun,new T.HemisphereLight(0xf4fbff,0xe2dbbc,1.58));
 function surface(points,color,height){
  const shape=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)));
  const mesh=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshBasicMaterial({color,toneMapped:false,side:T.DoubleSide}));
  mesh.rotation.x=-Math.PI/2;mesh.position.y=height;scene.add(mesh);
 }
 if(ring.length>2)surface(ring,0xe2ecd2,-1);
 const points=roads.streetIndex.points;
 for(const major of [false,true]){
  let count=0;
  for(const e of roads.edges)if((e.width>=10)===major)count++;
  const pos=new Float32Array(count*6);
  let offset=0;
  for(const e of roads.edges){
   if((e.width>=10)!==major)continue;
   const [x,z]=points[e.a],[a,b]=points[e.b],y=major?1:0;
   pos.set([x,y,z,a,y,b],offset);offset+=6;
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.BufferAttribute(pos,3));
  scene.add(new T.LineSegments(geometry,new T.LineBasicMaterial({color:major?0x526a7e:0x96a89b,toneMapped:false})));
 }
 const box=new T.BoxGeometry(),mat=new T.MeshLambertMaterial({toneMapped:false});
 const palette=[0xd9bca6,0xe4d7bf,0x9ab4c3,0xd4e2e8,0x9dbdc4].map(c=>new T.Color(c));
 const obj=new T.Object3D(),blocks=[];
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
   obj.position.set((l+r)/2,height/2,(t+b)/2);
   obj.scale.set((r-l)*.82,height,(b-t)*.82);obj.updateMatrix();
   mesh.setMatrixAt(n,obj.matrix);mesh.setColorAt(n++,palette[type]||palette[1]);
  }
  mesh.count=n;
  if(n){scene.add(mesh);blocks.push(mesh)}else mesh.dispose();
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
  const mid=cy+24/(scale*tilt);
  camera.position.set(cx,110000*tilt,mid+110000*sin);
  camera.lookAt(cx,0,mid);
  camera.right=w/(2*scale);camera.left=-camera.right;
  camera.top=h/(2*scale);camera.bottom=-camera.top;camera.updateProjectionMatrix();
  // Exaggerate vertical relief at city scale only.
  for(const mesh of blocks)mesh.scale.y=Math.max(1,Math.min(10,.39/scale));
  renderer.render(scene,camera);
  ctx.drawImage(renderer.domElement,0,0,w,h);
  if(remaining.length)void populate();
 };
}
