// World coordinates use Dongtan metres. The plaza viewer uses the same geometry at display scale.
// Front elevations are interpretations. See data/public-architecture.md for sources.
import {details} from './sculta-detail.js';
import * as T from './game/three.module.js';
export const halls=new Map([
 ['ai-center',[-23658.05321,-14.55919,-.831876,32,25,'AI혁신센터','남양읍 · 4층']],
 ['cityhall',[-23534.52857,50.06169,-.7,142,26,'화성시청','남양읍 · 본관 5층']],
 ['dongtan-office',[-11.98714,307.97806,-.011904,82,38,'동탄구청','그린파킹파크 · 8층']],
 ['byeongjeom-office',[-5405.98518,-976.79380,-.018524,71,15,'병점구청','병점3로 · 본관 3층']],
 ['hyohaeng-office',[-12192,-1028,.96,57,10,'효행구청','봉담읍 · 본관 4층']],
 ['manse-office',[-15272,6983,Math.PI/2,250,176,'만세구청','화성종합경기타운 · 1층 동측']]
]);
export function buildHall(id,street=false){
 const [,,,W,D,name]=halls.get(id),root=new T.Group(),items=new Map(),o=new T.Object3D();
 root.name=name;
 function solid(shape,c,x,y,z,w,h,d,ry=0,rx=0,rz=0){
  if(!items.has(shape))items.set(shape,[]);
  o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.set(w,h,d);o.updateMatrix();
  items.get(shape).push([o.matrix.clone(),new T.Color(c)]);
 }
 const box=(...a)=>solid('box',...a),pole=(...a)=>solid('pole',...a);
 // One glass batch with an illustrated skyline, shared across the entrance and curtain walls.
 const pane=(...args)=>solid('pane',...args);
 function glazing(){
  const cv=document.createElement('canvas');cv.width=512;cv.height=256;
  const g=cv.getContext('2d'),sky=g.createLinearGradient(0,0,0,256);
  for(const [t,col] of [[0,'#bcd9f4'],[.48,'#ffffff'],[.65,'#dce7e7'],[1,'#80989d']])sky.addColorStop(t,col);
  g.fillStyle=sky;g.fillRect(0,0,512,256);
  for(let j=0;j<14;j++){
   const y=148+20*Math.sin(j*3.53)+9*Math.cos(j*7);
   g.fillStyle='rgba(37,60,72,.12)';g.fillRect(38*j,y,36,256-y);
   g.fillStyle='rgba(249,239,211,.17)';
   for(let k=0;k<4;k++)g.fillRect(38*j+5,y+8+12*k,24,3);
  }
  for(const x of [35,91,340]){
   g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(x,0);g.lineTo(x+56,0);g.lineTo(x-41,256);g.lineTo(x-97,256);g.fill();
  }
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  return new T.MeshStandardMaterial({map,roughness:.27,metalness:.08});
 }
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
   pane(i===3||i===4?'#45687a':'#83b5ba',u,1.9,z+1.55,w/8-.12,3.6,.14);
   box(silver,u,1.25,z+1.66,w/8,.09,.1);
  }
  for(const k of [-1,1]){
   pole(silver,x+k*w*.47,2,z+3.3,.36,4,.36);
   box(white,x+k*.25,1.39,z+1.76,.07,.68,.09);
  }
  // Laminated canopy, tie rods and the inner revolving-door frame.
  for(let k=-3;k<=3;k++){
   const u=x+k*w/7;
   box('#8bb4bc',u,5.06,z+2,w/7-.055,.08,3.82);
   box(steel,u-w/14,5.11,z+2,.06,.13,3.94);
   box('#aac6ca',u,3.38,z+1.65,w/7-.12,.38,.055);
  }
  for(const a of [-1,1]){
   box(silver,x+a*w*.132,1.97,z+1.81,.13,3.76,.19);
   box(steel,x+a*w*.263,2.23,z+1.82,w*.16,.54,.12);
   for(let k=0;k<3;k++)box(white,x+a*w*.263,2.34-k*.11,z+1.89,w*.105,.03,.03);
  }
  // Door hardware, transom, threshold and the projecting edges of each tread.
  for(let j=0;j<4;j++){
   const edge=z+5.7-j*.8;
   box('#758187',x,.151+j*.18,edge,w+.96,.038,.045);
   box('#e6e4d8',x,.166+j*.18,edge-.061,w+.97,.018,.093);
  }
  for(let j=0;j<8;j++){
   const u=x+w*((j+.5)/8-.5);
   box('#c7e2dc',u,1.54,z+1.687,w*.108,.064,.04);
   box('#849a9f',u,2.91,z+1.71,w/8,.085,.091);
   box('#314c50',u,.81,z+1.693,w/8,.133,.083);
  }
  box('#354954',x,2.84,z+1.81,w*.26,.14,.22);
  box('#b2c0bf',x,2.84,z+1.93,.43,.075,.04);
  for(const k of [-1,1]){
   const u=x+k*w*.47;
   pole('#536569',u,.62,z+3.3,.48,.85,.48);
   for(const y of [1.04,3.65])pole(silver,u,y,z+3.3,.51,.085,.51);
   for(const y of [1.08,1.71])box(steel,x+k*.25,y,z+1.765,.08,.083,.17);
   box('#e7ece8',x+k*.25,1.39,z+1.87,.062,.71,.065);
 
  }
  // Brushed metal handrails, glazing dividers, threshold and canopy lights.
  for(let i=1;i<8;i++)box(silver,x+(i/8-.5)*w,2,z+1.68,.07,3.64,.09);
  for(const k of [-1,1]){
   const edge=x+k*(w*.5-.42);
   for(let j=0;j<3;j++)pole(steel,edge,.7,z+3.9+j*.83,.085,1.38-j*.22,.085);
   for(const y of [.89,1.37])box(silver,edge,y,z+4.64,.09,.085,2.28,0,.26);
   box('#fff8dc',x+k*w*.27,3.76,z+3.36,w*.27,.08,.24);
   box(steel,x+k*w*.46,3.48,z+2.49,.07,.08,2,0,-.35);
  }
  // Stone planters, clipped shrubs and backlit entrance guides.
  for(const k of [-1,1]){
   const u=x+k*(w*.5+1.65);
   box('#b8bab3',u,.36,z+2.12,2.62,.72,1.44);
   box('#e8e6dc',u,.73,z+2.12,2.76,.13,1.55);
   for(let j=-1;j<=1;j++)solid('orb',j?'#49855c':'#77a751',u+j*.77,1,z+2.12,1.14,j?.94:1.42,1.12);
   box(bg,x+k*(w*.5-.31),2.08,z+1.84,.44,3.44,.32);
   box('#fff1b9',x+k*(w*.5-.31),2.08,z+2.02,.09,2.98,.06);
  }
  for(let j=-3;j<=3;j++)box('#f5f1df',x+j*w/8,3.77,z+3.97,.33,.08,.24);
  // Tactile tiles, anti-slip nosings and a contrasting threshold on the canopy axis.
  for(let i=-4;i<=4;i++){
   box('#e9bb52',x+i*.39,.182,z+5.41,.374,.055,.38);
   for(let j=-1;j<=1;j++)box('#ffda76',x+i*.39,.216,z+5.41+j*.102,.308,.014,.032);
  }
  for(let i=0;i<4;i++){
   box('#526668',x,.164+i*.18,z+5.66-i*.8,w+.96,.012,.07);
   for(const k of [-1,1])box('#f7e5b7',x+k*w*.41,.166+i*.18,z+5.66-i*.8,.58,.017,.07);
  }
  for(const k of [-1,1]){
   const u=x+k*w*.36;
   box('#1f3941',u,2.01,z+1.82,1.08,1.45,.12);
   box('#f3efe0',u,2.02,z+1.9,.92,1.27,.05);
   box(bg,u,2.51,z+1.94,.9,.22,.03);
   for(let j=0;j<5;j++)box('#778e8c',u-.055*(j%2),2.27-j*.17,z+1.94,.73-.11*(j%2),.043,.02);
  }
  box(bg,x,4.34,z+2,w+1.4,1.1,4.3);
  box(silver,x,4.95,z+2,w+1.6,.13,4.45);
  sign(name.split('').join(' '),x,4.36,z+4.17,Math.min(w,10),1.02,bg,'#fff');
  for(let k=0;k<4;k++)box('#bcc3c2',x,.08+k*.09,z+3.5-k*.4,w+1,.16+k*.18,4.4-k*.8);
 }
 // Recessed reveals, transoms and projecting drip edges, batched with each wing.
 function sideWindow(x,y,z,a,w,h,tint,shade){
  box(ink,x+a*.08,y,z,.16,h+.14,w+.16);
  pane(tint,x+a*.17,y,z,.055,h,w);
  box(silver,x+a*.22,y+h*.21,z,.09,.074,w+.11);
  box(white,x+a*.19,y-h*.5-.08,z,.51,.13,w+.29);
  if(shade)box('#a6b8b9',x+a*.213,y+h*.36,z,.04,h*.24,w-.05);
 }
 function vent(x,y,z,width,depth){
  for(const a of [-1,1]){
   for(let j=0;j<5;j++)box('#758792',x,y+j*.17,z+a*(depth/2+.02),width-.29,.08,.09,0,.27*a);
   box('#c4cecd',x+a*(width*.5-.16),y+.36,z,.11,1.16,depth+.16);
  }
 }
 function wing(x,z,w,d,n,stone,glass,pitch=4,spacing=2.5,outer=0){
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
    // Vary blind height and reflection by floor and bay, deterministically.
    for(let u=0;u<count;u++){
     const X=x-w/2+step*(u+.5),j=(u*37+f*23+Math.round(x)*7+420)%13;
     const k=j%4;
     pane(['#648795','#64939b','#6d9ba3','#567c88'][k],X,y-.28,edge+a*.165,step*.83,pitch*.45,.028);
     if(j<5)box(j%2?'#aebcbb':'#96a8a7',X,y+pitch*.28-.14*j,edge+a*.214,step*.77,.26+j*.28,.044);
    }
    for(let i=0;i<count;i++){
     const X=x-w/2+step*(i+.5);
     box(stone,X-step*.48,y,edge+a*.2,step*.105,pitch*.72,.23);
     box(steel,X,y,edge+a*.17,.057,pitch*.65,.08);
     if((i*13+f*17)%5<2)box('#86a7ae',X,y+pitch*.17,edge+a*.18,step*.83,pitch*.25,.04);
    }
    // Projecting sills and a recessed shadow below each ribbon of windows.
    box(steel,x,y-pitch*.32,edge+a*.19,w-.4,.13,.34);
    box(white,x,y-pitch*.34,edge+a*.27,w-.28,.08,.59);
    box(silver,x,y-.63,edge+a*.24,w-.3,.075,.12);
    box(stone,x,y+pitch*.345,edge+a*.18,w+.13,.2,.55);
    const side=x+a*w/2;
    if(id!=='cityhall'||outer===3*a)
     for(let j=1;j<d-1;j+=2.5)sideWindow(side,y,z-j-.65,a,1.62,pitch*.62,
      f%2?'#537e8d':'#69939b',(j*2+f)%3===0);
   }
  }
  for(const a of [-1,1]){
   box(white,x,h+.57,z-d/2+a*(d/2-.09),w+.26,.36,.21);
   box(silver,x+a*(w/2-.06),h+.57,z-d/2,.22,.36,d);
  }
  for(let i=-1;i<=1;i++){
   vent(x+i*3,h+.57,z-d*.53,2.65,2.42);
   for(let j=-2;j<=2;j++)box('#a9bac0',x+i*3+j*.4,h+1.69,z-d*.53,.08,.075,2.08);
   box('#abb6bb',x+i*3,h+.94,z-d*.53,2.65,1.3,2.42);
   box(steel,x+i*3,h+1.62,z-d*.53,2.32,.09,2.06);
  }
 }
 for(const part of details[id]||[])box(...part);
 const Z=D/2;
 if(id==='ai-center'){
  const navy='#193574',tile='#f0efe9',glass='#244655';
  // Rounded western corner with tiled bands and a continuous fourth-floor ribbon.
  box(tile,2,8,0,28,16,D);
  box(tile,-14,8,-2,4,16,D-4);
  // Rear return in the mapped footprint.
  box(tile,13.15,8,-14.175,5.7,16,3.35);
  for(let f=0;f<4;f++)box(glass,13.15,2+4*f,-15.90,5.45,1.84,.14);
  pole(tile,-12,8,Z-4,8,16,8);
  for(const [y,h,c] of [[4.5,.34,navy],[8.57,.22,navy],[12.39,.36,navy],[13.62,1.59,glass],[15.95,.22,silver]]){
   const end=y===8.57?-1:15;
   box(c,(end-12)/2,y,Z+.04,end+12,h,.17);
   pole(c,-12,y,Z-4,8.21,h,8.21);
   box(c,-16.04,y,-2,.17,h,D-4);
  }
  for(let j=0;j<19;j++)box(silver,-11.9+j*1.48,13.63,Z+.15,.082,1.62,.09);
  for(let j=0;j<7;j++){
   const a=j*Math.PI/14;
   box(silver,-12-4.13*Math.sin(a),13.63,Z-4+4.13*Math.cos(a),.08,1.65,.08);
  }
  for(const y of [6.47,10.46]){
   for(const x of [-11.5,-8.8,-5,-2.7,.7,3.9,7.1,10.25,13.3]){
    if(y>8&&x===-8.8)continue;
    const w=x<-1?.62:1.08;
    box(steel,x,y,Z+.06,w+.14,2.68,.13);
    box(glass,x,y,Z+.15,w,2.52,.08);
    pane('#7099aa',x,y+.62,Z+.2,w,1.19,.04);
   }
  }
  for(let f=0;f<4;f++){
   for(let j=-6;j<=6;j++){
    const x=j*2.29,y=2+4*f;
    box(ink,x,y,-Z-.08,1.54,2.35,.17);
    pane((j+f)%2?'#508295':'#7ba2ae',x,y,-Z-.19,1.36,2.15,.08);
    box(silver,x,y+.45,-Z-.25,1.39,.09,.12);
    box(tile,x,y-1.18,-Z-.25,1.78,.15,.47);
   }
   box(navy,0,3.89+4*f,-Z-.11,32,.19,.26);
   for(const a of [-1,1])for(let j=-4;j<=3;j++)sideWindow(a*16,2+4*f,j*2.55,a,1.19,2.27,'#64909f',(j+f)%3===0);
  }
  box(steel,0,16.06,-1,28,.14,20);
  // Continue the facade around the return seen from the one-way approach.
  for(const y of [4.03,8.04,12.05,15.91]){
   box(navy,16.07,y,0,.18,y===4.03?.54:.24,D+.08);
   box(silver,16.15,y+.19,0,.15,.055,D);
  }
  for(const z of [-11.8,-8.93,-6.38,-3.83,-1.28,1.27,3.82,6.37,8.92,11.82])
   box('#c6ced0',16.035,8,z,.085,15.75,.045);
  box('#2a4256',16.1,.23,0,.24,.46,D);
  box(navy,16.17,4.08,.4,.35,1.25,10.9);
  sign('화성시 AI혁신센터',16.36,4.08,.4,10.7,1.18,navy,white,Math.PI/2);
  box(navy,16.18,2.1,10.58,.42,4.2,2.56);
  sign('HAI',16.41,2.74,10.58,2.28,1.14,navy,white,Math.PI/2);
  sign('정문  ←',16.41,1.57,10.58,2.28,.66,navy,white,Math.PI/2);
  for(let i=-1;i<=1;i++){
   vent(i*5,16.34,-5,4,3);
   box('#cdd4d6',i*5,16.72,-5,4,1.4,3);
   for(const k of [-1,1])pole(steel,i*5+k,17.45,-5,1.53,.15,1.53);
  }
  box(navy,-10,2.28,Z+.22,6.1,4.56,.51);
  box(navy,1,4.04,Z+.23,27,.82,.49);
  sign('HAI',-8.1,4.12,Z+.55,2.96,1.64,navy,white);
  sign('화성시 AI혁신센터',5.2,15.17,Z+.17,13.38,1.39,tile,navy);
  lobby(Z+.38,7.4,navy,8.5);
  // Recessed garage entrance beside the main doors.
  box(ink,-1.5,1.58,Z+.27,6.5,3.16,.61);
  box(navy,-1.5,3.34,Z+.85,7,.88,1.91);
  sign('P    지하주차장',-1.5,3.35,Z+1.83,5.3,.81,navy,white);
  for(const k of [-1,1]){
   box(tile,-1.5+k*3.35,1.55,Z+1.25,.33,3.1,2.56);
   for(let i=0;i<6;i++)box('#efb744',-1.5+k*2.9,.11,Z+1+i,.16,.05,.67);
  }
 }else if(id==='byeongjeom-office'){
  wing(-7.5,Z,56,D,3,white,'#34736e',4.05,3.1);
  wing(28,Z,15,8,3,white,'#447979',4.05,3);
  for(let i=-5;i<=5;i++)box(white,i*6.38,6.14,Z+.35,.49,12.28,.72);
  box('#e3e6e2',-3,6.4,Z+.55,12.6,12.8,1.3);
  for(let k=0;k<6;k++)pane('#518e89',-8+k*2,8.3,Z+1.27,1.78,6.55,.18);
  sign('화성특례시  병점구청',-3,12.23,Z+1.27,12.3,1.34,white,'#163952');
  for(const k of [-1,1])for(let j=1;j<=3;j++)box(silver,-3+k*3,5.1+j*1.48,Z+1.42,5.94,.095,.1);
  for(let j=0;j<6;j++)for(const y of [6.03,9.42]){
   box('#c9d9cc',-8+j*2,y,Z+1.45,1.81,.11,.45);
   box('#94b6ad',-8+j*2,y+.19,Z+1.43,1.72,.22,.09);
  }
  lobby(Z+1.2,11,'#27495b',-3);
 }else if(id==='hyohaeng-office'){
  wing(0,Z,W,D,3,'#e8eaea','#374f61',4.15,2.7);
  wing(-18,Z-9,11,22,3,'#acb5bc','#3d535e',4.15);
  wing(-1,Z-1,30,9,4,'#b4bec4','#374e5b',4.15);
  box('#697884',-4,8.95,Z+.66,9,17.9,1.55);
  for(let i=0;i<5;i++)pane('#467389',-7.15+i*1.56,10,Z+1.49,1.32,9.9,.15);
  for(const k of [-1,1])box(white,-4+k*4.4,8.95,Z+1.52,.51,18,1.24);
  sign('효행구청',-4,16.48,Z+1.52,8.4,1.93,'#526579','#fff');
  for(let j=1;j<4;j++)box(steel,-4,4.1*j,Z+1.62,8.1,.23,.2);
  for(const a of [-1,1]){
   box('#4b6575',-4+a*4.08,9.76,Z+1.97,.25,10.74,.43);
   for(let j=0;j<3;j++)box('#c6d1d3',-4+a*2.05,5.29+j*3.35,Z+1.89,4.07,.16,.67);
  }
  lobby(Z+1.6,10,'#364c59',-4);
 }else if(id==='cityhall'){
  // Simplified local outline derived from site-scale.js (OSM contributors, ODbL;
  // Seo et al. CC BY 4.0). The address point is not the centre of the curved facade.
  const outline=[[-59.8,-11.2],[-59.5,-7.8],[-55.5,-6.6],[-49.9,-1.9],[-42.3,-1.8],[-42.2,6.6],[-22.8,6.6],[-14.2,11.9],[-4.7,14.7],[.5,14.9],[10.5,13.6],[19.6,9.6],[23.7,6.7],[44.1,6.9],[43.8,0],[52.6,-.9],[56.7,-5.6],[60.3,-6.5],[60.4,-9.8],[71.4,-21.3],[-70,-21.5]];
  const shape=new T.Shape(outline.map(([x,z])=>new T.Vector2(x,-z)));
  const shell=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:20.25,bevelEnabled:false}),
   new T.MeshStandardMaterial({color:'#e9e6db'}));
  shell.rotation.x=-Math.PI/2;shell.castShadow=shell.receiveShadow=true;
  shell.name='cityhall-footprint';root.add(shell);
  for(let i=0;i<outline.length;i++){
   const [x,z]=outline[i],[u,v]=outline[(i+1)%outline.length];
   const length=Math.hypot(u-x,v-z),a=Math.atan2(z-v,u-x),n=Math.round(length/2.32);
   function band(c,t,y,out,w,h,d,glass=false){
    (glass?pane:box)(c,x+t*Math.cos(a)+out*Math.sin(a),y,z-t*Math.sin(a)+out*Math.cos(a),w,h,d,a);
   }
   band(white,length/2,20.45,0,length+.08,.46,.36);
   band('#30736b',length/2,20.17,.22,length,.13,.16);
   for(let f=0;f<5;f++){
    const y=2+4.05*f;
    band('#244d53',length/2,y,.064,length-.2,2.66,.12);
    band('#417a71',length/2,y-1.41,.27,length,.18,.67);
    band('#e5e4da',length/2,y-1.56,.27,length,.14,.65);
    for(let j=0;j<n;j++){
     const t=length*(j+.5)/n;
     band(['#417b7b','#64938e','#4a8587'][(j+f+i)%3],t,y,.142,length/n-.19,2.52,.03,true);
     band('#b9d1ca',t,y+.57,.18,length/n-.18,.06,.04);
     band('#dfddd1',length*j/n,y,.18,.145,3.99,.32);
    }
   }
  }
  for(const side of [-1,1]){
   for(let j=0;j<4;j++){
    const x=side*(9+j*3.7),z=Z+1.04-j*1.79;
    pole(white,x,2.24,z,.57,4.48,.57);
    pole('#a1aaa4',x,.24,z,.88,.48,.88);
    box('#d1d4ca',x,4.52,z-1.4,4,.24,3.65);
   }
   for(let j=0;j<4;j++){
    const x=side*(13+j*10);
    box('#99a4a5',x,20.92,-12,6.1,1.32,4);
    vent(x,20.86,-12,6.1,4);
   }
  }
  pole(white,0,21.33,Z-4,15,1.75,14);
  // Central glass atrium framed in warm stone.
  box('#22545e',0,11.86,Z+2.47,12.4,13.83,.54);
  for(let j=-4;j<=4;j++){
   const x=j*1.34;
   for(let f=0;f<4;f++){
    pane(['#61a2a6','#78aeb1','#528f93'][(j+f+6)%3],x,6.7+f*3.44,Z+2.76,1.25,3.28,.12);
    box('#93bec1',x,7.91+f*3.44,Z+2.84,1.22,.58,.04);
   }
   box(silver,x-.66,11.91,Z+2.9,.09,13.88,.28);
  }
  for(const k of [-1,1]){
   box('#f4efe0',k*6.54,12.78,Z+2.64,.83,15.8,1.45);
   box('#b7a07b',k*6.54,12.55,Z+3.39,.23,14.88,.09);
  }
  for(let i=0;i<4;i++)box(white,0,8.35+i*3.44,Z+2.93,12.3,.19,.66);
  box(white,0,19.94,Z+2.82,14.1,2.14,1.34);
  box('#316668',0,21.09,Z+2.77,14.8,.26,1.95);
  sign('화 성 시 청',0,19.94,Z+3.52,13,2,white,'#185378');

  lobby(Z+2.2,13,'#2c6865');
  for(const s of [-1,1])for(let j=0;j<5;j++){
   box('#c9cebf',s*(11+j*3.7),.46,Z+3.34,2.8,.88,1.9)
   solid('orb','#44744c',s*(11+j*3.7),1.16,Z+3.34,2.59,1.09,1.69)
  }
  // Curved crown and joints in the stone cladding.
  for(let j=-12;j<=12;j++){
   const a=j*.108;
   box('#377570',7.55*Math.sin(a),21.97,Z-4+7.09*Math.cos(a),.844,.23,.22,a);
   box('#c7d2cc',7.55*Math.sin(a),21.54,Z-4+7.09*Math.cos(a),.075,.73,.16,a);
  }
  for(let k=0;k<3;k++)pole(k===1?'#cfc6af':'#8e8b7e',-19,.105+k*.1,Z+13,8.1-k*.66,.18,8.1-k*.66);
  const X=-19,z=Z+13;
  pole('#958c7d',X,.49,z,6,.98,6);
  for(let i=-1;i<=1;i++)box('#b0a38d',X+i*.91,7,z,.8,15-Math.abs(i)*2,.8);
  // A panoramic sky / ground reflection, independent of HDR environment support.
  const cv=document.createElement('canvas');cv.width=256;cv.height=256;
  const ctx=cv.getContext('2d'),reflection=ctx.createLinearGradient(0,0,0,256);
  for(const [t,c] of [[0,'#69849e'],[.32,'#deedf7'],[.47,'#ffffff'],[.51,'#50615f'],[.58,'#808581'],[.76,'#d7d4c5'],[1,'#747c83']])reflection.addColorStop(t,c);
  ctx.fillStyle=reflection;ctx.fillRect(0,0,256,256);
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;
  const globe=new T.Mesh(new T.SphereGeometry(1.725,36,24),new T.MeshBasicMaterial({map}));
  globe.position.set(X,4.6,z+1.45);globe.castShadow=true;root.add(globe);
  for(let i=-1;i<=1;i++)box('#e8e6dc',X+i*.91,7,z+.42,.17,14.8-Math.abs(i)*2,.05);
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
    panel('#273e49',0,y,1.31,w*.55,2.58,.54);
    const pitch=w*.032;
    for(let j=-8;j<8;j++){
     const dx=(j+.5)*pitch;
     panel(['#537584','#638594','#4f717f','#6a8792'][(j+8+k)%4],dx,y,1.61,pitch-.13,2.48,.09);
     panel('#adc0c5',dx,y+.86,1.67,pitch-.14,.055,.05);
    }
    for(let i=-8;i<=8;i++)panel(silver,i*w*.032,y,1.65,.15,2.66,.25);
    panel(white,0,y-1.43,1.33,w*.56,.39,1.03);
   }
   panel(white,0,29,1,w+.5,.72,1.9);
  }
  sign('동탄구청',-W/2-1.87,27.65,0,15.5,2.46,'#fafafa','#143957',-Math.PI/2);
  sign('동탄구청    |    그린파킹파크',0,27.65,Z+1.6,32,2.42,'#fafafa','#17415a');
  box(ink,22,1.95,Z+1.45,9,3.9,.65);
  for(const k of [-1,1])box(white,22+k*4.46,2,Z+1.92,.5,4,.8);
  sign('OUT    P  PARKING    IN',22,3.65,Z+2.43,8.9,.94,'#173e54',white);
  // Twin parking portals are visual only. Keep the existing vehicle routes.
  box('#19242b',22,1.58,Z+2.05,8.46,3.14,.22);
  box('#c4cacc',22,1.6,Z+2.34,.31,3.2,.71);
  for(const k of [-1,1]){
   const u=22+k*2.17;
   box('#575e61',u,.46,Z+2.19,3.97,.91,.04);
   for(let j=0;j<3;j++)box('#ffeec2',u,2.38+j*.235,Z+2.22,1.22+j*.44,.049,.08);
   for(const a of [-1,1]){
    const v=u+a*1.84;
    box('#353c42',v,.62,Z+2.39,.22,1.24,.43);
    for(const y of [.32,.78,1.17])box('#f1bb46',v,y,Z+2.62,.22,.16,.035);
   }
   box('#c3cecd',u,3.11,Z+2.32,4.1,.09,.48);
  }
  for(const k of [-1,1]){
   const u=k<0?-31:34;
   for(let j=-2;j<=2;j++){
    const v=u+j*2.36;
    pane(j%2?'#7395a2':'#608492',v,1.83,Z+1.53,2.29,3.42,.14);
    box(silver,v,2.68,Z+1.66,2.34,.09,.11);
    box(ink,v-1.15,1.85,Z+1.66,.085,3.6,.15);
   }
   box(ink,u,3.73,Z+1.61,11.81,.29,.97);
   box('#eef1e9',u,3.74,Z+2.11,11.79,.12,.06);
  }
  // Louvered parking bays behind the sloping white bands.
  for(const a of [-1,1]){
   const x=a*28.94;
   for(let f=0;f<3;f++)for(let k=0;k<5;k++)
    box(k%2?'#788e98':'#576f7c',x,5.6+f*3.74+k*.34,Z+.65,9.16,.15,.43,0,.26);
  }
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
   for(const k of [-1,1])box('#d3e0e4',125*s-2*Math.sin(yaw),h*.5+4.35,88*c-2*Math.cos(yaw),.42,h-8, .54,yaw,0,k*.18);
   arc('#d7dcdd',5,3,width+.24,10,6.1);
   arc('#28495a',2.7,-.13,width*.93,4.78,.32);
   arc('#698894',7.4,-.16,width*.92,2.9,.33);
   // Perimeter gallery railing, with continuous handrail and glazed wind panels.
   arc('#38556a',11.93,-2.04,width+.42,.13,.16);
   arc('#82a7b4',11.27,-1.97,width-.18,.91,.12);
   arc(silver,11.34,-2.04,.13,1.32,.18);
   arc(white,11.34,-2.04,width+.38,.075,.16);
   arc('#abb9bf',h*.48,1,.72,h*.96,1.52);
   arc('#e6edef',10.13,.5,width+.4,1.25,5.5);
   arc('#b8c6ce',h-.31,11,width+.72,1.1,34,.15);
   arc('#f4f7f9',h-2.88,-5.75,width+.91,1.5,.97);
   arc('#8b9faa',h-1,11,.3,1.28,34,.15);
   for(let j=0;j<4;j++)arc(j%2?'#376791':'#6197b8',14-j*2,8+j*4,width+.18,1.3,5,.38);
  }
  // HU main stadium specifications. World Athletics standard curve assumed;
  // local kerb shape, board position and start/finish placement are illustrative.
  const straight=84.39,inner=36.5,laneWidth=1.22,lanes=8;
  const outer=inner+lanes*laneWidth;
  // Bake coplanar markings into one metre-scaled texture to avoid distant depth flicker.
  const cv=document.createElement('canvas');cv.width=2048;cv.height=1536;
  const g=cv.getContext('2d');
  g.scale(cv.width/244,cv.height/170);g.translate(122,85);
  g.fillStyle='#758982';g.fillRect(-122,-85,244,170);
  function oval(r,fill){
   g.beginPath();g.arc(straight/2,0,r,-Math.PI/2,Math.PI/2);
   g.arc(-straight/2,0,r,Math.PI/2,Math.PI*1.5);g.closePath();
   if(fill){g.fillStyle=fill;g.fill()}else g.stroke();
  }
  oval(outer+3,'#984837');oval(outer,'#b85240');oval(inner,'#49854b');
  g.strokeStyle='#fff3ea';g.lineWidth=.08;
  for(let i=0;i<=lanes;i++)oval(inner+laneWidth*i);
  g.fillStyle='#fff';g.fillRect(straight/2,inner,.1,lanes*laneWidth);
  for(let j=0;j<14;j++){
   g.fillStyle=j%2?'#569452':'#609f58';g.fillRect(-52.5+j*7.5,-34,7.5,68);
  }
  const arc=(x,z,r,lo=0,hi=Math.PI*2)=>{
   g.beginPath();g.arc(x,z,r,lo,hi);g.stroke();
  };
  g.lineWidth=.12;g.strokeStyle='#fff';
  g.strokeRect(-52.5,-34,105,68);g.fillStyle='#fff';g.fillRect(-.06,-34,.12,68);
  arc(0,0,9.15);arc(0,0,.09);
  for(const k of [-1,1]){
   const mid=k>0?Math.PI:0,angle=Math.acos(5.5/9.15);
   arc(k*41.5,0,.09);arc(k*41.5,0,9.15,mid-angle,mid+angle);
   for(const [depth,span] of [[16.5,40.32],[5.5,18.32]])g.strokeRect(k*52.5,-span/2,-k*depth,span);
   for(const dir of [-1,1]){
    pole(white,k*52.45,1.78,dir*3.72,.12,2.46,.12);
    box(white,k*53.45,2.97,dir*3.72,2,.08,.08);
   }
   box(white,k*52.45,3.05,0,.12,.12,7.56);
  }
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const field=new T.Mesh(new T.CircleGeometry(1,96),new T.MeshStandardMaterial({map,roughness:.95}));
  field.name='main-stadium-track';field.scale.set(122,85,1);field.rotation.x=-Math.PI/2;
  field.position.y=.55;field.receiveShadow=true;root.add(field);
  // Static display, no fictional match results or live information.
  for(const z of [-8,8])box(steel,-98,10,z,.6,20,.6);
  box(ink,-97.8,14.2,0,.94,9.65,23.48);
  sign('화성종합경기타운',-97.29,14.2,0,22.8,9,'#163448','#f2faf7',Math.PI/2);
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
  sign('동측   1F',-18,3.2,Z+.7,7,1.58,'#15476a',white);
  for(const a of [-1,1])for(let j=0;j<3;j++){
   const x=a*(13+j*4),z=Z*Math.sqrt(1-(x/125)**2);
   box('#213f50',x,1.93,z+.44,3.65,3.78,.4);
   for(let l=-2;l<=2;l++)box('#92a6ab',x+l*.67,1.91,z+.68,.082,3.61,.11);
   box('#f3f0e6',x,3.88,z+.77,3.9,.15,1.14);
  }
  lobby(Z+.5,17,'#153b57');
  sign('만 세 구 청',0,5.77,Z+4.75,16.9,2.2,'#123a57','#fff');
 }
 // Distinct rooflines and front elevations. Dimensions are illustrative.
 if(id==='cityhall'){
  for(const side of [-1,1])box('#366660',side*6.48,11.92,Z+3.14,.25,13.64,.34);
 }else if(id==='manse-office'){
  for(let i=0;i<96;i++){
   const a=i*Math.PI/48,c=Math.cos(a),s=Math.sin(a),r=Math.atan2(125*s,88*c);
   const y=20+10*c*c;
   box('#526673',125*s+6*Math.sin(r),y-3.62,88*c+6*Math.cos(r),Math.hypot(125*c,88*s)*Math.PI/48+.3,.55,.57,r);
   for(const side of [-1,1])box('#f3f5ef',125*s+4*Math.sin(r),y-6.2,88*c+4*Math.cos(r),.32,7,.46,r,.52,side*.49);
   if(i%4===0)box('#345b7f',125*s-25*Math.sin(r),y+2,88*c-25*Math.cos(r),6.2,.5,1.8,r);
  }
 }else if(id==='dongtan-office'){
  for(const a of [-1,1])for(let j=0;j<7;j++){
   const y=2+j*3.78;
   for(let i=0;i<4;i++)box('#802b35',a*(W/2+1.12),y,-D*.36+i*.82,.3,3.55,.23);
   box('#8298a0',a*(W/2+.74),y+1.8,1,1,.22,32);
  }

 }else if(id==='byeongjeom-office'){
  for(let j=-5;j<5;j++)for(let k=1;k<=2;k++){
   const x=6.38*j+3.19;
   if(Math.abs(x+3)>6.35){
    box('#608b86',x,4.04*k-.35,Z+.53,5.86,.21,.95);
    box('#f7f4ec',x,4.04*k-.17,Z+.91,5.9,.16,.3);
   }
  }
 }else if(id==='hyohaeng-office'){
  for(let j=0;j<5;j++){
   const u=-7.15+1.56*j;
   box('#9daeb6',u-.68,9.98,Z+1.73,.103,9.96,.45);
   for(let k=0;k<3;k++)box('#527889',u,6.56+3.31*k,Z+1.605,1.17,.95,.07);
  }
  for(let i=0;i<8;i++)box('#bec8ca',9+i*1.27,8.55,Z+.46,.22,7.75,.73);
 }else if(id==='ai-center'){
  for(let k=0;k<12;k++){
   const a=-(k+.5)*Math.PI/24;
   for(const y of [4.57,8.55,12.56])box('#d7e1df',-12+4.2*Math.sin(a),y,Z-4+4.2*Math.cos(a),.58,.17,.36,a);
  }
 }
 if(street){
  if(id==='ai-center'){
   // Keep the forecourt inside the road loop, with a clear path to the steps and garage.
   box('#6c777d',-2,.027,19.75,10,.054,14.5);
   for(const side of [-1,1])box('#dfdfd6',-1.5+side*3.3,.067,22,.09,.02,7.4);
   for(let j=0;j<10;j++)for(let i=0;i<10;i++)
    box((i+j)%2?'#cdc9bf':'#d9d6cc',3.75+i*1.5,.045,13.25+j*1.5,1.479,.09,1.479);
   for(let j=0;j<17;j++)for(let i=0;i<3;i++)
    box((i+j)%2?'#bebeb6':'#cdcbc2',16.5+i,.043,-11.75+j*1.5,.984,.086,1.479);
   for(let i=0;i<15;i++)box('#dfad4e',8.5,.104,18.9+i*.57,.34,.036,.55);
   for(const z of [20.5,25.4]){
    for(const x of [4,16.5]){
     box('#959d9c',x,.31,z,1.22,.62,3.36);
     box('#e8e6da',x,.62,z,1.33,.11,3.45);
     for(let i=-1;i<=1;i++)solid('orb',i?'#548348':'#7fa64d',x,.93,z+i,1.24,i?.82:1.12,1.37);
    }
    for(const v of [-1,1])box(steel,14.85,.28,z+v*.91,.56,.46,.11);
    for(let j=0;j<4;j++)box('#986745',14.55+j*.18,.53,z,.16,.11,2.48);
    pole(steel,12.7,1.6,z,.11,3.2,.11);
    pole('#fff8d5',12.7,3.22,z,.32,.53,.32);
    pole('#193574',12.7,3.53,z,.45,.08,.45);
   }
   for(let j=0;j<4;j++){
    const z=-9+j*5.8;
    box('#c2c5bf',19.64,.3,z,1.18,.6,4.1);
    for(let i=-1;i<=1;i++)solid('orb',i?'#49754e':'#75a55b',19.64,.84,z+1.3*i,1.24,.91,1.53);
   }
  }
  if(id==='cityhall'){
   // Keep plaza paving below the first step and parking north of the access road.
   for(let j=0;j<6;j++)for(let i=-16;i<6;i++){
    const x=(i+.5)*1.44,z=Z+3.2+(j+.5)*1.44;
    const rim=Math.abs(i+6)===9||j===4;
    box(rim?'#909896':(i+j)%2?'#c8c7bf':'#deddd6',x,.049,z,1.423,.098,1.423);
   }
   for(let j=0;j<10;j++){
    const z=Z+8.12+.38*j;
    box('#deb14a',0,.112,z,.4,.026,.367);
    for(const k of [-1,0,1])box('#f3cd69',k*.107,.134,z,.043,.019,.35);
   }
   for(const x of [-26,-12]){
    const z=Z+8.9;
    box('#90988d',x,.32,z,2.6,.64,4.3);
    box('#deded4',x,.66,z,2.73,.1,4.45);
    for(const side of [-1,1])solid('orb','#48704b',x,1.05,z+side*1.09,2.2,.92,1.96);
    pole('#745a46',x,1.81,z,.25,2.36,.25);
    for(let i=0;i<3;i++)solid('orb',['#244e42','#35664b','#577e4e'][i],x+.3*Math.sin(i*4),2.59+i*.63,z+.28*Math.cos(i*4),3.2-i*.56,1.24,2.77-i*.35);
   }
   for(const x of [-8,-5,5,8]){
    pole(steel,x,.54,Z+11,.17,.88,.17);
    pole('#f6e7a1',x,.87,Z+11,.18,.09,.18);
   }
  }
  const stadium=id==='manse-office',deck=id==='dongtan-office';
  const side=deck||id==='hyohaeng-office'?-1:1;
  const bays=id==='ai-center'?3:stadium?16:deck?4:id==='cityhall'?8:5;
  const x=id==='ai-center'?-14:side*(stadium?16:deck?12:10),z=Z+(stadium?16:deck?4.8:id==='cityhall'?8.44:5.8);
  box('#535e65',x+side*(bays-1)*1.4,.056,id==='cityhall'?z:z+2,bays*2.8,.1,id==='cityhall'?6:9.5);
  for(let j=0;j<bays;j++){
   const u=x+side*j*2.8;
   for(const k of [-1,1])box(white,u+k*1.36,.126,z,.07,.033,5.12);
   box('#ecd678',u,.179,z-2.03,1.5,.14,.17);
   if(id==='cityhall'){
    for(const k of [-1,1])box('#4c5051',u+k*.5,.251,z-2.03,.17,.024,.18);
    if(j===0)box('#356d94',u,.12,z,2.61,.016,5.02);
   }
   if(j%3!==1){
    const c=j%2?'#eceeea':'#596e79';
    box(c,u,.76,z,1.85,.86,4.38);box(ink,u,1.31,z,1.7,.68,2.73);
    box(c,u,1.65,z,1.71,.09,2.72);
    for(const k of [-1,1]){
     box('#d93036',u+k*.65,.85,z+2.22,.44,.18,.1);
     for(const a of [-1,1])box('#25262c',u+k*.87,.5,z+a*1.42,.23,.64,.68);
    }
   }
  }
  pole(steel,x-side*1.8,1.32,z+2,.12,2.6,.12);
  sign(stadium?'P   동측':'P   주차',x-side*1.8,2.61,z+2.11,2.9,.95,'#15598c',white);
 }
 for(const [shape,list] of items){
  const geometry=(shape==='box'||shape==='pane')?new T.BoxGeometry():shape==='pole'?new T.CylinderGeometry(.5,.5,1,28):shape==='orb'?new T.SphereGeometry(.5,24,16):new T.TorusGeometry(.5,.023,8,48);
  const m=new T.InstancedMesh(geometry,shape==='pane'?glazing():new T.MeshStandardMaterial({roughness:.67,metalness:.12}),list.length);
  list.forEach(([matrix,color],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,color)});
  m.userData.hall=true;m.castShadow=m.receiveShadow=true;root.add(m);
 }
 return root;
}

import {publicDetail} from './design-detail.js?v=survey87';
export function detailedHall(id,street=false){
 const model=publicDetail(buildHall(id,street),{id},true);
 // Driving scale only: the indoor viewer anchors stairs and doors in its own coordinates.
 const fit={'ai-center':[1.040661,1.078222],'dongtan-office':[1.024459,1.025081],'byeongjeom-office':[1.004697,1.073526]}[id];
 if(street&&fit)model.scale.set(fit[0],1,fit[1]);
 return model;
}
export function entranceView(id,aspect,position,target){
 const [x,z,yaw,w,d]=halls.get(id);
 const height=({'ai-center':17,cityhall:24,'dongtan-office':33,'byeongjeom-office':13,'hyohaeng-office':17,'manse-office':42})[id];
 const distance=Math.max(w*.58/aspect,height*.85)/Math.tan(57*Math.PI/360);
 const side=w*.16,depth=d/2+distance;
 position.set(x+Math.cos(yaw)*side+Math.sin(yaw)*depth,height*.65+distance*.13,z-Math.sin(yaw)*side+Math.cos(yaw)*depth);
 target.set(x+Math.sin(yaw)*d/2,height*.48,z+Math.cos(yaw)*d/2);
}
