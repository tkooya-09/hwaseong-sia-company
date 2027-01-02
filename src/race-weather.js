import * as T from './game/three.module.js';
import {elevation} from './road-height.js';

// One moving pool of scenery, anchored to course distance, shared by both city renderers.
function road(group,race,tunnel,snow,texture){
 const cube=new T.BoxGeometry(),o=new T.Object3D(),col=new T.Color();
 const make=(mat,n)=>{
  const m=new T.InstancedMesh(cube,mat,n);m.frustumCulled=false;group.add(m);return m;
 };
 const wall=make(new T.MeshBasicMaterial({toneMapped:false}),1100);
 const surface=make(new T.MeshStandardMaterial({transparent:true,opacity:snow?.73:.43,roughness:snow?.86:.16,metalness:snow?0:.24,depthWrite:false}),360);
 surface.receiveShadow=true;
 const cycle=Math.min(480,race.length),begin=Math.min(50,cycle*.1),end=cycle*.84;
 const covered=s=>s>=0&&s<race.length-22&&s%cycle>begin&&s%cycle<end;
 if(tunnel){
  // Exclude roadside props where the artificial tunnel envelope crosses their tiles.
  const cells=new Set();
  for(let s=0;s<race.length;s+=4)if(covered(s+2)){
   const p=race.at(s+2),x=Math.floor(p.x/8),z=Math.floor(p.z/8);
   for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)cells.add((x+a)*10000+z+b);
  }
  texture.tunnelFree=([x,z])=>!cells.has(Math.floor(x/8)*10000+Math.floor(z/8));
 }
 let last=-1;
 return s=>{
  const index=Math.floor(s/4);
  if(last===index)return;
  last=index;wall.count=surface.count=0;
  for(let i=Math.max(0,index-8);i<index+58&&i*4<race.length;i++){
   const a=race.pose(i*4,0),b=race.pose(i*4+4,0);
   const x=(a.x+b.x)*.5,z=(a.z+b.z)*.5;
   const y=.18+(elevation(a.edge,a.t)+elevation(b.edge,b.t))*.5;
   const dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz);
   if(len<.08)continue;
   const h=Math.atan2(dx,-dz),c=Math.cos(h),q=Math.sin(h);
   function part(m,color,r,up,w,height,d,rz=0){
    o.position.set(x+r*c,y+up,z+r*q);o.scale.set(w,height,d);
    o.rotation.set(0,-h,rz,'YXZ');o.updateMatrix();
    m.setMatrixAt(m.count,o.matrix);m.setColorAt(m.count++,col.set(color));
   }
   const half=Math.max(1.5,Math.min(a.edge.width,b.edge.width)/2-.13);
   if(!tunnel){
    part(surface,snow?'#dce8ee':'#162f46',0,0,half*2,.015,len+.07);
    for(const k of [-1,1])part(surface,snow?'#64707a':'#7297a9',k*Math.min(half-.26,a.span*.58+.72),.014,.37,.01,len+.06);
    continue;
   }
   if(!covered(i*4+2))continue;
   const width=7.6,depth=len+Math.min(6,.38+10*Math.abs(Math.sin(a.h-b.h)));
   part(wall,'#222d3d',0,7.2,2*width,.44,depth);
   for(const k of [-1,1]){
    part(wall,i%4?'#526071':'#485668',k*width,2.8,.46,5.9,depth);
    part(wall,'#344254',k*(width-1.1),6.14,3.2,.48,depth,-k*.78);
    part(wall,'#26384b',k*(width-.26),.59,.28,1.18,depth);
    part(wall,'#40dded',k*(width-.44),1.14,.1,.115,depth);
    part(wall,'#e4f5ff',k*3.85,6.92,.28,.12,len*.78);
    if(i%3===0)part(wall,'#ffb64d',k*(width-.48),.51,.09,.32,.45);
   }
   if(!covered(i*4-2)||!covered(i*4+6)){
    part(wall,'#223245',0,8,16,2.3,1);
    part(wall,'#80ffe0',0,6.8,15,.16,1.24);
    for(const k of [-1,1])part(wall,'#98fff0',7.18*k,3.45,.18,6.8,1.25);
   }
   part(surface,'#142237',0,.01,half*2,.015,len+.1);
   for(const k of [-1,1])part(wall,'#fce8a7',k*(half-.12),.038,.095,.016,len+.1);
  }
  for(const m of [wall,surface]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;}
 };
}
export function precipitation(group,snow){
 const n=snow?1100:850,size=snow?3:6,positions=new Float32Array(n*size);
 const seed=Float32Array.from({length:n*3},()=>Math.random());
 const g=new T.BufferGeometry(),attr=new T.BufferAttribute(positions,3);g.setAttribute('position',attr);
 const options={color:snow?0xffffff:0xd2e6ff,transparent:true,opacity:snow?.88:.47,depthWrite:false,toneMapped:false};
 const m=snow?new T.Points(g,new T.PointsMaterial({...options,size:.097})):new T.LineSegments(g,new T.LineBasicMaterial(options));
 if(snow)m.material.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   diffuseColor.a*=1.-smoothstep(.19,.5,length(gl_PointCoord-vec2(.5)));
  `)
 }
 m.frustumCulled=false;group.add(m);
 const wrap=(x,w)=>x-Math.floor(x/w)*w;
 return (p,t)=>{
  const y=p.y??elevation(p.edge,p.t);
  for(let i=0;i<n;i++){
   const a=seed[i*3],b=seed[i*3+1],c=seed[i*3+2],j=i*size;
   const x=p.x+wrap(a*44+t*1.8-p.x+(snow?.44*Math.sin(t*1.7+c*45):0),44)-22;
   const z=p.z+wrap(b*44-p.z,44)-22;
   const height=y+wrap(c*13-t*(snow?1.9+1.1*a:22),13);
   positions[j]=x;positions[j+1]=height;positions[j+2]=z;
   if(!snow){positions[j+3]=x-.054;positions[j+4]=height+.66;positions[j+5]=z;}
  }
  attr.needsUpdate=true;
 };
}
export function environment(mode,group,race,texture){
 if(mode==='day')return ()=>{};
 const night=mode==='night',tunnel=mode==='tunnel',snow=mode==='snow';
 const pave=night?null:road(group,race,tunnel,snow,texture);
 const particles=night||tunnel?null:precipitation(group,snow);
 const initialized=new WeakSet();
 let t=0;
 return (scene,dt)=>{
  if(!initialized.has(scene)){
   initialized.add(scene);
   if(!night&&!tunnel){
    scene.background=new T.Color(snow?'#c7d6e1':'#71899f');
    scene.fog=new T.FogExp2(scene.background,snow?.009:.006);
    for(const light of scene.children){
     if(light.isDirectionalLight){light.intensity=snow?1.4:.86;light.color.set('#dbe9ff')}
     if(light.isHemisphereLight)light.intensity=snow?1.56:1.05;
    }
   }
  }
  // The regional renderer copies the base scene's settings when streaming tiles.
  if(particles&&scene.background?.isColor!==true){
   scene.background=new T.Color(snow?'#c7d6e1':'#71899f');
   scene.fog=new T.FogExp2(scene.background,snow?.009:.006);
  }
  t+=dt;pave?.(race.player.s);
  particles?.(race.at(race.player.s),t);
 };
}
