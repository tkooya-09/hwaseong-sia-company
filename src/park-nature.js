import * as T from './game/three.module.js';
import {pathAt} from './scenic-trails.js';

const loader=new T.TextureLoader();
const sky=loader.load(new URL('../assets/dongtan/sky.webp',import.meta.url).href);
sky.colorSpace=T.SRGBColorSpace;
sky.wrapS=T.RepeatWrapping;
export function skies(scene,night,sunset,anim){
 const uniforms={dusk:{value:sunset?1:0},dark:{value:night?1:0},sky:{value:sky},clock:{value:0},tint:{value:new T.Vector3(...(night?[.05,.08,.21]:sunset?[1.22,.66,.42]:[1,1.06,1.09]))}};
 const mat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms,
 vertexShader:`varying vec3 dir;
 void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,
 fragmentShader:`varying vec3 dir; uniform sampler2D sky;uniform vec3 tint;uniform float clock,dusk,dark;
 void main(){
 vec3 d=normalize(dir);
 vec2 uv=vec2(.26+atan(d.z,d.x)*.159155+clock*.00038,.515+asin(clamp(d.y,-1.,1.))*.31831);
 vec3 c=texture2D(sky,uv).rgb*tint;
 float mist=1.-smoothstep(-.05,.14,d.y);
 c=mix(c,vec3(.86,.91,.93)*tint,.58*mist);
 float disk=length(d-normalize(vec3(-25.,12.,-88.)));
 c+=dusk*vec3(1.,.42,.12)*(.52*exp(-disk*5.)+.66*exp(-disk*18.));
 c=mix(c,vec3(1.,.92,.62),dusk*(1.-smoothstep(.044,.046,disk)));
 c+=vec3(.025,.042,.075)*smoothstep(.03,.42,d.y)*(1.-dark)*(1.-dusk);
 c+=dark*vec3(.022,.027,.078)*(1.-smoothstep(.05,.55,d.y));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`});
 const dome=new T.Mesh(new T.SphereGeometry(300,36,20),mat);
 dome.frustumCulled=false;dome.renderOrder=-1;scene.add(dome);
 anim.push(t=>uniforms.clock.value=t);
}
export function reflectSky(sea,sunset){
 const m=sea.material;
 m.uniforms.sky={value:sky};m.uniforms.evening={value:+sunset};
 m.fragmentShader='uniform sampler2D sky;uniform float evening;\n'+m.fragmentShader.replace('gl_FragColor=vec4(mix(day,dusk,night)+glint*mix(.23,.095,night),1.);',`
 vec3 normal=normalize(vec3(.085*w,1.,.11*wave(r*1.32+clock*.57)*fade));
 vec3 ray=reflect(-view,normal);
 vec2 at=vec2(.26+atan(ray.z,ray.x)*.159155+clock*.00038,.515+asin(clamp(ray.y,.0,1.))*.31831);
 vec3 reflection=texture2D(sky,at).rgb*mix(vec3(1.),vec3(1.25,.66,.42),evening);
 float fresnel=pow(1.-clamp(dot(normal,view),0.,1.),3.);
 day=mix(day,reflection,.13+.66*fresnel);
 day+=vec3(1.,.55,.22)*evening*pow(max(0.,dot(ray,normalize(vec3(-25.,12.,-88.)))),130.)*(.5+glint);
 dusk+=vec3(.014,.022,.055)*fresnel;
 gl_FragColor=vec4(mix(day,dusk,night)+glint*mix(.3,.13,night),1.);`);
}
function randomSource(){
 let s=14371;
 return ()=>((s=(Math.imul(1664525,s)+1013904223)>>>0)/4294967296);
}
export function grove(scene,trees,night){
 if(!trees.length)return;
 const rand=randomSource();
 // Three crossed clusters around each branch structure, with dappled leaf edges.
 const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
 const g=canvas.getContext('2d');
 for(let j=0;j<85;j++){
  const a=rand()*6.283,r=Math.sqrt(rand())*92,x=128+r*Math.cos(a),y=128+r*Math.sin(a);
  for(let k=0;k<66;k++){
   const u=x+rand()*42-21,v=y+rand()*36-18;
   g.fillStyle='hsl(75 15% '+(39+rand()*32+(256-v)*.08)+'%)';
   g.beginPath();g.ellipse(u,v,3+rand()*5,1.6+rand()*2,rand()*3,0,Math.PI*2);g.fill();
  }
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 const material=new T.MeshBasicMaterial({map,alphaTest:.42,side:T.DoubleSide});
 const canopy=new T.InstancedMesh(new T.PlaneGeometry(1,1),material,trees.length*9),o=new T.Object3D();
 let index=0;
 for(const [x,y,z,h,autumn] of trees){
  for(let k=0;k<9;k++){
   const a=k*2.4+x,dy=k%3;
   o.position.set(x+h*.16*Math.cos(a),y+h*(.58+dy*.125),z+h*.16*Math.sin(a));
   o.scale.set(h*.56,h*.52,1);o.rotation.set((rand()-.5)*.94,a,(rand()-.5)*.65);o.updateMatrix();
   canopy.setMatrixAt(index,o.matrix);
   canopy.setColorAt(index++,new T.Color().setHSL(autumn?.065+rand()*.056:.208+rand()*.076,.54,(night?.16:.34)+.065*dy+rand()*.06));
  }
 }
 scene.add(canopy);
}
export function meadow(scene,id,anim){
 if(!['yeoul','central','royal','temple','garden','jeam'].includes(id))return;
 const rand=randomSource(),pts=[],colors=[];
 for(let i=0;i<8400;i++){
  const x=rand()*42-21,z=rand()*46-21;
  if(pathAt(id,x,z,-.15))continue;
  if(id==='central'?Math.hypot(x,z)<14.3:id==='yeoul'?Math.abs(x-Math.sin(z*.18)*4.5)<2.25:id==='garden'?Math.abs(x)<11.7&&z<5||Math.abs(x)<3.7:Math.abs(x)<13.1&&z>-4)continue;
  const tone=.75+.14*Math.sin(.88*x)+.09*Math.sin(1.27*z);
  for(let j=0;j<3;j++){
   const a=j*2.1+x,dx=.03*Math.cos(a),dz=.03*Math.sin(a),h=.08+rand()*.18;
   pts.push(x-dx,-.05,z-dz,x+dx,-.05,z+dz,x+dx*2,h,z+dz*2);
   colors.push(.055,.13,.022,.081,.19,.029,.39*tone,.57*tone,.105*tone);
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const clock={value:0},m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
 m.onBeforeCompile=shader=>{
  shader.uniforms.breeze=clock;
  shader.vertexShader='uniform float breeze;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.x+=max(0.,position.y)*.27*sin(breeze*1.7+position.x*.92+position.z*.71);');
 };
 scene.add(new T.Mesh(geo,m));anim.push(t=>clock.value=t);
}
