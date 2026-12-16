import {details} from './sculta-detail.js';
import * as T from './game/three.module.js';
// Shared, tileable fine grain, mottling and broad colour variation in RGB.
let sample;
function grain(){
 if(sample)return sample;
 let state=72581;
 const random=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
 const pixels=new Uint8Array(256*256*4);
 for(let channel=0;channel<3;channel++){
  const n=[256,32,6][channel],cells=Array.from({length:n*n},random);
  const at=(x,y)=>cells[(y%n)*n+x%n];
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){
   const i=x*n/256,j=y*n/256,a=Math.floor(i),b=Math.floor(j),u=i-a,v=j-b;
   const k=(y*256+x)*4;
   pixels[k+channel]=255*((1-v)*((1-u)*at(a,b)+u*at(a+1,b))+v*((1-u)*at(a,b+1)+u*at(a+1,b+1)));
   pixels[k+3]=255;
  }
 }
 sample=new T.DataTexture(pixels,256,256);
 sample.wrapS=sample.wrapT=T.RepeatWrapping;
 sample.generateMipmaps=true;sample.minFilter=T.LinearMipmapLinearFilter;sample.magFilter=T.LinearFilter;sample.needsUpdate=true;
 return sample;
}
export const roadWeather={value:0};
const finishes={
 road:`vec3 fleck=texture2D(surfaceNoise,site.xz*.31).rgb-.5;
 diffuseColor.rgb*=vec3(.88,.935,1.)*(.91+.43*fleck.r+.13*fleck.g+.09*fleck.b);
 if(roadWeather>1.5){
  float frost = smoothstep(-.46,.29,fleck.g+.17*sin(site.x*.53+site.z*.36));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.79,.87,.94),.3+.53*frost);
 }else if(roadWeather>.5){
  float puddle=smoothstep(-.21,.29,fleck.b+.12*fleck.g);
  float sheen=pow(1.-clamp(abs(normalize(cameraPosition-site).y),0.,1.),4.);
  diffuseColor.rgb+=vec3(.045,.07,.095)*sheen*puddle;
  diffuseColor.rgb=diffuseColor.rgb*.61+vec3(.037,.057,.082)*puddle;
 }`,
 grass:`vec3 leaf=texture2D(surfaceNoise,site.xz*.123).rgb-.5;
 diffuseColor.rgb*=vec3(.83,.97,.92)*(1.+.54*leaf.r+.28*leaf.g+.22*leaf.b);`,
 bark:`vec3 knots=texture2D(surfaceNoise,vec2(site.x+site.z,site.y)*vec2(.91,.085)).rgb-.5;
 diffuseColor.rgb*=.93+.45*knots.r+.3*knots.g;`,
 leaf:`vec3 leaf=texture2D(surfaceNoise,(site.xz+site.y*vec2(.54,.63))*.185).rgb-.5;
 diffuseColor.rgb*=vec3(.89,1.,.95)*(.9+.53*leaf.r+.36*leaf.g+.31*leaf.b);`,
 wood:`vec3 fibre=texture2D(surfaceNoise,site.xz*vec2(.14,1.6)).rgb-.5;
 diffuseColor.rgb*=vec3(1.,.93,.88)*(.98+.24*fibre.r+.24*fibre.g+.15*fibre.b);`,
 stone:`vec2 st=site.xz+site.y*vec2(.58,.83);
 vec3 pores=texture2D(surfaceNoise,st*.48).rgb-.5;
 diffuseColor.rgb*=.98+.31*pores.r+.16*pores.g+.1*pores.b;`,
 glass:`vec3 eyeRay=normalize(cameraPosition-site);
 float rim=pow(1.-clamp(abs(dot(normalize(vNormal),normalize(vViewPosition))),0.,1.),3.);
 float mask=smoothstep(.01,.12,diffuseColor.b-diffuseColor.r);
 diffuseColor.rgb*=mix(vec3(.94,.96,.98),vec3(.56,.79,.98),mask);
 float storey=floor(site.y/3.2);
 float panelNoise=texture2D(surfaceNoise,vec2(floor((site.x+site.z)/2.4),storey)/256.).r;
 diffuseColor.rgb*=1.+mask*(panelNoise-.5)*.24;
 diffuseColor.rgb+=mask*vec3(.14,.23,.3)*(.18+rim)*smoothstep(-.4,.32,-eyeRay.y);`
};
export function finish(material,kind){
 const original=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.customProgramCacheKey=()=>key+'-surface-'+kind;
 material.onBeforeCompile=(s,r)=>{
  original.call(material,s,r);
  s.uniforms.surfaceNoise={value:grain()};
  if(kind==='road'){
   s.uniforms.roadWeather=roadWeather;
   s.fragmentShader='uniform float roadWeather;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n if(roadWeather>.5 && roadWeather<1.5)roughnessFactor=mix(.56,.30,smoothstep(.29,.79,texture2D(surfaceNoise,site.xz*.31).b));');
  }
  s.vertexShader='varying vec3 site;\n'+s.vertexShader.replace('#include <project_vertex>',`
   vec4 localSite=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    localSite=instanceMatrix*localSite;
   #endif
   site=(modelMatrix*localSite).xyz;
   #include <project_vertex>`);
  s.fragmentShader='varying vec3 site; uniform sampler2D surfaceNoise;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+finishes[kind]);
 };
 return material;
}
export function softSpot(){
 const c=document.createElement('canvas');c.width=c.height=128;
 const g=c.getContext('2d'),fade=g.createRadialGradient(64,64,0,64,64,64);
 for(const [t,a] of [[0,1],[.38,.78],[.76,.19],[1,0]])fade.addColorStop(t,'rgba(255,255,255,'+a+')');
 g.fillStyle=fade;g.fillRect(0,0,128,128);
 return new T.CanvasTexture(c);
}
export function carLight(car){
 const kit=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.35,metalness:.35}),details.sport.length);
 kit.name='Sculta sport trim';
 details.sport.forEach(([c,x,y,z,w,h,d],i)=>{
  kit.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z));
  kit.setColorAt(i,new T.Color(c));
 });
 if(car.userData.studioKind!==20)car.add(kit);
 const map=softSpot(),pool=new T.Group();
 const plane=new T.PlaneGeometry();
 function patch(parent,x,y,z,w,d,color,opacity,blend=T.NormalBlending){
  const lamp=new T.Mesh(plane,new T.MeshBasicMaterial({map,color,opacity,transparent:true,depthWrite:false,blending:blend,toneMapped:false}));
  lamp.rotation.x=-Math.PI/2;lamp.position.set(x,y,z);lamp.scale.set(w,d,1);parent.add(lamp);
  return lamp;
 }
 patch(car,0,.012,0,3.42,6.15,0x0a1420,.87);
 const lights=[];
 for(const side of [-1,1]){
  const tail=new T.Sprite(new T.SpriteMaterial({map,color:0xff2331,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));
  tail.position.set(side*.61,.63,-2.19);tail.scale.set(.94,.28,1);car.add(tail);lights.push(tail);
  patch(pool,side*1.34,.018,8.7,5.6,16,0xfff4d7,.27,T.AdditiveBlending);
  patch(pool,side*.66,.019,-2.8,1.8,2.5,0xff1624,.24,T.AdditiveBlending);
 }
 return (scene,night,brake)=>{
  for(const light of lights)light.material.opacity=brake?.85:night?.48:.17;
  if(pool.parent!==scene)scene.add(pool);
  pool.visible=night;
  if(night){pool.position.copy(car.position);pool.quaternion.copy(car.quaternion);}
 };
}
