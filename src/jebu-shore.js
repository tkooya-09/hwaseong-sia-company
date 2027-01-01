import {seaTraffic} from './sea-traffic.js?v=49'
import {islandDetails} from './west-islands.js?v=voyage6'
import * as T from './game/three.module.js';
import {bay} from './coast-map.js'
import {marine,shape} from './harbors.js?v=voyage6'
import {coast} from './jebu-outline.js';
import {rippleSurface} from './dongtan-lake.js?v=race98';

const flat=ring=>new T.ShapeGeometry(new T.Shape(ring.map(([x,z])=>new T.Vector2(x,-z))));
export function islandView(scene){
 const group=new T.Group();scene.add(group);
 const sailing=seaTraffic(T,group);
 const ocean=rippleSurface(shape(bay.sea),false,.64);
 ocean.position.y=.055;group.add(ocean);
 // The shore is cut from the mapped sea polygon, including its island holes.
 ocean.material.uniforms.elevated={value:0};
 ocean.material.fragmentShader='uniform float elevated;\n'+ocean.material.fragmentShader.replace('#include <colorspace_fragment>',`
  float depthBand=smoothstep(0.,1.,.52+.23*sin(wp.x*.0012+wp.z*.00063)+.11*swell+.00007*(-42200.-wp.x));
  vec3 openWater=mix(vec3(.055,.43,.51),vec3(.013,.17,.36),depthBand);
  gl_FragColor.rgb=mix(gl_FragColor.rgb,openWater,elevated*(1.-night)*.83);
  float rollers=wp.x*.081+wp.z*.022+1.5*sin(.019*wp.z+.004*wp.x+clock*.21)-clock*1.4;
  float crest=smoothstep(.92,1.,sin(rollers))*(1.-smoothstep(.48,2.,fwidth(rollers)));
  float foamPatch=smoothstep(.12,.65,wave(.009*wp.xz+vec2(.035*clock,0.)));
  gl_FragColor.rgb+=vec3(.22,.31,.32)*crest*foamPatch*(1.-night*.84);
  float ripple=rollers*2.34+.06*wp.z-clock*.93+2.1*swell;
  float lace=smoothstep(.77,1.,sin(ripple))*(1.-smoothstep(.16,1.7,fwidth(ripple)));
  gl_FragColor.rgb+=(1.-night*.9)*lace*foamPatch*(vec3(.12,.16,.17)*crest+.6*glow*siaWeather.x*streak);
  #include <colorspace_fragment>`);
 ocean.renderOrder=-7;
 for(const polygon of coast.beaches){
  const sand=new T.Mesh(flat(polygon),new T.MeshLambertMaterial({color:0xd9b981,side:T.DoubleSide}));
  sand.rotation.x=-Math.PI/2;sand.position.y=.079;sand.receiveShadow=true;group.add(sand);
 }
 const crag=new T.InstancedMesh(new T.DodecahedronGeometry(1),new T.MeshStandardMaterial({flatShading:true}),42);
 const o=new T.Object3D(),c=new T.Color();
 for(let i=0;i<42;i++){
  const t=i%14,k=Math.floor(i/14),r=(1-t/20)*(k===1?11:8);
  o.position.set(-42462+k*18+Math.sin(i*7)*2+(t>10?2:0),t*(k===1?2.1:1.05),4852+Math.cos(i*3)*3);
  o.scale.set(r,4,r*.9);o.rotation.set(.08,i,.16);o.updateMatrix();crag.setMatrixAt(i,o.matrix);crag.setColorAt(i,c.setHex([0x835b43,0x9b7558,0x765541][i%3]));
 }
 group.add(crag);
 const animate=marine(group),islands=islandDetails(group);
 const n=coast.west.length;
 // Contour-following shallow water and wet sand. Heights are game units, not a tide prediction.
 function band(from,to,color,opacity,y){
  const vertices=[];
  for(let i=0;i<n-1;i++){
   const [x,z]=coast.west[i],[a,b]=coast.west[i+1];
   const pt=(index,u,v,d)=>[u-d*(1+.11*Math.sin(index*.15)+.05*Math.sin(index*.71)),y,v];
   const l=pt(i,x,z,from),r=pt(i,x,z,to),L=pt(i+1,a,b,from),R=pt(i+1,a,b,to);
   vertices.push(...l,...r,...L,...L,...r,...R);
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  const m=new T.Mesh(geometry,new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide}));
  m.renderOrder=2;group.add(m);
 }
 band(-2,1,0xb39466,.48,.083);
 band(1,7,0x8bd4c3,.54,.084);
 band(7,20,0x58b8b5,.46,.082);
 band(20,49,0x449da8,.26,.081);
 const foam=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({transparent:true,opacity:.62,color:0xf0ffff,depthWrite:false}),2*n);
 foam.renderOrder=3;foam.frustumCulled=false;group.add(foam);
 const shade=new T.InstancedMesh(new T.ConeGeometry(1.85,.95,12),new T.MeshLambertMaterial(),22);
 const poles=new T.InstancedMesh(new T.CylinderGeometry(.046,.046,2.4,6),new T.MeshLambertMaterial({color:0x836746}),22);
 o.rotation.set(0,0,0);o.scale.setScalar(1);
 for(let i=0;i<22;i++){
  const [x,z]=coast.west[94+i*3];o.position.set(x+8+i%3*2,2.78,z);o.updateMatrix();
  shade.setMatrixAt(i,o.matrix);shade.setColorAt(i,c.setHex([0xe66f46,0xf4ead8,0x268c99][i%3]));
  o.position.y=1.27;o.updateMatrix();poles.setMatrixAt(i,o.matrix);
 }
 group.add(shade,poles);
 return (x,z,height=0)=>{
  const margin=height*1.3;
  group.visible=x< -27500+margin&&z> -11800-margin&&z<20000+margin;
  ocean.material.uniforms.elevated.value=T.MathUtils.smoothstep(height,500,2800);
  if(!group.visible)return;
  const t=performance.now()*.001;
  ocean.material.uniforms.clock.value=t;
  ocean.material.uniforms.night.value=scene.backgroundIntensity<.5?1:0;
  sailing(t,height);animate(x,z,t);islands(x,z);
  foam.visible=Math.abs(x+42500)<1600+height&&Math.abs(z-3850)<1900+height;
  if(!foam.visible)return;
  o.rotation.set(-Math.PI/2,0,0);
  for(let i=0;i<n*2;i++){
   const [a,b]=coast.west[i%n],k=i<n?0:1;
   const [u,v]=coast.west[Math.min(n-1,i%n+1)];
   const wave=t*1.22+b*.023+k*2.4;
   o.rotation.set(-Math.PI/2,0,Math.atan2(u-a,v-b));
   o.position.set((a+u)/2-2.3-k*5+Math.sin(wave)*1.8,.096,(b+v)/2);
   o.scale.set((.65+.42*Math.sin(wave+.8))*Math.min(4,1+height/1700),Math.max(.1,Math.hypot(u-a,v-b)*1.03),1);o.updateMatrix();foam.setMatrixAt(i,o.matrix);
  }
  foam.instanceMatrix.needsUpdate=true;
 };
}
