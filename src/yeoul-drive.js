// Adapted from scenery.js yeoul28. Local metres, illustrative sites in Dongtan park polygons 139.
// Retain the original dimensions. Omit the gallery's connecting paths in favor of map paths.
import * as T from './game/three.module.js'
export const sites=[
 ['glass',-936,-7,184,78,52,34,'여울공원 전시온실'],
 ['play',-835,-7,278,72,24,20,'여울공원 놀이터'],
 ['garden',-980,370,249,-47,71,91,'국제작가정원']
]
export function outsideParkModel([x,z]){
 return !sites.some(([id,X,Z,,,w,h])=>id==='garden'?((x-X)/w)**2+((z-Z)/h)**2<=1:Math.abs(x-X)<=w&&Math.abs(z-Z)<=h)
}
export function parkView(root,height){
 const loaded=new Map()
 return (x,z,time)=>{
  for(const site of sites){
   const [id,X,Z]=site,d=Math.hypot(x-X,z-Z)
   let item=loaded.get(id)
   if(!item&&d<540){
    item=build(site,height(X,Z));loaded.set(id,item);root.add(item.scene)
   }
   if(item){
    item.scene.visible=d<560
    if(item.scene.visible)for(const tick of item.anim)tick(time)
   }
  }
 }
}
function build([id,X,Z,u,v,,,name],level){
 const scene=new T.Group(),anim=[],trees=[],batches=new Map()
 scene.name=name
 scene.position.set(X-u,level+.065,Z-v)
 const o=new T.Object3D(),up=new T.Vector3(0,1,0)
 function add(type,c,x,y,z,w,h,d,ry=0,rx=0,rz=0,q){
  if(!batches.has(type))batches.set(type,[])
  o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(rx,ry,rz,'YXZ')
  if(q)o.quaternion.copy(q)
  o.updateMatrix();batches.get(type).push([o.matrix.clone(),new T.Color(c)])
 }
 const shape=k=>(...args)=>add(k,...args)
 const box=shape('box'),disk=shape('disk'),ball=shape('ball'),rock=shape('rock'),cyl=shape('bar')
 function line(c,a,b,w,d,type){
  const dir=new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a))
  const len=dir.length()
  if(len)add(type,c,...a.map((n,i)=>(n+b[i])*.5),w,len,d,0,0,0,new T.Quaternion().setFromUnitVectors(up,dir.normalize()))
 }
 let seed=57461;const rng=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const mint='#36877b',cream='#fff0cc',stone='#d9cbb5',oak='#ac7042',yellow='#ffbc3d',red='#e4623a';
 const ti=Math.PI*2;
 const rod=(c,a,b,r)=>line(c,a,b,r,r,'bar');
 function path(c,a,b,w,y=.14,h=.09){
  const dx=b[0]-a[0],dz=b[1]-a[1];
  box(c,(a[0]+b[0])/2,y,(a[1]+b[1])/2,w,h,Math.hypot(dx,dz)+.14,Math.atan2(dx,dz));
 }
 function flowers(x,z,r){
  disk('#588844',x,.26,z,r*2,.32,r*1.3);
  for(let j=0;j<15;j++){
   const a=j*2.4,b=r*Math.sqrt(j/16);
   ball(['#ffe69d','#eb8fa4','#eee6eb','#a379bd'][j%4],x+b*Math.cos(a),.52+rng()*.17,z+b*.65*Math.sin(a),.69,.56,.76);
  }
 }
 if(id==='glass'){
 // Curved glazed roof, steel mullions, stepped base, two climate zones.
 box('#d5cfbc',184,.10,78,103,.26,62);
 box('#898276',184,.7,78,93,1.14,51);
 for(let j=0;j<7;j++)box(stone,184,.28+j*.15,107-j*.52,36,.19,.61);
 const verts=[];
 function panel(a,b,c,d){verts.push(...a,...b,...c,...a,...c,...d)}
 const arch=(i,j)=>{
  const u=i/30,a=j*Math.PI/20;
  return [139+90*u,5.1+(11.5+2*Math.sin(ti*u))*Math.sin(a),78+24*Math.cos(a)];
 };
 for(let i=0;i<=30;i++){
  for(let j=0;j<20;j++){
   const a=arch(i,j),b=arch(i,j+1);
   rod('#cedfda',a,b,i%5?.145:.28);
   if(i<30){
    panel(a,b,arch(i+1,j+1),arch(i+1,j));
    rod('#a6c1bf',a,arch(i+1,j),.105);
   }
   if(i===0||i===30){
    const c=[a[0],1.2,a[2]],d=[b[0],1.2,b[2]];
    panel(a,b,d,c);rod('#b7d6ce',a,c,.18);
   }
  }
  for(const z of [54,102]){
   box('#325955',139+i*3,3.2,z,.22,4,.22);
   if(i<30)box('#71adb3',140.5+i*3,3.2,z,2.83,3.76,.09);
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.computeVertexNormals();
 scene.add(new T.Mesh(g,new T.MeshStandardMaterial({color:'#7ccbd6',side:T.DoubleSide,transparent:true,opacity:.46,roughness:.19,metalness:.2,depthWrite:false})));
 box('#345856',184,4.65,104,29,1.35,6);

 for(let j=-2;j<=2;j++)box('#ecddbf',184+j*6,2.64,106,.35,3.46,.35);
 for(let i=0;i<65;i++){
  const x=143+82*rng(),z=i%2?59+10*rng():88+9*rng(),h=4+6*rng();
  if(x<184){
   cyl('#866445',x,1.26+h/2,z,.38,h,.38);
   for(let j=0;j<8;j++){
    const a=ti*j/8;
    ball(j%2?'#448b4e':'#2f743f',x+1.37*Math.sin(a),h+1.06,z+1.37*Math.cos(a),.96,.27,3.85,a,.3);
    ball('#679e43',x+.91*Math.sin(a+.36),h+1.86,z+.91*Math.cos(a+.36),.71,.19,2.76,a+.36,-.52);
   }
  }else{
   cyl('#805333',x,2.66,z,.36,3,.36);
   ball('#748c40',x,4.06,z,4.4,3.6,4.1);
  }
  ball('#639145',x,1.87,z,4.2,2.6,4.1);
 }
 disk('#50bfbe',155,1.34,73,16,.11,8);
 for(let j=-4;j<=4;j++){
  rock('#625f52',155+j*1.36,4.39,68,2.24,6.8+rng()*2,2.17);

 }
 const curtain=new T.Mesh(new T.PlaneGeometry(6,6.83,48,24),new T.ShaderMaterial({
  uniforms:{clock:{value:0}},transparent:true,side:T.DoubleSide,depthWrite:false,
  vertexShader:`varying vec2 st;void main(){
    st=uv;vec3 p=position;p.z+=1.8*pow(1.-uv.y,2.)+.08*sin(uv.x*43.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`,
  fragmentShader:`varying vec2 st;uniform float clock;
   void main(){
    float x=st.x+.003*sin(14.*st.y+clock*3.);
    float strand=sin(x*93.)*.18+sin(173.*x)*.13+sin(x*347.)*.12;
    float flow=sin(st.y*24.+clock*8.+13.*sin(x*49.))*.12;
    float foam=pow(1.-st.y,6.)+pow(st.y,10.);
    gl_FragColor=vec4(mix(vec3(.24,.63,.69),vec3(.92,1.,1.),clamp(.45+flow+strand+foam,0.,1.)),.79+strand*.4);
   }`
 }));
 curtain.position.set(155,4.78,69.82);scene.add(curtain);
 anim.push(t=>curtain.material.uniforms.clock.value=t);
 for(let j=0;j<60;j++)ball(j%3?'#e2f8ee':'#a7e8ea',152+6*rng(),1.43+rng()*.27,71.54+rng(),.6,.36,.66);
 for(let j=0;j<70;j++){
  const x=144+40*rng(),z=75+rng()*4;
  ball('#528238',x,1.61,z,1.84,1.23,1.63);
  ball(j%3?'#fb8666':'#ffca46',x,2.22,z,.55,.45,.49);
 }
 box(oak,184,5.3,83,81,.35,3.2);
 for(let i=0;i<21;i++){
  if(i%3===0)cyl('#586b6b',144+i*4,3.22,83,.36,4.1,.36);
  for(const z of [81.5,84.5])box('#384545',144+i*4,6,z,.09,1.16,.09);
 }
 for(const z of [81.5,84.5])box(cream,184,6.58,z,81,.09,.11);
 for(let i=0;i<18;i++)flowers(140+5*i,110,2);
 }else if(id==='garden'){
 // International garden, water ribbon, layered stone ribbon and open lawn.
 disk('#8fb761',253,.08,-47,123,.18,142);
 disk('#a1c967',275,.19,-51,61,.1,94);
 const ribbon=t=>[233+14*Math.sin(2.3*Math.PI*t)-10*Math.sin(Math.PI*t),-127+119*t];
 for(let j=0;j<118;j++){
  const a=ribbon(j/118),b=ribbon((j+1)/118);
  path('#e3dac7',a,b,9,.27,.19);path('#55b9c5',a,b,6,.39,.09);
  for(let k=0;k<3;k++){
   const off=11+2*k+6*Math.cos(j*.061);
   path(['#99958a','#bebbb0','#e2dcc9'][k],[a[0]+off,a[1]],[b[0]+off,b[1]],2.22,.32+k*.21,.32+k*.13);
  }
  if(j%6===0)flowers(a[0]-7,a[1],1.9);
 }
 disk('#e1d6b9',242,.23,-8,48,.29,27);
 disk('#4babb9',242,.385,-8,44,.12,24);
 for(let j=-8;j<=8;j++)rock('#d4d1bc',242+j*1.85,.61,-6+Math.sin(j*.38)*2,1.63,.56,1.22,j);
 for(let j=0;j<94;j++){
  const a=ti*j/94,b=ti*(j+1)/94;
  const rim=t=>[249+64*Math.cos(t),-47+83*Math.sin(t)];
  path('#eee1c6',rim(a),rim(b),3.4,.21);
  if(j%3===0)trees.push([249+68*Math.cos(a),.05,-47+88*Math.sin(a),5+rng()*4,false,76]);
 }
 }else{
 // Playground, soft paving, two towers, climbing net, slides, bridge and swings.
 disk('#e0b67e',278,.13,72,39,.29,30);
 disk('#64b9ba',277,.29,72,33,.075,24);
 disk('#f3d49f',275,.36,74,19,.1,16);
 for(const x of [272,279]){
  box(oak,x,2.4,71,3,.3,3);
  for(const s of [-1,1])for(const t of [-1,1])cyl(oak,x+s*1.25,2.47,71+t*1.25,.21,4.43,.21);
  add('cone',x===272?red:yellow,x,5.5,71,5,1.94,5);
  for(let j=-5;j<=5;j++)for(const s of [-1,1])box(cream,x+s*1.3,3.05,71+j*.24,.085,1.24,.1);
  const slide=t=>[x,2.5-2.03*t*t*(3-2*t),72.4+t*5.7];
  for(let j=0;j<14;j++){
   const a=slide(j/14),b=slide((j+1)/14);
   box(x===272?yellow:red,x,(a[1]+b[1])/2,(a[2]+b[2])/2,1.25,.14,Math.hypot(a[1]-b[1],b[2]-a[2])+.05,0,Math.atan2(a[1]-b[1],b[2]-a[2]));
   for(const sign of [-1,1])rod(cream,[x+.58*sign,a[1]+.13,a[2]],[x+.58*sign,b[1]+.13,b[2]],.15);
  }
 }
 for(let j=0;j<=16;j++){
  const x=273.5+j*.25,y=2.42-.44*Math.sin(j*Math.PI/16);
  box(oak,x,y,71,.23,.12,1.44);
  for(const z of [70.34,71.66]){
   cyl(mint,x,y+.55,z,.064,1.14,.064);box(mint,x,y+1.13,z,.28,.11,.11);
  }
 }
 for(let i=-5;i<=5;i++){
  rod('#c55535',[272+i*.28,.45,65],[272+i*.28,2.46,69.6],.065);
  rod('#c55535',[270.6,1.45+i*.2,67.3+i*.46],[273.4,1.45+i*.2,67.3+i*.46],.065);
 }
 for(const x of [284,290])for(const z of [69,73])rod(mint,[x,.32,z],[x,3.7,71],.2);
 rod(mint,[283.7,3.7,71],[290.3,3.7,71],.24);
 for(const x of [285.6,288.4]){
  for(const dx of [-.55,.55])rod('#505055',[x+dx,3.66,71],[x+dx,.94,71],.045);
  box(yellow,x,.93,71,1.24,.13,.48);
 }
 for(let i=0;i<14;i++){
  const a=i*.43;
  trees.push([278+21*Math.sin(a),0,72+17*Math.cos(a),5+rng()*2,false,75]);
  flowers(278+18*Math.sin(a),72+14*Math.cos(a),1.4);
 }
 }
 for(const [x,y,z,h] of trees){
  cyl('#765238',x,y+h*.31,z,.32,h*.62,.32)
  for(let j=0;j<3;j++)ball(['#55824a','#699c47','#8fae57'][j],x+Math.cos(j*2),y+h*(.65+j*.06),z+Math.sin(j*2),h*.52,h*.48,h*.52)
 }
 const geo={box:()=>new T.BoxGeometry(),bar:()=>new T.CylinderGeometry(.5,.5,1,7),disk:()=>new T.CylinderGeometry(.5,.5,1,64),rock:()=>new T.DodecahedronGeometry(.5),ball:()=>new T.SphereGeometry(.5,8,6),cone:()=>new T.ConeGeometry(.5,1,12)}
 const material=new T.MeshLambertMaterial()
 for(const [kind,items] of batches){
  const mesh=new T.InstancedMesh(geo[kind](),material,items.length)
  items.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
  mesh.receiveShadow=true;scene.add(mesh)
 }
 return {scene,anim}
}
