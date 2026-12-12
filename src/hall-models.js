// World coordinates use Dongtan metres. The plaza viewer uses the same geometry at display scale.
// Front elevations are interpretations. See data/public-architecture.md for sources.
import * as T from './game/three.module.js';
export const halls=new Map([
 ['cityhall',[-23521,34,-.7,106,26,'화성시청','남양읍 · 본관 5층']],
 ['dongtan-office',[-12,308,0,82,38,'동탄구청','그린파킹파크 · 8층']],
 ['byeongjeom-office',[-5406,-976,-.015,71,15,'병점구청','병점3로 · 본관 3층']],
 ['hyohaeng-office',[-12192,-1028,.96,57,10,'효행구청','봉담읍 · 본관 4층']],
 ['manse-office',[-15272,6983,Math.PI/2,250,176,'만세구청','화성종합경기타운 · 1층 동측']]
]);
export function buildHall(id){
 const [,,,W,D,name]=halls.get(id),root=new T.Group(),items=new Map(),o=new T.Object3D();
 root.name=name;
 function solid(shape,c,x,y,z,w,h,d,ry=0,rx=0,rz=0){
  if(!items.has(shape))items.set(shape,[]);
  o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.set(w,h,d);o.updateMatrix();
  items.get(shape).push([o.matrix.clone(),new T.Color(c)]);
 }
 const box=(...a)=>solid('box',...a),pole=(...a)=>solid('pole',...a);
 const white='#f3f2eb',silver='#bac6cb',ink='#223948',steel='#637684';
 function sign(str,x,y,z,w,h,bg,fg,angle=0){
  const cv=document.createElement('canvas');cv.width=1024;cv.height=Math.max(100,Math.round(1024*h/w));
  const ctx=cv.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,1024,cv.height);
  ctx.fillStyle=fg;ctx.font='bold '+Math.round(cv.height*.71)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(str,512,cv.height*.51,950);
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,toneMapped:false}));
  mesh.position.set(x,y,z);mesh.rotation.y=angle;root.add(mesh);
 }
 function lobby(z,w,bg,x=0){
  box(ink,x,2.06,z+.7,w,4.12,1.6);
  for(let i=0;i<8;i++){
   const u=x+((i+.5)/8-.5)*w;
   box(i===3||i===4?'#234453':'#609398',u,1.9,z+1.55,w/8-.12,3.6,.14);
   box(silver,u,1.25,z+1.66,w/8,.09,.1);
  }
  for(const k of [-1,1]){
   pole(silver,x+k*w*.47,2,z+3.3,.36,4,.36);
   box(white,x+k*.25,1.39,z+1.76,.07,.68,.09);
  }
  box(bg,x,4.34,z+2,w+1.4,1.1,4.3);
  box(silver,x,4.95,z+2,w+1.6,.13,4.45);
  sign(name.split('').join(' '),x,4.36,z+4.17,Math.min(w,10),1.02,bg,'#fff');
  for(let k=0;k<4;k++)box('#bcc3c2',x,.08+k*.09,z+3.5-k*.4,w+1,.16+k*.18,4.4-k*.8);
 }
 function wing(x,z,w,d,n,stone,glass,pitch=4,spacing=2.5){
  const h=n*pitch;
  box(stone,x,h/2,z-d/2,w,h,d);
  box(silver,x,h+.15,z-d/2,w+.35,.32,d+.35);
  box('#89959b',x,h+.36,z-d/2,w-.5,.15,d-.5);
  for(let f=0;f<n;f++){
   const y=f*pitch+pitch*.52;
   for(const a of [-1,1]){
    const edge=z+(a-1)*d/2;
    const count=Math.max(1,Math.round(w/spacing)),step=w/count;
    box(glass,x,y,edge+a*.08,w-.46,pitch*.65,.16);
    for(let i=0;i<count;i++){
     const X=x-w/2+step*(i+.5);
     box(stone,X-step*.48,y,edge+a*.2,step*.105,pitch*.72,.23);
     box(steel,X,y,edge+a*.17,.057,pitch*.65,.08);
     if((i*13+f*17)%5<2)box('#86a7ae',X,y+pitch*.17,edge+a*.18,step*.83,pitch*.25,.04);
    }
    box(silver,x,y-.63,edge+a*.24,w-.3,.075,.12);
    box(stone,x,y+pitch*.345,edge+a*.18,w+.13,.2,.55);
    const side=x+a*w/2;
    for(let j=1;j<d-1;j+=2.5)box(glass,side+a*.06,y,z-j-.65,.15,pitch*.62,1.62);
   }
  }
  for(let i=-1;i<=1;i++){
   box('#abb6bb',x+i*3,h+.94,z-d*.53,2.65,1.3,2.42);
   box(steel,x+i*3,h+1.62,z-d*.53,2.32,.09,2.06);
  }
 }
 const Z=D/2;
 if(id==='byeongjeom-office'){
  wing(-7.5,Z,56,D,3,white,'#34736e',4.05,3.1);
  wing(28,Z,15,8,3,white,'#447979',4.05,3);
  for(let i=-5;i<=5;i++)box(white,i*6.38,6.14,Z+.35,.49,12.28,.72);
  box('#e3e6e2',-3,6.4,Z+.55,12.6,12.8,1.3);
  for(let k=0;k<6;k++)box('#367673',-8+k*2,8.3,Z+1.27,1.78,6.55,.18);
  sign('화성특례시  병점구청',-3,12.23,Z+1.27,12.3,1.34,white,'#163952');
  lobby(Z+1.2,11,'#27495b',-3);
 }else if(id==='hyohaeng-office'){
  wing(0,Z,W,D,3,'#e8eaea','#374f61',4.15,2.7);
  wing(-18,Z-9,11,22,3,'#acb5bc','#3d535e',4.15);
  wing(-1,Z-1,30,9,4,'#b4bec4','#374e5b',4.15);
  box('#697884',-4,8.95,Z+.66,9,17.9,1.55);
  for(let i=0;i<5;i++)box('#284959',-7.15+i*1.56,10,Z+1.49,1.32,9.9,.15);
  for(const k of [-1,1])box(white,-4+k*4.4,8.95,Z+1.52,.51,18,1.24);
  sign('효행구청',-4,16.48,Z+1.52,8.4,1.93,'#526579','#fff');
  lobby(Z+1.6,10,'#364c59',-4);
 }else if(id==='cityhall'){
  for(let i=-3;i<=3;i++){
   const a=i*.105,r=143,x=r*Math.sin(a),z=Z+r*(Math.cos(a)-1);
   const g=new T.Group(),save=items.get('box')?.length||0;
   wing(0,0,15.2,22,Math.abs(i)===3?4:5,'#e7e5dc','#2b706f',4.05,2.16);
   g.rotation.y=a;g.position.set(x,0,z);g.updateMatrix();
   for(const [m]of items.get('box').slice(save))m.premultiply(g.matrix);
  }
  wing(0,Z+2,14,14,5,'#e8e7de','#297069',4.12,1.8);
  pole(white,0,21.33,Z-4,15,1.75,14);
  sign('화 성 시 청',0,19.72,Z+2.51,13,2,white,'#185378');
  lobby(Z+2.2,13,'#2c6865');
  const X=-19,z=Z+13;
  pole('#958c7d',X,.49,z,6,.98,6);
  for(let i=-1;i<=1;i++)box('#b0a38d',X+i*.91,7,z,.8,15-Math.abs(i)*2,.8);
  solid('orb','#60859a',X,4.6,z+1.45,3.45,3.45,3.45);
  solid('ring','#d4c9b6',X,5.4,z+1.65,5.6,9,5,.1,.3,-.59);
 }else if(id==='dongtan-office'){
  wing(0,Z,W,D,8,'#dfe3e4','#344852',3.62,2.7);
  for(let k=0;k<4;k++){
   const w=k%2?D:W,a=k*Math.PI/2;
   function panel(c,x,y,z,b,h,d,r=0){
    const t=(k%2?W:D)/2+z;
    box(c,Math.cos(a)*x+Math.sin(a)*t,y,Math.cos(a)*t-Math.sin(a)*x,b,h,d,a,0,r);
   }
   for(const i of [-.36,.29])panel('#bd3034',i*w,15,.47,w*.105,27,1);
   for(let i=0;i<6;i++){
    const y=3+i*3.82,dy=5.38;
    panel(white,-w*.17,y+dy/2,1,Math.hypot(w*.66,dy),1.96,.38,Math.atan2(dy,w*.66));
    panel(white,w*.33,y+dy,1,w*.34,1.96,.38);
   }
   for(const y of [17.6,21.24,24.86]){
    panel('#355569',0,y,1.31,w*.55,2.58,.54);
    for(let i=-8;i<=8;i++)panel(silver,i*w*.032,y,1.65,.15,2.66,.25);
    panel(white,0,y-1.43,1.33,w*.56,.39,1.03);
   }
   panel(white,0,29,1,w+.5,.72,1.9);
  }
  sign('동탄구청',-W/2-1.87,27.65,0,15.5,2.46,'#fafafa','#143957',-Math.PI/2);
  sign('동탄구청    |    그린파킹파크',0,27.65,Z+1.6,32,2.42,'#fafafa','#17415a');
  lobby(Z+1.3,14,'#274453');
 }else{
  // East stand, curved seating tiers and a rising silver roof around the oval.
  const N=96;
  for(let i=0;i<N;i++){
   const a=i*2*Math.PI/N,s=Math.sin(a),c=Math.cos(a),h=20+10*c*c;
   const yaw=Math.atan2(125*s,88*c),width=2*Math.PI*Math.hypot(125*c,88*s)/N;
   function arc(col,y,inset,w,height,depth,tilt=0){
    box(col,125*s-inset*Math.sin(yaw),y,88*c-inset*Math.cos(yaw),w,height,depth,yaw,tilt);
   }
   arc('#d7dcdd',5,3,width+.24,10,6.1);
   arc('#28495a',2.7,-.13,width*.93,4.78,.32);
   arc('#698894',7.4,-.16,width*.92,2.9,.33);
   arc('#abb9bf',h*.48,1,.72,h*.96,1.52);
   arc('#e6edef',10.13,.5,width+.4,1.25,5.5);
   arc('#b8c6ce',h-.31,11,width+.72,1.1,34,.15);
   arc('#f4f7f9',h-2.88,-5.75,width+.91,1.5,.97);
   arc('#8b9faa',h-1,11,.3,1.28,34,.15);
   for(let j=0;j<4;j++)arc(j%2?'#376791':'#6197b8',14-j*2,8+j*4,width+.18,1.3,5,.38);
  }
  pole('#ae6051',0,.14,0,190,.23,119);
  pole('#538f63',0,.3,0,169,.19,98);
  for(let j=-5;j<=5;j++)box(j%2?'#568e4a':'#609750',j*9.6,.49,0,9.61,.12,68);
  for(let i=-4;i<=4;i++){
   box('#b5c7cb',i*4,4.2,Z-.25, .25,8.4,1.2);
   if(Math.abs(i)>2)box('#b3c5cb',i*4,4.95,Z+.1,3.95,.35,1.5);
  }
  for(const x of [-11,11]){
   pole('#e2e8eb',x,2.46,Z+3.3,.45,4.92,.45);
   box('#1e4c68',x,2.54,Z+3.3,1.6,2.8,.55);
  }
  box('#cfdbe1',0,4.58,Z+2.7,26,.35,4.4);
  sign('화성종합경기타운',0,8.34,Z+.76,25,2.52,'#233b50','#fff');
  lobby(Z+.5,17,'#153b57');
  sign('만 세 구 청',0,5.77,Z+4.75,16.9,2.2,'#123a57','#fff');
 }
 for(const [shape,list] of items){
  const geometry=shape==='box'?new T.BoxGeometry():shape==='pole'?new T.CylinderGeometry(.5,.5,1,28):shape==='orb'?new T.SphereGeometry(.5,24,16):new T.TorusGeometry(.5,.023,8,48);
  const m=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({roughness:.67,metalness:.12}),list.length);
  list.forEach(([matrix,color],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,color)});
  m.userData.hall=true;m.castShadow=m.receiveShadow=true;root.add(m);
 }
 return root;
}
