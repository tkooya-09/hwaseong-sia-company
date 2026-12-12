// Join adjacent cross sections in world space, including across streamed tiles.
export function streetJoins(points,roads){
 const adjacent=new Map();
 function add(i,j){
  if(!adjacent.has(i))adjacent.set(i,[]);
  adjacent.get(i).push(j);
 }
 for(const [,ids] of roads)for(let k=1;k<ids.length;k++){
  add(ids[k-1],ids[k]);add(ids[k],ids[k-1]);
 }
 return (i,j)=>{
  const pair=adjacent.get(i);
  if(pair?.length!==2)return 0;
  const [x,z]=points[i],[u,v]=points[j],[a,b]=points[pair[0]===j?pair[1]:pair[0]];
  const dx=u-x,dz=v-z,px=a-x,pz=b-z;
  const den=Math.hypot(dx,dz)*Math.hypot(px,pz)-dx*px-dz*pz;
  if(den<1e-6)return 0;
  const shift=(dx*pz-dz*px)/den;
  return Math.abs(shift)<.85?shift:0;
 };
}
export function roadFrame(a,b,first,last,width){
 const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),ux=dx/len,uz=dz/len;
 // Keep short bends from folding over on the inner shoulder.
 const scale=Math.min(1,.92*len/((width/2+2.5)*(Math.abs(first)+Math.abs(last))||1));
 return (t,w,h)=>{
  const q=t+w*scale*(first+(last-first)*t/len);
  return [a[0]+ux*q-uz*w,h,a[1]+uz*q+ux*w];
 };
}

// One shared sheet for sliding windows, balcony rails and recessed entry doors.
export function homeSheet(T){
 const c=document.createElement('canvas');c.width=1024;c.height=256;
 const g=c.getContext('2d');
 for(let i=0;i<4;i++){
  g.save();g.translate(i*256,0);
  const rect=(col,x,y,w,h)=>{g.fillStyle=col;g.fillRect(x,y,w,h);};
  rect('#343b3c',0,0,256,256);rect('#dfdcd2',5,7,246,246);
  const glass=g.createLinearGradient(0,10,0,245);
  glass.addColorStop(0,'#253745');glass.addColorStop(.38,'#89a9b5');glass.addColorStop(.69,'#576c70');glass.addColorStop(1,'#273535');
  rect(glass,11,13,234,225);
  if(i===3){
   rect('#574640',11,94,234,148);
   for(let j=0;j<7;j++)rect('#806456',16,98+j*20,224,17);
   rect('#d4c7a3',192,103,9,46);
   rect('#252d34',11,83,234,10);
  }else{
   for(let j=0;j<8;j++)rect(j%2?'#ebe8d78a':'#e2dbca66',12+j*6,16,6,219);
   rect('#ffffff20',73,15,36,221);
   rect('#313c41',117,12,14,226);rect('#efeee5',120,12,7,226);
   rect('#d8d8ce',10,68,235,6);
   if(i===1)for(let y=22;y<173;y+=10)rect('#e8e6d8c0',133,y,109,6);
   if(i===2){
    for(let x=12;x<250;x+=21)rect('#293640',x,157,5,87);
    rect('#34434a',4,153,248,10);
   }
  }
  rect('#1c2a3038',10,12,235,16);rect('#888780',0,243,256,13);
  g.restore();
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map;
}

// Procedural verge planting. Keep roads and the bounding boxes of homes clear.
export function verges(data,neighbors){
 const occupied=[];
 for(const [ring] of neighbors){
  let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
  for(const [x,z] of ring){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,z);b=Math.max(b,z);}
  occupied.push([l-1,r+1,t-1,b+1]);
 }
 const open=(x,z)=>!occupied.some(([l,r,t,b])=>x>=l&&x<=r&&z>=t&&z<=b);
 data.open=open;
 for(const [dir,[a,b],w,,,,,bridge] of data.roads){
  if(bridge)continue;
  const [x,z]=data.points[a],[u,v]=data.points[b],len=Math.hypot(u-x,v-z),dx=(u-x)/len,dz=(v-z)/len;
  for(const side of [-1,1])for(let t=6;t<len-4;t+=7){
   const seed=(Math.imul(a,73856093)^Math.imul(side*t,19349663))>>>0;
   const shrub=seed%4!==1;
   const d=side*(w/2+(shrub?2.8:5)+seed%19*.16);
   const px=x+dx*t-dz*d,pz=z+dz*t+dx*d;
   if(!data.clear(px,pz,2)||!open(px,pz))continue;
   if(!shrub)data.canopy.push([px,pz,seed,'wood']);
   else{
    data.shrubs.push([px,pz,seed]);
    for(let k=-1;k<=1;k++)data.grass.push([px+dx*k,pz+dz*k,seed+k,'grass']);
   }
  }
 }
}

// Two continuous distant silhouettes instead of replacing hills at cell edges.
export function skyline(T,scene){
 const layers=[];
 for(const [radius,base,shade] of [[1540,53,0x566e60],[2100,100,0x637885]]){
  const n=640,g=new T.PlaneGeometry(1,1,n,1),pos=g.attributes.position;
  for(let i=0;i<=n;i++){
   const a=2*Math.PI*i/n;
   for(const k of [i,i+n+1])pos.setXYZ(k,Math.cos(a)*radius,-6,Math.sin(a)*radius);
  }
  const mesh=new T.Mesh(g,new T.MeshBasicMaterial({color:shade,side:T.DoubleSide}));
  mesh.frustumCulled=false;scene.add(mesh);layers.push({mesh,pos,n,base});
 }
 let prevX=Infinity,prevZ=Infinity;
 return (x,z)=>{
  for(const {mesh} of layers)mesh.position.set(x,0,z);
  if(Math.hypot(prevX-x,prevZ-z)<6)return;
  prevX=x;prevZ=z;
  const coast=Math.min(1,Math.max(0,(-x-35000)/4000));
  for(const {pos,n,base} of layers){
   for(let i=0;i<=n;i++){
    const a=pos.getX(i)+x*.19,b=pos.getZ(i)+z*.19;
    const h=base*(1+.31*Math.sin(a*.009+b*.003)+.23*Math.cos(b*.015-a*.004)+.09*Math.sin(a*.038+b*.025))+
      3*Math.sin(a*.13+b*.09)+2*Math.cos(b*.27);
    pos.setY(i,h*(1-.64*coast));
   }
   pos.needsUpdate=true;
  }
 };
}

export function seaTexture(T){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
 const g=canvas.getContext('2d');
 g.fillStyle='#407e8d';g.fillRect(0,0,512,512);
 let state=73219;
 const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 for(let i=0;i<11000;i++){
  const x=rand()*512,y=rand()*512,w=2+rand()*29;
  g.fillStyle=rand()<.42?'rgba(198,232,231,.25)':'rgba(8,61,81,.18)';
  g.fillRect(x,y,w,1.5);if(x+w>512)g.fillRect(x-512,y,w,1.5);
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(56,64);map.anisotropy=4;
 return map;
}
