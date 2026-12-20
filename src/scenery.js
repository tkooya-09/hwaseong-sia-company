import {references,footprints,makeSite} from './site-scale.js?v=compare17';
import {streetSizes,streetModels,streetScene} from './street-exhibits.js?v=unit16'
import {localScene,exhibits} from './landmark-tour.js?v=unit16';
import {visitHall} from './hall-visit.js?v=unit16';
let visit;
import {detailedHall as buildHall,halls} from './hall-models.js?v=survey87';
import {finish} from './surface-light.js';
import {guide,tasting} from './town-guide.js?v=school196';
import {nearbyWalk} from './nearby-walk.js?v=pace30';
import {walkStore} from './walk-store.js?v=visit26';
import {visitorPaths} from './visitor-loop.js?v=link1';
import {buildTrails,pathAt} from './scenic-trails.js?v=link1';
import {skies,reflectSky,grove,meadow} from './park-nature.js?v=light1';
let activeId='',trees=[];
import {closeDetails} from './walk-details.js?v=plaza7';
import {architecture} from './public-architecture.js?v=school196';
import {publicDetail} from './design-detail.js?v=build42';
import {publicPlaces} from './arrival-places.js?v=school196';
import {centers,frontage} from './center-walk.js?v=link1';
import {walkingUI} from './tour-walk.js?v=visit60';
import {galleryScene} from './gallery60.js?v=visit60';
import {lakeStores} from './lake-shops.js';
import {shore,islands,rippleSurface} from './dongtan-lake.js?v=plaza7';
import * as T from './game/three.module.js';
import {sights} from './sights.js?v=walk3';
const $=s=>document.querySelector(s),canvas=$('canvas');
const paces=[$('#speed29'),$('#pace30'),$('#routePace30')];
for(const control of paces){
 if(control!==paces[0])control.innerHTML=paces[0].innerHTML;
 control.addEventListener('change',()=>{for(const other of paces)other.value=control.value;});
}
let renderer;
try{renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'low-power'});}
catch(e){$('#error').hidden=false;throw e;}
renderer.setPixelRatio(Math.min(1.65,devicePixelRatio));renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
const cam=new T.PerspectiveCamera(47,1,.15,460);
let scene,seed,groups,anim,night,sun,sea,angle,pitch,zoom,spin=false,config;
const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const colors=a=>a[Math.floor(rand()*a.length)];
const v=(...a)=>new T.Vector3(...a);
const shapes={box:new T.BoxGeometry(),round:new T.SphereGeometry(.5,12,9),rock:new T.DodecahedronGeometry(.55,0),bar:new T.CylinderGeometry(.5,.5,1,10),cone:new T.CylinderGeometry(.02,.5,1,12),disc:new T.CylinderGeometry(.5,.5,1,48),egg:new T.IcosahedronGeometry(.5,2)};
const temp=new T.Object3D(),up=v(0,1,0);
let rigid22=null;
function add(type,c,x,y,z,w,h,d,ry=0,rx=0,rz=0,q=null){
 const glow=c.startsWith('!');
 const skin=glow?'':type==='rock'?(h>1&&y>2&&activeId!=='jebu'?'leaf':'stone'):
  type==='box'&&c==='#7996a9'?'glass':
  type==='box'&&w>250&&d>250?(activeId==='fossil'?'stone':'grass'):
  type==='bar'&&c==='#61442e'?'bark':
  type==='box'&&['#956748','#a98362','#995d3a','#985839','#ac7654','#98674b','#9e6f52'].includes(c)?'wood':
  (type==='box'||type==='disc')&&w*d>1?'stone':'';
 const key=type+(glow?'!':skin);
 if(!groups.has(key))groups.set(key,{type,glow,skin,items:[]});
 temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.rotation.set(rx,ry,rz,'YXZ');if(q)temp.quaternion.copy(q);temp.updateMatrix();
 const matrix=temp.matrix.clone();if(rigid22)matrix.userBase=rigid22;
 groups.get(key).items.push([matrix,new T.Color(glow?c.slice(1):c)]);
}
const box=(...a)=>add('box',...a),ball=(...a)=>add('round',...a),rock=(...a)=>add('rock',...a),cyl=(...a)=>add('bar',...a),disk=(...a)=>add('disc',...a);
function line(c,a,b,w,d=w,type='box'){
 const p=v(...a),q=v(...b),m=p.clone().lerp(q,.5),dir=q.sub(p);
 if(dir.length()<.0001)return;
 add(type,c,m.x,m.y,m.z,w,dir.length(),d,0,0,0,new T.Quaternion().setFromUnitVectors(up,dir.normalize()));
}
function face(c,pts){
 const g=new T.BufferGeometry().setFromPoints(pts.map(p=>v(...p)));g.setIndex(pts.length===4?[0,1,2,0,2,3]:[0,1,2]);g.computeVertexNormals();
 const o=new T.Mesh(g,new T.MeshStandardMaterial({color:c,side:T.DoubleSide}));o.castShadow=o.receiveShadow=true;scene.add(o);
}
function flush(){
 for(const {type,glow,skin,items} of groups.values()){
  const mat=glow?new T.MeshBasicMaterial():new T.MeshStandardMaterial({roughness:.84,flatShading:type==='rock'&&skin!=='leaf'});
  if(skin)finish(mat,skin);
  const o=new T.InstancedMesh(skin==='leaf'?shapes.round:shapes[type],mat,items.length);
  items.forEach(([m,c],i)=>{o.setMatrixAt(i,m);o.setColorAt(i,c);});
  o.castShadow=!glow;o.receiveShadow=!glow;scene.add(o);
 }
 groups.clear();
}
function textSign(str,x,y,z,w,h,bg='#162e2e',fg='#ffde89',vertical=false){
 const c=document.createElement('canvas');c.width=vertical?128:768;c.height=vertical?1024:160;
 if(!vertical&&activeId.startsWith('street-'))c.width=Math.round(160*w/h);
 const pen=c.getContext('2d');pen.fillStyle=bg;pen.fillRect(0,0,c.width,c.height);pen.fillStyle=fg;pen.textBaseline='middle';pen.textAlign='center';
 if(vertical){pen.font='700 69px serif';[...str].forEach((s,i)=>pen.fillText(s,64,65+900*i/(str.length-1)));}
 else{pen.font=activeId.startsWith('street-')?'700 117px sans-serif':'700 108px serif';pen.fillText(str,c.width/2,84,c.width*.95);}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));o.position.set(x,y,z);scene.add(o);return o;
}
// Use the studio's own meshes at walking distance. Cache two cutouts per
// species in GPU memory for the outer woodland and high aerial views.
const plantCache=new Map();
const wooded=new Set(['fossil','lake','central','garden','yeoul','royal','dangseong','wetland','botong','pinebeach']);
let studioImport;
function studioPlant(sculpt,k){
 if(plantCache.has(k))return plantCache.get(k);
 const root=sculpt({k,n:7,hd:false}),bounds=new T.Box3().setFromObject(root);
 const size=bounds.getSize(v()),center=bounds.getCenter(v());
 root.position.set(-center.x,-bounds.min.y,-center.z);
 const model=new T.Group();model.add(root);model.scale.setScalar(1/size.y);
 const world=new T.Scene(),sunlight=new T.DirectionalLight(0xfff3da,2.28);
 sunlight.position.set(-3,5,3);world.add(model,sunlight,new T.HemisphereLight(0xf2fcff,0xe6d2bc,1.65));
 const w=Math.max(size.x,size.z)/size.y*1.05;
 const eye=new T.OrthographicCamera(-w/2,w/2,1.01,-.01,.01,12);
 const views=[],old=renderer.getRenderTarget(),clear=renderer.getClearColor(new T.Color()),alpha=renderer.getClearAlpha();
 try{
  renderer.setClearColor(0,0);
  for(let j=0;j<2;j++){
   const target=new T.WebGLRenderTarget(256,256,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
   eye.position.set(j*5,0,(1-j)*5);eye.rotation.y=j*Math.PI/2;
   renderer.setRenderTarget(target);renderer.render(world,eye);views.push(target);
  }
 }finally{renderer.setRenderTarget(old);renderer.setClearColor(clear,alpha);}
 world.remove(model);
 model.traverse(o=>{if(o.isMesh)foliage24(o.material,'near',k);});
 const result={model,w,views};plantCache.set(k,result);return result;
}
// Seasonal colouring and wind share uniforms across distant cards and close-up meshes.
const year24={season:{value:1},clock:{value:0},snowCover:{value:0},wet:{value:0}};
const seasonNames=['봄','여름','가을','겨울'];
function foliage24(mat,kind,k){
 const card=kind==='card',ground=kind==='soil';
 const evergreen=[65,66,67].includes(k);
 mat.customProgramCacheKey=()=>kind+Number(evergreen)+'_24';
 mat.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,year24);
  shader.vertexShader='uniform float clock;varying float tint24;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 off=${card?'instanceMatrix[3].xyz':'modelMatrix[3].xyz'};
   float seed=dot(off.xz,vec2(.173,.219));
   tint24=fract(sin(seed)*1922.53);
   ${ground?'':`
    float tip=${card?'uv.y':'clamp(position.y*.15,0.,1.)'};
    float sway=.018*sin(1.8*clock+seed)+.008*sin(3.2*clock+seed*1.6+position.x*1.8);
    transformed.x+=tip*tip*sway*${card?'1.':'7.'};
    transformed.z+=tip*tip*.006*sin(clock*2.7+seed);
   `}
  `);
  shader.fragmentShader='uniform float season,snowCover,wet;varying float tint24;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 original=diffuseColor.rgb;
   float luma=dot(original,vec3(.23,.65,.12));
   float weight=${ground?'1.':'smoothstep(.0,.05,original.g-original.r*.78)'};
   vec3 seasonal=original;
   if(season<.5)seasonal=mix(original*vec3(1.21,1.15,.91),vec3(1.,.54,.65)*luma*2.4,step(.78,tint24)*${ground||evergreen?'0.':'1.'});
   else if(season>2.5)seasonal=mix(original*vec3(.82,.93,1.14),vec3(.59,.69,.74),${ground?'.76':evergreen?'.25':'.48'}*smoothstep(.02,.25,luma));
   else if(season>1.5)seasonal=${evergreen?'original*vec3(1.12,.92,.87)':ground?'original*vec3(1.48,.85,.64)':'mix(vec3(1.85,.22,.065),vec3(1.84,1.11,.12),tint24)*luma'};
   diffuseColor.rgb=mix(original,seasonal,weight)*(1.-.29*wet);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.835,.89),snowCover*${ground?'.83':'.31*weight'});
  `);
 };
}
function seasonUI24(){
 const season=$('#season24');
 season.textContent=seasonNames[year24.season.value]+' ↻';
 season.title='다음 계절 · '+seasonNames[(year24.season.value+1)%4];
 canvas.dataset.season=seasonNames[year24.season.value];
}
$('#season24').onclick=()=>{year24.season.value=(year24.season.value+1)%4;seasonUI24();dirty=true;};
function cycle24(){
 const root=new T.Group(),wheels=[];
 const spoked=(p,q,r,c,parent=root)=>{
  const d=q.clone().sub(p),m=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),7),new T.MeshStandardMaterial({color:c}));
  m.position.copy(p).lerp(q,.5);m.quaternion.setFromUnitVectors(up,d.normalize());parent.add(m);
 };
 for(const z of [-.535,.535]){
  const wheel=new T.Group();wheel.position.set(0,.343,z);root.add(wheel);wheels.push(wheel);
  for(const [r,t,c] of [[.32,.023,0x192632],[.291,.012,0xc2d2d6]]){
   const rim=new T.Mesh(new T.TorusGeometry(r,t,6,32),new T.MeshStandardMaterial({color:c}));
   rim.rotation.y=Math.PI/2;wheel.add(rim);
  }
  for(let i=0;i<8;i++){
   const p=v(0,.29*Math.cos(i*Math.PI/8),.29*Math.sin(i*Math.PI/8));
   spoked(p,p.clone().negate(),.003,0x748690,wheel);
  }
 }
 const a=v(0,.34,-.535),b=v(0,.32,-.04),c=v(0,.83,-.18),d=v(0,.79,.39),e=v(0,.343,.535),f=v(0,1.03,.33);
 for(const [p,q] of [[a,b],[a,c],[c,b],[c,d],[b,d],[d,e]])spoked(p,q,.023,0xe39026);
 spoked(d,f,.019,0x48555f);spoked(f.clone().add(v(-.28,0,0)),f.clone().add(v(.28,0,0)),.021,0x263336);
 spoked(c,v(0,.94,-.19),.023,0x56636e);
 const seat=new T.Mesh(new T.SphereGeometry(1,12,7),new T.MeshStandardMaterial({color:0x263336}));
 seat.scale.set(.104,.045,.14);seat.position.set(0,.95,-.19);root.add(seat);
 spoked(v(-.105,.32,-.04),v(.105,.32,-.04),.06,0x465458);
 return {root,wheels};
}
function person24(model){
 const root=new T.Group(),bones={},joints=model.userData.joints;
 for(const [name,{parent,p}] of Object.entries(joints)){
  const b=bones[name]=new T.Group();b.position.fromArray(p);
  if(parent)b.position.sub(v(...joints[parent].p));
  (bones[parent]||root).add(b);
 }
 for(const m of [...model.children]){
  const key=m.userData.joint;
  if(!key){root.add(m);continue;}
  m.position.sub(v(...joints[key].p));bones[key].add(m);
 }
 return {root,bones,unit:model.userData.figure.unit};
}
function pond24(id,dest,sculpt,tour){
 // Keep the fish silhouettes just under the visually opaque river surface.
 const habitat={yeoul:[4.1,9.8,.39],lake:[-35,59,.07],botong:[0,0,.07],wetland:[0,0,.07],central:[0,0,.58]}[id];
 if(!habitat)return;
 const [x,z,h]=habitat;
 tour.pond=['오리와 물고기',x,h+.36,z,8.7,.13,.46];
 const ducks=[];
 for(let i=0;i<3;i++){
  const m=sculpt({k:59,n:i+2,hd:false});m.scale.setScalar(i?1.03:1.46);dest.add(m);
  const rings=[];
  for(let j=0;j<2;j++){
   const ring=new T.Mesh(new T.RingGeometry(.96,1,42),new T.MeshBasicMaterial({color:0xd6f6ef,transparent:true,opacity:.5,depthWrite:false,side:T.DoubleSide}));
   ring.rotation.x=-Math.PI/2;rings.push(ring);dest.add(ring);
  }
  ducks.push({m,rings});
 }
 const fish=[];
 for(let i=0;i<9;i++){
  const group=new T.Group(),mat=new T.MeshBasicMaterial({color:[0xfc9e42,0x213f42,0xedddad][i%3],transparent:true,opacity:.68,depthWrite:false});
  const body=new T.Mesh(new T.SphereGeometry(1,12,7),mat);body.scale.set(.077,.016,.248);
  const tail=new T.Mesh(new T.ConeGeometry(.099,.165,5),mat);tail.rotation.x=Math.PI/2;tail.position.z=-.25;tail.scale.z=.13;
  group.add(body,tail);group.scale.setScalar(.75+.35*Math.sin(i*1.6)**2);dest.add(group);fish.push({group,tail});
 }
 anim.push(t=>{
  ducks.forEach(({m,rings},i)=>{
   const a=t*.197-i*.43;
   m.position.set(x+Math.sin(a)*2.82,h-.073+.012*Math.sin(4*t+i),z-1.02+1.59*Math.cos(a)+i*.22);
   m.rotation.y=Math.atan2(2.82*Math.cos(a),-1.59*Math.sin(a));
   rings.forEach((r,j)=>{const f=(t*.73+.5*j)%1;r.position.copy(m.position);r.position.y=h+.012;
    r.scale.set(.26+f*.53,.21+f*.55,1);r.material.opacity=.39*(1-f);});
  });
  fish.forEach(({group,tail},i)=>{
   const a=t*.29+i*1.37,r=2.17+.91*Math.sin(i);
   group.position.set(x+Math.sin(a)*r,h+.026,z+1.41+Math.cos(a)*1.25+.27*Math.sin(i*6.99));
   group.rotation.y=Math.atan2(r*Math.cos(a),-1.25*Math.sin(a))+.09*Math.sin(t*6+i);
   tail.position.x=.042*Math.sin(t*8+i);
  });
 });
}
function visitors24(id){
 const dest=scene,tour=metric;
 seasonUI24();$('#life24').hidden=false;
 anim.push(t=>year24.clock.value=t);
 Promise.all([studioImport??=import('../sculta/sculpt.js'),import('../sculta/car-files.js')]).then(([{sculpt},{legAngles}])=>{
  if(dest!==scene)return;
  const walkers=[person24(sculpt({k:322,n:4,hd:false})),person24(sculpt({k:321,n:6,hd:false}))];
  const bike=cycle24();bike.root.scale.setScalar(.84);dest.add(bike.root);walkers.forEach(a=>dest.add(a.root));
  pond24(id,dest,sculpt,tour);
  const {route,length,loop,h}=tour;
  const start=length*(id==='lake'?.245:id==='royal'?.36:id==='wetland'||id==='botong'?.13:.18);
  tour.walkers=['산책과 자전거',0,1,0,5.7,0,.22];
  const focus=tour.walkers;
  let distance=start,time=0,last=0;
  const wrap=n=>loop?((n%length)+length)%length:Math.min(length-.1,Math.max(.1,n));
  anim.push(t=>{
   const delta=last?Math.min(.12,t-last):0;last=t;time+=delta;
   const dir=!loop&&Math.floor((start+time*1.16)/length)%2?-1:1;
   const raw=(start+time*1.16)%length;distance=dir>0?raw:length-raw;
   walkers.forEach(({root,bones:B,unit},i)=>{
    const u=wrap(distance-i*1.61*dir),p=route.getPoint(u/length),q=route.getPoint(wrap(u+.82*dir)/length);
    const yaw=Math.atan2(q.x-p.x,q.z-p.z),side=v(Math.cos(yaw),0,-Math.sin(yaw));
    const step=time*6.4+i*2.1;
    root.position.copy(p).addScaledVector(side,i?-.51:.11);root.position.y=land.ground(root.position.x,root.position.z)+h;root.rotation.y=yaw;
    B.Body.position.y=unit*(.56-.032*Math.sin(step)**2);
    for(const k of ['L','R']){
     const s=k==='L'?1:-1,[hip,knee]=legAngles(s,step,.91);
     B['Hip'+k].rotation.x=hip;B['Knee'+k].rotation.x=knee;B['Foot'+k].rotation.x=-hip-knee;
     B['Shoulder'+k].rotation.x=!i&&s===1?-.80:s*.41*Math.sin(step);
     if(!i&&s===1)B.ElbowL.rotation.x=-1.16;
    }
    if(!i){
     bike.root.position.copy(root.position).addScaledVector(side,.53);
     bike.root.position.y=land.ground(bike.root.position.x,bike.root.position.z)+h;
     bike.root.rotation.y=yaw;
     bike.root.rotation.x=-Math.atan2(land.ground(q.x,q.z)-land.ground(p.x,p.z),.82);
     for(const w of bike.wheels)w.rotation.x=time*1.16/(.343*.84);
     focus[1]=p.x;focus[3]=p.z;
     focus[5]+=Math.atan2(Math.sin(yaw-.56-focus[5]),Math.cos(yaw-.56-focus[5]))*(time?Math.min(1,delta*5):1);
    }
   });
  });
  canvas.dataset.visitors=tour.pond?'walk,bike,duck,fish':'walk,bike';$('#watch24').hidden=false;dirty=true;
 }).catch(e=>console.error('Visitors',e));
}
$('#watch24').onclick=()=>{
 if(!metric?.walkers)return;
 const view=metric.view===metric.walkers?metric.pond||highlights18[activeId]:metric.view===metric.pond?highlights18[activeId]:metric.walkers;
 metric.view=view;metric.focus=true;angle=pitch=0;zoom=1;setPlay(false);resetReliefLabel();
 $('#watch24').textContent=view===metric.walkers&&metric.pond?'물새 보기':view===highlights18[activeId]?'산책 보기':'명소 보기';
 $('#featureName').hidden=false;$('#featureName').textContent=view[0];$('#feature').textContent='산책 경로';$('#rest20').textContent='쉼터 보기';
};

function plantWoods(id){
 if(!wooded.has(id)||!trees.length)return;
 const dest=scene,points=trees,moon=night;
 const palette=({royal:[65,65,76,65],lake:[74,76,75],botong:[74,75,76],wetland:[74,76],garden:[70,75,76],central:[70,76,76,75],pinebeach:[65]})[id]||[65,76,75];
 const beds=new Map(),pool=[],visible=new Map();
 (studioImport??=import('../sculta/sculpt.js')).then(({sculpt})=>{
  if(scene!==dest)return;
  for(const [x,y,z,h,autumn,species] of points){
   const phase=Math.abs(Math.sin(x*73.17+z*9.03)),k=species|| (h<2?84:autumn?69:palette[Math.floor(phase*palette.length)%palette.length]);
   if(!beds.has(k))beds.set(k,[]);
   beds.get(k).push({x,y,z,h,k,phase});
  }
  for(const [k,items] of beds){
   const {w,views}=studioPlant(sculpt,k);
   for(let j=0;j<2;j++){
    const mat=new T.MeshBasicMaterial({map:views[j].texture,alphaTest:.34,side:T.DoubleSide});
    foliage24(mat,'card',k);
    const mesh=new T.InstancedMesh(new T.PlaneGeometry(1,1),mat,items.length);
    mesh.userData.woods=true;mesh.userData.hall=true;
    const obj=new T.Object3D();
    items.forEach((item,i)=>{
     const {x,y,z,h,phase}=item;
     obj.position.set(x,y+h*.5,z);obj.rotation.y=phase*6.28+j*Math.PI/2;
     obj.scale.set(w*h,1.02*h,1);obj.updateMatrix();
     mesh.setMatrixAt(i,obj.matrix);
     mesh.setColorAt(i,new T.Color(moon?0x829cc3:0xffffff).multiplyScalar(.74+phase*.34));
     if(!j){item.cards=[];pool.push(item);}
     item.cards.push([mesh,i,obj.matrix.clone()]);
    });
    dest.add(mesh);
   }
  }
  const hidden=new T.Matrix4().makeScale(0,0,0),last=v(1e8,0,0);
  const frustum=new T.Frustum(),pv=new T.Matrix4(),sphere=new T.Sphere();
  let bearing=v(),forward=v();
  dest.onBeforeRender=(_r,_s,c)=>{
   c.getWorldDirection(forward);
   if(last.distanceToSquared(c.position)<.25&&bearing.dot(forward)>.9998)return;
   last.copy(c.position);bearing.copy(forward);
   frustum.setFromProjectionMatrix(pv.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));
   const nearest=[];
   for(const p of pool){
    sphere.center.set(p.x,p.y+p.h*.5,p.z);sphere.radius=p.h*.68;
    p.dist=last.distanceToSquared(sphere.center)/(p.h*p.h);
    if(p.dist<33&&frustum.intersectsSphere(sphere))nearest.push(p);
   }
   nearest.sort((a,b)=>a.dist-b.dist);
   const keep=new Set(nearest.slice(0,innerWidth<740?5:9));
   const swap=(p,on)=>{for(const [mesh,i,m] of p.cards){mesh.setMatrixAt(i,on?hidden:m);mesh.instanceMatrix.needsUpdate=true;}};
   for(const [p,m] of visible)if(!keep.has(p)){dest.remove(m);visible.delete(p);swap(p,false);}
   for(const p of keep)if(!visible.has(p)){
    const m=plantCache.get(p.k).model.clone();
    m.position.set(p.x,p.y,p.z);m.scale.multiplyScalar(p.h);m.rotation.y=-p.phase*6.28;
    visible.set(p,m);dest.add(m);swap(p,true);
   }
   canvas.dataset.closePlants=visible.size;
  };
  canvas.dataset.woods=pool.length;dirty=true;
 }).catch(e=>{if(scene===dest){console.warn(e);grove(dest,points,moon);dirty=true;}});
}

function tree(x,z,h=5,y=0,autumn=false){
 if(pathAt(activeId,x,z,-.75))return;
 trees.push([x,y,z,h,autumn]);
 if(wooded.has(activeId)){
  disk('#506d40',x,y+.104,z,h*.65,.036,h*.48);
  return;
 }
 const c=autumn?colors(['#ad5533','#e39926','#d6b132','#bb4929']):colors(['#3a6841','#597e3b','#2d5c48','#678d48','#416c3f']);
 cyl('#61442e',x,y+h*.31,z,h*.055,h*.63,h*.055);
 if(Math.abs(x)<19&&Math.abs(z)<23){
  for(let j=0;j<6;j++){
   const a=j*2.4+x,u=x+Math.sin(a)*h*.225,w=z+Math.cos(a)*h*.225;
   line('#684937',[x,y+h*.28,z],[u,y+h*.59,w],h*.027,h*.027,'bar');
   rock(autumn?(j%2?'#cb7039':'#d59c39'):(j%2?'#597c37':'#76934d'),u,y+h*(.64+.15*Math.sin(a*2)),w,h*.25,h*.29,h*.24,a);
  }
 }
 for(let i=0;i<4;i++){const a=i*2.095;rock(c,x+Math.sin(a)*h*.135,y+h*(i===3?.87:.66),z+Math.cos(a)*h*.13,h*.32,h*(.31+rand()*.1),h*.32,a);}
}
function forest(r=22,autumn=false){
 for(let i=0;i<135;i++){const a=rand()*6.28,d=r+rand()*17;if(Math.cos(a)>.58)continue;tree(Math.sin(a)*d,Math.cos(a)*d,3+rand()*6,0,autumn&&rand()<.53);}
}
function ground(c='#94af60'){
 const size=['stadium','manse-office'].includes(activeId)?1150:420;
 box(c,0,-.55,0,size,1,size);
}
function water(c){
 sea=rippleSurface(new T.PlaneGeometry(360,360),night,2.35);scene.add(sea);reflectSky(sea,activeId==='gung'||activeId==='jebu');
 anim.push(t=>{sea.material.uniforms.clock.value=t;});

}
function skyline(){
 for(let i=0;i<32;i++){
  const x=(i%16-7.5)*8+rand()*3,z=-41-Math.floor(i/16)*17-rand()*7,h=10+rand()*22;
  box(night?'#263951':['#d4ddd9','#d8d3c9','#b3c2c9','#deded5'][i%4],x,h/2,z,5.6,h,5.3);
  const trim=night?'#354960':i%2?'#86999f':'#9a958d';
  box(trim,x,h-.1,z,5.91,.28,5.65);
  box(trim,x+2.29,h*.5,z+2.69,.19,h,.22);
  for(let j=1.6;j<h-.8;j+=2.7){
   box(trim,x,j,z+2.75,4.96,.105,.37);
   box(night?'#192545':'#7996a9',x+(x<0?2.81:-2.81),j,z, .06,1.5,3.5);
  }
  box(night?'#34445f':'#bdcacb',x,h+.6,z,3.7,1.2,4);
  for(let j=1;j<h-.5;j+=1.35)for(let k=-1;k<=1;k++)box(night?(rand()>.73?'!#ffdb98':'#192545'):'#7996a9',x+k*1.72,j,z+2.68,1.21,.78,.09);
 }
}
function rail(x,z,len,y=.9){
 for(let i=0;i<=len;i+=2)box('#4a372d',x,y+.53,z+i,.115,1.18,.115);
 for(const h of [.4,1.07])box('#594332',x,y+h,z+len/2,.13,.115,len);
}
function boardwalk(x,z,len,w,y=.85){
 for(let j=0;j<len;j+=.5)box(colors(['#ac7654','#98674b','#9e6f52']),x,y-.09,z+j+.25,w,.18,.49);
 for(const s of [-1,1]){
  const [from,to]=activeId==='gung'?[-3,23]:activeId==='wetland'?[z,24.5]:[-19,z+len];
  if(activeId==='wetland'){
   rail(x+s*w*.48,from,5.9-from,y);rail(x+s*w*.48,9,to-9,y);
  }else rail(x+s*w*.48,from,to-from,y);
  for(let j=0;j<=len;j+=3)cyl('#463b33',x+s*w*.42,y*.5,z+j,.28,y,.28);
 }
}
function flowers(x,z,n,r=2,y=0){
 for(let j=0;j<n;j++){
  const a=rand()*6.28,rr=Math.sqrt(rand())*r,px=x+Math.sin(a)*rr,pz=z+Math.cos(a)*rr*.6;
  rock('#4a853c',px,y+.21,pz,.54,.5,.55);
  ball(colors(['#ffb1af','#fbd03c','#f36577','#fcf6ea','#ef6096']),px,y+.44,pz,.25,.23,.24);
 }
}
function hills(){
 // Continuous ridgelines, with lighter distant slopes and shaded valleys.
 for(let k=0;k<2;k++){
  const pos=[],colors=[],tri=[],n=240,r=(canvas.dataset.campus?224:86)+k*45;
  for(let i=0;i<=n;i++){
   const a=i*2*Math.PI/n;
   const rise=11+4*k+4.5*Math.sin(a*4+k)+3.5*Math.sin(7*a+2*k)+1.5*Math.cos(18*a)+.63*Math.sin(39*a);
   const radius=r+6*Math.sin(8*a);
   for(let j=0;j<=3;j++){
    const d=radius-(3-j)*7;
    pos.push(Math.cos(a)*d,-6+(rise+6)*j/3,Math.sin(a)*d);
    const c=new T.Color(night?'#213554':k?'#869eac':'#567c70');
    c.multiplyScalar(.72+j*.12+.09*Math.sin(a*14+k));colors.push(c.r,c.g,c.b);
    if(i&&j){const m=i*4+j;tri.push(m-5,m-4,m,m-5,m,m-1);}
   }
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(tri);
  scene.add(new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));
 }
 // Preserve the initial seed sequence for existing placements.
 for(let i=0;i<39;i++){rand();if(!night)rand();rand();}
}
function base(id){
 if(scene){
  scene.traverse(o=>{if(o.isMesh){if(!o.userData.woods)o.material.map?.dispose();o.material.dispose();if(!o.isInstancedMesh||o.userData.hall)o.geometry.dispose();if(o.isInstancedMesh)o.dispose();}});
  sun.shadow.dispose();
 }
 $('#shops26').hidden=true;$('#meteo26').hidden=true;
 atmosphere25=null;$('#facility25').hidden=true;$('#facility25').textContent='편의시설';delete canvas.dataset.services;delete canvas.dataset.weather;
 document.body.classList.remove('wide28');$('#expand28').textContent='크게';$('#yeoul28').hidden=true;$('#life24').hidden=true;$('#watch24').hidden=true;$('#watch24').textContent='산책 보기';delete canvas.dataset.visitors;delete canvas.dataset.season;
 $('#nature23').hidden=true;delete canvas.dataset.rockClusters;$('#access22').hidden=true;$('#access22').textContent='진입부';delete canvas.dataset.approach;delete canvas.dataset.groveAdded;land=null;delete canvas.dataset.relief;$('#terrain21').hidden=true;$('#grade21').hidden=true;
 delete canvas.dataset.park;$('#rest20').hidden=true;$('#rest20').textContent='쉼터 보기';
 delete canvas.dataset.woods;delete canvas.dataset.closePlants;activeId=id;trees=[];seed=731;scene=new T.Scene();groups=new Map();anim=[];night=id==='lake';const sunset=['gung','jebu','seawall','pinebeach'].includes(id);
 const haze=night?'#35476c':sunset?'#ffdbac':'#e4efe9';
 scene.background=new T.Color(haze);scene.fog=new T.FogExp2(haze,night?.0085:.008);
 skies(scene,night,sunset,anim);
 scene.add(new T.HemisphereLight(night?'#a7c7ff':'#dfedff',night?'#63445a':'#e0c6a1',night?1.32:1.21));
 sun=new T.DirectionalLight(sunset?'#ffbc80':night?'#a9cbff':'#fff0d7',night?.86:2.34);sun.position.set(-22,sunset?16:34,18);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:116});sun.shadow.mapSize.setScalar(innerWidth<920?1024:2048);sun.shadow.bias=-.0005;sun.shadow.normalBias=.035;scene.add(sun);
 if(!document.body.classList.contains('metric')&&!['stadium','manse-office'].includes(id))hills();
}
// A compact interpretation of the lakeside retail promenade.
function cafes(){
 box('#a98362',0,.13,18.65,64,.74,13.2);
 for(let k=0;k<=66;k++)box('#84654f',0,.504,12.12+k*.195,63.9,.012,.018);
 for(let k=-30;k<=30;k+=3){
  cyl('#393632',k,1,12.25,.064,1.04,.064);
  box('!#ffc774',k,1.5,12.25,.102,.095,.102);
 }
 box('#55493c',0,1.38,12.25,60,.066,.064);
 for(const [i,[name,bg,ink]] of [4,5,6,3,0,1,2,7,8,9].map(k=>lakeStores[k]).entries()){
  const x=-27+i*6;
  box('#504b46',x,3.55,26.4,5.97,6.1,4.8);
  box('#d3b89b',x,3.71,23.85,5.94,6.45,.32);
  box('#292829',x,2.2,23.65,5.78,3.4,.13);
  for(let k=-2;k<=2;k++){
   const u=x+k*1.08;
   box(k===-1?'!#845e41':'!#c78651',u,2.03,23.55,1.02,2.82,.04);
   box('#513e32',u,1.06,23.5,1.03,.6,.05);
   box('#eed2a5',u,2.66,23.48,1.02,.055,.055);
   cyl('!#ffe5a3',u,3.17,23.39,.23,.17,.23);
   box('#47392d',u,3.43,23.4,.024,.47,.02);
   for(let j=0;j<4;j++)box('#295045',u-.38+j*.22,1.52,23.43,.116,.22+(j%3)*.11,.08);
   box('#274355',u,5.82,23.6,.94,1.09,.05);
   box('#836e56',u,5.72,23.54,.048,1.12,.045);
  }
  const sign=textSign(name,x,4.38,23.42,5.65,1.06,bg,ink);
  sign.rotation.y=Math.PI;
  for(let j=0;j<14;j++){
   const u=x-2.73+j*.42,col=j%2?'#f4e5c7':bg;
   box(col,u,3.56,22.95,.425,.082,1.39,0,-.28);
   box(col,u,3.25,22.29,.424,.26,.09);
  }
  box('#493c35',x,6.96,23.74,6,.16,.72);
  cyl('#554033',x,.99,21.53,.095,.92,.095);
  disk('#cba67b',x,1.42,21.53,1.22,.1,1.22);
  for(const side of [-1,1]){
   const u=x+side*.88;
   box('#b19067',u,1.02,21.51,.45,.09,.51);
   box('#ba9769',u+side*.2,1.24,21.51,.065,.48,.49);
   for(const off of [-.16,.16])box('#47423e',u,.76,21.51+off,.08,.5,.07);
  }
  cyl('#ede8ce',x,1.58,21.58,.18,.23,.18);
  cyl('#a56642',x+2.62,.88,22,.74,.78,.74);
  ball('#467353',x+2.62,1.58,22,.97,1.12,.93);
 }
}
function beach(){
 box('#cfaa7b',0,-.4,22,83,1.22,21);
 box('#bb966d',0,.082,11.15,83,.18,1.1);
 for(let i=-38;i<=38;i++){
  const z=10.26+.32*Math.sin(i*.37);
  box('#bf9f79',i,.033,z+1,1.02,.074,2.2);
  box('#7f7359',i,.012,z,1.02,.05,.76);
 }
 const surf=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0xfff9df,transparent:true,opacity:.78}),230);
 surf.frustumCulled=false;scene.add(surf);
 anim.push(t=>{
  for(let i=0;i<230;i++){
   const x=(i%115-57)*.69,z=9.31+.32*Math.sin(x*.37)+.57*Math.cos(.18*x+t*1.18)-(i>=115?1.11:0);
   temp.position.set(x,.089,z);temp.scale.set(.77,.21+.14*Math.sin(x*3.1+t),1);temp.rotation.set(-Math.PI/2,.08*Math.sin(x+t),0);
   temp.updateMatrix();surf.setMatrixAt(i,temp.matrix);
  }
  surf.instanceMatrix.needsUpdate=true;
 });
 for(const x of [-23,-17,-11,11,17,23]){
  const cloth=x%2&&Math.abs(x)===17?'#2b919f':'#e3643c';
  cyl('#f6eddb',x,1.58,20.5,.085,2.81,.085);
  for(let k=0;k<12;k++){
   const edge=a=>[x+1.89*Math.sin(a),2.51,20.5+1.89*Math.cos(a)];
   face(k%2?cloth:'#fff2cf',[[x,3.22,20.5],edge(k*Math.PI/6),edge((k+1)*Math.PI/6)]);
  }
  for(const side of [-1,1]){
   box('#f8ebcb',x+side*.73,.52,20.4,.78,.12,1.87);
   box(cloth,x+side*.73,.85,21.42,.76,.1,1.01,0,-.74);
   for(const z of [19.72,21])box('#604938',x+side*.73,.38,z,.69,.32,.11);
  }
 }
 for(let i=0;i<420;i++){
  const x=rand()*62-31,z=11.65+rand()*3;
  rock(colors(['#a79079','#fff5d1','#e7c398']),x,.217,z,.05+rand()*.09,.045,.06,rand());
 }
 for(let x=-38;x<40;x+=2.8)tree(x,29,3.6+rand()*3);
 textSign('제부도해수욕장',-8,2.17,14,4.6,.94,'#19556a','#ffeabe');
 for(const x of [-9.8,-6.2])box('#744e32',x,1.33,14,.14,2.35,.14);
}

function lake(){
 water('#102b54');skyline();
 box('#263643',0,-.17,111,380,.62,172);
 for(let k=-8;k<=8;k++){
  const x=k*7,z=39+5*(k%2),h=12+6*Math.cos(k*13.7)+4*Math.sin(k*5.6);
  box('#273851',x,h/2,z,6.3,h,6);
  box('#43536b',x,h-.1,z,6.5,.3,6.2);
  for(let j=1;j<h-.6;j+=1.4)for(let t=-1;t<=1;t++){
   const on=Math.sin(k*13+j*11+t*72);
   box(on>.47?(on>.9?'!#afdaef':'!#f7c276'):'#15253a',x+t*1.78,j,z-3.03,1.23,.74,.07);
  }
 }
 for(let i=-19;i<20;i++)tree(i*1.8,-19,4+rand()*4);
 box('#293c41',0,0,-25,92,1,15);
 cafes();
 for(let j=-9;j<=9;j++)box('!#ffda88',j*3,.37,12.4,1.3,.06,.08);
 const orb=new T.Mesh(new T.IcosahedronGeometry(2.5,4),new T.MeshBasicMaterial({color:'#5affee',wireframe:true}));
 orb.position.set(0,5,0);scene.add(orb);
 const mist=new T.InstancedMesh(new T.SphereGeometry(.047,5,4),new T.MeshBasicMaterial({transparent:true,opacity:.72}),720);
 mist.frustumCulled=false;scene.add(mist);
 const light=new T.Color();
 for(let i=0;i<720;i++)mist.setColorAt(i,light.setHSL(.44+(i%45)/115,1,.77));
 anim.push(t=>{
  for(let i=0;i<720;i++){
   const k=i%45,f=(i/45*.063+t*.61)%1;
   const height=jets[k].scale.y;
   temp.position.set(jets[k].position.x+Math.sin(i*73.4)*f*.45,.13+4*f*(1-f)*height,jets[k].position.z+Math.cos(i*31)*f*.9);
   temp.scale.set(1,1.5+Math.abs(f-.5)*4,1);temp.rotation.set(0,0,0);temp.updateMatrix();mist.setMatrixAt(i,temp.matrix);
  }
  mist.instanceMatrix.needsUpdate=true;
 });
 for(let i=-14;i<=14;i++){
  const z=-16.6+.008*i*i;
  box('#774c42',i*1.95,.41,z,2,.8,2);
  cyl('#283748',i*1.95,1.1,z+.8,.09,1.2,.09);
  ball('!#ffce80',i*1.95,1.8,z+.8,.24,.25,.24);
  for(let j=0;j<6;j++)box('!#ae7651',i*1.95+rand()*.4,.037,z+2+rand()*3,.12+rand()*.22,.02,.04);
 }
 for(let i=0;i<150;i++)ball('!#c2d6ff',rand()*180-90,18+rand()*48,-92,.14,.14,.14);

 const jets=[];
 for(let i=-22;i<=22;i++){
  const hue=(i+22)/85+.43,mat=new T.MeshBasicMaterial({color:new T.Color().setHSL(hue,1,.67),transparent:true,opacity:.82});
  const jet=new T.Mesh(new T.CylinderGeometry(.055,.18,1,6),mat);
  jet.position.set(i*.57,0,2-Math.abs(i)*.22);jets.push(jet);scene.add(jet);
  for(let j=0;j<8;j++)box('!#'+mat.color.getHexString(),i*.57+rand()*.28,.048,jet.position.z+rand()*6,.24,.01,.05+rand()*.14);
 }
 for(const s of [-1,1])for(let i=0;i<7;i++){
  const a=2+i*.97;
  for(let j=0;j<20;j++){
   const p=t=>[s*(a*(1-t)+2*t),.24+(i%3+4)*4*t*(1-t)+t*3,-1.5+i*.21];
   line(i%2?'!#75fcf2':'!#f59be8',p(j/20),p((j+1)/20),.056);
  }
 }
 anim.push(t=>{orb.rotation.y=t*.22;jets.forEach((j,i)=>{const h=.85+(.5+.5*Math.cos(i*.58+t*2))*(5+2*Math.sin(i*.22+t));j.scale.y=h;j.position.y=h/2;});});
}
function parks(id){
 ground('#9db95d');skyline();
 for(let i=0;i<70;i++){const x=rand()*80-40,z=rand()*48-31;if(Math.abs(x)>14||z<-12)tree(x,z,4+rand()*5,0,id==='central'&&rand()>.55);}
 if(id==='central'){
  for(let j=0;j<7;j++)disk(j%2?'#ababb0':'#d7d2c6',0,.002+j*.012,0,24-j*3.3,.035,24-j*3.3);
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8;
   box('#aaa39a',Math.sin(a)*6,.09,Math.cos(a)*6,.09,.023,11.7,a);
   if(i!==0&&i!==2&&i!==14)for(let j=0;j<3;j++)box('#ddd8cd',Math.sin(a)*(12.7+j*.45),.1+j*.16,Math.cos(a)*(12.7+j*.45),5,.22,.45,a);
  }
  for(let i=-4;i<=4;i++){const x=i*2.7,z=-14+Math.abs(i)*.65;
   cyl('#50565b',x,2.35,z,.115,4.7,.115);ball('#fffbe3',x,4.72,z,.5,.5,.5);
  }
  for(let i=0;i<20;i++){const a=i*Math.PI/10;const x=Math.sin(a)*5,z=Math.cos(a)*5;
   cyl('#487782',x,.1,z,.28,.06,.28);
   const jet=new T.Mesh(new T.CylinderGeometry(.025,.11,1,6),new T.MeshBasicMaterial({color:'#a2eaff',transparent:true,opacity:.74}));
   scene.add(jet);anim.push(t=>{const h=.2+1.24*(1+Math.sin(a*3+t*2));jet.scale.y=h;jet.position.set(x,.14+h/2,z);});
  }
 }else{
  const path=z=>Math.sin(z*.18)*4.5;
  // Recessed edging and slatted timber benches set back from the walking line.
  for(let z=-22;z<=23;z+=5){
   const x=path(z)+2.85;
   cyl('#384c48',x,.34,z,.12,.74,.12);
   cyl('#fff1be',x,.64,z,.133,.11,.133);
   cyl('#273d39',x,.73,z,.155,.075,.155);
  }
  for(let z=-27;z<29;z+=.6){
   const a=path(z),b=path(z+.605),ang=Math.atan2(b-a,.605);
   box('#ede7d7',(a+b)/2,.02,z+.3,4.3,.12,Math.hypot(b-a,.605)+.32,ang);
   for(const side of [-1,1])box('#a8aaa1',(a+b)/2+side*1.78,.09,z+.3,.14,.05,.91,ang);
  }
  for(let i=0;i<20;i++){const z=i*1.9-18;tree(path(z)-5.4,z,4+rand()*2);if(i%3===0)flowers(path(z)+5.5,z,42,2.6);}
  for(let i=0;i<4;i++){const z=i*4.7-9,x=path(z)+3.4;for(let k=0;k<5;k++)box(k%2?'#995d3a':'#985839',x-.28+k*.14,.55,z,.127,.085,2.2);
   for(let k=0;k<3;k++)box('#995d3a',x+.34+.02*k,.78+k*.165,z,.085,.135,2.2);
   for(const side of [-1,1])box('#303e41',x+.34,.77,z+side*.81,.065,.69,.08);for(let s of [-1,1])box('#303e41',x,.27,z+s*.81,.5,.56,.12);}
 }
}
function lighthouse(x,z){
 if(activeId==='ippa'){
  disk('#d1ccc4',x,.34,z,7,.68,7);
  cyl('#eee9df',x,11.6,z,4.5,22,4.5);
  for(let j=0;j<6;j++){
   box('#355261',x,3.8+j*3.22,z+2.24,.61,1.34,.13);
   disk('#a6b3b9',x,5.2+j*3.22,z,4.66,.13,4.66);
  }
  disk('#475b68',x,22.58,z,6.31,.33,6.31);
  cyl('#ffdfa0',x,23.86,z,2.71,2.28,2.71);
  for(let j=0;j<12;j++){
   const a=j*Math.PI/6;
   cyl('#344957',x+Math.sin(a)*1.39,23.86,z+Math.cos(a)*1.39,.095,2.28,.095);
   cyl('#859497',x+Math.sin(a)*2.94,23.25,z+Math.cos(a)*2.94,.1,1.13,.1);
  }
  add('cone','#435c6b',x,25.5,z,3.7,1,3.7);
  box('#344b50',x,1.68,z+2.22,1.1,2.14,.24);
  return;
 }
 disk('#b5aaa0',x,.55,z,5,1.1,5);
 cyl('#b92c28',x,2,z,2.68,2.4,2.68);
 cyl('#d43b31',x,4,z,2.13,6.2,2.13);
 disk('#982e22',x,7.2,z,3,.28,3);cyl('#ffdf96',x,7.94,z,1.58,1.3,1.58);
 for(let i=0;i<8;i++)cyl('#6e302b',x+Math.sin(i*.785)*.8,7.96,z+Math.cos(i*.785)*.8,.095,1.45,.095);
 add('cone','#c6372b',x,9,z,2.34,1.07,2.34);
 box('#563b36',x,2.26,z+1.18,.81,2.12,.16);
}
function coast(id){
 water(id==='marina'?'#207c89':'#488490');
 if(id==='jebu'){
  ball('#bb936d',0,-.8,1,25,2.8,10);
  for(const [x,z,w,h] of [[3,-1,6,13],[-4,0,7,7],[-8,.3,3,4]]){
   for(let i=0;i<14;i++){
    const f=i/14,r=w*(1-.68*f),px=x+Math.sin(f*4)*.65;
    rock(colors(['#945d42','#824e39','#bc8156','#794b36']),px,.5+f*h,z,r,h*.2,r*.71,i*.39,.12,.17);
    for(let k=0;k<3;k++)rock('#734735',px+(rand()-.5)*r,f*h+.4,z+r*.28,r*.32,.92,r*.15,rand());
   }
   if(x<0)for(let i=0;i<14;i++)rock('#456439',x+(rand()-.5)*3,h-.25+rand(),z,1.8,1.3,1.5);
  }
  for(let i=0;i<140;i++)rock(colors(['#704d41','#ae7959','#997861']),rand()*22-11,.35+rand()*.48,rand()*5,rand()*1.5,.52,rand()*1.6,rand());
  beach();
 }else if(id==='gung'){
  boardwalk(0,-7,36,4,1.2);box('#807c70',0,.45,-8,12,1.38,6);lighthouse(-2.2,-8);
  for(let i=0;i<7;i++){
   const z=i*4-5;if(pathAt(id,2.1,z))continue;cyl('#818a8d',2.1,3.1,z,.11,4,.11);
   line('#818a8d',[2.1,5.08,z],[1.4,5.28,z],.11);
   ball('!#fff2b3',1.38,5.19,z,.39,.21,.38);
  }
  for(let i=0;i<70;i++)rock('#6c6e65',rand()*40-20,.32,-12+rand()*2,2.8,2.65,1.9,rand());
 }else{
  box('#c2b49a',0,.4,12,50,.9,3.1);
  for(let i=-2;i<=2;i++){
   const x=i*9;box('#b9b5a6',x,.39,-1,1.38,.48,24);
   for(let j=0;j<5;j++){
    const z=8.6-4.55*j;box('#d8c7ae',x+3.1,.32,z-1.86,6.9,.42,.68);
    const u=x+4.25,h=6+rand()*4;
    ball('#f6f4df',u,.5,z,5.7,1.49,2.08);
    box(colors(['#29678a','#ac3f32','#267273']),u,.64,z,5,.18,1.96);
    box('#eff3ee',u,1.21,z,2.65,.86,1.47);box('#3d5963',u,1.43,z+.75,2.15,.32,.05);
    cyl('#ccd6d9',u,h/2+.8,z,.076,h,.076);
    for(const s of [-1,1])line('#bec8c6',[u,h+.6,z],[u+s*2.2,1,z],.027);
    if((i+j)%3===0)face('#fff6db',[[u+.14,h+.3,z],[u+2.15,1.96,z],[u+.14,1.94,z]]);
   }
  }
  box('#9b9892',0,.38,-20,90,1.15,3);lighthouse(-12,-20);
 }
}
function nature(id){
 if(id==='wetland'){
  water('#527c6b');forest(28);boardwalk(0,-14,42,3.2,1);
  for(let i=0;i<1050;i++){
   const x=rand()*47-23.5,z=rand()*38-20;
   if(pathAt(id,x,z,-.59)||Math.abs(x)<1.88||Math.abs(x-8*Math.sin(z*.12)-9)<2.4)continue;
   const h=.9+rand()*1.55;
   for(let k=-1;k<=1;k++)line(colors(['#80913e','#958d38','#b4ad50','#acc45c']),[x,0,z],[x+k*.38,h*(k?.71:1),z+.2*k],.075,.11);
   ball('#f1d49c',x,h,z,.14,.48,.14,0,0,-.13);
  }
  for(const x of [-7,6]){
   box('#7e5637',x,1,-14,7,.4,6);
   for(const s of [-1,1])for(const k of [-1,1])cyl('#473728',x+s*2.6,2.5,-14+k*2,.25,4.8,.25);
   add('cone','#645134',x,5.5,-14,10,2.1,9);
  }
  box('#a2794a',0,.98,-15,14,.24,3);
 }else if(id==='fossil'){
  ground('#bc9e72');boardwalk(0,-23,17,3,.75);
  for(let i=0;i<340;i++){
   const x=rand()*65-32,z=rand()*50-25;if(pathAt(id,x,z,-1.6)||Math.abs(x)<10&&Math.abs(z)<8)continue;
   rock(colors(['#b88b5c','#a07452','#906042','#cbad7b']),x,.04,z,.5+rand()*3,.4+rand(),1+rand()*2,i);
  }
  for(let i=0;i<15;i++){
   const x=rand()*13-6.5,z=rand()*6-3;
   rock('#975538',x,.13,z,5.6,1.22,4.5,i);rock('#bd774c',x,.58,z,4.7,.85,3.7,i);
  }
  for(let i=0;i<9;i++){
   const a=i*.698,x=2.8*Math.sin(a),z=2*Math.cos(a);
   add('egg','#704e3d',x,.95,z,1.66,.6,1.56);
   add('egg',i%3?'#c2ae8d':'#e2cda4',x,1.13,z,1.28,1.22,1.28);
   for(let j=0;j<18;j++){const t=rand()*6.28,r=rand()*.56;rock('#958066',x+r*Math.sin(t),1.13+.61*Math.sqrt(1-r*r/.41),z+r*Math.cos(t),.08,.05,.08);}
  }
  box('#493526',-5.5,1.06,4,.19,2.2,.19);textSign('공룡알 화석',-5.5,2,4.14,3.65,.78);
 }else{
  ground('#8ca961');forest(24);
  box('#e0c9a6',0,.012,12,7,.12,20);
  box('#8c9794',0,.32,-2,23,.7,12);
  for(let i=-12;i<12;i++){
   const x=i*.9+.45;
   for(let j=0;j<4;j++)box(colors(['#8cc1cd','#79aec3','#96c5c5','#6796a4']),x,1.45+j*1.26,-2,.875,1.24,11.2);
   box('#e8e3d6',x-.45,3.37,3.69,.076,5.36,.13);
   for(const side of [-1,1]){
    for(let j=0;j<7;j++){
     const y=6+Math.pow(j/7,1.55)*2.95+.55*(i/12)**6;
     const z=-2+side*(6.5-j);
     box('#90bdca',x,y,z,.91,.12,1.32,0,side*Math.atan(.14+j*.092));
     box('#dfdfcf',x-.45,y+.1,z,.063,.09,1.34,0,side*Math.atan(.14+j*.092));
    }
   }
  }
  for(const side of [-1,1]){
   face('#72a8b6',[[side*10.8,5.7,-7.62],[side*10.8,5.7,3.62],[side*10.8,8.9,-2]]);
   for(let i=-5;i<=5;i++)box('#e5e9e0',side*10.83,3.36,-2+i,.14,5.4,.094);
   for(let i=0;i<5;i++)box('#e5e9e0',side*10.87,.78+i*1.26,-2,.1,.072,11.28);
  }
  for(let i=0;i<5;i++)box('#e5e9e0',0,.78+i*1.26,3.68,21.6,.073,.13);
  box('#56626a',0,8.9,-2,22.6,.23,.42);
  for(let s of [-1,1])for(let i=0;i<5;i++)flowers(s*(5.5+i*1.6),7+i%2*3,55,2.12);
  box('#87887a',0,.11,0,54.45,.43,24.55);
  for(let i=0;i<3;i++)box('#d9d2bd',0,.31-i*.055,12.68+i*.41,6.44,.29-i*.102,.43);
  textSign('우리꽃식물원',0,4.05,3.91,5.6,1.12);box('#355665',0,2.04,3.84,3,2.7,.2);
 }
}
function roof(x,y,z,w,d,rise){
 if(activeId==='temple'){
  // Hipped lower slopes transition to gables under the raised central ridge.
  const strips=44,levels=10,tiles=[];
  const panel=(a,b,c,d)=>tiles.push(...a,...b,...c,...a,...c,...d);
  for(const side of [-1,1]){
   const at=(t,k)=>{
    const f=k/levels,hip=Math.min(1,f/.6);
    return [x+t*(w/2-2.69*hip),y+.71*t**6*(1-.62*f)+rise*f**1.65,z+side*d/2*(1-f)];
   };
   for(let k=0;k<levels;k++){
    for(let i=0;i<strips;i++){
     const t=i*2/strips-1,u=t+2/strips;
     const a=at(t,k),b=at(t,k+1),p=at(u,k),q=at(u,k+1);
     panel(a,b,q,p);
     line('#576775',[a[0],a[1]+.105,a[2]],[b[0],b[1]+.105,b[2]],.105,.105,'bar');
     if(k===0){
      for(let j=0;j<3;j++)box(['#c99762','#1d665d','#963b2b'][j],a[0]+.175,a[1]-.12-j*.12,a[2]-.095*j*side,.39,.14,.19);
      ball('#879797',a[0],a[1],a[2]+.065*side,.17,.17,.13);
     }
    }
    if(k<6){
     const a=at(side,k),b=at(side,k+1);
     const hip=(p,t)=>[p[0],p[1],z+t*Math.abs(p[2]-z)];
     panel(hip(a,-1),hip(b,-1),hip(b,1),hip(a,1));
     for(let j=-11;j<=11;j++)line('#576775',hip(a,j/12),hip(b,j/12),.098,.098,'bar');
     for(let j=-1;j<=1;j+=2){
      line('#65707a',[a[0],a[1]+.175,z+j*Math.abs(a[2]-z)],[b[0],b[1]+.175,z+j*Math.abs(b[2]-z)],.29,.29,'bar');
     }
    }
   }
   const end=at(side,6);
   face('#914632',[[end[0],end[1]-.16,z-2.1],[end[0],y+rise+.2,z],[end[0],end[1]-.16,z+2.1]]);
   for(let j=-4;j<=4;j++)box('#206354',end[0]+side*.05,end[1]+.53-.15*Math.abs(j),z+j*.4,.09,Math.max(.15,1.24-.29*Math.abs(j)),.13);
   for(let i=0;i<16;i++){
    const f=i/16;
    box('#53616c',x+side*(5.78*f+.17),y+rise+.15+.44*f**5,z,.41,.36,.45);
   }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(tiles,3));geo.computeVertexNormals();
  const skin=new T.Mesh(geo,new T.MeshStandardMaterial({color:'#38495b',side:T.DoubleSide}));
  skin.castShadow=skin.receiveShadow=true;scene.add(skin);
  return;
 }
 const steps=44;
 for(let i=0;i<steps;i++){
  const t=(i+.5)/steps*2-1,px=x+w*t/2,lift=.67*t**6;
  for(const s of [-1,1]){
   const at=f=>[px,y+lift*(1-f*.6)+rise*f**1.65,z+s*d/2*(1-f)];
   for(let k=0;k<6;k++){
    const a=at(k/6),b=at((k+1)/6),dy=b[1]-a[1],dz=b[2]-a[2];
    box(i%2?'#364654':'#455361',px,(a[1]+b[1])*.5,(a[2]+b[2])*.5,w/steps+.032,.18,Math.hypot(dz,dy)+.09,0,s*Math.atan2(dy,Math.abs(dz)));
    line('#596370',[px,a[1]+.115,a[2]],[px,b[1]+.115,b[2]],.106,.106,'bar');
   }
   for(let j=0;j<3;j++)box(['#e2c893','#25615a','#aa4a36'][j],px,y+lift-.13-j*.105,z+s*(d*.5-.045-j*.09),w/steps+.03,.126,.22);
   ball('#93a5a2',px,y+lift-.06,z+s*(d/2+.06),.144,.144,.12);
  }
  box('#596674',px,y+rise+.15+lift*.4,z,w/steps+.06,.33,.47);
 }
 for(const s of [-1,1])face('#a25337',[[x+s*w*.39,y-.1,z-d*.45],[x+s*w*.39,y+rise,z],[x+s*w*.39,y-.1,z+d*.45]]);
}
function heritage(id){
 ground('#98b361');forest(20,true);
 box('#d8c097',0,.014,8,26,.12,20);
 if(id==='jeam'){
  box('#c9c5b8',0,.13,0,18,.25,10);
  for(let i=0;i<4;i++)box('#a8a699',0,.2+i*.29,2,5-i*.75,.32,4-i*.55);
  box('#c4c0ab',0,4.25,2,1.48,6.4,1.32);
  textSign('三一運動殉國紀念塔',0,4.27,2.675,1.28,5.82,'#c1bca9','#363431',true);
  box('#ddd8ca',0,2.35,-9,20,4.8,8);box('#435367',-2,2,-4.93,14,3.97,.21);
  for(let i=-8;i<6;i++)box('#9eaab0',i,2,-4.76,.09,4,.15);
  box('#ece5d8',-2,4.2,-5,15,.29,2.3);
  box('#9f4945',-5,5.6,-8,1.45,2.4,1.5);add('cone','#ad4844',-5,9,-8,2.36,6,2.36);
  box('#353535',-5,12.4,-8,.115,1.83,.115);box('#353535',-5,12.72,-8,1.23,.115,.115);
  for(const s of [-1,1])for(let i=0;i<5;i++)flowers(5.4*s,i*2-2,32,1.56);
  return;
 }
 const royal=id==='royal',w=royal?11:15;
 if(royal){
  ball('#7aa046',0,.18,-13,30,6.5,14);ball('#93ad51',0,3.16,-13,6,3.9,6);
  for(const s of [-1,1]){box('#64402c',s*7,.74,-10,1.4,1.5,1.4);for(let i=0;i<7;i++)cyl('#c4bba2',i*1.44-4.32,3.3,-10,.17,1.2,.17);}
  box('#cbb38d',0,.08,10,7,.19,26);
  for(let j=0;j<18;j++)for(let i=-1;i<2;i++)box('#a49c8d',i*1.04,.25,4+j*1.1,1.01,.29,1.08);
  for(const s of [-1,1])cyl('#a43725',s*2.7,3.1,10,.25,6.2,.25);
  for(const y of [5.1,5.89])box('#a33225',0,y,10,6.2,.17,.19);
  for(let i=-9;i<=9;i++)cyl('#b23d2a',i*.26,5.72,10,.082,1.32,.082);
  disk('#bb392f',0,5.67,10,.96,.21,.96,0,Math.PI/2);
  disk('#224f71',0,5.53,10.14,.57,.063,.57,0,Math.PI/2);
 }
 box('#b3afa3',0,.52,0,w+2,1.1,8.6);
 for(let i=0;i<6;i++)box('#c5bfb4',0,.13+i*.16,6-i*.34,4.2,.25,.38);
 // The listed hall area is 98.90 m². Preserve its front entrance at z=1.75.
 const depth=royal?4.6:98.9/(w-3);
 const mid=1.75-depth/2;
 if(!royal)$('p').textContent='대웅보전 98.90 ㎡ 기준 · 가로세로 비율 추정';
 box('#873827',0,3,mid,w-3,4,depth);
 for(let s of [-1,1])for(let j=0;j<5;j++){const x=(j-2)*(w-3)/4;
  cyl('#d4c9ad',x,1.25,(s>0?2.8:-depth+1.8),.75,.4,.75);cyl('#982f23',x,3.43,(s>0?2.8:-depth+1.8),.45,4.3,.45);
  for(let k=0;k<4;k++)box(k%2?'#33887a':'#923727',x,4.82+k*.2,(s>0?2.8:-depth+1.8),.61+k*.34,.18,.65+k*.29);
 }
 for(let j=0;j<4;j++)box(['#22736b','#ad3824','#efaa57','#1f6456'][j],0,5+j*.18,mid+.55,w-1,.18,depth+1.84);
 for(let i=-8;i<=8;i++){
  const x=i*(w-2)/17;
  box('#26756d',x,5.52,3.69,.23,.18,1.8,0,-.14);ball('#ffcb6a',x,5.62,4.6,.19,.19,.11);
 }
 if(!royal){
  for(let j=-5;j<=5;j++){box('#38796c',j,3.06,1.83,.92,3.48,.15);
   for(let i=0;i<6;i++)box('#8db89b',j-.39+.15*i,3.38,1.919,.035,2.35,.05);
   for(let i=0;i<10;i++)box('#98c19a',j,2.33+i*.23,1.93,.92,.035,.045);}
  textSign('大 雄 寶 殿',0,5.19,3.91,3.72,.96);
 }else{
  for(let s of [-1,1])for(const z of [4,6])cyl('#953523',s*2.53,2.94,z,.4,3.95,.4);
  roof(0,5.1,5.22,7,5.8,1.32);
 }
 roof(0,5.98,mid+.55,w+1,depth+4.92,2.38);
}
// Horizontal framing at the subject, eye elevation, azimuth, focus height.
const views={lake:[30,.36,2.96,2.5],yeoul:[22,.44,.16,1],central:[35,.49,.22,1],jebu:[24,.26,-.25,5],gung:[24,.24,.38,2],marina:[41,.56,-.46,2],fossil:[17,.73,.19,1],wetland:[19,.25,.17,1.2],garden:[32,.28,.41,3.6],royal:[24,.44,.58,3],temple:[23,.22,.39,4],jeam:[22,.23,-.31,3.9]};
// Illustrative public plazas. Dimensions other than recorded floor counts are approximate.
// Oriented bounding rectangles (long and short sides in metres), selected by point-in-polygon.
// Derived from the project's simplified local building layers. Includes shared buildings.
// © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright
// Seo et al. CC BY 4.0, https://doi.org/10.5281/zenodo.19059275 (projected & simplified).
const mappedBounds={
 "dongtan1": [29.5, 21.9],
 "dongtan2": [44.3, 21.8],
 "dongtan3": [54.8, 16.6],
 "dongtan4": [103.0, 74.1],
 "dongtan5": [37.0, 20.0],
 "dongtan6": [44.2, 43.3],
 "dongtan7": [138.3, 38.2],
 "dongtan8": [48.6, 31.8],
 "dongtan9": [113.5, 57.4],
 "gibae": [49.1, 35.2],
 "ujeong-office": [56.3, 34.1],
 "hyangnam-office": [39.6, 14.7],
 "mado-office": [36.4, 23.7],
 "songsan-office": [41.9, 23.5],
 "seosin-office": [42.2, 20.3],
 "paltan-office": [45.3, 24.6],
 "jangan-office": [75.5, 74.8],
 "yanggam-office": [73.4, 63.9],
 "saesol-office": [62.5, 38.1],
 "maesong-office": [56.5, 26.3],
 "jinan-office": [54.9, 18.8],
 "byeongjeom1-office": [55.6, 22.6],
 "byeongjeom2-office": [30.7, 23.1],
 "banwol-office": [16.3, 12.4],
 "hwasan-office": [44.9, 22.8],
 "site-central": [71.9, 51.5],
 "site-namyang": [49.8, 39.3],
 "site-byeongjeom": [58.2, 56.9],
 "site-jinan": [62.9, 26.9],
 "site-wangbae": [55.0, 28.0],
 "site-noeul": [92.3, 56.0],
 "site-ieum": [92.8, 28.6],
 "site-dawon": [75.4, 33.5],
 "site-songrin": [69.3, 58.6],
 "site-dubit": [30.6, 25.1],
 "site-moon": [60.4, 24.3],
 "site-spring": [92.5, 44.0],
 "site-mado": [36.4, 23.7],
 "site-seosin": [42.2, 20.3],
 "site-yanggam": [73.4, 63.9],
 "site-paltan": [45.3, 24.6],
 "site-hoyeon": [32.2, 29.9],
 "site-balan": [45.6, 26.5],
 "site-complex": [84.5, 33.0],
 "site-station": [82.6, 76.3],
 "site-patrol1": [26.9, 9.2],
 "site-patrol8": [21.0, 11.0],
 "site-patrol9": [30.4, 17.0],
 "site-patrol17": [13.4, 12.4],
 "site-patrol18": [17.8, 10.1],
 "site-patrol22": [16.8, 11.0],
 "site-fire-east": [40.8, 30.0],
 "site-rescue0": [14.7, 13.6],
 "site-rescue1": [71.2, 8.7],
 "site-rescue3": [27.8, 18.9],
 "site-rescue4": [76.9, 56.5],
 "site-rescue7": [35.0, 33.0],
 "site-council": [66.9, 40.5],
 "site-annex": [76.5, 15.3],
 "site-tax": [39.0, 26.0],
 "site-health-north": [36.7, 36.6],
 "site-mail0": [58.8, 29.6],
 "site-mail1": [26.0, 21.0],
 "site-mail3": [13.1, 10.9],
 "site-mail4": [33.9, 19.8],
 "site-mail5": [20.3, 16.9],
 "site-mail6": [42.7, 13.4],
 "site-mail11": [14.4, 11.7],
 "site-mail14": [21.2, 16.8],
 "site-mail15": [83.0, 50.8],
 "site-mail16": [38.1, 28.6],
 "school-갈담초등학교": [79.6, 55.0],
 "school-갈천초등학교": [57.0, 17.7],
 "school-고정초등학교": [52.3, 10.0],
 "school-구봉초등학교": [84.7, 52.0],
 "school-기산중학교": [82.9, 55.7],
 "school-기산초등학교": [88.9, 31.4],
 "school-기안중학교": [82.3, 67.9],
 "school-기안초등학교": [68.3, 16.1],
 "school-나루고등학교": [82.7, 56.3],
 "school-남양고등학교": [66.0, 14.5],
 "school-남양중학교": [67.2, 44.2],
 "school-남양초등학교": [94.4, 21.9],
 "school-노진초등학교": [71.3, 21.9],
 "school-늘봄초등학교": [92.5, 44.0],
 "school-능동고등학교": [101.2, 54.9],
 "school-능동초등학교": [88.6, 67.8],
 "school-다올초등학교": [95.2, 79.5],
 "school-다원중학교": [69.0, 58.0],
 "school-다원초등학교": [105.6, 54.9],
 "school-대양초등학교": [98.2, 73.2],
 "school-도이초등학교": [89.6, 52.3],
 "school-동양초등학교": [76.8, 61.6],
 "school-동탄고등학교": [87.0, 62.3],
 "school-동탄국제고등학교": [106.7, 53.9],
 "school-동탄목동중학교": [84.8, 56.1],
 "school-동탄목동초등학교": [100.9, 87.7],
 "school-동탄중앙고등학교": [100.6, 81.2],
 "school-동탄중앙초등학교": [110.5, 72.5],
 "school-동탄중학교": [69.4, 57.5],
 "school-동탄초등학교": [91.0, 82.0],
 "school-동학중학교": [93.2, 18.5],
 "school-동학초등학교": [101.6, 26.4],
 "school-동화초등학교": [90.3, 51.2],
 "school-두레자연고등학교": [42.9, 16.1],
 "school-두레자연중학교": [32.5, 13.8],
 "school-마도초등학교": [64.1, 10.3],
 "school-무봉초등학교": [140.9, 76.1],
 "school-바른중학교": [85.0, 65.0],
 "school-반석초등학교": [68.5, 53.2],
 "school-반송고등학교": [109.5, 57.4],
 "school-반송중학교": [87.6, 61.4],
 "school-반송초등학교": [134.2, 67.5],
 "school-발안바이오과학고등학교": [90.6, 16.5],
 "school-발안중학교": [100.5, 48.9],
 "school-발안초등학교": [115.2, 25.8],
 "school-방교중학교": [95.0, 78.0],
 "school-방교초등학교": [88.0, 88.0],
 "school-배양초등학교": [75.0, 63.9],
 "school-병점고등학교": [97.5, 42.7],
 "school-병점중학교": [77.7, 58.9],
 "school-봉담고등학교": [91.0, 41.2],
 "school-봉담중학교": [73.9, 43.5],
 "school-봉담초등학교": [129.0, 69.5],
 "school-비봉고등학교": [98.7, 48.8],
 "school-비봉초등학교": [109.4, 17.6],
 "school-사창초등학교": [93.9, 10.8],
 "school-삼괴고등학교": [98.5, 19.0],
 "school-삼괴중학교": [55.4, 18.1],
 "school-상봉초등학교": [72.7, 61.4],
 "school-상신초등학교": [80.0, 54.9],
 "school-새봄초등학교": [92.3, 56.0],
 "school-새솔고등학교": [118.6, 70.8],
 "school-서경초등학교": [93.7, 51.4],
 "school-서신중학교": [84.0, 24.6],
 "school-서신초등학교": [74.0, 21.4],
 "school-서연고등학교": [63.1, 62.4],
 "school-서연중학교": [90.8, 77.2],
 "school-서연초등학교": [98.9, 55.8],
 "school-석우중학교": [75.7, 55.6],
 "school-석천초등학교": [86.9, 22.1],
 "school-솔빛중학교": [99.7, 48.2],
 "school-솔빛초등학교": [89.7, 74.4],
 "school-송라초등학교": [74.3, 15.5],
 "school-송린중학교": [111.3, 62.5],
 "school-송린초등학교": [83.1, 62.9],
 "school-송산고등학교": [97.4, 14.0],
 "school-송산중학교": [80.1, 34.8],
 "school-송산초등학교": [124.4, 21.6],
 "school-송화초등학교": [91.1, 27.6],
 "school-수기초등학교": [68.8, 44.4],
 "school-수영초등학교": [78.9, 47.6],
 "school-수현중학교": [79.0, 73.4],
 "school-수현초등학교": [83.9, 62.7],
 "school-숲속초등학교": [94.3, 46.2],
 "school-신남초등학교": [120.1, 73.2],
 "school-신동고등학교": [93.8, 73.7],
 "school-신백중학교": [115.0, 53.6],
 "school-안녕초등학교": [82.4, 54.2],
 "school-안용중학교": [130.3, 21.7],
 "school-안화고등학교": [79.1, 57.5],
 "school-안화중학교": [86.5, 40.0],
 "school-안화초등학교": [89.4, 66.2],
 "school-여울초등학교": [85.0, 71.0],
 "school-영천초등학교": [60.0, 54.0],
 "school-예당초등학교": [81.9, 55.5],
 "school-예솔초등학교": [84.6, 55.8],
 "school-예원초등학교": [102.1, 84.9],
 "school-와우고등학교": [36.5, 28.1],
 "school-와우초등학교": [90.9, 62.0],
 "school-왕배초등학교": [107.0, 85.0],
 "school-우정초등학교": [60.7, 31.6],
 "school-율목초등학교": [103.9, 52.8],
 "school-이산고등학교": [106.2, 81.2],
 "school-이산중학교": [77.7, 57.0],
 "school-이솔고등학교": [83.8, 66.8],
 "school-이솔초등학교": [87.0, 86.0],
 "school-장명초등학교": [61.0, 15.3],
 "school-장안여자중학교": [106.3, 10.9],
 "school-정남중학교": [76.4, 56.5],
 "school-정남초등학교": [100.8, 15.6],
 "school-정림초등학교": [86.9, 13.3],
 "school-정현고등학교": [83.4, 58.3],
 "school-정현초등학교": [88.1, 76.5],
 "school-제암초등학교": [86.5, 55.8],
 "school-진안중학교": [83.1, 41.6],
 "school-진안초등학교": [82.8, 65.7],
 "school-청계중학교": [94.2, 65.8],
 "school-청룡초등학교": [52.5, 16.0],
 "school-청림중학교": [87.0, 61.0],
 "school-청림초등학교": [86.0, 58.0],
 "school-청목초등학교": [86.8, 58.4],
 "school-청원초등학교": [75.8, 19.8],
 "school-치동초등학교": [87.0, 65.0],
 "school-태안초등학교": [76.3, 74.8],
 "school-팔탄초등학교": [78.7, 20.2],
 "school-팔탄초등학교대방분교장": [83.5, 15.7],
 "school-푸른중학교": [96.7, 52.0],
 "school-푸른초등학교": [82.0, 63.0],
 "school-하길고등학교": [113.6, 54.2],
 "school-하길초등학교": [83.7, 80.3],
 "school-학동초등학교": [83.9, 73.6],
 "school-한마음초등학교": [93.1, 68.1],
 "school-한백고등학교": [97.3, 87.6],
 "school-한백중학교": [107.2, 90.7],
 "school-한백초등학교": [84.3, 76.1],
 "school-한울초등학교": [99.7, 52.0],
 "school-해운초등학교": [50.7, 22.2],
 "school-행정초등학교": [109.5, 73.0],
 "school-향남고등학교": [78.9, 35.9],
 "school-향남중학교": [83.5, 52.3],
 "school-향남초등학교": [68.7, 15.0],
 "school-현민초등학교": [95.2, 59.2],
 "school-호연초등학교": [88.1, 55.5],
 "school-홍익디자인고등학교": [81.3, 53.4],
 "school-화남초등학교": [75.1, 62.6],
 "school-화담고등학교": [99.5, 37.3],
 "school-화담중학교": [80.1, 69.2],
 "school-화도중학교": [52.7, 18.1],
 "school-화산초등학교": [100.8, 31.3],
 "school-화성고등학교": [58.1, 26.3],
 "school-화성금곡초등학교": [77.3, 76.1],
 "school-화성동화중학교": [59.7, 18.6],
 "school-화성매송초등학교": [105.2, 39.5],
 "school-화성바른초등학교": [84.6, 78.0],
 "school-화성반월고등학교": [37.6, 24.1],
 "school-화성반월중학교": [93.3, 55.7],
 "school-화성반월초등학교": [99.7, 79.4],
 "school-화성벌말초등학교": [102.8, 73.3],
 "school-화성세정중학교": [103.0, 76.6],
 "school-화성신동초등학교": [74.6, 73.4],
 "school-화성월문초등학교": [52.4, 15.1],
 "school-화성장안초등학교": [91.5, 14.4],
 "school-화성청계초등학교": [79.1, 68.5],
 "school-화성화수초등학교": [81.8, 17.1],
 "school-화원초등학교": [105.3, 81.2],
 "school-활초초등학교": [69.6, 15.4],
 "school-효행초등학교": [94.5, 86.1]
};
let focusZ=0;
function dimensions(width,depth,height,source){
 const label=[width,depth,height].map(n=>Number(n.toFixed(1))).join(' × ')+' m';
 canvas.dataset.modelSize=label;
 $('p').textContent=source+' · '+label+' (폭·깊이·높이)';
}
function scaledOffice(s){
 flush();
 const start=scene.children.length;
 function fitShell(doorX,entry){
  flush();
  const shell=new T.Group();
  for(const m of scene.children.slice(start))shell.add(m);
  scene.add(shell);
  const bounds=new T.Box3().setFromObject(shell),size=bounds.getSize(v(0,0,0));
  if(!(size.x>0&&size.z>0&&size.y>0))return;
  const school=s.school,university=s.kind==='대학',small=s.name.endsWith('우체국')||s.name.endsWith('파출소');
  const width=school?74:university?62:small?size.x:Math.max(32,size.x);
  const depth=school?19:university?26:small?14:19;
  const mapped=mappedBounds[s.id];
  const shared=new Set(shell.children);
  publicDetail(shell,s,false,{width:school?(mapped?.[0]||74)-2.1:undefined});
  for(const m of shell.children)if(m.isInstancedMesh&&!shared.has(m))m.userData.hall=true;
  const [w,d]=mapped||[width,depth];
  const scaleX=w/size.x,scaleZ=d/size.z,scaleY=(school?3.6:s.kind==='소방'?4:3.8)/3.32;
  shell.scale.set(scaleX,scaleY,scaleZ);
  // Keep the front facade at the promenade, extending deep floor plates backwards.
  shell.position.z=(1-scaleZ)*Math.min(.9,bounds.max.z);
  shell.position.x=-(bounds.min.x+bounds.max.x)*scaleX/2;
  const height=bounds.max.y*scaleY;
  dimensions(w,d,height,mapped?'지도 외곽 · 높이 추정':'용도별 추정');
  const span=Math.max(school?85:40,w*1.29,d*1.27,height*1.94);
  focusZ=school?Math.min(10,(52-d)*.5):-d*.34;
  config=[span,school?.41:.29,.19,Math.max(3,height*.41)];
  reset();
  scene.fog.density=Math.min(.004,.22/span);
  return {x:doorX*scaleX+shell.position.x,z:entry};
 }
 let entryStart;
 architecture(s,{box,line,ball,disk,roof,textSign,fitShell:(...args)=>{
  const result=fitShell(...args);entryStart=scene.children.length;return result;
 },plan:s.school?(mappedBounds[s.id]||[74,19]):null});
 // Apply the human-scale vestibule after the main shell has been fitted.
 flush();
 if(entryStart!==undefined){
  const entry=new T.Group();
  for(const m of scene.children.slice(entryStart))entry.add(m);
  const before=entry.children.length;
  publicDetail(entry,s,false,{entranceOnly:true});
  for(const m of entry.children.slice(before))m.userData.hall=true;
  scene.add(entry);
 }
}
function schoolyard(s){
 ground('#8bad6f');
 scaledOffice(s);
 const L=s.kind==='초등학교'?60:72,W=L/2,Z=11+W/2;
 box('#e1d5c1',0,.012,4,L+14,.12,8);
 box('#bc6348',0,.016,Z,L+12,.12,W+8);
 for(let j=0;j<12;j++)box(j%2?'#5b996a':'#579262',L*((j+.5)/12-.5),.025,Z,L/12,.12,W+1);
 const stripe=(x,z,w,d)=>box('#f6f7dc',x,.102,z,w,.025,d);
 stripe(0,Z,.11,W);
 for(const a of [-1,1]){
  const x=a*L/2;
  stripe(0,Z+a*W/2,L,.11);stripe(x,Z,.11,W);
  stripe(x-6*a,Z,.11,14);
  for(const b of [-1,1]){
   stripe(x-3*a,Z+b*7,6,.11);
   box('#f7f8ee',x,1.25,Z+b*3,.12,2.32,.12);
   line('#e0e9e4',[x,2.41,Z+b*3],[x+1.6*a,.12,Z+b*3],.08);
  }
  for(let i=0;i<3;i++)stripe(0,Z+a*(W/2+1+i*1.05),L+9,.09);
  box('#fffdfa',x,2.41,Z,.12,.12,6.12);
  for(let j=-9;j<=9;j++)line('#dce6de',[x,2.4,Z+j/3],[x+a*1.6,.12,Z+j/3],.022);
  for(let i=0;i<8;i++)tree(x+a*9,6+i*6,5+(s.variant+i)%4);
  for(let i=0;i<3;i++)box('#e0bb86',x+a*(6+i*.66),.22+i*.36,Z,.65,.38,16);
 }
 const point=j=>[Math.cos(j*Math.PI/18)*5,.109,Z+Math.sin(j*Math.PI/18)*5];
 for(let j=0;j<36;j++)line('#f5f6e1',point(j),point(j+1),.09);
}
function civicCourt(side,tint){
 const x=side*(activeId==='ai-center'&&side>0?10.3:9),z=8;
 // Timber seating, backrest and powder-coated supports face the parking walk.
 for(let j=-2;j<=2;j++)box('#a98362',x,.55,z+j*.135,2.84,.09,.113);
 for(let j=0;j<3;j++)box('#956748',x,.74+j*.15,z-.32-j*.023,2.84,.119,.08,0,-.14);
 for(const a of [-1,1]){
  const foot=x+a*1.08;
  box('#374953',foot,.32,z,.105,.51,.51);
  box('#374953',foot,.79,z-.33,.093,.67,.09,0,-.14);
  box('#374953',foot,.68,z+.21,.09,.31,.09);
  box('#374953',foot,.83,z,.09,.078,.52);
 }
 const lx=side*10.67;
 cyl('#354953',lx,.35,z,.28,.57,.28);
 cyl('#354953',lx,2.21,z,.115,4.28,.115);
 box('#354953',lx-side*.35,4.29,z,.88,.11,.13);
 box(tint,lx-side*.77,4.29,z,.65,.14,.38);
 box('!#fff6de',lx-side*.77,4.205,z,.53,.047,.3);
 for(let k=0;k<3;k++){
  const px=side*12.35,pz=2.5+3.74*k;
  box('#888f8a',px,.28,pz,1.87,.44,3.52);
  box('#d6d4c7',px,.51,pz,1.98,.12,3.62);
  box('#654a37',px,.58,pz,1.74,.07,3.36);
  for(let j=0;j<5;j++){
   const u=pz-1.27+j*.63;
   ball(j%2?'#597b40':'#466939',px+side*.24,.84,u,1.06,.69,.92);
   ball('#76984c',px-side*.51,.73,u,.67,.45,.78);
   for(let b=0;b<3;b++)ball(['#ffd581','#fff1d2','#ef9382'][(k+b)%3],px-side*(.43+b*.084),.93+(j+b)%2*.05,u+(b-1)*.16,.17,.14,.18);
  }
 }
}
function plaza(s){
 if(s.school)return schoolyard(s);
 const i=publicPlaces.indexOf(s),town=s.id==='cityhall',tech=s.id==='ai-center',district=s.id==='dongtan-office';
 const accent=['#155378','#007f82','#2b557f','#8a4c39','#297963','#315984'][i%6];
 const stone=['#e6e0cf','#dee8ea','#e6dbc9'][i%3],glass=tech?'#19668b':'#315568';
 const tint=tech?'#193574':town?'#165e59':district?'#942d3d':'#234e69';
 ground('#849c69');
 for(let j=-6;j<=6;j++)for(let k=0;k<9;k++)
  box((j+k)%2?'#c7c7bf':'#d1cfc5',j*3,.014,k*3,2.98,.12,2.98);
 for(const side of [-1,1]){
  if(halls.has(s.id)){
   civicCourt(side,tint);
   for(let k=0;k<3;k++)tree(side*(16+k%2),k*5+1,4.8+rand()*2);
   continue;
  }
  for(let k=0;k<6;k++){
   if(k<4||!centers.has(s.id))tree(side*(16+k%2),k*5+3,4.8+rand()*2);
   if(k===5&&centers.has(s.id))continue;
   box('#607073',side*12,.36,k*4,2,.68,3.8);
   ball('#67924d',side*12,.88,k*4,2.16,1.1,3.94);
  }
  for(const z of [8,16]){
   const x=side*9;
   box('#a26c43',x,.56,z,3,.16,.7);
   for(const d of [-1,1])box('#344749',x+d,.3,z,.14,.51,.58);
   cyl('#32485a',x+side*1.7,2.2,z,.09,4.4,.09);
   ball('!#fff6c9',x+side*1.7,4.48,z,.51,.53,.51);
  }
 }
 if(halls.has(s.id)){
  const [,,,w,d,,detail]=halls.get(s.id),stadium=s.id==='manse-office';
  const model=buildHall(s.id);
  model.position.z=-d/2-4.5;
  focusZ=model.position.z;
  const envelope=new T.Box3().setFromObject(model).getSize(v(0,0,0));
  dimensions(envelope.x,envelope.z,envelope.y,'드라이브 공용 모형 · 추정');
  scene.fog.density=.19/config[0];
  scene.add(model);
  box('#929792',0,.04,6,38.96,.03,14.99);
  // A low stone wayfinder beside the path, clear of the entrance and parked cars.
  box('#4a5557',-5,.385,10,5.35,.095,.88);
  box('#d7d7ce',-5,1.84,10,5.49,.115,.84);
  for(let i=0;i<5;i++)box('#a7afac',-5,.55+i*.26,9.64,5.2,.027,.038);
  for(const a of [-1,1]){
   box('#3d4a50',-5+a*1.72,.255,10.71,.56,.29,.22,0,-.29);
   box('!#ffe6bd',-5+a*1.72,.39,10.66,.45,.052,.18,0,-.29);
  }
  box('#929996',-5,.21,10,5.5,.33,1.14);
  box('#eeeae0',-5,1.04,10,5.24,1.5,.69);
  box(tint,-7.48,1.05,10,.32,1.55,.79);
  textSign(s.name,-4.85,1.31,10.36,4.82,.84,'#f3efe5',tint);
  textSign(tech?'정문   ↗':stadium?'동측 출입구   ↗':'정문   ↑',-4.85,.65,10.36,4.82,.46,tint,'white');
  visit=visitHall(s.id,s.name,scene,walk,{box,textSign,tree});
  $('p').textContent=detail+' · '+$('p').textContent;
  if(parent===window)$('#depart').textContent='여기서 출발';
  for(const side of [-1,1]){
   for(let i=0;i<4;i++)tree(side*(w*.5+5+i%2),3-i*5,4.8+i*.3);
  }
  return;
 }
 if(centers.has(s.id)){
  scene.fog.density=.013;frontage({box,cyl,ball});
 }else if(!s.area&&!halls.has(s.id)){
  // Road edge, pedestrian crossing and a pair of storm drains.
  box('#49525c',0,.082,26.8,92,.046,8.56);
  for(const a of [-1,1]){
   box('#ffca53',0,.114,26.8+a*.109,92,.016,.113);
   box('#fcfcf3',0,.116,26.8+a*3.78,92,.021,.134);
   for(let i=-20;i<=20;i++)if(Math.abs(i)>1){
    box('#c9cac6',i*2,.172,26.8+a*4.21,1.97,.25,.34);
   }
   for(let i=0;i<10;i++)box('#263a42',a*4.2+.061*i,.125,22.88,.036,.02,.224);
   for(let j=0;j<3;j++)box('#efece4',a*(5+j*6),.126,24.73,2.49,.024,.11);
  }
  for(let i=0;i<10;i++)box('#f7f5eb',0,.135,23.21+i*.79,4.53,.023,.415);
  for(let i=-4;i<=4;i++)box('#f3bb48',i*.46,.094,22.2,.43,.033,.39);
  for(let j=0;j<8;j++)box('#f3bb48',0,.094,21.74-j*.46,.42,.034,.43);
 }
 if(!s.area&&s.id!=='stadium'){
  scaledOffice(s);
  return;
 }
 if(s.id==='stadium'){
  for(let k=0;k<72;k++){
   const a=k*Math.PI/36;
   box('#e3e7ec',20*Math.sin(a),7.98+1.2*Math.sin(a)**2,-13+16*Math.cos(a),2.39,.85,7,a,.08);
   box('#456073',20.62*Math.sin(a),3,-13+16.62*Math.cos(a),1.72,3.1,.4,a);
  }
  disk('#d7e1e1',0,3,-13,39,6,31);
  disk('#436477',0,5.4,-13,40,2,32);
  for(let j=0;j<48;j++){
   const a=j*Math.PI/24;
   box('#f6f7ec',19.9*Math.sin(a),4,-13+16*Math.cos(a),.36,8,.48,a);
   box('#fdfcf3',19*Math.sin(a),8,-13+15*Math.cos(a),3.1,.4,6,a,.22);
  }
 }else{
  const floors=s.floors||(district?8:s.area?2:3+i%2),w=town?33:tech?21:22+(i%3)*2;
  const wing=(x,z,width,n)=>{
   const h=n*3.1;
   box(stone,x,h/2,z,width,h,10);
   for(let f=0;f<n;f++){
    const y=1.55+f*3.1;
    for(const side of [-1,1]){
     box(glass,x,y,z+side*5.04,width-.6,2.16,.12);
     box(stone,x,y+1.28,z+side*5.2,width+.2,.19,.6);
     for(let a=-width/2+.53;a<width/2;a+=1.65)box('#aec7ca',x+a,y,z+side*5.15,.094,2.24,.19);
     for(let d=-4;d<5;d+=2)box(glass,x+side*(width/2+.04),y,z+d, .12,2.1,1.62);
    }
   }
   box(accent,x,h+.12,z,width+.44,.42,10.46);
   box('#acb9b9',x-1,h+.72,z-1,width*.35,1,3);
  };
  wing(0,-6,w,floors);
  if(town||district||i%3===0)for(const side of [-1,1])wing(side*(w/2+2.65),-4,5.2,Math.max(2,floors-2));
  const h=floors*3.1;
  box(tech?'#274b60':accent,0,h/2,-.46,7,h,1.18);
  for(let a=-3;a<=3;a++)box('#80adbc',a,h/2,.18,.82,h-.12,.1);
  for(let j=0;j<5;j++)box(stone,-w/2+1+j*.56,h/2,-.71,.23,h+.3,.85);
  if(tech)textSign('AI',0,h-2.6,.33,4,3,accent,'#c3ffef');
 }
 for(const side of [-1,1]){
  box('#163847',side*1.14,1.62,3,2.25,3.14,.23);
  box('#6392a5',side*1.14,1.64,3.14,2.08,2.88,.09);
  box('#e6eeec',side*.23,1.27,3.25,.05,.64,.08);
  box(stone,side*4.85,1.9,3.5,.5,3.8,.55);
 }
 box(accent,0,3.98,2.1,12,1.38,4.8);
 textSign(s.name,0,3.98,4.52,11.65,1.27,accent,'#ffffff');
 for(let i=-4;i<=4;i+=2)box('!#ffecc7',i,3.26,3.52,.63,.08,.34);
 textSign(s.area?'화성특례시  ·  광장':'화성특례시',-8,1.24,5,4.2,.89,accent,'#fff');
 box('#78878a',-8,.8,4.8,4.35,1.61,.38);
}

const places=[...sights,...publicPlaces,...exhibits,...streetModels];
const ids=items=>items.map(s=>s.id);
const lists={
 street:ids(streetModels),
 scenic:[...ids(sights),...ids(exhibits),'stadium',...ids(publicPlaces.filter(p=>p.id.startsWith('visit-')))],
 main:[...halls.keys()],
 local:ids(publicPlaces.filter(p=>p.name.endsWith(' 행정복지센터'))),
 agency:ids(publicPlaces.filter(p=>p.kind&&!p.school)),
 schools:ids(publicPlaces.filter(p=>p.school)),
 other:ids(publicPlaces.filter(p=>p.area&&!p.id.startsWith('visit-')))
};
const tabs=document.querySelector('#collections');
function updateTabs(id){
 const group=Object.keys(lists).find(k=>lists[k].includes(id));
 if(!tabs||!group)return;
 for(const b of tabs.querySelectorAll('button')){
  const k=b.dataset.list;
  b.setAttribute('aria-pressed',String(k===group));
  b.textContent=b.dataset.label+' '+(k===group?(lists[k].indexOf(id)+1)+'/':'')+lists[k].length;
 }
}
if(tabs)tabs.onclick=e=>{
 const list=lists[e.target.dataset.list];
 if(list){selector.value=list[0];selector.dispatchEvent(new Event('change'));}
};
const arrival=new URLSearchParams(location.search).has('arrival');
const selector=$('select');
for(const s of places)selector.add(new Option(s.name,s.id));
let near=false,aspect=0;
const aspectButton=$('#aspect');
const aspectNames=['측면','후면','옥상','광장','정면'];
function setAspect(index){
 aspect=index;
 aspectButton.hidden=!halls.has(selector.value);
 aspectButton.textContent=aspectNames[index];
}
aspectButton.onclick=()=>{
 const next=(aspect+1)%aspectNames.length;
 reset();
 if(next){
  setAspect(next);
  angle=[0,1.13,Math.PI+.32,-.25,0][next];
  pitch=[0,.29,.31,1.25,.69][next];
 }
 dirty=true;
};
function reset(){setAspect(0);near=false;$('#near').textContent=closeups[selector.value]?.[6]||'가까이';angle=config[2];pitch=config[1];zoom=1;setSpin(false);}
let sweepOrigin=0,sweepTime=0;
function setSpin(b){if(b){sweepOrigin=angle;sweepTime=0;}spin=b;$('#spin').setAttribute('aria-pressed',String(b));$('#spin').textContent=b?'회전 정지':'자동 회전';}
// Metric studies. One world unit = one metre. Only the cited area or length
// is constrained. Boundaries, tour alignments and scenery are illustrative.
const touristInfo='https://tour.hscity.go.kr/NEW/', heritageInfo='https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=';
const metrics={
 lake:['호수 수면',184000,'water','https://v.daum.net/v/20240906153601560'],
 central:['근린공원',373916,'park','https://www.hu.or.kr/www/M040000/M040500/M0405002/M04050022/M040500221.jsp'],
 yeoul:['공원 약',271000,'park','https://dogmap.co.kr/places/park/gyeonggi/화성시-동탄구/'],
 wetland:['습지 약',475000,'marsh',touristInfo+'1tour/nature10.jsp'],
 garden:['식물원 기존 부지',113069,'park','https://botanicgarden.hscity.go.kr/landmark/landmark2_1.jsp?board=lmark1'],
 royal:['사적 지정 면적',842662,'park',heritageInfo+'1333102060000'],
 dangseong:['사적 지정 면적',211595,'park',heritageInfo+'1333102170000'],
 botong:['순환 산책로',2870,'loop','https://www.welfarehello.com/community/hometownNews/6e3afa4e-ebe5-463b-8733-32c31001337f'],
 jebu:['바닷길 약',2300,'road',touristInfo+'1tour/nature1.jsp'],
 seawall:['방조제 약',10000,'road','https://gnews.gg.go.kr/news/news_detail.do?number=202505200909127896C048&s_code=C049'],
 pinebeach:['백사장',2000,'beach',touristInfo+'1tour/nature2.jsp'],
 gung:['피싱피어',193,'pier','https://korean.visitkorea.or.kr/detail/ms_detail.do?cotid=2be6efcb-7e15-4858-b868-d3debacae75c'],
 seohae:['해상 케이블카',2120,'cable','https://seohaerang.com/'],
 fossil:['탐방 데크 약',3000,'field','https://access.visitkorea.or.kr/ms/detail.do?cotId=60d46bc5-e88f-4083-897f-00bf4b139045']
};
let metric=null,progress=0,playing=false,level=0;
const track=$('#metres');
function positionLabel(){
 $('#travelDistance').textContent=Math.round(progress).toLocaleString('ko-KR')+' / '+Math.round(metric.length).toLocaleString('ko-KR')+' m';
 track.value=progress;
}
// Metric tour viewpoints. Each target is in scene metres; the last values are framing, yaw and elevation.
const highlights18={
 lake:['루나쇼',-35,9,37,138,-.24,.21],central:['분수 광장',0,3,0,88,.38,.33],
 yeoul:['오산천과 반석산',0,3.7,0,100,.96,.175],garden:['한옥형 유리온실',0,7,2,72,.27,.214],
 royal:['왕릉 숲길',0,6,0,355,.08,.35],dangseong:['성곽 전망',0,5,0,650,.5,.8],
 wetland:['갈대 습지',0,2,0,186,.44,.28],botong:['호숫가 정자',0,3,0,36,.44,.23],
 jebu:['바닷길',0,3,0,64,-.59,.31],seawall:['방조제',0,3,0,100,.45,.27],
 pinebeach:['해송과 백사장',-6,2,0,52,-.61,.25],gung:['잔교 전망',0,4,-87,35,.52,.27],
 seohae:['해상 케이블카',5,39.9,0,14,.94,.14],fossil:['화석 탐방로',0,2,0,42,-.48,.22]
};
function movingWater(geo,y){
 const mesh=rippleSurface(geo,night,.62);
 mesh.position.y=y;reflectSky(mesh,['jebu','gung','seawall','pinebeach'].includes(activeId));
 scene.add(mesh);anim.push(t=>mesh.material.uniforms.clock.value=t);
}
function fountain(x,z,n,rise){
 const jets=new T.InstancedMesh(new T.CylinderGeometry(.15,.24,1,8),new T.MeshBasicMaterial(),n);
 const mist=new T.InstancedMesh(new T.SphereGeometry(.16,5,4),new T.MeshBasicMaterial(),n*14);
 const colour=new T.Color(),pose=new T.Object3D();
 scene.add(jets,mist);
 jets.frustumCulled=mist.frustumCulled=false;
 const curve=n>21;
 for(let i=0;i<n;i++){
  const u=(i/(n-1)-.5)*2;
  const px=curve?x+u*44:x+Math.sin(i*2*Math.PI/n)*9,pz=curve?z+u*u*10:z+Math.cos(i*2*Math.PI/n)*9;
  disk('#c3f8f9',px,.53,pz,1.4,.05,1.4);
 }
 anim.push(t=>{
  for(let i=0;i<n;i++){
   const u=(i/(n-1)-.5)*2,a=i*2*Math.PI/n;
   const px=curve?x+u*44:x+Math.sin(a)*9,pz=curve?z+u*u*10:z+Math.cos(a)*9;
   const h=rise*(.22+.43*Math.pow(Math.sin(t*.96+u*5),2)+.35*(1-u*u));
   colour.setHSL(curve?.58+.15*Math.cos(i*.19+t*.7):.53,.86,.75);
   pose.position.set(px,h/2+.42,pz);pose.scale.set(1,h,1);pose.updateMatrix();
   jets.setMatrixAt(i,pose.matrix);jets.setColorAt(i,colour);
   pose.scale.setScalar(1);
   for(let j=0;j<14;j++){
    const f=(t*Math.sqrt(4.905/h)+j/14)%1;
    pose.position.set(px+Math.sin(j*8+a)*f*h*.14,.42+h*(1-f*f),pz+Math.cos(j*8+a)*f*h*.14);
    pose.updateMatrix();mist.setMatrixAt(i*14+j,pose.matrix);
    mist.setColorAt(i*14+j,colour);
   }
  }
  for(const m of [jets,mist])m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true;
 });
}
// A bowed ridge, flared eaves and a transparent metal grid over the planted interior.
function glasshouse24(){
 const points=[],indices=[],rgb=[];
 const panel=(a,b,c,d,shade)=>{
  const n=points.length/3;
  for(const p of [a,b,c,d]){points.push(...p);rgb.push(shade.r,shade.g,shade.b);}
  indices.push(n,n+1,n+2,n+2,n+3,n);
 };
 const frame='#94b2b4',timber='#b87939',gilt='#ebb668';
 const edge=(x,t,s)=>[x*(1+.06*t),17.1-7.04*t+1.45*t*t+Math.pow(Math.abs(x)/27,5)*(1.2+t*.32),s*14.2*t];
 for(const s of [-1,1]){
  for(let i=-18;i<18;i++){
   const x=i*1.5;
   for(let j=0;j<8;j++){
    const a=edge(x,j/8,s),b=edge(x,(j+1)/8,s),c=edge(x+1.5,(j+1)/8,s),d=edge(x+1.5,j/8,s);
    panel(a,b,c,d,new T.Color((j+i)%3?'#7babbe':'#9cc3ce'));
    line(frame,a,b,.073,.073);line(frame,a,d,.062,.062);
    if(i%4===0)line('#688693',a,c,.05,.05);
   }
   const p=edge(x,1,s),q=edge(x+1.5,1,s);
   line(timber,p,q,.38,.31);line(gilt,[p[0],p[1]+.21,p[2]],[q[0],q[1]+.21,q[2]],.12);
   line('#bc8242',edge(x,0,s),edge(x+1.5,0,s),.24,.28);
   const high=edge(x,12/14.2,s)[1],next=edge(x+1.5,12/14.2,s)[1];
   box(frame,x,high/2,s*12,.093,high,.18);
   if(i%3===0)box('#e3ddd1',x,high/2,s*11.83,.22,high,.26);
   for(let j=0;j<6;j++){
    if(s>0&&i>=-2&&i<2&&j<2)continue;
    const u=j/6,t=(j+1)/6;
    panel([x,high*u,s*12],[x+1.5,next*u,s*12],[x+1.5,next*t,s*12],[x,high*t,s*12],new T.Color(j<2?'#92b2a5':'#83b3be'));
    line(frame,[x,high*t,s*12],[x+1.5,next*t,s*12],.08);
   }
  }
  for(let j=-8;j<8;j++){
   const a=j*1.5,b=a+1.5,x=s*27;
   const h=z=>edge(27,Math.abs(z)/14.2,s)[1];
   panel([x,0,a],[x,0,b],[x,h(b),b],[x,h(a),a],new T.Color('#7fa8af'));
   line('#d79953',[x,h(a),a],[x,h(b),b],.28);
   box(frame,x,h(a)*.5,a,.15,h(a),.11);
   for(let y=2;y<=12;y+=2)box(frame,x,y,a+.75,.125,.084,1.51);
  }
  box('#d4d2c7',0,.56,s*12,54,.72,.41);
  box('#e2d5b3',s*3.07,2.51,12.48,.35,4.76,.45);
  for(let j=0;j<2;j++){
   const x=s*(.77+1.49*j);
   box('#274955',x,2.34,12.5,1.46,3.98,.25);
   box('#839d9c',x,2.63,12.645,1.29,3.08,.04);
   box('#bf925c',x-s*.57,2.16,12.72,.066,.77,.08);
  }
 }
 box('#374c47',0,4.57,13.17,8.18,.35,2.77);
 box('#bd8946',0,4.8,14.5,8.28,.11,.15);
 textSign('우리꽃식물원',0,5.68,12.54,9.62,1.47,'#224739','#f8e5ad');
 for(let j=0;j<103;j++){
  const x=24*Math.sin(4.83*j),z=9*Math.cos(3.68*j),h=2.1+6.3*Math.sin(j*.93)**2;
  if(Math.abs(x)<3)continue;
  cyl('#68503a',x,h*.39,z,.19,h*.78,.21);
  for(let i=0;i<3;i++)rock(['#3e6940','#699647','#5b8438'][i],x+Math.cos(2*i),h*(.74+i*.115),z+Math.sin(2*i),2.8,3.3,2.69,j+i);
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.setIndex(indices);geo.computeVertexNormals();
 const mat=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.46,depthWrite:false,specular:0xe3f9ff,shininess:64});
 scene.add(new T.Mesh(geo,mat));
}
function shrine24(p){
 const post='#933e29',beam='#286356',tile='#36444a';
 const roof=(z,w,d,y,rise,rotate)=>{
  for(const s of [-1,1])for(let j=0;j<9;j++){
   const profile=(u,t)=>{const x=u*w*(1+.1*t),q=t*s*d,h=y+rise*(1-t)**1.36+.41*u**4;
    return rotate?[p+q,h,z+x]:[p+x,h,z+q];};


   const count=26;
   for(let k=0;k<count;k++){
    const u=(k+.5)*2/count-1,one=profile(u,j/9),two=profile(u,(j+1)/9);
    line(k%2?tile:'#48555a',one,two,w*2.35/count,w*2.35/count,'bar');
   }
   for(const u of [-1,1])line('#ddd7c2',profile(u,j/9),profile(u,(j+1)/9),.15,.15,'bar');
   if(j===8)for(let k=-10;k<10;k++)line(beam,profile(k/10,1),profile((k+1)/10,1),.25,.21);
   if(!j)for(let k=-10;k<10;k++)line('#596365',profile(k/10,0),profile((k+1)/10,0),.36,.32,'bar');
  }
 };
 box('#a79985',p,.61,35,16,1.21,8.4);
 box('#b7ae9b',p,.61,41,7,1.21,6.9);
 box('#833623',p,3.24,34.54,12.9,4.14,5.61);
 for(const s of [-1,1]){
  for(let j=-2;j<=2;j++){
   const x=p+j*3.15;
   cyl(post,x,3.38,35+3*s,.39,4.32,.44);
   box('#215345',x,5.24,35+3*s,1.02,.29,.9);
   for(let k=-2;k<=2;k++)box('#c98650',x+k*.39,3.12,35+2.43*s,.064,3.28,.09);
  }
  for(let i=0;i<3;i++)cyl(post,p+s*2.42,3.07,38.4+i*2.42,.36,3.81,.39);
  for(let i=0;i<6;i++)box('#aea999',p+s*(3.66+i*.34),.76-i*.075,42.37,.36,1.31-.15*i,2.46);
 }
 box(beam,p,5.28,35,14.5,.44,7.2);box(beam,p,4.91,41,5.94,.36,6.43);
 box('#932e22',p,5.52,44.16,5.44,1.15,.19);
 for(let j=0;j<10;j++)box(post,p,6.09+j*.115,44.16,5.3-.51*j,.13,.18);
 roof(35,7.46,4.16,5.54,2.25,false);roof(41,3.44,3.74,5.22,2.29,true);
 for(let i=0;i<26;i++)for(let j=-1;j<=1;j++)
  box((i+j)%3?'#b4aba0':'#c2b7a5',p+j*1.31,.43+(j===-1?.08:0),45.24+i*1.26,1.29,.21,1.24);
 for(let i=0;i<8;i++)for(const s of [-1,1])box('#c4b9a7',p+s*3.9,.18,45+i,3.74,.23,.98);
 disk('#dfc5a1',p,7.32,76,.92,.14,.92,0,Math.PI/2);
 for(const s of [-1,1])ball(s>0?'#be4035':'#234685',p+s*.13,7.32+s*.12,76.12,.47,.47,.15);
}

function pavilion18(x,z,y){
 box('#9a7050',x,y,z,10,.35,8);
 for(const a of [-1,1])for(const b of [-1,1]){
  cyl('#974a34',x+a*4,y+1.89,z+b*3,.37,3.8,.37);
  box('#317371',x+a*4,y+3.51,z+b*3,.84,.43,.84);
 }
 for(const a of [-1,1]){
  box('#255759',x,y+3.95,z+a*3,10.4,.4,.43);
  box('#374758',x,y+4.84,z+a*2.25,11.4,.3,5.01,0,a*.37);
  for(let i=-16;i<=16;i++)box('#5c6974',x+i*.34,y+5.01,z+a*2.25,.09,.09,5,0,a*.37);
 }
 box('#1c3242',x,y+5.91,z,11.78,.29,.4);
}
function cabinLine(length){
 const parts=[
  ['#323e4b',0,42.93,0,.43,.34,1.2],
  ['#445568',0,41.8,0,.14,2.16,.16],
  ['#203340',0,39.86,0,2.6,2.21,2.89],
  ['#66a1b7',0,40.08,0,2.62,1.22,2.91],
  ['#f7efda',0,40.91,0,2.78,.12,3.03],
  [null,0,40.76,0,2.75,.24,3],
  [null,0,39.04,0,2.69,.66,2.96],
  ['#223b4a',0,38.62,0,2.34,.19,2.67],
  ['#f9d286',0,39.34,0,2.73,.096,3.01]
 ];
 for(const sign of [-1,1]){
  for(const z of [-1.39,0,1.39])parts.push(['#172e3a',sign*1.31,40.02,z,.071,1.29,.093]);
  parts.push(['#253842',0,40,sign*1.46,.083,1.25,.06]);
  parts.push(['#abc9d0',sign*1.33,40.46,.72,.038,.095,1.14]);
 }
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.44}),66*parts.length);
 const pose=new T.Object3D();mesh.frustumCulled=false;scene.add(mesh);
 const t0=performance.now()*.001;
 anim.push(now=>{
  const travel=Math.max(0,now-t0)*3.1,spacing=length/33;
  let i=0;
  for(const side of [-1,1])for(let j=0;j<33;j++){
   const z=side*((j*spacing+length/2+travel+(side<0?spacing*.4:0))%length-length/2);
   if(side===1&&j===0)metric.cabinZ=z;
   for(const [c,x,y,d,w,h,b] of parts){
    pose.position.set(5*side+x,y,z+d);pose.scale.set(w,h,b);pose.updateMatrix();
    mesh.setMatrixAt(i,pose.matrix);
    if(!mesh.instanceColor||!mesh.userData.coloured)mesh.setColorAt(i,new T.Color(c||(side>0?'#e85030':'#efe8da')));
    i++;
   }
  }
  mesh.userData.coloured=true;mesh.instanceMatrix.needsUpdate=true;
 });
}
function seaDetails(value){
 for(let j=0;j<14;j++){
  const x=(j%2?1:-1)*(40+rand()*125),z=(rand()-.5)*Math.min(value,950),yaw=j*1.72;
  const part=(c,u,y,t,w,h,d)=>box(c,x+Math.cos(yaw)*u+Math.sin(yaw)*t,y,z-Math.sin(yaw)*u+Math.cos(yaw)*t,w,h,d,yaw);
  ball('#e8e5d8',x,.17,z,10.5,2.11,3.86,yaw);
  part('#356885',0,.91,0,8,.32,2.81);
  part('#eae6d9',-.85,1.62,0,3.5,1.31,2.38);
  part('#274959',-.85,1.87,0,3.56,.61,2.44);
  part(j%2?'#cd5635':'#2c6694',-.85,2.38,0,4,.2,2.76);
  cyl('#475c61',x,3.06,z,.11,4.77,.11);
 }
}
// Park furniture is drawn from the same catalogue as the studio.
import {heights} from './relief21.js';
let land=null;
// Road centreline extracts © OpenStreetMap contributors, ODbL 1.0.
// Local X/Z metres. Grades, lane markings and entrance designs are illustrative.
const roads22={"yeoul": ["동탄나루로", [[-217, 547], [-313, 939], [-380, 1224]]], "central": ["여울로", [[-211, -1201], [-262, -1155], [-376, -1029], [-490, -872], [-546, -756], [-581, -662], [-767, -217], [-781, -155], [-782, -95], [-778, -23], [-760, 56], [-736, 118], [-706, 202], [-672, 304], [-657, 355], [-654, 375], [-653, 421], [-665, 499], [-712, 705]]], "lake": ["동탄대로10길", [[-61, -661], [-43, -665], [26, -688], [54, -693], [90, -692], [125, -688], [151, -683], [178, -674], [204, -669], [281, -661], [620, -662], [726, -660]]], "royal": ["안녕북길", [[-476, 781], [-734, 425], [-784, 408], [-795, 383], [-789, 354], [-778, 339], [-766, 299], [-818, 284], [-860, 281], [-906, 269], [-885, 76], [-869, -51], [-864, -76], [-777, -99]]], "garden": ["상신로", [[1250, -656], [1213, -626], [1160, -577], [1100, -518], [1069, -484], [1050, -458], [1016, -404], [952, -298], [942, -266], [935, -174], [936, -144], [941, -105], [941, -85], [929, -43], [902, 15], [872, 92], [832, 212], [747, 476], [729, 563], [719, 601], [703, 632], [636, 709], [607, 759], [578, 824], [569, 858], [566, 894], [572, 934], [588, 982], [617, 1053], [703, 1250]]], "wetland": ["이화길", [[161, 681], [171, 676], [193, 661], [234, 646], [263, 645], [266, 603], [272, 576], [298, 558], [337, 539], [394, 519], [428, 493], [466, 476], [488, 461], [501, 460], [515, 472], [537, 503], [585, 529], [597, 537], [617, 545], [627, 552], [674, 620], [704, 634], [728, 672], [737, 698], [778, 741], [797, 766], [812, 771], [818, 795], [841, 817], [923, 843], [956, 859], [989, 891], [997, 914], [1038, 979], [1162, 1041], [1186, 1038], [1211, 1040], [1250, 1038]]], "dangseong": ["당성로", [[-1250, -153], [-1222, -166], [-1191, -195], [-1171, -232], [-1138, -422], [-1126, -451], [-1112, -465], [-1096, -476], [-1072, -486], [-1044, -488], [-1022, -482], [-950, -443], [-901, -438], [-858, -451], [-841, -460], [-805, -475], [-710, -519], [-656, -536], [-469, -548], [-423, -556], [-389, -570], [-349, -595], [-249, -687], [-193, -750], [-154, -811], [-107, -854], [-69, -877], [261, -1016], [436, -1140], [473, -1179], [518, -1250]]], "botong": ["최루백로", [[-365, -650], [-220, -615], [-112, -576], [-21, -565], [41, -574], [123, -623], [199, -660], [258, -711], [324, -778], [350, -795], [379, -806], [464, -832], [574, -854], [636, -855], [703, -844], [763, -817], [788, -811]]], "pinebeach": ["궁평항로", [[-582, -686], [-605, -645], [-625, -592], [-647, -485], [-708, -131], [-757, 138], [-782, 217], [-831, 344], [-855, 387], [-888, 456], [-941, 544], [-974, 592], [-1250, 959]]], "fossil": ["남양서로", [[863, 1250], [863, 1241], [857, 1211], [772, 965], [759, 919], [755, 889], [756, 860], [762, 792], [762, 770], [759, 728], [750, 679], [731, 618], [726, 587], [727, 554], [749, 487], [755, 458], [754, 434], [751, 411], [744, 391], [729, 365], [683, 307], [668, 283], [658, 258], [652, 230], [645, 172], [639, 150], [626, 127], [575, 69], [475, -27], [452, -58], [437, -84], [428, -104], [415, -156], [412, -195], [413, -253], [417, -312], [414, -443], [411, -471], [354, -698], [353, -717], [365, -774], [423, -1022], [437, -1059], [459, -1102], [496, -1144], [598, -1250]]]};
function corridor22(id){
 const [name,coords]=roads22[id],base=land.ground;
 const curve=new T.CatmullRomCurve3(coords.map(([x,z])=>v(x,0,z)));
 curve.arcLengthDivisions=1200;
 const length=curve.getLength(),n=Math.ceil(length/4),samples=curve.getSpacedPoints(n);
 const alt=samples.map(p=>base(p.x,p.z)),grade=alt.map((_,i)=>{
  let h=0;
  for(let j=-7;j<=7;j++)h+=alt[T.MathUtils.clamp(i+j,0,n)]*(8-Math.abs(j));
  return h/64;
 });
 const step=length/n;
 for(let pass=0;pass<3;pass++){
  for(let i=1;i<=n;i++)grade[i]=T.MathUtils.clamp(grade[i],grade[i-1]-.095*step,grade[i-1]+.095*step);
  for(let i=n-1;i>=0;i--)grade[i]=T.MathUtils.clamp(grade[i],grade[i+1]-.095*step,grade[i+1]+.095*step);
 }
 // Choose a relatively straight, gently graded section for a level landing.
 let best=Infinity,index=10;
 for(let i=12;i<n-12;i++){
  const p=samples[i],bend=step*10-samples[i-5].distanceTo(samples[i+5]);
  const cost=20*bend+Math.abs(grade[i-3]-grade[i+3])+Math.abs(grade[i]-alt[i])*.5+Math.abs(.5-i/n)*3;
  if(cost<best){best=cost;index=i;}
 }
 const datum=grade[index],bins=new Map();
 for(let i=index-12;i<=index+12;i++)grade[i]=datum;
 for(const sign of [-1,1])for(let i=index+13*sign;i>=0&&i<=n;i+=sign){
  grade[i]=T.MathUtils.clamp(grade[i],grade[i-sign]-.095*step,grade[i-sign]+.095*step);
 }
 for(let i=0;i<=n;i++){
  const p=samples[i],dir=samples[Math.min(n,i+1)].clone().sub(samples[Math.max(0,i-1)]).normalize();
  p.y=grade[i];
  p.side=v(-dir.z,0,dir.x).normalize();
  const key=Math.floor(p.x/32)*1000+Math.floor(p.z/32);
  if(!bins.has(key))bins.set(key,[]);
  bins.get(key).push(i);
 }
 const near=(x,z)=>{
  let d2=1024,k=-1;
  const key=Math.floor(x/32)*1000+Math.floor(z/32);
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const list=bins.get(key+i*1000+j);
   if(list)for(const b of list){
    const p=samples[b],q=(x-p.x)**2+(z-p.z)**2;
    if(q<d2){k=b;d2=q;}
   }
  }
  return k;
 };
 const mid=samples[index],side=mid.side,origin=mid.clone().addScaledVector(side,-16);
 const yaw=Math.atan2(side.x,side.z);
 land.ground=(x,z)=>{
  const k=near(x,z),h=base(x,z);
  if(k<0)return h;
  const p=samples[k],dx=x-p.x,dz=z-p.z,t=dx*p.side.z-dz*p.side.x;
  const grade=(samples[Math.min(k+1,n)].y-samples[Math.max(0,k-1)].y)/(step*(k>0&&k<n?2:1));
  const shoulder=T.MathUtils.smoothstep(Math.hypot(dx,dz),9,23);
  const dx0=x-origin.x,dz0=z-origin.z;
  const along=dx0*side.z-dz0*side.x;
  const platform=T.MathUtils.smoothstep(Math.hypot(along-T.MathUtils.clamp(along,-45,3),dx0*side.x+dz0*side.z),15,25);
  return T.MathUtils.lerp(datum,T.MathUtils.lerp(p.y+grade*t,h,shoulder),platform);
 };
 return {samples,name,origin,yaw,base,near,index,datum,length};
}
function planting22(id,road){
 const {ground,ref}=land;
 let seed=3329;
 const next=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const slope=(x,z)=>Math.hypot(ground(x+5,z)-ground(x-5,z),ground(x,z+5)-ground(x,z-5))/10;
 const keepClear=(x,z)=>{
  const u=x-road.origin.x,w=z-road.origin.z,az=road.yaw+.49;
  if(Math.abs(u*Math.cos(road.yaw)-w*Math.sin(road.yaw)+28)<23&&Math.abs(u*Math.sin(road.yaw)+w*Math.cos(road.yaw))<14)return true;
  if(Math.hypot(u+35*Math.cos(road.yaw),w-35*Math.sin(road.yaw))<96&&Math.abs(u*Math.cos(road.yaw)-w*Math.sin(road.yaw)+35)<30&&u*Math.sin(road.yaw)+w*Math.cos(road.yaw)>0)return true;
  if(Math.hypot(u,w)<82&&Math.abs(u*Math.cos(az)-w*Math.sin(az))<13&&u*Math.sin(az)+w*Math.cos(az)>0)return true;
  const k=road.near(x,z);
  if(k>=0){
   const p=road.samples[k];
   if(Math.hypot(x-p.x,z-p.z)<9||Math.hypot(x-road.origin.x,z-road.origin.z)<18)return true;
  }
  return false;
 };
 for(let i=trees.length-1;i>=0;i--)if(keepClear(trees[i][0],trees[i][2]))trees.splice(i,1);
 const start=trees.length;
 for(let i=0;i<7500;i++){
  const p=road.samples[Math.floor(next()*road.samples.length)];
  const byRoad=i%3===0;
  const x=byRoad?p.x+next()*162-81:(next()-.5)*1900,z=byRoad?p.z+next()*162-81:(next()-.5)*1900;
  if(keepClear(x,z)||land.lots.some(l=>Math.abs(x-l.x)<19&&Math.abs(z-l.z)<22)||Math.hypot(x,z)<({central:440,garden:260,royal:630,wetland:550,botong:665,lake:545,dangseong:314,yeoul:510}[id]||0))continue;
  if(id==='pinebeach'&&x> -60||id==='fossil'&&Math.abs(x)<80||id==='yeoul'&&x<0&&x> -755&&z<472&&z> -642||id==='yeoul'&&Math.abs(x)<65)continue;
  const y=ground(x,z),s=slope(x,z),m=y+ref;
  if(m<4||s>.78)continue;
  const cluster=.23*Math.sin(x*.043+Math.cos(z*.035))+.17*Math.cos(z*.049-x*.011);
  const cover=T.MathUtils.clamp(.14+.003*m+.88*s+cluster+(byRoad?.14:0),.02,.94);
  if(next()>cover)continue;
  const h=(5.6+next()*7.2)*(1-.37*s);
  trees.push([x,-.33,z,h,false]);
 }
 for(const t of trees){
  const [x,,z,h]=t;
  if(h<2)continue;
  const s=slope(x,z),m=ground(x,z)+ref;
  if(s>.22||m>89)t[5]=next()<(s>.31?.87:.63)?65:76;
  else if(m<32&&s<.09&&['botong','wetland','lake','yeoul'].includes(id))t[5]=next()<.69?74:76;
  else if(id==='pinebeach')t[5]=65;
 }
 canvas.dataset.groveAdded=trees.length-start;
}
// River ribbon follows the centre of the existing banks. UV.y is distance downstream.
function river23(){
 const positions=[],uv=[],ix=[];
 const centre=z=>24*Math.sin(T.MathUtils.clamp(z,-168,168)*.13/7);
 for(let j=0;j<=1120;j++){
  const z=j*2-1120,x=centre(z);
  for(const side of [-1,1]){
   const w=9.65+.26*Math.sin(z*.27)+.17*Math.sin(z*.63+side);
   positions.push(x+side*w,.39,z);uv.push(side,z);
  }
  if(j){const k=j*2;ix.push(k-2,k,k+1,k-2,k+1,k-1);}
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{clock:{value:0}},
 vertexShader:'varying vec2 st; varying vec3 wp; void main(){st=uv;wp=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 st;varying vec3 wp;uniform float clock;
 float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 float x=st.x*9.65,z=st.y,t=clock,edge=smoothstep(.65,1.,abs(st.x));
 vec2 flow=vec2(x+.16*sin(z*.8+t),z-(1.42-.64*edge)*t);
 float a=noise(flow*vec2(2.2,.92)),b=noise(flow*vec2(3.1,6.3)+a+t*.24);
 float d=length(wp-cameraPosition);
 float f=1.-smoothstep(30.,195.,d);
 float rough=sin(z*11.+x*1.3+a*5.-t*5.);
 float fres=pow(1.-abs(normalize(cameraPosition-wp).y),3.);
 vec3 col=mix(vec3(.058,.265,.269),vec3(.24,.51,.4),edge*.93+.18*a);
 col=mix(col,vec3(.46,.74,.79),.16+fres*.58);
 col+=f*(.032*rough+.047*b+.35*smoothstep(.83,1.,b)*smoothstep(.1,1.,rough));
 float line=18.+1.7*st.x+.26*sin(3.2*x);
 float wake=smoothstep(-.51,.18,z-line)*(1.-smoothstep(.26,3.1,z-line));
 float foam=clamp(wake*(.3+smoothstep(.31,.78,b)*.83)+edge*edge*b*.48,0.,1.);
 col=mix(col,vec3(.84,.97,.95),foam*(.53+.37*f));
 gl_FragColor=vec4(mix(col,vec3(.7,.79,.73),smoothstep(410.,1500.,d)),1.);
 }`});
 scene.add(new T.Mesh(g,mat));anim.push(time=>mat.uniforms.clock.value=time);
 for(let i=-9;i<=9;i++){
  const z=18+i*.177+.26*Math.sin(3.2*i),x=centre(z)+i*1.024;
  rock(i%2?'#79776c':'#646c68',x,.39,z,1.09,.78,1.32,i*.74);
  rock('#a09d89',x,.71,z,.93,.22,1.11,i*.74);
 }
 for(const s of [-1,1])for(let i=0;i<94;i++){
  const z=-58+i*1.27;
  if(Math.abs(z)<3||Math.abs(z-18)<3)continue;
  const x=centre(z)+s*(9.45+.37*Math.sin(i*5.8));
  for(let j=0;j<6;j++){
   const u=x+s*j*.09,w=z+.26*Math.sin(i+j*3),h=.64+.43*Math.sin(i*2.21+j*.7);
   const tip=[u+.16*Math.sin(i+j),.45+h,w+.18];
   line(j%2?'#899445':'#647539',[u,.32,w],tip,.037,.037,'bar');
   if(j%3===0)ball('#ac7753',tip[0],tip[1],tip[2],.085,.29,.085);
  }
 }
}
function woodfloor23(id,road){
 const {ground}=land;
 let seed=2841;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 // Ground cover uses one batch per geometry, never a light or material per leaf.
 let count=0;
 for(let i=0;i<trees.length&&count<170;i+=3){
  const [x,,z,h]=trees[i];if(h<4||road.near(x,z)>=0)continue;
  const y=ground(x,z),slope=Math.hypot(ground(x+3,z)-y,ground(x,z+3)-y)/3;
  if(slope<.16||rnd()>.63)continue;
  for(let j=0;j<3;j++){
   const u=x+Math.sin(j*2.4)*2,w=z+Math.cos(j*2.4)*1.6;
   rock(['#736e5f','#928775','#66685e'][j],u,ground(u,w)-.17,w,2+rnd()*3,.95+rnd()*2,2.1+rnd(),j);
  }
  count++;
 }
 const local=(x,z)=>v(x,0,z).applyAxisAngle(up,road.yaw).add(road.origin);
 const center=local(16,1);
 for(let j=0;j<122;j++){
  const a=j*2.4,r=1+Math.sqrt(rnd())*8.2;
  const p=local(16+r*Math.sin(a),1+r*Math.cos(a)*.81);
  const x=p.x,z=p.z,y=ground(x,z);
  if(road.near(x,z)>=0&&Math.hypot(x-road.origin.x,z-road.origin.z)<11.1||r*Math.sin(a)< -4.42)continue;
  if(j%6===0)rock('#847c69',x,y+.09,z,.95+rnd(),.56+rnd()*.9,1.1+rnd(),a);
  if(j%3===0)for(let m=0;m<5;m++){
   const u=x+Math.sin(m*2.4)*.4,w=z+Math.cos(m*2.4)*.4;
   rock(['#51733d','#779242','#385d42'][m%3],u,ground(u,w)+.19,w,.77,.58+rnd()*.52,.72,a+m);
  }
  for(let k=0;k<7;k++){
   const u=x+rnd()-.5,w=z+rnd()-.5,g=ground(u,w)+.059;
   add('disc',['#b78a47','#ae6833','#c79955','#816236'][k%4],u,g,w,.082,.017,.18,rnd()*6);
   if(j%3!==0&&k<4){
    const top=g+.28+.32*rnd();
    line('#527639',[u,g,w],[u+.038,top,w],.015,.015,'bar');
    for(let m=0;m<5;m++)ball(['#fae1a2','#fff5dd','#e8b3d5','#f3b85b'][j%4],u+.038+.044*Math.cos(m*1.257),top,w+.044*Math.sin(m*1.257),.073,.044,.07);
    ball('#db862e',u+.038,top+.017,w,.054,.047,.054);
   }
  }
 }
 for(let j=0;j<15;j++){
  const p=local(12+rnd()*12,-7-rnd()*6);
  trees.push([p.x,ground(p.x,p.z)-.19,p.z,5+rnd()*7,false,j%3===0?65:76]);
 }
 // Low grass and leaf litter conform to the local terrain triangles.
 const groundPos=[],groundColor=[],blades=[],pigment=[];
 const patch=(x,z)=>{
  const p=local(x,z);p.y=ground(p.x,p.z)+.018;return p;
 };
 const moss=new T.Color('#456027'),mulch=new T.Color('#855c39'),sunlit=new T.Color('#a1af4b');
 const colorAt=(x,z)=>{
  const m=Math.sin(x*1.35+Math.sin(z*1.3))*.3+.23*Math.cos(z*1.9)+.14*Math.sin(5*x+z*2)+.4;
  return mulch.clone().lerp(moss,T.MathUtils.clamp(m,0,1)).multiplyScalar(.69+.52*rnd());
 };
 for(let i=0;i<56;i++)for(let j=0;j<74;j++){
  const u=11.35+i*.225,w=-10+j*.225;
  if(Math.hypot((u-16.95)*.93,w+1.1)>(7.22+.39*Math.sin(i*.46)*Math.cos(j*.4)))continue;
  const a=patch(u,w),b=patch(u+.23,w),c=patch(u,w+.23),d=patch(u+.23,w+.23);
  const tint=colorAt(u,w);
  for(const p of [a,c,b,b,c,d]){groundPos.push(p.x,p.y,p.z);groundColor.push(tint.r,tint.g,tint.b);}
  const n=2+Math.round(5*Math.abs(Math.sin(u*.93+w*.55)));
  for(let k=0;k<n;k++){
   const q=patch(u+.22*rnd(),w+.22*rnd()),r=.018+rnd()*.016,l=.06+.24*rnd(),phi=6.28*rnd();
   const dx=Math.sin(phi),dz=Math.cos(phi);
   blades.push(q.x-dx*r,q.y,q.z-dz*r,q.x+dx*r,q.y,q.z+dz*r,q.x+dz*l*.48,q.y+l,q.z-dx*l*.48);
   const leaf=moss.clone().lerp(sunlit,rnd());
   for(const m of [.56,.77,1.33])pigment.push(leaf.r*m,leaf.g*m,leaf.b*m);
  }
 }
 for(const [pos,col] of [[groundPos,groundColor],[blades,pigment]]){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
  const m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,color:night?0x778798:0xffffff});
  scene.add(new T.Mesh(geo,m));
 }
 const start=patch(13.7,-1.33),end=patch(17.16,-2.4);
 start.y+=.18;end.y+=.18;
 line('#573d29',start.toArray(),end.toArray(),.4,.4,'bar');
 for(let k=0;k<8;k++){
  const p=start.clone().lerp(end,rnd());
  rock('#627543',p.x,p.y+.17,p.z,.47,.21,.33,k);
 }

 metric.wood=['숲 바닥과 야생화',center.x,.72,center.z,9.8,road.yaw+.16,.29];
 if(id==='yeoul')metric.water=['여울과 징검다리',7.8,.84,18,23,.49,.28];
 canvas.dataset.rockClusters=count;
 $('#nature23').hidden=false;resetNature23();
}
function resetNature23(){
 $('#nature23').textContent=activeId==='yeoul'?'물가 보기':'숲 보기';
}
$('#nature23').onclick=()=>{
 if(!metric?.wood)return;
 const next=metric.view===metric.wood?highlights18[activeId]:metric.water&&metric.view!==metric.water?metric.water:metric.wood;
 metric.view=next;metric.focus=true;angle=pitch=0;zoom=1;setPlay(false);
 resetReliefLabel();$('#rest20').textContent='쉼터 보기';
 if(next===metric.water)$('#nature23').textContent='숲 보기';
 if(next===metric.wood)$('#nature23').textContent='명소 보기';
 $('#featureName').hidden=false;$('#featureName').textContent=next[0];$('#feature').textContent='산책 경로';
};

// Local gallery weather. Reuse the existing sky, lights and camera rather than
// mounting a second renderer. Particle geometry is shared by rain and snow.
let climate25='live',atmosphere25=null;
const forecast26=new Map();
function localSky26(id){
 const now=Date.now()/1000,day=(now+32400)%86400;
 const rec=forecast26.get(id),data=rec?.data;
 const current=data&&Math.abs(data.current.time-now)<5400?data.current:null;
 const rise=current?data.daily.sunrise[0]:now-day+7*3600;
 const set=current?data.daily.sunset[0]:now-day+18*3600;
 const dark=now<rise-1200||now>set+1200;
 const dusk=!dark&&(now<rise+1500||now>set-2100);
 const code=current?.weather_code;
 const mode=[71,73,75,77,85,86].includes(code)?'snow':code>=51?'rain':code>=45?'fog':'clear';
 const label=code>=95?'뇌우':mode==='clear'?['맑음','대체로 맑음','구름 조금','흐림'][code]:({rain:'비',fog:'안개',snow:'눈'})[mode];
 const stamp=new Date((now+32400)*1000).toISOString().slice(11,16);
 $('#meteo26').textContent='화성 '+stamp+' · '+(current?label+' '+Math.round(current.temperature_2m)+'°C':rec?.pending?'날씨 연결 중':'날씨 미수신 · 시간만 반영')+' · Open-Meteo';
 return {mode,dark,dusk,cover:(current?.cloud_cover||0)*.007,phase:Math.max(0,Math.min(1,(now-rise)/(set-rise)))};
}
async function refresh26(){
 const target=atmosphere25,id=activeId;
 if(!target||climate25!=='live'||!heights[id])return;
 const rec=forecast26.get(id)||{};
 if(rec.pending||Date.now()<rec.next){target.sync();return;}
 rec.pending=true;forecast26.set(id,rec);target.sync();
 const [lon,lat]=heights[id],ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),8500);
 try{
  const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+lat+'&longitude='+lon+'&current=temperature_2m,weather_code,cloud_cover&daily=sunrise,sunset&timezone=Asia%2FSeoul&timeformat=unixtime&forecast_days=1',{signal:ctrl.signal,credentials:'omit'});
  if(!r.ok)throw Error();
  const data=await r.json(),c=data.current;
  if(![c.time,c.weather_code,c.temperature_2m,c.cloud_cover,data.daily.sunrise[0],data.daily.sunset[0]].every(Number.isFinite)||Math.abs(c.time-Date.now()/1000)>5400)throw Error();
  rec.data=data;rec.next=Date.now()+900000;
 }catch{rec.next=Date.now()+120000;}
 finally{
  clearTimeout(timeout);rec.pending=false;
  if(climate25==='live'&&id===activeId)atmosphere25?.sync();
 }
}
setInterval(()=>{if(!document.hidden)refresh26()},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh26()});

function sky25(id){
 const dome=scene.children.find(o=>o.material?.uniforms?.dusk&&o.material.uniforms.sky);
 const fill=scene.children.find(o=>o.isHemisphereLight);
 const u=dome.material.uniforms,initial={haze:scene.fog.color.clone(),sun:sun.clone(),fill:fill.clone(),tint:u.tint.value.clone(),dark:u.dark.value,dusk:u.dusk.value};
 const time={value:0},snow={value:0},cloud={value:0},sunDir={value:v(-25,12,-88).normalize()};
 Object.assign(u,{overcast:cloud,sunDir,skyTime:time});
 dome.material.fragmentShader=dome.material.fragmentShader
  .replace('varying vec3 dir;', 'varying vec3 dir; uniform float overcast, skyTime; uniform vec3 sunDir;')
  .replace('clock*.00038','skyTime*.0023')
  .replace('normalize(vec3(-25.,12.,-88.))','sunDir')
  .replace('gl_FragColor=vec4(c,1.);',`
    float l=dot(c,vec3(.24,.64,.12));
    c=mix(c,vec3(.55,.64,.73)*(.42+.52*l),overcast*(1.-.91*dark));
    if(dusk>.5){
     float glow=exp(-disk*3.6);
     c=mix(c,vec3(.99,.29,.077),.54*glow);
     c+=vec3(1.,.33,.06)*(.33*glow+.23*exp(-disk*9.));
     c=mix(c,vec3(1.,.88,.42),1.-smoothstep(.042,.045,disk));
    }
    gl_FragColor=vec4(c,1.);`);
 const g=new T.InstancedBufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);
 const seeds=new Float32Array(1920*4);
 for(let j=0;j<seeds.length;j++)seeds[j]=Math.abs(Math.sin(j*79.12+51.7)*7253.67)%1;
 g.setAttribute('seed',new T.InstancedBufferAttribute(seeds,4));
 const mat=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{time,snow,ratio:{value:1}},
 vertexShader:`attribute vec4 seed;uniform float time,snow,ratio;varying vec2 xy;varying float strength;
 void main(){
  float depth=.18+.82*seed.z;
  float drift=mix(.19,.032,snow)*time*depth+.043*snow*sin(time*1.3+seed.x*36.);
  float fall=time*mix(1.34,.139,snow)*(.54+.54*seed.w)*depth;
  vec2 p=fract(vec2(seed.x+drift,seed.y-fall))*2.12-1.06;
  vec2 size=mix(vec2(.0023,.045),vec2(.0068),snow)*depth;
  vec2 delta=size*position.xy;delta.x-=delta.y*.15*(1.-snow);
  delta.x/=ratio;
  gl_Position=vec4(p+delta,0.,1.);xy=position.xy;strength=.22+.66*depth;
 }`,fragmentShader:`varying vec2 xy;varying float strength;uniform float snow;
 void main(){float a=1.-smoothstep(.18,1.,dot(xy,xy));gl_FragColor=vec4(mix(vec3(.73,.86,.99),vec3(1.),snow),a*strength*mix(.84,1.,snow));}`});
 const particles=new T.Mesh(g,mat);particles.frustumCulled=false;particles.renderOrder=1000;scene.add(particles);
 let fog=0,wind=1,elapsed=0,evening=false,sunAngle=0;
 function sync(){
  const live=climate25==='live'?localSky26(id):null,dark=!!live?.dark;
  $('#meteo26').hidden=!live;
  const mode=live?.mode||climate25,isDefault=mode==='auto',rain=mode==='rain',flakes=mode==='snow',mist=mode==='fog';
  evening=mode==='sunset'||!!live?.dusk;snow.value=Number(flakes);
  year24.snowCover.value=Number(flakes);year24.wet.value=Number(rain);
  for(const o of scene.children){
   const v=o.material?.uniforms;
   if(v?.evening&&v?.night){v.evening.value=+(evening||isDefault&&initial.dusk);v.night.value=+(dark||isDefault&&initial.dark);}
   if(o.isPointLight)o.visible=dark||isDefault&&!!initial.dark||evening||rain;
  }
  cloud.value=rain?.91:mist?.79:flakes?.59:live?.cover||0;
  particles.visible=rain||flakes;g.instanceCount=flakes?1150:1920;
  wind=rain?3.4:flakes?1.9:mist?.48:1;
  fog=mist?.018:rain?.0044:flakes?.0055:evening?.00135:0;
  u.dark.value=isDefault?initial.dark:0;u.dusk.value=isDefault?initial.dusk:+evening;
  if(isDefault)u.tint.value.copy(initial.tint);
  else u.tint.value.fromArray(evening?[1.26,.48,.27]:[.98,1.03,1.09]);
  if(isDefault)scene.fog.color.copy(initial.haze);
  else scene.fog.color.set(evening?0xf5b180:rain?0x8a9cab:mist?0xbac8ce:flakes?0xd4dfeb:0xdcecf5);
  sun.color.copy(initial.sun.color);sun.position.copy(initial.sun.position);sun.intensity=initial.sun.intensity;
  fill.color.copy(initial.fill.color);fill.intensity=initial.fill.intensity;fill.groundColor.copy(initial.fill.groundColor);
  if(!isDefault){
   fill.color.set(evening?0xffddba:0xd6e4fa);fill.groundColor.set(evening?0xb69083:0xc4c9c8);
   fill.intensity=flakes?1.95:evening?1.33:1.55;
   sun.color.set(evening?0xff9947:0xfff3de);
   sun.intensity=evening?2.11:rain?.47:mist?.37:flakes?.84:2.32;
  }
  if(evening){
   sunAngle=metric.focus?metric.view[5]+angle+.082:Math.atan2(cam.position.x,cam.position.z)+.24;
   elapsed=0;
  }else sunDir.value.set(-25,12,-88).normalize();
  if(live){
   if(dark){
    u.dark.value=1;u.tint.value.set(.05,.08,.21);scene.fog.color.set(0x182b45);sun.intensity=.29;sun.color.set(0xb7ccff);
    fill.color.set(0xa5bff9);fill.groundColor.set(0x7889a6);fill.intensity=.94;
   }else if(!evening){
    const a=Math.PI*live.phase;
    sunDir.value.set(Math.cos(a),Math.sin(a),.45).normalize();
    sun.position.copy(sunDir.value).multiplyScalar(56);sun.intensity*=1-.64*live.cover;
   }
  }
  renderer.shadowMap.needsUpdate=true;canvas.dataset.weather=mode;$('#weather25').value=climate25;dirty=true;
 }
 let prev=0;
 anim.push(t=>{
  const dt=prev?Math.min(.15,t-prev):0;prev=t;
  time.value+=dt*wind;mat.uniforms.ratio.value=cam.aspect;
  if(evening){
   elapsed+=dt;
   const h=.142-.106*Math.min(1,elapsed/80);
   sunDir.value.set(-Math.sin(sunAngle),h,-Math.cos(sunAngle)).normalize();
   sun.position.copy(sunDir.value).multiplyScalar(56);
  }
 });
 atmosphere25={sync,apply(){
  // Ease off the fog on aerial views to retain a readable outline.
  const height=metric.focus?metric.view[4]:level===2?metric.span:level===1?4:98;
  scene.fog.density=Math.max(scene.fog.density,Math.min(fog,(climate25==='fog'?1.23:.65)*Math.min(1,cam.aspect)/Math.max(1,height)));
 }};
 sync();queueMicrotask(refresh26);
}
$('#weather25').onchange=e=>{
 climate25=e.target.value;
 if(metric?.focus&&climate25==='sunset')pitch=.059-metric.view[6];
 else if(metric?.focus)pitch=0;
 atmosphere25?.sync();refresh26();
};

// Example visitor services at the gallery entrance, not POIs in the road data.
// Nearest named OSM examples by approximate anchor, not surveyed storefronts.
const nearby26={
 "botongc": [
  2102,
  "바링고 빈스",
  "w470147834"
 ],
 "botongm": [
  2085,
  "세븐일레븐",
  "n12096410196"
 ],
 "centralc": [
  352,
  "더벤티",
  "n7025049365"
 ],
 "centralm": [
  562,
  "CU",
  "n6398111210"
 ],
 "dangseongc": [
  1960,
  "이야기마을 찻집",
  "w469595524"
 ],
 "dangseongm": [
  2738,
  "세븐일레븐",
  "n4637515825"
 ],
 "fossilc": [
  4061,
  "거러카페",
  "n11496775979"
 ],
 "fossilm": [
  4285,
  "CU 송산모아미래도점",
  "n11496749051"
 ],
 "gardenc": [
  2917,
  "투썸플레이스",
  "n9590178198"
 ],
 "gardenm": [
  1007,
  "GS25",
  "n10690481076"
 ],
 "lakec": [
  271,
  "스타벅스",
  "n14233093734"
 ],
 "lakem": [
  644,
  "GS25",
  "n13190175670"
 ],
 "pinebeachc": [
  1071,
  "야자수마을",
  "w1158585428"
 ],
 "pinebeachm": [
  921,
  "이마트24",
  "n10213876089"
 ],
 "royalc": [
  528,
  "바링고 빈스",
  "w470147834"
 ],
 "royalm": [
  806,
  "미니스톱",
  "w665581023"
 ],
 "wetlandc": [
  2065,
  "요거프레소",
  "n4638924747"
 ],
 "wetlandm": [
  1569,
  "GS25 영화점",
  "w472819565"
 ],
 "yeoulc": [
  499,
  "에센츠",
  "n11956485278"
 ],
 "yeoulm": [
  545,
  "CU",
  "n12193743808"
 ]
};
function shops25(id,road,pos,block){
 const dest=scene,tour=metric,rot=road.yaw;
 const market=pos(-35,2.14,1.2),stop=pos(-31.9,1.45,8.4);
 tour.stores=[road.name+' · 편의시설 예시',market.x,market.y,market.z,32,.24+rot,.27];
 tour.stop=['승차대와 주차장 예시',stop.x,stop.y,stop.z,19,-.49+rot,.225];
 block('#b1a899',-36,-.29,1.53,23.1,1.12,17.64);
 for(let j=0;j<23;j++)for(let k=0;k<9;k++)block((j+k)%2?'#ccc4b1':'#d5ccbe',-47+j,.297,-6.3+k*1.94,.984,.061,1.92);
 block('#ddcdb5',-36,.339,10,23.1,.061,1.02);
 block('#617d49',-36,.43,-5.68,22.9,.42,1.6);
 for(let i=0;i<36;i++){
  const p=pos(-47+i*.625,1.04,-5.67);
  ball(i%3?'#386343':'#648544',p.x,p.y,p.z,1.24,1.05+.31*Math.sin(i),1.18);
 }
 const signs=(label,x,y,z,w,h,bg)=>{
  const p=pos(x,y,z);textSign(label,p.x,p.y,p.z,w,h,bg,'#fff4d7').rotation.y=rot;
 };
 for(let j=0;j<5;j++)block('#f6eee0',-30+j*.57,.345,6.6,.31,.018,3.9);
 for(const x of [-46.55,-34.7,-25.48]){
  block('#304a48',x,1.78,4.3,.116,3.01,.116);
  block('#304a48',x,3.28,4.3,.58,.12,.56);
  block('!#ffe8af',x,3.1,4.3,.32,.25,.33);
  {
   const lamp=new T.PointLight(0xffd293,18,8,2);lamp.position.copy(pos(x,2.86,4.3));dest.add(lamp);
  }
 }
 // Planters, a timber cafe terrace and a clear path to the bus stop.
 block('#ac8056',-42.3,.36,5.64,7.8,.08,4.92);
 for(let i=0;i<24;i++)block('#876343',-46+i*.316,.406,5.64,.012,.012,4.88);
 for(const x of [-44.45,-40.28]){
  const pole=pos(x,1.66,5.71);
  cyl('#5b4637',pole.x,pole.y,pole.z,.063,2.57,.063);
  cyl('#e6c687',pole.x,pole.y-.47,pole.z,1.02,.09,1.02);
  add('cone',x< -41?'#d78b54':'#d4b372',pole.x,pole.y+1.38,pole.z,2.96,.73,2.96);
  for(let j=0;j<3;j++){
   const a=j*2.094,x1=x+Math.cos(a)*.85,z1=5.71+Math.sin(a)*.85;
   block('#4d4031',x1,.66,z1,.095,.52,.095);
   block('#c58c52',x1,.92,z1,.41,.09,.4);
  }
 }
 for(const x of [-46.5,-38.1,-25.7]){
  block('#664739',x,.586,7.8,.64,.46,2.94);
  for(let j=0;j<10;j++){
   const p=pos(x,.94,6.51+j*.284);ball('#567644',p.x,p.y,p.z,.58,.54,.56);
   ball(j%2?'#ffcb74':'#f39b9c',p.x,p.y+.24,p.z,.24,.2,.26);
  }
 }
 const [title,color,flower,roof]={
  yeoul:['여울', '#245b59','#f8d381','wave'],
  central:['센트럴','#803f31','#fc999d','brick'],
  lake:['호수','#224973','#a9dbff','wave'],
  royal:['융건릉','#375050','#ffcccb','tile'],
  garden:['우리꽃','#526e33','#ed8fc4','glass'],
  wetland:['비봉습지','#5c6334','#e6c994','reed'],
  pinebeach:['궁평해송','#186579','#f6e5b7','sail'],
  fossil:['공룡알','#934d33','#ffe4ab','stone'],
  dangseong:['당성','#4b4640','#df986e','tile'],
  botong:['보통리','#355063','#bcb3db','reed']
 }[id];
 tour.titles26=[title+' 편의점',title+' 카페'];
 const links=$('#shops26 div');links.replaceChildren();
 for(const k of ['c','m']){
  const [d,n,key]=nearby26[id+k],a=document.createElement('a');
  a.href='https://www.openstreetmap.org/'+(key[0]==='w'?'way':'node')+'/'+key.slice(1);
  a.target='_blank';a.rel='noopener';a.textContent=n+' 약 '+(d<1000?Math.round(d/10)*10+'m':(d/1000).toFixed(1)+'km');
  links.append(a);
 }
 for(const [j,x] of [-34.54,-42.35].entries()){
  signs(tour.titles26[j],x,4.06,2.78,6.66,1.12,color);
  block(color,x,4.72,2.41,7.36,.19,.95);
  for(const side of [-1,1]){
   block(roof==='tile'?'#74392e':color,x+side*3.41,1.97,2.64,.18,3.24,.18);
   block('#d8c9a9',x+side*3.41,.6,2.64,.34,.55,.34);
  }
  if(roof==='tile'||roof==='glass'){
   const tile=roof==='tile';
   for(const side of [-1,1]){
    const p=pos(x,5.46,side*1.48);
    add('box',tile?'#354249':'#7996a9',p.x,p.y,p.z,7.52,.14,3.28,rot,side*.38);
    for(let i=-12;i<=12;i++){
     const q=pos(x+i*.305,5.56,side*1.48);
     add('box',tile?'#55616b':'#f1ebdd',q.x,q.y,q.z,.064,.09,3.32,rot,side*.38);
    }
   }
   block(color,x,6.14,0,7.6,.23,.23);
  }else if(roof==='brick'||roof==='stone'){
   for(let i=0;i<4;i++)for(let b=0;b<10;b++)
    block((b+i)%3?color:roof==='brick'?'#a86046':'#b7845e',x+(b-4.5)*.69+(i%2)*.22,4.89+i*.17,2.31,.67,.155,.43);
  }else{
   for(let i=0;i<24;i++){
    const p=pos(x+(i-11.5)*.297,3.21,2.95);
    const h=roof==='wave'?.26*Math.sin(i*.42):roof==='sail'?.04*Math.abs(i-12):.11*(i%2);
    block(roof==='reed'?'#a88250':color,x+(i-11.5)*.297,5.09+h,2.31,.235,.64+h*2,.31);
    add('box',i%2?color:'#fff0d9',p.x,p.y,p.z,.296,.08,1.11,rot,.19);
   }
  }
 }
 for(let i=0;i<22;i++){
  const p=pos(-47+i*.98,1.27,-5.74);
  const h=roof==='reed'?1.24+.46*Math.cos(i):.42+.23*Math.sin(i*3);
  cyl('#628445',p.x,p.y+h/2,p.z,.027,h,.027);
  ball(flower,p.x,p.y+h,p.z,.23,roof==='reed'?.55:.28,.24);
 }
 signs('공공화장실',-27.89,3.03,.85,3.68,.64,'#294d63');
 signs('버스 승차대',-32.7,3.08,9.65,3.76,.49,'#20645a');
 signs('P',-24.03,2.33,6.86,.61,.61,'#154b89');
 (studioImport??=import('../sculta/sculpt.js')).then(({sculpt})=>{
  if(dest!==scene)return;
  const stats={};
  function put(k,n,x,z,size,y=.333,rotation=0){
   const obj=sculpt({k,n,hd:false});
   const bounds=new T.Box3().setFromObject(obj);
   obj.position.copy(pos(x,y-bounds.min.y*size,z));obj.rotation.y=rot+rotation;obj.scale.setScalar(size);
   obj.name='Studio '+k;dest.add(obj);stats[k]=(stats[k]||0)+1;
  }
  put(230,3,-42.35,-.10,1.06);
  put(220,3,-34.54,-.10,1.06);
  put(185,3,-27.89,-.61,1.17);
  put(178,3,-32.7,8.64,1.19);
  put(171,3,-35.23,8.74,1);
  put(163,3,-24.03,6.67,1,.29);
  put(173,3,-23.6,4.9,1,.29,Math.PI*.5);
  put(179,3,-10.97,5.54,1.05,.29);
  for(let i=0;i<5;i++)put(174,3,-22.21+i*2.58,-5.63,1,.295);
  canvas.dataset.services=JSON.stringify(stats);
  $('#facility25').hidden=false;dirty=true;
 }).catch(e=>console.error('Visitor services',e));
}
$('#facility25').onclick=()=>{
 if(!metric?.stores)return;
 const stage=metric.view===metric.stores?1:metric.view===metric.stop?2:0;
 metric.view=[metric.stores,metric.stop,highlights18[activeId]][stage];
 setPlay(false);metric.focus=true;angle=0;pitch=climate25==='sunset'?.059-metric.view[6]:0;zoom=1;dirty=true;
 resetReliefLabel();$('#shops26').hidden=stage!==0;$('#facility25').textContent=['승차대','명소 보기','편의시설'][stage];
 $('#featureName').hidden=false;$('#featureName').textContent=metric.view[0];
 $('#feature').textContent='산책 경로';$('#rest20').textContent='쉼터 보기';
 if(climate25==='sunset')atmosphere25.sync();
};

function access22(id,road){
 const {samples,name,origin,yaw,base,index,datum,length}=road;
 const shift=(p,d,h)=>p.clone().addScaledVector(p.side,d).addScaledVector(up,h);
 const faces=[],tints=[];
 function quad(a,b,c,d,color){
  const rgb=new T.Color(color);
  for(const p of [a,b,c,a,c,d]){faces.push(p.x,p.y,p.z);tints.push(rgb.r,rgb.g,rgb.b);}
 }
 let wall=0;
 for(let i=1;i<samples.length;i++){
  const a=samples[i-1],b=samples[i];
  const band=(l,r,h,color)=>quad(shift(a,l,h),shift(b,l,h),shift(b,r,h),shift(a,r,h),color);
  band(-3.55,3.55,.24,'#424950');
  band(-.065,.065,.255,'#ffbc35');
  for(const d of [-1,1]){
   band(d*3.18,d*3.29,.256,'#f3eee2');
   band(d*3.55,d*5.6,.36,i%2?'#c3b7a3':'#cbbfa9');
   quad(shift(a,d*3.55,.18),shift(b,d*3.55,.18),shift(b,d*3.55,.36),shift(a,d*3.55,.36),'#8d908f');
   const edge=(p,offset)=>shift(p,d*offset,0);
   const outside=(p)=>{const q=edge(p,18);q.y=base(q.x,q.z);return q;};
   const diff=p=>outside(p).y-p.y;
   const top=p=>.38+Math.max(0,diff(p)*.61),low=p=>Math.min(-.65,diff(p)*.57);
   const at=(p,y)=>shift(p,d*5.6,y);
   const gap=d<0&&i-index>=-12&&i-index<=4;
   if(gap)continue;
   quad(at(a,low(a)),at(b,low(b)),at(b,top(b)),at(a,top(a)),i%2?'#949185':'#85877c');
   if(Math.max(Math.abs(diff(a)),Math.abs(diff(b)))>.78){
    wall++;
    quad(at(a,top(a)),at(b,top(b)),shift(b,d*6,top(b)),shift(a,d*6,top(a)),'#d7d3be');
    if(diff(a)<0){
     cyl('#57616a',at(a,0).x,a.y+.82,at(a,0).z,.09,.94,.09);
     for(const y of [.77,1.24])line('#647278',at(a,y).toArray(),at(b,y).toArray(),.09,.1);
    }else{
     const left=at(a,top(a)),right=at(b,top(b));
     quad(left,right,outside(b),outside(a),'#638346');
    }
   }
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(faces,3));geo.setAttribute('color',new T.Float32BufferAttribute(tints,3));geo.computeVertexNormals();
 scene.add(new T.Mesh(geo,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.94})));
 const pos=(x,y,z)=>v(x,y,z).applyAxisAngle(up,yaw).add(origin);
 function block(c,x,y,z,w,h,d){const p=pos(x,y,z);box(c,p.x,p.y,p.z,w,h,d,yaw);}
 function rail(c,a,b,r=.068){line(c,pos(...a).toArray(),pos(...b).toArray(),r,r);}
 const timber='#aa693b',trim='#263e40',stone='#c5bcaa',heritage=['royal','dangseong'].includes(id);

 // Level footings and a terrace over the sloping approach.
 for(let i=-8;i<=8;i++){
  const p=pos(i,0,-4),bottom=Math.min(-.83,land.ground(p.x,p.z)-datum-.52);
  block(i%2?'#91897c':'#a59a88',i,(bottom+1.05)/2,0,1,1.05-bottom,8.8);
 }
 block(stone,0,1.145,0,17.5,.23,9.1);
 block('#466769',0,3.02,-.54,14.6,3.55,6.2);
 for(let i=-7;i<=7;i++){
  block(trim,i,3.1,2.62,.082,3.65,.16);
  if(Math.abs(i)>=4)for(let j=0;j<4;j++)block(timber,i+j*.23,3.09,2.83,.105,3.64,.22);
 }
 for(const a of [-1,1]){
  block('#23464b',a*.76,2.56,2.71,1.47,2.6,.1);
  block('#e8dcbf',a*.16,2.51,2.81,.047,.72,.08);
  for(let j=0;j<9;j++)block(timber,a*7.36,3.1,j*.65-3.3,.19,3.65,.22);
  block(trim,a*6.84,3.11,3.94,.25,3.72,.25);
 }
 block(timber,0,4.92,0,17.9,.26,9.7);
 block(trim,0,5.21,0,18.3,.34,10.1);
 if(heritage)for(let j=0;j<14;j++)block('#384749',0,5.45+j*.12,0,18-.21*j,.16,9.7-.67*j);
 else for(let j=-11;j<=11;j++)block('#657675',j*.77,5.42,0,.056,.1,9.89);
 block('!#ffdd94',0,4.76,4.58,13,.05,.07);
 const label=pos(0,5.08,5.12);
 textSign('숲길 쉼터',label.x,label.y,label.z,4.5,.89,trim,'#ffedc5').rotation.y=yaw;
 block('#d6cebd',0,.06,7.49,18,.59,6);
 for(let i=0;i<6;i++)block(i%2?stone:'#d4cfbe',0,.36+(6-i)*.075,4.73+i*.38,3.6,(6-i)*.15,.4);
 for(const d of [-1,1]){
  for(let j=0;j<=2;j++)block(trim,d*1.73,1.68-j*.4,4.68+1.1*j,.062,1.04,.062);
  rail(trim,[d*1.73,2.19,4.62],[d*1.73,1.35,6.97]);
 }
 // Side ramp runs parallel to the facade on the right, clear of the front steps.
 block(stone,9.51,.81,-3.39,2.11,.9,2.21);
 block(stone,9.53,.06,3.26,2.23,.59,13.26);
 block(stone,9.53,.06,9.85,2.23,.59,1.2);
 const ramp=pos(9.52,.727,3.45);
 box('#d3cbbd',ramp.x,ramp.y,ramp.z,2.08,.16,11.55,yaw,Math.atan2(.9,11.5));
 for(const x of [8.57,10.47]){
  rail(trim,[x,2.18,-2.3],[x,1.28,9.2]);
  for(let j=0;j<=8;j++)block(trim,x,1.72-j*.1125,-2.3+j*1.4375,.06,.91,.06);
 }
 for(const d of [-1,1]){
  const u=d*5.24;
  block('#765644',u,.61,8.72,5.74,.5,1.21);
  for(let j=-8;j<=8;j++){
   const x=u+j*.31;
   const h=1.03+.13*Math.cos(j*1.3);
   const p=pos(x,h,8.72+.16*Math.cos(j));
   ball(j%2?'#427348':'#638743',p.x,p.y,p.z,.66,.73,.72);
   for(let l=0;l<3;l++){
    const b=pos(x+.11*Math.sin(l*2),h+.34,8.72+.24*Math.cos(j+l));
    ball(d>0?'#f6c168':'#f4a6a5',b.x,b.y,b.z,.18,.17,.19);
   }
  }
  for(let j=0;j<2;j++){
   const x=d*(2.1+j*5.96);
   block(trim,x,1.01,9.55,.16,1.3,.16);
   block('!#ffe49b',x,1.58,9.55,.18,.22,.18);
   block(trim,x,1.74,9.55,.21,.09,.21);
  }
 }
 for(const d of [-1,1]){
  for(let j=0;j<3;j++)block('#c79058',d*4.25,.85,5.53+j*.19,2.85,.096,.17);
  for(const side of [-1,1])block(trim,d*4.25+side*1.13,.58,5.68,.11,.46,.54);
 }
 // Glazing combines a view-dependent sky tint and reflected tree silhouettes.
 const glazing=new T.ShaderMaterial({uniforms:{dusk:{value:night?1:0}},
 vertexShader:`varying vec3 wp;varying vec3 norm;
 void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;norm=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:`varying vec3 wp;varying vec3 norm;uniform float dusk;
 void main(){
 vec3 e=normalize(cameraPosition-wp),r=reflect(-e,normalize(norm));
 float a=atan(r.x,r.z);
 float edge=.08+.068*sin(a*16.)+.035*cos(a*39.)+.018*sin(a*105.);
 float sky=smoothstep(edge-.014,edge+.016,r.y);
 float f=pow(1.-max(0.,dot(e,normalize(norm))),2.);
 vec3 col=mix(vec3(.105,.235,.231),vec3(.52,.74,.78),sky);
 col+=vec3(.19,.16,.11)*pow(max(0.,cos(a*22.)),18.)*(1.-sky);
 col=mix(col,vec3(.78,.90,.92),.32*f);
 col=mix(col,vec3(.14,.22,.32)+vec3(.66,.36,.09)*(.8+.13*cos(a*12.)),dusk);
 gl_FragColor=vec4(col,1.);
 }`});
 for(const d of [-1,1]){
  const pane=new T.Mesh(new T.PlaneGeometry(5.49,3.18),glazing);
  pane.position.copy(pos(d*4.29,3.06,2.584));pane.rotation.y=yaw;scene.add(pane);
  block(trim,d*4.29,3.98,2.65,5.63,.07,.09);
  block('#b2a38d',d*4.29,1.46,2.75,5.63,.13,.42);
  for(let i=0;i<8;i++)block(i%2?'#96745a':'#b18b68',d*7.46,3.08,-3.1+i*.79,.08,3.53,.74);
  for(let i=0;i<6;i++)block(i%2?'#a18c72':'#b19d7f',d*5.4,1.53+i*.56,-3.72,3.78,.53,.2);
  block('#3c4c4f',d*7.59,3.11,-3.44,.14,3.69,.14);
  for(let i=0;i<4;i++)block('!#ffdf91',d*(1.12+i*1.91),4.758,3.96,.21,.045,.21);
 }
 if(!heritage){
  for(let j=-2;j<=2;j++){
   const p=pos(j*2.13,5.91,-1.86);
   box('#274055',p.x,p.y,p.z,2.02,.105,2.73,yaw,-.24);
   for(let k=-2;k<=2;k++)block('#89a0ad',j*2.13,5.97+k*.124,-1.86+k*.506,2.015,.032,.031);
   for(const d of [-1,1])block('#6b7376',j*2.13+d*.83,5.72,-1.02,.087,.73,.08);
  }
  for(let j=0;j<2;j++){
   const x=6.4-j*2;
   block('#b2b5ad',x,5.98,1.42,1.67,1.08,1.47);
   for(let i=0;i<7;i++)block('#596667',x,5.62+i*.117,2.166,1.44,.065,.052);
   const p=pos(x,6.55,1.42);cyl('#3d494d',p.x,p.y,p.z,1.07,.08,1.07);
  }
 }
 // A graded parking apron and an open connection to the sidewalk.
 block('#525a5b',-17,.12,1.82,14.9,.34,17.45);
 for(let i=0;i<=5;i++)block('#faf4cd',-23.5+i*2.58,.298,-3.74,.085,.016,5.1);

 for(const x of [-23.74,-10.25])block(stone,x,.405,1.31,.22,.25,15.87);
 for(let j=0;j<7;j++)block('#e0e3df',-16.9,.304,3.1+j*.49,2.86,.02,.25);
 block('#cbc0a4',-12.8,.287,9.55,8.11,.1,1.73);
 for(let j=0;j<6;j++)block('#f0f0dc',-22.34+2.58*j,.303,-1.14,.54,.022,.1);
 for(const x of [-22.28,-14.54]){
  const paint=x< -17?'#dce1df':'#486884';
  block('#242e37',x,.62,-3.66,1.81,.33,4.31);
  block(paint,x,.925,-3.66,1.87,.54,4.33);
  block('#304454',x,1.37,-3.91,1.66,.47,2.44);
  block(paint,x,1.641,-3.94,1.68,.114,2.27);
  for(const d of [-1,1]){
   block(paint,x+d*.849,1.366,-3.94,.046,.481,.126);
   block('!#ffe8bf',x+d*.62,1.02,-1.477,.51,.128,.046);
   for(const a of [-1,1]){
    const w=pos(x+d*.91,.675,-3.66+a*1.39),axis=v(1,0,0).applyAxisAngle(up,yaw);
    line('#242a2d',w.clone().addScaledVector(axis,-.113).toArray(),w.clone().addScaledVector(axis,.113).toArray(),.716,.716,'bar');
    line('#a0a8aa',w.clone().addScaledVector(axis,-.123).toArray(),w.clone().addScaledVector(axis,.123).toArray(),.404,.404,'bar');
   }
  }
 }
 for(const d of [-1,1]){
  const x=-17+d*5.84;
  block(trim,x,2.08,-6.34,.13,3.58,.13);
  block(trim,x,3.89,-5.82,.29,.14,1.2);
  block('!#ffe6b7',x,3.81,-5.56,.26,.07,.56);
 }
 if(night){
  for(const [x,y,z,power] of [[0,4.47,4.32,32],[-17,4.8,0,72],[7,3.17,6.9,17]]){
   const lamp=new T.PointLight(0xffcb82,power,13,2);
   lamp.position.copy(pos(x,y,z));scene.add(lamp);
  }
 }

 shops25(id,road,pos,block);
 const center=pos(-4.4,2.4,3);
 metric.approach=[name+' · 진입부 예시',center.x,center.y,center.z,40,.39+yaw,.409];
 const i=Math.max(6,Math.min(samples.length-7,samples.reduce((k,p,j)=>Math.abs(base(p.x,p.z)-p.y)>Math.abs(base(samples[k].x,samples[k].z)-samples[k].y)?j:k,index)));
 const point=samples[i];
 metric.road=[name+' · 경사 구간',point.x,point.y+2,point.z,92,Math.atan2(point.side.z,-point.side.x)+.25,.47];
 $('#access22').hidden=false;
 const peakGrade=Math.max(...samples.slice(1).map((q,j)=>Math.abs(q.y-samples[j].y)*100/(length/(samples.length-1))));
 canvas.dataset.approach=JSON.stringify([name,Math.round(length),wall,Number(peakGrade.toFixed(2)),land.lots.length]);
}
$('#access22').onclick=()=>{
 if(!metric?.approach)return;
 const stage=metric.view===metric.approach?1:metric.view===metric.road?2:0;
 metric.view=[metric.approach,metric.road,highlights18[activeId]][stage];
 setPlay(false);metric.focus=true;angle=pitch=0;zoom=1;dirty=true;
 resetReliefLabel();$('#access22').textContent=['도로 보기','명소 보기','진입부'][stage];
 $('#featureName').hidden=false;$('#featureName').textContent=metric.view[0];
 $('#feature').textContent='산책 경로';$('#rest20').textContent='쉼터 보기';
};

function terrain21(id){
 if(!heights[id])return null;
 const [lon,lat,str]=heights[id],grid=Uint8Array.from(atob(str),s=>s.charCodeAt(0));
 const smooth=(d,a,b)=>T.MathUtils.smoothstep(d,a,b);
 function sample(x,z){
  const u=T.MathUtils.clamp(x/30+48,0,95.9999),w=T.MathUtils.clamp(z/30+48,0,95.9999);
  const i=Math.floor(u),j=Math.floor(w),k=j*97+i,t=u-i,r=w-j;
  return (grid[k]*(1-t)+grid[k+1]*t)*(1-r)+(grid[k+97]*(1-t)+grid[k+98]*t)*r;
 }
 const ref=id==='yeoul'?32:sample(0,0),pads=[];
 function raw(x,z){
  let h=sample(x,z)-ref;
  const r=Math.hypot(x,z);
  // Keep water bodies level and grade the banks into the sampled hills.
  if(id==='lake')return Math.max(0,h)*smooth(Math.hypot(x/510,z/342),1,1.36);
  if(id==='wetland'||id==='botong')return Math.max(0,h)*smooth(r,id==='wetland'?535:660,id==='wetland'?690:815);
  if(id==='fossil')return Math.max(0,h)*smooth(Math.abs(x),25,145);
  if(id==='pinebeach')return Math.max(0,h)*smooth(-x,32,130);
  if(id==='yeoul'){
   const river=24*Math.sin(T.MathUtils.clamp(z,-168,168)*.13/7);
   h*=smooth(Math.abs(x-river),28,112);
   h*=.26+.74*smooth(-x,80,220)+.74*smooth(x,390,630);
   // Grade only the garden and play terrace, preserving the river bank and ridge.
   h*=smooth(Math.max(130-x,x-322,-140-z,z-118),0,23);
   const peak=Math.hypot(x+322,z+260);
   return T.MathUtils.lerp(sample(-322,-260)-ref,h,smooth(peak,10,28));
  }
  if(id==='royal')return h*smooth(Math.hypot(x,z),202,324);
  if(id==='garden'||id==='central')return h*smooth(r,80,205);
  return h;
 }
 function ground(x,z){
  const base=raw(x,z);
  for(const [u,w,y] of pads){
   if(Math.abs(x-u)>11||Math.abs(z-w)>11)continue;
   return T.MathUtils.lerp(y,base,smooth(Math.hypot(x-u,z-w),5,11));
  }
  return base;
 }
 return {ground,ref,lon,lat,sample,lots:[],pad(x,z){pads.push([x,z,raw(x,z)]);}};
}
// Match the walking surface and the camera to the triangles actually drawn.
function trail21(points,width,h){
 const path=[],indices=[],right=v(),along=v();
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],n=Math.max(1,Math.ceil(a.distanceTo(b)/1.6));
  for(let j=0;j<n;j++)path.push(a.clone().lerp(b,j/n));
 }
 const position=[];
 for(let i=0;i<=path.length;i++){
  const p=path[i%path.length],prev=path[(i+path.length-1)%path.length],next=path[(i+1)%path.length];
  along.subVectors(next,prev).normalize();right.set(-along.z,0,along.x);
  for(let j=-2;j<=2;j++){
   const x=p.x+right.x*j*width*.25,z=p.z+right.z*j*width*.25;
   position.push(x,land.ground(x,z)+h,z);
   if(i&&j>-2){
    const a=position.length/3-1;
    indices.push(a,a-1,a-5,a-5,a-1,a-6);
   }
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(position,3));geo.setIndex(indices);geo.computeVertexNormals();
 scene.add(new T.Mesh(geo,new T.MeshStandardMaterial({color:'#ddcaa3',side:T.DoubleSide})));
}

// Yeoul has its own planned exhibition hall, distinct from the Woorikkot garden.
// OSM way 816758485 anchors the garden. Other placements are illustrative.
// https://botanicgarden.hscity.go.kr/landmark/landmark1_1.jsp?board=lmark1
const stops28={
 park:['여울공원 · 시설 배치 재구성',219,2,7,250,.10,.85],
 glass:['여울공원 전시온실 · 계획 모형',184,7,78,112,.36,.38],
 inside:['전시온실 · 열대관과 스카이워크 예시',158,5.4,72,14,1.06,.094],
 artist:['국제작가정원 · 물길과 돌길',249,1,-45,185,-.24,.96],
 water:['국제작가정원 · 연못',245,1,-8,48,.38,.35],
 play:['어린이놀이터 · 재구성',278,1.55,72,34,.26,.39]
};
function visit28(key){
 if(activeId!=='yeoul'||!metric||!stops28[key])return;
 setPlay(false);setSpin(false);resetReliefLabel();
 metric.focus=true;metric.view=stops28[key];angle=pitch=0;zoom=1;dirty=true;
 $('#featureName').hidden=false;$('#featureName').textContent=metric.view[0];
 $('#feature').textContent='산책 경로';$('#rest20').textContent='쉼터 보기';
 for(const b of document.querySelectorAll('#yeoul28 button'))b.setAttribute('aria-pressed',String(b.dataset.stop===key));
}
function yeoul28(){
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
 textSign('여울공원 전시온실',184,4.65,107.04,17,1.25,'#345856',cream);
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
 path(stone,[249,36],[249,108],4);path(stone,[249,108],[185,108],4);path(stone,[249,72],[279,72],4);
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
 for(let i=0;i<18;i++)flowers(140+5*i,110,2);
}

function buildLand21(id){
 const road=corridor22(id);
 let {ground,ref}=land;
 // Fine walking surface in the centre; wider cells towards the horizon.
 const axis=[];
 for(let x=-1440;x<1440;x+=x< -600||x>=600?10:6)axis.push(x);
 axis.push(1440);
 const n=axis.length,g=new T.PlaneGeometry(1,1,n-1,n-1),p=g.attributes.position;
 const colors=new Float32Array(p.count*3),c=new T.Color(),light=new T.Color(id==='fossil'?'#b6a474':'#98b966'),dark=new T.Color('#345e43');
 const coast=id==='pinebeach';
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const x=axis[i],z=axis[j],k=j*n+i,h=ground(x,z);
  const cut=coast&&x> -25?-4:id==='fossil'?-.16:0;
  p.setXYZ(k,x,h+cut,z);
  const slope=Math.hypot(ground(x+5,z)-h,ground(x,z+5)-h)/5;
  const density=T.MathUtils.clamp(.012*Math.max(0,h)+slope*.94+(id==='dangseong'?.24:0)+.057*Math.cos(.14*x)*Math.sin(.15*z),0,.96);
  c.copy(light).lerp(dark,density).multiplyScalar(.96+.046*Math.sin(x*.13+z*.33)+.046*Math.cos(z*.16-x*.04));
  c.toArray(colors,3*k);
 }
 g.setAttribute('color',new T.BufferAttribute(colors,3));g.computeVertexNormals();
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:1}));
 foliage24(mesh.material,"soil",0);scene.add(mesh);
 if(['yeoul','central','garden','royal','dangseong'].includes(id)){
  const cell=t=>t< -600?(t+1440)/10:t<600?84+(t+600)/6:284+(t-600)/10;
  ground=land.ground=(x,z)=>{
   const u=T.MathUtils.clamp(cell(x),0,n-1.00001),w=T.MathUtils.clamp(cell(z),0,n-1.00001);
   const i=Math.floor(u),j=Math.floor(w),k=i+j*n,a=u-i,b=w-j;
   return a+b<1?p.getY(k)*(1-a-b)+p.getY(k+1)*a+p.getY(k+n)*b:
    p.getY(k+1+n)*(a+b-1)+p.getY(k+1)*(1-b)+p.getY(k+n)*(1-a);
  };
 }
 if(id==='yeoul'){
  pavilion18(-322,-260,.44);
  box('#948776',-322,-.49,-260,10.35,1.5,8.17);
  for(let j=0;j<4;j++)box('#c3baa5',-322,.171-.082*j,-255.72+j*.34,3.6,.66-.145*j,.36);
  for(let i=trees.length-1;i>=0;i--){
   const [x,,z,h]=trees[i];
   if(x>0&&x<180&&Math.abs(z-.70*x)<.23*x+9&&h>3)trees.splice(i,1);
  }
  // Additional forest on the ridge across Osancheon.
  let s=34237;
  const next=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<3900;i++){
   const x=-75-next()*675,z=-640+next()*1110;
   if(ground(x,z)<12||Math.hypot(x+322,z+260)<14)continue;
   trees.push([x,-.85,z,8+next()*9,false]);
  }
 }
 planting22(id,road);
 if(id==='yeoul'){
  for(let j=trees.length-1;j>=0;j--){
   const [x,,z]=trees[j];if(x>126&&x<325&&z>-142&&z<120)trees.splice(j,1);
  }
 }
 for(const t of trees)t[1]+=ground(t[0],t[2]);
 for(const lot of land.lots){
  const {x,z,w,d}=lot;
  const back=ground(x,z-d/2),front=ground(x,z+d/2+3.6);
  lot.y=Math.max(ground(x,z),front+.6);
  rigid22=lot;
  box('#797f82',x,lot.roof+.29,z,w+.8,.62,d+.84);
  box('#b5b7ae',x-2,lot.roof+1.95,z-1,7.6,3.47,6.8);
  for(let j=0;j<3;j++){
   box('#9aa6a8',x+5.3,lot.roof+1.22,z-4+j*3.25,2.7,1.31,2.38);
   cyl('#414f55',x+5.3,lot.roof+1.95,z-4+j*3.25,1.59,.17,1.59);
  }
  for(const a of [-1,1]){
   box('#a39f91',x+a*(w*.5-.77),lot.roof*.5,z+d*.5+.19,1.24,lot.roof,.5);
   for(let j=4;j<lot.roof-1;j+=5)box('#567084',x+a*(w*.5+.066),j,z,.15,1.71,d*.54);
  }
  for(let j=-5;j<=5;j++){
   const u=x+j*w/11;
   const bottom=Math.min(ground(u,z-d/2),ground(u,z+d/2),back,front)-lot.y-1;
   box('#918e83',u,bottom/2,z,w/11+.05,-bottom,d+.39);
  }
  const rise=lot.y-front,count=Math.max(3,Math.ceil(rise/.175));
  for(let j=0;j<count;j++)box('#c4c5ba',x,-rise+(count-j)*rise/count/2,z+d/2+.2+j*3.4/count,4.8,(count-j)*rise/count,3.4/count+.02);
  box('#214355',x,1.53,z+d/2+.12,4.6,3.06,.28);
  box('#b4c7c7',x,3.24,z+d/2+1.16,6.4,.32,2.8);
  rigid22=null;
 }
 // Fit the long axis of paths and stone walls to both endpoint heights.
 for(const {items,type} of groups.values())for(const [m] of items){
  const a=m.elements,x=a[12],z=a[14],len=Math.hypot(a[8],a[10]);
  if(id==='yeoul'&&type==='disc'&&x>0&&x<180&&Math.abs(z-.70*x)<.23*x+9&&a[13]<.13){a[13]-=10;continue;}
  if(m.userBase){a[13]+=m.userBase.y;continue;}
  const gradable=type==='box'&&len>1.2&&Math.abs(a[9])<.001&&Math.abs(a[5])<5;
  if(gradable){
   const lo=ground(x-a[8]/2,z-a[10]/2),hi=ground(x+a[8]/2,z+a[10]/2);
   a[9]=hi-lo;a[13]+=(hi+lo)/2;
  }else a[13]+=ground(x,z);
 }
 access22(id,road);woodfloor23(id,road);
 if(id==='yeoul')yeoul28();
 const route=metric.route,alt=[];
 for(let i=0;i<=240;i++){const p=route.getPoint(i/240);alt.push(ground(p.x,p.z)+ref);}
 canvas.dataset.relief=JSON.stringify([Math.round(ref),Math.round(Math.min(...alt)),Math.round(Math.max(...alt))]);
 $('#terrain21').hidden=false;
 $('#terrain21').title='Mapzen · SRTM 약 30m 간격 / 주변 지형 및 산책로 보정';
 $('#terrain21').textContent=id==='yeoul'?'반석산 보기':'지형 보기';
 $('#grade21').hidden=false;
 $('#grade21').textContent='지형 추정 · '+Math.round(ref)+' m 기준';
 metric.terrain=id==='yeoul'?['오산천 · 반석산',-133,30,-107,658,.98,.39]:['주변 지형',0,10,0,id==='fossil'||coast?1560:Math.min(1610,metric.span*1.38),.61,.58];
}
$('#terrain21').onclick=()=>{
 if(!metric?.terrain)return;resetReliefLabel();
 const enter=metric.view!==metric.terrain;
 setPlay(false);angle=pitch=0;zoom=1;dirty=true;
 metric.view=enter?metric.terrain:highlights18[activeId];metric.focus=true;
 $('#featureName').hidden=false;$('#featureName').textContent=metric.view[0];
 $('#feature').textContent='산책 경로';$('#rest20').textContent='쉼터 보기';
 $('#terrain21').textContent=enter?'명소 보기':activeId==='yeoul'?'반석산 보기':'지형 보기';
};

function parkDetails(id,route,h){
 if(!wooded.has(id)||id==="fossil")return;
 const dest=scene,batches=new Map(),counts={bench:0,lamp:0,rock:0,flower:0};
 const addModel=(k,x,y,z,a,s=1,n=3)=>{
  const key=k+'-'+n;
  if(!batches.has(key))batches.set(key,{k,n,poses:[]});
  const o=new T.Object3D();o.position.set(x,y,z);o.rotation.y=a;o.scale.setScalar(s);o.updateMatrix();
  batches.get(key).poses.push(o.matrix);
  counts[k===13?'bench':k===333?'rock':k===80?'flower':'lamp']++;
 };
 const reserves=[],lamps=[];
 if(night){
  const glowLamp=new T.PointLight(0xffcd87,19,8,2);
  dest.add(glowLamp);
  anim.push(()=>{
   let near=Infinity;
   for(const bulb of lamps){
    const d=cam.position.distanceToSquared(bulb);
    if(d<near){near=d;glowLamp.position.copy(bulb);}
   }
  });
 }
 function nook(x,z,a,y){
  const c=Math.cos(a),s=Math.sin(a);
  const place=(k,u,w,scale,n,turn=0,lift=0)=>addModel(k,x+u*c+w*s,y+lift,z-u*s+w*c,a+turn,scale,n);
  box('#846c52',x,y-.17,z,7.5,.31,3.8,a);
  for(let j=-9;j<=9;j++)box('#c8aa80',x+j*.39*c,y-.025,z-j*.39*s,.38,.05,3.74,a);
  place(13,0,-.42,1,4);
  place(210,2.82,-.87,1,3,Math.PI);
  for(const d of [-1,1]){
   const u=d*2.28;
   box('#81543e',x+u*c+.44*s,y+.19,z-u*s+.44*c,1.95,.38,.9,a);
   box('#473a32',x+u*c+.44*s,y+.392,z-u*s+.44*c,1.87,.04,.82,a);
   for(let j=-3;j<=3;j++)for(let r=0;r<2;r++)place(80,u+j*.244,.25+r*.36,1.13+.17*Math.sin(j*7+r),d>0?3:8,j*2.4+r,.41);
   for(let j=0;j<3;j++)place(333,d*(1.57+j*.64),-2.12,.24+j*.058,3,j*1.7,-.39);
  }
  if(night){
   lamps.push(v(x+1.43*c-.87*s,y+2.99,z-1.43*s-.87*c));
   const glow=new T.Mesh(new T.PlaneGeometry(6,5),new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:'varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 p;void main(){gl_FragColor=vec4(1.,.65,.24,.44*pow(max(0.,1.-length(p)*2.),2.));}'
   }));
   glow.rotation.x=-Math.PI/2;glow.position.set(x+1.43*c,y+.016,z-1.43*s);dest.add(glow);
  }
  land?.pad(x,z);reserves.push([x,z]);
  if(!metric.rest)metric.rest=['산책로 쉼터',x,y+1.18,z,8.7,a+.23,.22];
 }
 if(id==='pinebeach'){
  for(let j=-6;j<=6;j++)nook(-21,j*120,Math.PI/2,.22);
 }else if(id==='wetland'){
  // Keep the raised deck and its guard rails intact. Place seating on dry ground.
  for(let j=0;j<8;j++){
   const p=route.getPoint(j/8).multiplyScalar(1.24);
   const a=Math.atan2(-p.x,-p.z);
   nook(p.x,p.z,a,.23);
   box('#cbb893',p.x+Math.sin(a)*3.1,.13,p.z+Math.cos(a)*3.1,2.55,.17,2.9,a);
  }
 }else{
  const total=Math.ceil(route.getLength()/130);
  for(let j=0;j<total;j++){
   const t=(j+.05)/total,p=route.getPoint(t),q=route.getPoint(t+.0003);
   const out=v(p.z-q.z,0,q.x-p.x).normalize();
   if(id!=='lake'&&out.dot(p)<0)out.negate();
   p.addScaledVector(out,3.56);
   nook(p.x,p.z,Math.atan2(-out.x,-out.z),h+.015);
  }
 }
 if(id!=='wetland'&&id!=='pinebeach'){
  const length=route.getLength();
  for(let i=19;i<length;i+=37){
   const p=route.getPoint(i/length),q=route.getPoint((i+1)/length);
   const normal=v(p.z-q.z,0,q.x-p.x).normalize();
   if(id!=='lake'&&normal.dot(p)<0)normal.negate();
   const lamp=p.clone().addScaledVector(normal,2.46);
   if(reserves.some(([u,w])=>(lamp.x-u)**2+(lamp.z-w)**2<48))continue;
   const a=Math.atan2(-normal.x,-normal.z);
   addModel(210,lamp.x,.06,lamp.z,a-Math.PI/2);
   const b=lamp.clone().addScaledVector(q.clone().sub(p).normalize(),2.1);
   addModel(13,b.x,.06,b.z,a,1,4);
   land?.pad(b.x,b.z);reserves.push([b.x,b.z]);
  }
 }
 for(let i=trees.length-1;i>=0;i--){
  const [x,,z]=trees[i];
  if(reserves.some(([u,w])=>(x-u)**2+(z-w)**2<26))trees.splice(i,1);
 }
 if(id==='central')for(let j=0;j<24;j++){
  const a=j*Math.PI/12;
  addModel(13,32*Math.sin(a),.3,32*Math.cos(a),a+Math.PI,1,4);
  if(j%2===0)addModel(211,34*Math.sin(a+.12),.3,34*Math.cos(a+.12),a+.12);
 }
 if(id==='yeoul')for(let j=-38;j<=38;j++)if(Math.abs(j)>1){
  const z=j*3,x=24*Math.sin(z*.13/7);
  for(const side of [-1,1]){
   addModel(333,x+side*9.64,.08,z,j*.7,.23+.08*Math.sin(j*4));
   if(j%6===0)addModel(210,x+side*17,.08,z,side>0?Math.PI:0);
  }
 }
 if(id==='garden')for(const side of [-1,1])for(let j=0;j<48;j++){
  const z=14+j*.41;
  for(let r=0;r<3;r++)addModel(80,side*(4.12+r*.25),.1,z,j*2.4,1.44,side>0?8:3);
  if(j%16===0)addModel(210,side*5.1,.1,z,side>0?Math.PI:0);
 }
 const batch=(geometry,material,poses)=>{
  const m=new T.InstancedMesh(geometry,material,poses.length);
  poses.forEach((matrix,i)=>m.setMatrixAt(i,matrix));m.userData.hall=true;dest.add(m);
 };
 Promise.all([studioImport??=import('../sculta/sculpt.js'),import('../sculta/models.js')]).then(([{sculpt},{design}])=>{
  if(dest!==scene)return;
  for(const {k,n,poses} of batches.values()){
   if(land)for(const m of poses)m.elements[13]+=land.ground(m.elements[12],m.elements[14]);
   if(k===13){
    const parts=new Map();
    design({k,n,hd:true},(color,x,y,z,w,h,d)=>{
     if(!parts.has(color))parts.set(color,[]);
     const local=new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z);
     for(const pose of poses)parts.get(color).push(pose.clone().multiply(local));
    });
    for(const [color,matrices] of parts)batch(new T.BoxGeometry(),new T.MeshStandardMaterial({color:'#'+color}),matrices);
   }else{
    const model=sculpt({k,n,hd:false,color:k===80&&n===8?'노랑':undefined});model.updateMatrixWorld();
    const base=new T.Box3().setFromObject(model).min.y;
    model.traverse(o=>{
     if(!o.isMesh)return;
     const local=new T.Matrix4().makeTranslation(0,-base,0).multiply(o.matrixWorld);
     if(k>=210&&k<=211&&o.material.color.getHexString()==='ffdf9e'){
      o.material.emissive.setHex(0xffce78);o.material.emissiveIntensity=night?2.4:.22;
     }
     batch(o.geometry,o.material,poses.map(p=>p.clone().multiply(local)));
    });
   }
  }
  canvas.dataset.park=JSON.stringify(counts);$('#rest20').hidden=false;dirty=true;
 }).catch(e=>console.error('Park detail',e));
}

function metricScene(id){
 land=terrain21(id);
 const [label,value,type,url]=metrics[id],area=['water','marsh','park'].includes(type);
 const loop=area||type==='loop',wet=type==='marsh',park=type==='park',cable=type==='cable',road=type==='road',field=type==='field',beach=type==='beach',pier=type==='pier';
 const pts=[],pine=(x,z,h)=>{
  if(wooded.has(id)){
   if(id==="yeoul"&&Math.abs(z)<170&&Math.abs(x-24*Math.sin(z*.13/7))<17)return;
   trees.push([x,0,z,h,false]);disk('#546f41',x,.08,z,h*.71,.04,h*.49);return;
  }
  cyl('#775540',x,h*.25,z,h*.057,h*.5,h*.057);
  const c=colors(['#315f48','#547940','#69884a','#477966']);
  add('cone',c,x,h*.65,z,h*.72,h*.83,h*.72);
  add('cone',c,x,h*.86,z,h*.52,h*.63,h*.52);
  disk('#577442',x,.021,z,h*.77,.036,h*.68);
 };
 const strip=(c,a,b,w,y,h)=>box(c,(a.x+b.x)/2,y,(a.z+b.z)/2,w,h,Math.hypot(b.x-a.x,b.z-a.z)+.04,Math.atan2(b.x-a.x,b.z-a.z));
 let span=value,measured=value;
 if(loop){
  if(id==='lake'){
   // Simplified OSM rings from dongtan-lake.js, corrected uniformly for the stated water area.
   const net=Math.abs(T.ShapeUtils.area(shore.map(([x,z])=>new T.Vector2(x,z))))-islands.reduce((a,b)=>a+Math.abs(T.ShapeUtils.area(b.map(([x,z])=>new T.Vector2(x,z)))),0);
   const k=Math.sqrt(value/net),ring=points=>points.map(([x,z])=>new T.Vector2((x-397)*k,(3431-z)*k));
   const outline=new T.Shape(ring(shore));
   for(const island of islands)outline.holes.push(new T.Path(ring(island)));
   measured=net*k*k;span=910;
   movingWater(new T.ShapeGeometry(outline),.07);
   if(!land)box('#607c55',0,-.56,0,4800,1,4800);
   const bank=ring(shore).map(p=>v(p.x,0,-p.y));
   bank.forEach((a,i)=>strip('#c3b89d',a,bank[(i+1)%bank.length],1.83,.1,.16));
   // Six-metre outward buffer of the projected shoreline, resampled along arc length.
   const path=[[30.44,152.86],[36.02,151.82],[39.78,147.76],[42.82,143.12],[47.83,140.43],[52.84,137.74],[58.22,136.12],[63.83,135.16],[69.43,134.2],[75.04,133.24],[80.65,132.28],[86.26,131.33],[91.84,131.37],[97.39,132.6],[102.94,133.83],[108.5,135.07],[114.08,135.18],[119.58,133.72],[125.08,132.26],[130.58,130.81],[136.08,129.35],[141.57,127.89],[147.07,126.43],[152.57,124.97],[158.07,123.51],[163.57,122.05],[169.06,120.59],[174.56,119.13],[180.06,117.67],[185.56,116.21],[191.06,114.76],[196.55,113.3],[202.05,111.84],[207.55,110.38],[213.05,108.92],[218.55,107.46],[224.05,106.0],[229.54,104.54],[235.04,103.08],[240.54,101.62],[246.04,100.17],[251.54,98.71],[257.03,97.25],[262.53,95.79],[268.03,94.33],[273.53,92.87],[279.03,91.41],[284.52,89.95],[290.02,88.49],[295.47,86.88],[300.81,84.92],[306.15,82.96],[311.49,81.0],[316.47,78.25],[321.41,75.44],[326.36,72.62],[331.3,69.81],[335.43,66.01],[338.93,61.52],[342.56,57.16],[346.82,53.39],[351.08,49.62],[355.34,45.85],[360.36,43.35],[365.71,41.42],[371.05,39.48],[376.52,38.05],[382.17,37.36],[387.82,36.68],[393.46,35.99],[398.98,34.63],[404.48,33.16],[409.97,31.69],[414.07,28.06],[414.96,22.45],[415.68,16.81],[416.39,11.16],[418.81,6.05],[421.41,0.99],[424.01,-4.07],[426.48,-9.19],[427.55,-14.77],[428.59,-20.36],[429.64,-25.96],[428.41,-31.35],[425.65,-36.32],[422.88,-41.29],[420.12,-46.26],[416.73,-50.73],[411.21,-51.5],[405.52,-51.23],[399.84,-50.96],[394.16,-50.69],[388.48,-50.42],[382.79,-50.15],[377.11,-49.88],[371.43,-49.62],[365.75,-49.35],[360.07,-49.08],[354.38,-48.81],[348.73,-48.24],[343.09,-47.5],[337.45,-46.76],[331.84,-46.3],[326.48,-48.21],[321.12,-50.12],[315.77,-52.03],[310.41,-53.94],[305.05,-55.86],[299.64,-57.58],[294.12,-58.96],[288.6,-60.34],[283.08,-61.72],[277.56,-63.1],[272.05,-64.48],[266.53,-65.86],[261.01,-67.24],[255.49,-68.62],[249.86,-69.38],[244.2,-69.91],[238.54,-70.44],[232.87,-70.97],[227.25,-70.49],[221.67,-69.39],[216.09,-68.29],[210.67,-69.48],[205.3,-71.36],[200.49,-74.37],[195.76,-77.52],[191.02,-80.67],[186.08,-83.42],[180.41,-83.41],[174.72,-83.23],[169.04,-83.05],[163.35,-82.87],[157.67,-82.69],[151.98,-82.51],[146.29,-82.32],[140.61,-82.14],[134.92,-81.96],[129.24,-81.78],[123.55,-81.6],[117.87,-81.42],[112.18,-81.24],[106.5,-81.18],[100.84,-81.73],[95.18,-82.28],[89.51,-82.83],[83.85,-83.38],[78.19,-83.93],[72.53,-84.48],[66.87,-85.03],[61.2,-85.58],[55.54,-86.13],[49.89,-85.74],[44.24,-85.07],[38.59,-84.41],[32.94,-83.74],[27.29,-83.08],[21.64,-82.42],[16.02,-81.57],[10.5,-80.19],[4.98,-78.81],[-0.53,-77.42],[-6.05,-76.04],[-11.57,-74.65],[-17.1,-73.34],[-22.72,-72.46],[-28.34,-71.58],[-33.96,-70.7],[-39.58,-69.84],[-45.02,-71.49],[-50.46,-73.15],[-55.35,-75.99],[-60.09,-79.13],[-64.84,-82.26],[-69.58,-85.4],[-74.33,-88.54],[-79.07,-91.67],[-83.82,-94.81],[-88.57,-97.95],[-93.31,-101.08],[-98.03,-104.25],[-102.07,-108.26],[-106.11,-112.26],[-109.77,-116.52],[-111.8,-121.83],[-113.86,-127.13],[-117.19,-131.74],[-120.6,-136.29],[-124.25,-140.62],[-128.62,-144.27],[-132.99,-147.91],[-134.92,-153.17],[-136.57,-158.61],[-138.22,-164.06],[-139.07,-169.61],[-138.97,-175.3],[-137.77,-180.8],[-136.01,-186.21],[-134.86,-191.74],[-134.6,-197.42],[-134.34,-203.11],[-134.08,-208.79],[-134.67,-214.4],[-135.99,-219.94],[-137.31,-225.47],[-139.47,-230.63],[-144.35,-233.5],[-149.4,-236.13],[-154.87,-235.9],[-159.37,-232.44],[-163.51,-228.59],[-164.37,-223.04],[-164.57,-217.35],[-164.77,-211.67],[-166.5,-206.25],[-168.24,-200.83],[-171.34,-196.87],[-176.86,-195.48],[-182.37,-194.09],[-187.95,-193.03],[-193.6,-192.34],[-199.24,-191.65],[-204.89,-190.97],[-210.07,-188.72],[-215.05,-185.98],[-220.04,-183.25],[-225.03,-180.51],[-230.02,-177.77],[-235.0,-175.04],[-239.99,-172.3],[-244.98,-169.57],[-249.97,-166.83],[-254.95,-164.1],[-259.94,-161.36],[-264.93,-158.63],[-269.92,-155.89],[-274.73,-152.89],[-279.04,-149.19],[-283.36,-145.48],[-287.68,-141.78],[-292.0,-138.08],[-296.31,-134.37],[-300.63,-130.67],[-304.95,-126.96],[-309.26,-123.26],[-313.58,-119.56],[-317.9,-115.85],[-322.22,-112.15],[-326.52,-108.42],[-330.11,-104.01],[-333.68,-99.59],[-337.25,-95.16],[-340.82,-90.73],[-344.31,-86.24],[-347.27,-81.39],[-350.23,-76.53],[-353.2,-71.68],[-356.15,-66.81],[-357.84,-61.39],[-359.39,-55.92],[-360.94,-50.45],[-362.5,-44.97],[-364.05,-39.5],[-365.6,-34.03],[-367.16,-28.56],[-368.71,-23.08],[-370.26,-17.61],[-371.82,-12.14],[-373.37,-6.67],[-374.92,-1.2],[-376.48,4.28],[-378.03,9.75],[-379.58,15.22],[-381.14,20.69],[-382.69,26.17],[-384.25,31.64],[-385.8,37.11],[-387.35,42.58],[-388.91,48.05],[-390.46,53.53],[-392.01,59.0],[-393.57,64.47],[-395.12,69.94],[-396.67,75.42],[-398.23,80.89],[-399.78,86.36],[-401.33,91.83],[-402.89,97.3],[-404.44,102.78],[-405.99,108.25],[-407.55,113.72],[-409.1,119.19],[-410.65,124.66],[-412.21,130.14],[-413.76,135.61],[-415.31,141.08],[-416.04,146.68],[-416.08,152.37],[-416.12,158.06],[-416.16,163.75],[-416.2,169.44],[-416.24,175.12],[-416.28,180.81],[-416.32,186.5],[-417.68,191.99],[-419.32,197.44],[-420.96,202.88],[-423.1,208.12],[-425.84,213.1],[-427.91,218.34],[-428.77,223.96],[-429.62,229.59],[-427.87,234.78],[-422.63,236.6],[-416.97,237.12],[-411.3,237.64],[-405.81,236.84],[-401.7,232.92],[-397.67,228.91],[-393.63,224.9],[-389.6,220.88],[-385.33,217.41],[-379.67,216.98],[-375.17,213.64],[-371.18,209.59],[-367.19,205.53],[-362.63,202.29],[-357.48,199.86],[-352.17,198.1],[-346.49,197.78],[-340.81,197.47],[-335.13,197.15],[-329.45,196.84],[-323.88,197.14],[-318.66,199.39],[-313.43,201.64],[-308.21,203.89],[-302.99,206.14],[-297.76,208.39],[-293.02,211.49],[-288.43,214.85],[-283.84,218.21],[-278.62,220.0],[-273.16,218.42],[-267.73,216.75],[-262.29,215.08],[-256.85,213.41],[-251.41,211.74],[-245.98,210.07],[-240.54,208.4],[-235.1,206.73],[-229.66,205.06],[-224.37,203.0],[-219.15,200.73],[-213.93,198.46],[-208.72,196.2],[-203.5,193.93],[-198.28,191.66],[-193.07,189.39],[-187.85,187.12],[-182.52,185.18],[-177.07,183.55],[-171.62,181.91],[-166.17,180.28],[-160.72,178.65],[-155.27,177.02],[-149.82,175.39],[-144.24,174.43],[-138.58,173.88],[-132.91,173.33],[-127.25,172.78],[-121.59,172.23],[-115.93,171.68],[-110.27,171.13],[-104.61,170.58],[-98.94,170.03],[-93.43,168.67],[-87.94,167.18],[-82.3,166.71],[-76.61,166.56],[-70.93,166.4],[-65.24,166.25],[-59.55,166.1],[-53.87,165.94],[-48.23,165.23],[-42.61,164.35],[-36.99,163.46],[-31.37,162.58],[-25.75,161.7],[-20.13,160.81],[-14.51,159.93],[-8.9,159.05],[-3.28,158.16],[2.34,157.28],[7.96,156.39],[13.58,155.51],[19.2,154.63],[24.82,153.74]];
   path.forEach(([x,z])=>pts.push(v(x,0,z)));pts.push(pts[0].clone());
   for(let i=0;i<400;i++){
    const a=pts[i],b=pts[i+1],out=v(a.z-b.z,0,b.x-a.x).normalize();
    const p=a.clone().addScaledVector(out,-1.78),q=b.clone().addScaledVector(out,-1.78);
    strip('#785342',p,q,.115,1.35,.11);
    box('#415456',p.x,.78,p.z,.155,1.21,.155);
    if(i%3===0){
     const o=a.clone().addScaledVector(out,10+rand()*7);
     tree(o.x,o.z,5+rand()*5);
    }
    if(i%2===0){
     const o=a.clone().addScaledVector(out,4);
     trees.push([o.x,.08,o.z,1.4,false]);
    }
   }
   for(const island of islands){
    const shape=ring(island),center=shape.reduce((s,p)=>s.add(p),new T.Vector2()).multiplyScalar(1/shape.length);
    for(const q of shape)tree((center.x+q.x)*.5,-(center.y+q.y)*.5,6+rand()*4);
   }
   for(let i=-12;i<=12;i++){
    const x=i*33,z=-308-rand()*60,h=45+rand()*81;
    rigid22={x,z,w:25,d:24,roof:h};land.lots.push(rigid22);
    box(i%3?'#c4c3b7':'#a6b6c2',x,h/2,z,25,h,24);
    for(let y=4;y<h;y+=4){
     box('#41637a',x,y,z+12.06,24,2.4,.17);
     for(let u=-2;u<=2;u++)if(rand()<.48)box('!#ffdf9e',x+u*4.66,y,z+12.19,3.55,1.77,.08);
    }
    for(let u=-2;u<=2;u++)box('#e1e0d8',x+u*5,h/2,z+12.35,.59,h,.83);
   }
   rigid22=null;fountain(-35,37,53,24);
  }else{
  const raw=[];
  // Distinct illustrative contours, normalized below to the source metric.
  const [rx,rz,lobes,phase]=({central:[1.1,.93,4,.25],
   wetland:[1.08,1,7,2.8],garden:[.92,1.1,4,1.1],royal:[1.3,.81,2,1.6],
   yeoul:[.71,1.45,3,2.6],dangseong:[1.04,.98,5,1.6],botong:[.82,1.3,4,3.1]})[id];
  for(let i=0;i<192;i++){
   const a=i*Math.PI/96,r=1+.11*Math.sin(lobes*a+phase)+.043*Math.cos(5*a+phase);
   raw.push(new T.Vector2(Math.sin(a)*r*rx,Math.cos(a)*r*rz));
  }
  const perimeter=raw.reduce((s,p,i)=>s+p.distanceTo(raw[(i+1)%raw.length]),0);
  const factor=area?Math.sqrt(value/Math.abs(T.ShapeUtils.area(raw))):value/perimeter;
  raw.forEach(p=>{p.multiplyScalar(factor);if(id==='yeoul')p.x+=222;});
  measured=area?Math.abs(T.ShapeUtils.area(raw)):factor*perimeter;
  span=factor*3;
  const geometry=new T.ShapeGeometry(new T.Shape(raw));
  if(!park){
   geometry.scale(1,-1,1);movingWater(geometry,.07);
  }else if(!land){
  const surface=new T.Mesh(geometry,new T.MeshStandardMaterial({color:park?'#9eb969':wet?'#558d88':'#3187a2',side:T.DoubleSide}));
  surface.rotation.x=Math.PI/2;surface.position.y=.07;scene.add(surface);}
  const radius=park?.78:wet?.83:area?1.027:1;
  for(const q of raw)pts.push(v(q.x*radius,0,q.y*radius));
  pts.push(pts[0].clone());
  if(!land)box('#749353',0,-.55,0,span*7,1,span*7);
  for(let i=0;i<raw.length;i++){
   const q=raw[i],next=raw[(i+1)%raw.length];
   if(!park)strip('#d6c691',v(q.x,0,q.y),v(next.x,0,next.y),2,.082,.035);
   for(let k=0;k<4;k++){
    const t=1.09+rand()*.42;
    pine(q.x*t,q.y*t,4+rand()*11);
   }
   // Frame the promenade at human scale, with clear space around the travel line.
   if(park||id==='botong'){
    const t=radius+(park?.075:.061);
    const x=q.x*t,z=q.y*t,h=5+rand()*6;
    trees.push([x,.08,z,h,false]);
    disk('#526f43',x,.1,z,h*.78,.02,h*.65);
    if(i%3===0&&id!=='royal')for(let j=0;j<4;j++)trees.push([x+rand()*5-2.5,.1,z+rand()*4-2,1+rand()*.56,false]);
   }
   if(wet||park){
    const t=.12+rand()*.51,x=q.x*t,z=q.y*t;
    if(wet){
     disk('#83954e',x,.16,z,21,.3,12);
     for(let j=0;j<9;j++)add('cone','#bca557',x+rand()*10-5,1,z+rand()*5-2,1,2+rand(),1);
    }else if(id==='garden'){
     if(Math.abs(x)>34||z< -18||z>40){
      disk('#52834a',x,.22,z,14,.35,7);
      for(let j=0;j<12;j++)ball(['#c9726a','#ffd57a','#a877ba'][i%3],x+rand()*10-5,.57,z+rand()*4-2,2,.79,1.74);
     }
    }
    else if(id==='royal'){
     if(Math.abs(Math.abs(x)-factor*.31)>55||z< -44||z>104)pine(x,z,7+rand()*9);
    }else if(id==='dangseong'||i%3===0&&Math.hypot(x,z)>47)pine(x,z,5+rand()*9);
   }
   if(id==='dangseong')strip('#978872',pts[i].clone().multiplyScalar(1.07),pts[i+1].clone().multiplyScalar(1.07),3,1.67,3.4);
  }
  if(id==='royal')for(const k of [-1,1]){
   disk('#c1cd81',k*factor*.31,.44,0,105,.8,86);
   ball('#7ba650',k*factor*.31,0,0,36,17,36);
   for(let j=-3;j<=3;j++)box('#bbb9aa',k*factor*.31+j*4,1.7,23,1,2,1);
  }
  if(id==='garden'){
   glasshouse24();
  }
  if(id==='central'||id==='yeoul'){
   if(id==='central')disk('#6fa45a',0,.15,0,146,.3,100);
   if(id==='yeoul')river23();
   else for(let j=0;j<4;j++)disk(j%2?'#57afbf':'#d2c6a1',0,.38+j*.055,0,56-j*5,.07,56-j*5);
  }
  if(id==='yeoul'||id==='central')for(let i=-15;i<=15;i++){
   const x=i*factor*.12,z=-factor*(1.3+rand()*.26),h=35+rand()*96;
   if(id==='yeoul'&&x<165)continue;
   rigid22={x,z,w:22,d:18,roof:h};land.lots.push(rigid22);box('#d2d4cc',x,h/2,z,22,h,18);
   for(let k=3;k<h;k+=5)box('#68818d',x,k,z+9,19,1.6,.32);rigid22=null;
  }
  }
 }else{
  pts.push(v(0,0,value/2),v(0,0,-value/2));
  const size=Math.max(4500,value*4);
  if(field){if(!land)box('#b5a460',0,-.68,0,size,1,size);}
  else{
   movingWater(new T.PlaneGeometry(size,size),-.18);
   if(!beach)seaDetails(value);
  }
  if(beach){
   box('#e5cd9a',0,-.07,0,50,.28,value);
   if(!land)box('#79975a',-325,-.46,0,600,1,value);
  }
  if(road||pier||cable)for(const a of [-1,1]){
   if(pier&&a<0)continue;
   const z=a*(value/2+125);
   disk('#7c9c5f',0,-.47,z,470,1,251);
   for(let i=0;i<55;i++)pine(rand()*210-105,z+rand()*130-65,5+rand()*7);
  }
  if(road||pier){
   for(const a of [-1,1]){
    if(pier&&a<0)continue;
    box('#b4ada0',0,.08,a*(value/2+31),32,.19,62);
    if(road)box('#485460',0,1.29,a*(value/2+60),id==='seawall'?17:9,.1,120);
    else box('#a77b50',0,2.92,a*(value/2+19),6,.15,38);
   }
  }
  if(!field){
   for(let j=0;j<38;j++){
    const x=(beach||j%2?1:-1)*(266+rand()*960),z=(rand()-.5)*(value+1200);
    const r=44+rand()*61,h=17+rand()*36;
    for(let k=-2;k<=2;k++){
     const u=x+k*r*.49,peak=h*(.73+.31*rand()-.13*Math.abs(k));
     ball(k%2?'#537963':'#476e57',u,-6,z,r*1.39,peak*2+12,r*1.52);
     ball('#8a8270',u,-4,z,r*1.46,17,r*1.64);
     for(let j=0;j<6;j++)add('cone','#426547',u+rand()*12-6,peak+1,z+rand()*8-4,5,7,5);
    }
   }
  }
  if(cable){
   for(let j=0;j<=5;j++){
    const z=value/2-j*value/5;
    for(const a of [-1,1])box('#dbe2e0',a*3,22,z,1.3,44,1.3,0,0,a*.065);
    box('#4e6670',0,44,z,14,1.2,2);
    if(!j||j===5){
     box('#456572',0,18.7,z,31,37.4,22);
     for(const a of [-1,1])box('#bccfd6',a*13,41,z,5,8,22);
     box('#e4e4d9',0,46,z,34,2,25);
    }
   }
   for(const a of [-1,1]){
    box('#293f4a',a*5,43,0,.14,.14,value);
   }
   cabinLine(value);
  }
  for(let i=0;i<value;i+=road?80:18){
   const z=value/2-i;
   if(road){
    const width=id==='seawall'?17:9;
    if(!i){
     box('#b5b5a4',0,.55,0,width+4,1.45,value);
     box('#485460',0,1.3,0,width,.1,value);
     for(const a of [-1,1]){
      box('#f2b839',a*.13,1.38,0,.11,.035,value);
      box('#fff9e5',a*(width/2-.27),1.38,0,.13,.035,value);
      box('#dee2db',a*(width/2+.24),1.68,0,.29,.8,value);
     }
    }
    box('#56616a',-width/2-.45,4.8,z,.19,7,.2);
    box('#364953',-width/2+.35,8.25,z,1.84,.18,.36);
   }else if(beach){
    for(let j=0;j<8;j++)pine(-27-rand()*54,z-rand()*16,4+rand()*9);
    if(i%54===0){cyl('#eee6d9',-10,1.2,z,.1,2.4,.1);add('cone',i%108?'#e98a54':'#f2eee2',-10,2.54,z,3,.8,3);}
   }else if(field)for(const a of [-1,1]){
    for(let j=0;j<7;j++)add('cone','#998942',a*(4+rand()*30),1,z-rand()*18,1.5,2.3,1.5);
    if(i%90===0)rock('#a06e53',a*(11+rand()*26),1,z,18,12,14);
   }
  }
 }
 const h=cable?39:road?1.36:beach?.08:pier?3:field||wet?1:.26;
 const width=pier?6:field||wet?2.5:3.6;
 const route=new T.CurvePath();
 for(let i=1;i<pts.length;i++){
  const a=pts[i-1],b=pts[i];
  route.add(new T.LineCurve3(a,b));
  if(!(road||cable||beach)){
   if(!park)strip(pier||wet||field?'#a77b50':'#ddcaa3',a,b,width,h-.07,.14);
   if(wet||field||pier)for(const k of [-1,1]){
    const offset=v(b.z-a.z,0,a.x-b.x).normalize().multiplyScalar(k*(width/2-.06));
    strip('#614934',a.clone().add(offset),b.clone().add(offset),.09,h+1,.12);
    const n=Math.ceil(a.distanceTo(b)/4);
    for(let j=0;j<n;j++){
     const q=a.clone().lerp(b,j/n).add(offset);
     box('#694f3c',q.x,(h+1)/2,q.z,.14,h+1.6,.14);
    }
   }
  }
 }
 if(pier)box('#a77b50',0,h-.09,-value/2+5,15,.16,10);
 if(id==='central'){
  fountain(0,0,26,9);
  for(let i=0;i<184;i++){
   const a=i*2.4,r=47+rand()*43;
   if(Math.abs(Math.sin(a*2))<.15)continue;
   tree(Math.sin(a)*r,Math.cos(a)*r,(7+rand()*10)*(Math.cos(a-.38)>.966?.39:1));
   if(i%3===0)for(let j=0;j<5;j++)trees.push([Math.sin(a+j*.041)*37,.1,Math.cos(a+j*.041)*37,1.1+rand()*.6,false]);
  }
  for(let j=0;j<24;j++){
   const a=j*Math.PI/12;

   if(j%2===0)tree(39*Math.sin(a),39*Math.cos(a),6+rand()*6);
  }
 }
 if(id==='garden'){
  for(const a of [-1,1]){
   for(let i=0;i<9;i++){
    const x=a*(7+i*2.1);
    for(let j=0;j<6;j++){
     const z=16+j*2.3;
     ball('#57854b',x,.66,z,2.51,1.27,2.54);
     for(let k=0;k<6;k++)ball(['#f5a56a','#f6d994','#ee93a5'][i%3],x+rand()*1.6-.8,1.16,z+rand()*1.5-.75,.64,.49,.65);
    }
   }
  }
  for(const side of [-1,1])for(let j=0;j<38;j++){
   tree(side*(34+rand()*17),rand()*78-43,6+rand()*9);
   trees.push([side*(5+rand()),.15,14+j*.51,1+rand()*.55,false]);
  }
  box('#dfcfaf',0,.14,30,8,.13,35);

  box('#87887a',0,.11,0,54.45,.43,24.55);
  for(let i=0;i<3;i++)box('#d9d2bd',0,.31-i*.055,12.68+i*.41,6.44,.29-i*.102,.43);

 }
 if(id==='yeoul'){
  for(let i=-16;i<16;i++){
   const y=x=>1+2.62*Math.cos(x*Math.PI/32);
   strip('#a97b54',v(i,0,0),v(i+1,0,0),4.25,y(i+.5),.44);
   for(const a of [-1,1]){
    box('#553b2a',i,y(i)+.59,a*2,.13,1.46,.13);
    line('#d6b690',[i,y(i)+1.27,a*2],[i+1,y(i+1)+1.27,a*2],.14);
   }
  }
  const bend=z=>24*Math.sin(z*.13/7);
  for(const a of [-1,1])for(let j=-40;j<40;j++){
   const z=j*3,x=bend(z),u=bend(z+3);
   if(Math.abs(z)>4){
    strip('#c9b489',v(x+a*15,0,z),v(u+a*15,0,z+3),2.6,.34,.09);
    const h=Math.max(.12,.31*(1-(x*x/5329+z*z/2500)));
    for(let i=0;i<3;i++){
     const t=z+i,b= bend(t)+a*(10.1+rand()*1.4);
     rock('#9a9681',b,.34,t,1.44,.61+rand()*.85,1.62,t);
     for(let m=0;m<3;m++)add('cone','#859641',b+a*(.6+rand()),.7,t+rand(),.29,.74+rand(),.26);
    }
    if(j%3===0)tree(x+a*(20+rand()*5),z,(z>0&&a>0?3:6)+rand()*5,h);
    if(j%5!==0)trees.push([x+a*(12+rand()),h,z,1.16+rand()*.54,false]);
   }
  }
  for(let j=0;j<84;j++){
   const z=rand()*120-60;
   tree(bend(z)+(j%2?1:-1)*(30+rand()*25),z,5+rand()*9);
  }
 }
 if(id==='royal'){
  for(const x of [-1,1]){
   const p=span*.31/3*x;
   if(x===1)highlights18.royal=['홍살문과 정자각',p,3.57,48,52,.15,.22];
   for(let i=0;i<48;i++){
    const a=i*Math.PI/24;
    box('#b6b3a4',p+18.7*Math.sin(a),1.32,18.7*Math.cos(a),2.46,.93,.59,a);
    if(i%2===0)cyl('#e0ddd1',p+18.7*Math.sin(a),1.98,18.7*Math.cos(a),.44,.77,.44);
    box('#dedbcd',p+18.7*Math.sin(a),2.17,18.7*Math.cos(a),2.48,.17,.19,a);
   }
   for(let j=0;j<54;j++){
    const a=j*.075+1.11;
    tree(p+Math.sin(a)*(46+rand()*9),Math.cos(a)*(42+rand()*10),9+rand()*9);
   }
   box('#d1bb94',p,.29,69,5,.28,88);
   shrine24(p);
   for(const a of [-1,1]){
    cyl('#a23822',p+3*a,4.4,76,.38,8.8,.38);
    for(let j=0;j<15;j++)tree(p+a*(12+rand()*6),32+j*5,8+rand()*6);
   }
   for(const h of [6.2,7.65])box('#ae4129',p,h,76,8,.29,.26);
   for(let j=-8;j<=8;j++)box('#a8382a',p+j*.35,7.37,76,.1,2.65,.1);
  }
 }
 if(wet||id==='botong'){
  const p=route.getPoint(.09);
  pavilion18(p.x,p.z,1.15);
  for(const a of [-1,1])for(const b of [-1,1])cyl('#704a36',p.x+a*4,.43,p.z+b*3,.5,1.9,.5);
  highlights18[id]=[wet?'갈대 관찰대':'수변 정자',p.x,2.5,p.z,wet?59:47,.34,.3];
 }
 if(id==='dangseong'){
  const p=route.getPoint(.12);
  highlights18[id]=['산성 전망',p.x,3,p.z,92,-.65,.36];
  for(let j=1;j<pts.length;j++){
   const q=pts[j].clone().multiplyScalar(1.07);
   box('#776c5b',q.x,3.69,q.z,2.2,.78,2.2);
  }
 }
 if(field){
  for(const a of [-1,1])for(let j=0;j<15;j++){
   const x=a*(4+rand()*6),z=rand()*18-9;
   rock('#ab7355',x,.53,z,3.2,1.82,3.39);
   for(let k=0;k<6;k++)ball('#e2b287',x+Math.sin(k)*.55,1.39,z+Math.cos(k)*.55,.39,.3,.41);
  }
 }
 if(pier){
  for(const x of [-7,7])for(let j=0;j<5;j++)cyl('#536167',x,1.86,-95+j*2,.19,4.5,.19);
  for(const x of [-7,7])box('#c17a43',x,4.08,-91,.14,.18,9.42);
  box('#b16b41',0,4.08,-96,14.18,.19,.16);
 }
 const length=route.getLength();
 // Scale cues: adult visitors, rest stops and path lamps use metre dimensions.
 if(road)for(let j=45;j<value;j+=155){
  const z=value/2-j,x=(j%2?1:-1)*2.26;
  box('#243c4b',x,2.12,z,1.87,1.03,4.38);
  box(j%3?'#ecece4':'#ad4539',x,2.01,z,1.93,.61,4.51);
  box('#426075',x,2.58,z,1.74,.52,2.75);
  box('#f0eee3',x,2.89,z,1.79,.12,2.58);
  for(const a of [-1,1])for(const b of [-1,1])box('#1e272b',x+a*.93,1.66,z+b*1.39,.19,.65,.67);
 }
 if(!land&&!cable&&!road)for(let i=19;i<length;i+=loop?37:44){
  const p=route.getPoint(i/length),q=route.getPoint(Math.min(1,(i+1)/length));
  const normal=v(q.z-p.z,0,p.x-q.x).normalize();
  const u=p.clone().addScaledVector(normal,.94);
  for(const k of [-1,1])box('#364357',u.x+.105*k,h+.41,u.z,.14,.82,.18);
  box(colors(['#c86a44','#e9b33c','#496f9f']),u.x,h+1.1,u.z,.46,.66,.28);
  ball('#c89571',u.x,h+1.56,u.z,.29,.34,.31);
  if(loop&&!wet&&!wooded.has(id)){
   const t=p.clone().addScaledVector(normal,2.45);
   cyl('#46545c',t.x,2,t.z,.12,4,.12);
   ball('!#fff8d6',t.x,4,t.z,.51,.53,.51);
   const b=t.clone().addScaledVector(q.clone().sub(p).normalize(),2.1);
   const yaw=Math.atan2(q.x-p.x,q.z-p.z);
   box('#936447',b.x,.55,b.z,.65,.2,1.84,yaw);
   box('#474943',b.x,.27,b.z,.42,.48,1.22,yaw);
  }
 }
 const dot=new T.Mesh(new T.SphereGeometry(span*.013,16,10),new T.MeshBasicMaterial({color:'#ff6032'}));
 scene.add(dot);metric={length,route,span,h,loop,cable,dot};
 canvas.dataset.metric=String(measured);canvas.dataset.route=String(length);
 track.max=length;progress=0;level=0;playing=false;
 metric.view=highlights18[id];metric.focus=true;
 parkDetails(id,route,h);if(land){buildLand21(id);visitors24(id);sky25(id);}if(park)trail21(pts,width,h);
 $('#feature').textContent='산책 경로';
 $('#feature').title=metric.view[0];
 $('#featureName').textContent=metric.view[0];
 $('#shoreCredit').hidden=!land;
 $('#featureName').hidden=false;
 $('#playRoute').textContent='자동 이동';$('#heightView').textContent='눈높이';
 $('#basis').href=url;$('#basis').textContent=label+' '+value.toLocaleString('ko-KR')+(area?'㎡':'m')+' ↗';
 positionLabel();
 if(id==='yeoul'){
  $('#yeoul28').hidden=false;
  visit28('park');
 }
 cam.far=Math.max(6500,span*10);cam.updateProjectionMatrix();
 scene.fog.density=.00115;sun.castShadow=false;
}
$('#rest20').onclick=()=>{
 if(!metric?.rest)return;resetReliefLabel();
 const rest=metric.view!==metric.rest;
 metric.view=rest?metric.rest:highlights18[activeId];metric.focus=true;
 setPlay(false);angle=pitch=0;zoom=1;dirty=true;
 $('#featureName').hidden=false;$('#featureName').textContent=metric.view[0];
 $('#feature').textContent='산책 경로';$('#rest20').textContent=rest?'명소 보기':'쉼터 보기';
};
function resetReliefLabel(){
 for(const b of document.querySelectorAll('#yeoul28 button'))b.setAttribute('aria-pressed','false');
 $('#shops26').hidden=true;
 $('#facility25').textContent='편의시설';
 $('#watch24').textContent='산책 보기';
 resetNature23();
 $('#access22').textContent='진입부';
 $('#terrain21').textContent=activeId==='yeoul'?'반석산 보기':'지형 보기';
}
function stopFeature(){
 resetReliefLabel();
 metric.view=highlights18[activeId];$('#featureName').textContent=metric.view[0];$('#rest20').textContent='쉼터 보기';
 metric.focus=false;$('#featureName').hidden=true;
 $('#feature').textContent='명소 보기';
 angle=pitch=0;zoom=1;dirty=true;
}
$('#feature').onclick=()=>{
 setPlay(false);level=0;$('#heightView').textContent='눈높이';
 if(metric.focus){stopFeature();return;}
 metric.focus=true;angle=pitch=0;zoom=1;$('#feature').textContent='산책 경로';$('#featureName').hidden=false;
};
function renderMetric(){
 if(metric.focus){
  const [,x,y,baseZ,width,az,el]=metric.view;
  const z=metric.cabinZ??baseZ;
  const d=metric.view===stops28.inside?22.5/zoom:width/(.865*Math.min(cam.aspect,1.23)*zoom);
  const elevation=T.MathUtils.clamp(el+pitch,.035,1.53);
  const r=d*Math.cos(elevation);
  cam.position.set(x+r*Math.sin(az+angle),y+d*Math.sin(elevation),z+r*Math.cos(az+angle));
  const absolute=metric.view===metric.terrain||metric.view===metric.road||metric.view===metric.approach||metric.view===metric.stores||metric.view===metric.stop;
  const floor=absolute?0:land?.ground(x,z)||0;
  cam.position.y+=floor;
  if(land)$('#grade21').textContent=activeId==='yeoul'&&metric.view===metric.terrain?'하천 약 '+land.ref+' m · 능선 약 '+Math.round(land.sample(-322,-260))+' m (추정)':'지형 추정 · 약 '+Math.round(land.ref+land.ground(x,z))+' m';
  if(land)cam.position.y=Math.max(cam.position.y,land.ground(cam.position.x,cam.position.z)+2);
  cam.lookAt(x,y+floor,z);cam.near=Math.max(.18,d*.016);cam.updateProjectionMatrix();
  metric.dot.visible=false;$('#ruler').hidden=false;updateRuler(d);
  scene.fog.density=Math.min(land?.00084:.0019,.17/d);atmosphere25?.apply();renderer.render(scene,cam);return;
 }
 const {route,length,h,span,loop,cable}=metric;
 const t=progress/length,p=route.getPoint(t);
 const step=activeId==='lake'?0.006:0.001;
 const q=route.getPoint(loop?(t+step)%1:t>.999?Math.max(0,t-.001):t+.001);
 const yaw=(level===2?0.16:Math.atan2(q.x-p.x,p.z-q.z)+(!loop&&t>.999?Math.PI:0)-(loop&&level===0?.81:0))+angle;
 const high=level===2;
 const radius=high?span*1.26/Math.min(1,cam.aspect)/zoom:level===1?0:(loop?125:72)/zoom;
 updateRuler(Math.max(1,radius));
 $('#ruler').hidden=level===1;
 const clip=high?radius*.18:level===1?.15:2;
 if(cam.near!==clip){cam.near=clip;cam.updateProjectionMatrix();}
 const elevation=high?Math.max(.24,1.18+pitch):level===1?pitch:.38+pitch;
 const dir=v(Math.sin(yaw)*Math.cos(elevation),-Math.sin(elevation),-Math.cos(yaw)*Math.cos(elevation));
 const target=high?v(0,0,0):p.clone().setY(h+(level===1?1.62:1.2));
 if(cable&&!high)target.x=0;
 if(high)metric.dot.position.set(p.x,span*.018+(land?.ground(p.x,p.z)||0),p.z);
 metric.dot.visible=high;
 if(loop&&level===0&&activeId!=='lake')target.multiplyScalar(.86);
 if(!loop&&level===0)target.z-=Math.max(0,55-progress);
 if(!loop&&level===1&&progress===length)target.z+=.1;
 if(land&&high){
  const [,low,highPoint]=JSON.parse(canvas.dataset.relief);
  $('#grade21').textContent='경로 지형 약 '+low+'–'+highPoint+' m';
 }
 if(land&&!high){
  const base=land.ground(target.x,target.z);
  target.y+=base;
  if(level===1){
   const slope=(land.ground(q.x,q.z)-base)/Math.max(.01,Math.hypot(q.x-p.x,q.z-p.z));
   dir.y+=T.MathUtils.clamp(slope,-.45,.45);dir.normalize();
  }
  $('#grade21').textContent='지형 추정 · 약 '+Math.round(land.ref+base)+' m';
 }
 cam.position.copy(target).addScaledVector(dir,-radius);
 if(land&&!high&&level===0){
  const y=land.ground(cam.position.x,cam.position.z)+5;
  if(cam.position.y<y){cam.position.y=y;dir.subVectors(target,cam.position).normalize();}
 }
 cam.lookAt(cam.position.clone().add(dir));
 scene.fog.density=high?.14/Math.max(span,radius):level===1?.0017:.00105;atmosphere25?.apply();
 renderer.render(scene,cam);
}
function setPlay(on){
 playing=on;$('#playRoute').textContent=on?'일시 정지':'자동 이동';dirty=true;
}
track.oninput=()=>{if(metric){if(metric.focus)stopFeature();setPlay(false);progress=+track.value;positionLabel();}};
$('#playRoute').onclick=()=>{if(metric.focus)stopFeature();if(progress>=metric.length)progress=0;if(level===2)level=0;$('#heightView').textContent=level===0?'눈높이':'전체';setPlay(!playing);};
$('#heightView').onclick=()=>{if(metric.focus)stopFeature();level=(level+1)%3;angle=pitch=0;zoom=1;if(level===2)setPlay(false);$('#heightView').textContent=['눈높이','전체','조감'][level];dirty=true;};
$('#scaleView').onclick=()=>show(selector.value,!metric);

const referencePair=references(),modelButton=$('#compareSize'),siteButton=$('#compareSite');
let study=null,restoreWide=false;
function closeStudy(){
 if(!study)return;
 referencePair.removeFromParent();
 study.geo?.close();
 study=null;
 document.body.classList.remove('studying','mapStudy');
 for(const b of [modelButton,siteButton])b.setAttribute('aria-pressed','false');
 $('#studyInfo').replaceChildren();
 $('#ruler').hidden=false;
}
function changeStudy(mode){
 const current=places.find(item=>item.id===selector.value);
 if(study?.mode===mode){
  closeStudy();
  if(restoreWide)show(current.id);else reset();
  dirty=true;return;
 }
 if(!study)restoreWide=!!metric;
 if(metric)show(current.id,false);
 closeStudy();reset();
 const map=mode==='site',info=$('#studyInfo');
 study={mode};angle=map?.31:.12;pitch=map?.72:.16;zoom=1;
 document.body.classList.add('studying');
 document.body.classList.toggle('mapStudy',map);
 (map?siteButton:modelButton).setAttribute('aria-pressed','true');
 if(map){
  const height=Number(canvas.dataset.modelSize.split(' × ')[2].split(' ')[0]);
  const {id,point}=current;
  const world=new T.Scene();world.background=new T.Color('#e0e6e0');
  world.add(new T.HemisphereLight('#ffffff','#d1dcd8',1.78));
  const light=new T.DirectionalLight('#fff4d7',2.24);light.position.set(-4,8,3);world.add(light);
  const status=document.createElement('span');
  status.textContent='도로 불러오는 중';
  const geo=makeSite(current,height,msg=>{status.textContent=msg;dirty=true;});
  study.geo=geo;study.world=world;world.add(geo.root);
  const {area,center,span}=geo;
  study.frame=[center.x,center.y*.75,center.z,span];
  const [w,d]=mappedBounds[id]||hallPlans[id];
  const note=document.createElement('span');
  note.textContent='지도 외곽 '+w+' × '+d+' m · 중정 포함 약 '+Math.round(area).toLocaleString('ko-KR')+' ㎡';
  const link=document.createElement('a');
  link.href='https://www.openstreetmap.org/?mlat='+point[1]+'&mlon='+point[0]+'#map=18/'+point[1]+'/'+point[0];
  link.target='_blank';link.rel='noopener noreferrer';link.textContent='© OpenStreetMap 기여자 ↗';
  const source=document.createElement('a');
  source.textContent='자료 출처';source.href='https://github.com/tkooya-09/hwaseong-sia-company/blob/main/data/region/README.md';
  source.target='_blank';source.rel='noopener noreferrer';
  const original=document.createElement('span');
  original.textContent='모형 '+canvas.dataset.modelSize+' · 높이 추정';
  info.append(note,document.createElement('br'),original,document.createElement('br'),'격자 10 m · ',status,document.createElement('br'),link,'  ·  ',source);
  $('#planView').textContent='북쪽 위로';
 }else{
  const id=current.id;
  const x=({'ai-center':5.25,cityhall:1.95,'dongtan-office':1.95,'manse-office':1.95,'hyohaeng-office':1.6,'byeongjeom-office':1.6})[id]||0;
  const z=current.school?6.8:halls.has(id)?6.7:id==='stadium'?2:id==='lake'?16:id==='marina'?12:id==='jebu'?17:current.style?9:8.2;
  const y=({lake:.5,marina:.86,jebu:.24,gung:1.2,wetland:1,royal:.39})[id]??.102;
  referencePair.position.set(x,y+.15,z);
  angle=-.13;pitch=.225;
  scene.add(referencePair);
  study.frame=[x,2.16,z-1,13.4];
  info.textContent='비교 기준  ·  사람 1.70 m  ·  승용차 길이 4.60 m  ·  눈금봉 2 m';
 }
 dirty=true;
}
modelButton.onclick=()=>changeStudy('size');
siteButton.onclick=()=>changeStudy('site');
$('#planView').onclick=()=>{
 const top=pitch<1.56||angle!==0;
 pitch=top?Math.PI/2-.0001:.72;angle=top?0:.31;zoom=1;
 $('#planView').textContent=top?'입체 보기':'북쪽 위로';dirty=true;
};
$('#studyOut').onclick=()=>adjust(.8);$('#studyIn').onclick=()=>adjust(1.25);
$('#studyClose').onclick=()=>changeStudy(study.mode);
const hallPlans={cityhall:[141.4,36.3],'ai-center':[33.3,30.6],'byeongjeom-office':[71.9,16.2],'dongtan-office':[84.5,39]};

function show(id,wide=true){
 atlas.close();
 closeStudy();
 const s=places.find(p=>p.id===id)||sights[0];id=s.id;
 $('#ruler').hidden=false;focusZ=0;delete canvas.dataset.modelSize;metric=null;playing=false;delete canvas.dataset.metric;delete canvas.dataset.route;
 cam.near=.15;cam.far=1450;cam.updateProjectionMatrix();
 siteButton.hidden=!footprints[id];
 const useMetric=wide&&!!metrics[id];
 document.body.classList.toggle('metric',useMetric);
 $('#scaleView').hidden=!metrics[id];$('#scaleView').textContent=useMetric?'근접 모형':'실제 규모';
 visit?.close();visit=null;updateTabs(id);
 const extra=s.exhibit||id.startsWith('visit-');
 $('#depart').style.display=s.exhibit?'none':'';

 document.body.classList.toggle('campus',halls.has(id));
 $('#walk').toggleAttribute('data-loop',!!views[id]||!!s.exhibit||id.startsWith('visit-'));
 $('#walk').textContent=halls.has(id)?'주차 후 내리기':'직접 걷기';
 selector.value=id;document.title=s.name+' · 화성 여행';$('h1').textContent=s.name;
 $('p').textContent=id==='fossil'?'공룡알 둥지 확대 모형 · 산책 데크':s.description||'게임용 3D 모형 · 광장과 출입구';
 const guideEntry=guide.find(g=>g.office.id===id||g.spot.id===id);
 if(guideEntry)$('p').textContent=guideEntry.town+' · '+guideEntry.spot.name+'  /  화성의 맛 · '+tasting(guideEntry.town);
 $('#cityWalk').hidden=!s.kind&&!guideEntry&&!views[id]&&!s.gu&&!['cityhall','ai-center','stadium'].includes(id);
 $('#drive27').textContent=arrival&&id===new URLSearchParams(location.search).get('id')?'차에 타기':'주행 출발';
 $('#depart').textContent=arrival&&id===new URLSearchParams(location.search).get('id')?'차에 타기':'이곳으로 출발 ›';
 config=s.school?[49,.34,.15,5]:s.kind==='대학'?[43,.22,.12,8]:views[id]||[id==='cityhall'?46:id==='dongtan-office'?45:33,.23,.13,id==='cityhall'||id==='dongtan-office'?8:5];
 if(halls.has(id)){
  const stadium=id==='manse-office';
  const [,,,w,d]=halls.get(id);
  config=[Math.max(49,w*1.3,d*1.49),stadium?.55:.26,.18,stadium?12:id==='dongtan-office'?13:id==='cityhall'?9:6];
 }
 if((s.gu||s.kind)&&!halls.has(id)&&!s.school)config=[42,.275,.19,6.4];
 if(halls.has(id)||s.kind||s.gu||id==='mary')canvas.dataset.campus='1';else delete canvas.dataset.campus;
 reset();base(id);
 if(useMetric){
  metricScene(id);plantWoods(id);angle=pitch=0;zoom=1;
  flush();dirty=true;canvas.dataset.scene=id;return;
 }
 if(s.style&&s.id.startsWith('street-')){
  config=s.style==='shelter'?[10,.18,.29,1.51]:s.style==='junction'?[26,.61,.48,1.9]:[Math.max(s.w*1.46,s.n*6.18),.29,.32,s.n*1.75];
  if(s.style==='junction')$('p').textContent='도로 폭 9 m · 예시 모형';
  if(s.style==='shelter')$('p').textContent='승차대 지붕 높이 약 2.6 m · 예시 모형';
  if(streetSizes[s.style]){
   const [pitch,d]=streetSizes[s.style];
   dimensions(s.w,d,s.n*pitch,'용도별 추정 · 본체');
   config[0]=Math.max(config[0],s.n*pitch*2.12,d*1.62);
   config[3]=s.n*pitch*.48;focusZ=-d*.41;
  }
  reset();scene.fog.density=.0034;
  streetScene(s,{box,cyl,ball,textSign,tree,ground,skyline,flowers});
  grove(scene,trees,night);
 }else if(extra){
  config=id==='mary'?[101,.17,.27,23]:id==='ippa'?[53,.23,.19,11]:id==='seohae'?[39,.25,.25,5.6]:id==='seawall'?[36,.59,.72,1.45]:[35,.35,.2,3.6];
  if(['visit-dongtan6','complex','visit-namyang-office'].includes(id))config=[41,.26,.32,6.9];
  reset();
  if(id==='mary')$('p').textContent='대성당 높이 50 m · 폭과 배치 추정';
  if(id==='ippa')$('p').textContent='등대 높이 약 26 m · 지형 재구성';
  localScene(s,{box,ball,cyl,disk,line,rock,ground,water,forest,tree,flowers,textSign,roof,lighthouse,skyline,rand,scene,anim,T});
  visitorPaths(id,box);
  grove(scene,trees,night);
 }else if(id==='stadium'){
  ground();config=[345,.83,.27,10];reset();scene.fog.density=.0005;
  const model=buildHall('manse-office');model.position.z=-96;focusZ=-96;scene.add(model);
  const bounds=new T.Box3().setFromObject(model).getSize(v(0,0,0));
  dimensions(bounds.x,bounds.z,bounds.y,'105 × 68m 필드 · 400m 8레인 · 외곽 추정');
 }else if(publicPlaces.includes(s)){scene.fog.density=.004;plaza(s);}else if(id==='lake')lake();else if(s.type==='공원')parks(id);else if(s.type==='바다')coast(id);else if(s.type==='역사')heritage(id);else nature(id);
 if((s.area||s.exhibit||views[id])&&!s.style&&!['ippa','mary','temple'].includes(id))$('p').textContent+=' · 모형 치수 추정';
 if(views[id]){buildTrails(id,{box,cyl,ball});if(wooded.has(id))plantWoods(id);else grove(scene,trees,night);meadow(scene,id,anim);}
 if(views[id])closeDetails(id,{box,ball,rock,cyl,disk,line,scene,rand,anim});
 // Give every site a foreground and a human-scale point of reference.
 if(['royal','temple','jeam','garden','central','yeoul','fossil'].includes(id)){
  const x=id==='central'?14:id==='yeoul'?-12:id==='fossil'?11:id==='royal'?7:8;
  const z=id==='central'?6:id==='fossil'?3:9;
  for(const offset of [-1.1,1.1])box('#473d31',x+offset,.81,z,.105,1.72,.105);
  box('#755237',x,1.36,z,2.85,.75,.13);
  box('#4e3d32',x,1.81,z,3.09,.13,.39);
  textSign(s.name,x,1.36,z+.075,2.65,.59,'#245d51','#fff9d5');
 }
 if(['jebu','gung','marina','wetland'].includes(id)){
  const birds=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({color:0xfffbef}),14);
  birds.frustumCulled=false;scene.add(birds);
  anim.push(t=>{
   for(let i=0;i<7;i++)for(const side of [-1,1]){
    const a=t*.14+i*.17;
    temp.position.set(23*Math.sin(a)+side*.34,8+Math.sin(i*2)+.45*Math.cos(t+i),-14-9*Math.cos(a)+i*.24);
    temp.scale.set(.74,.052,.22);temp.rotation.set(0,0,side*(.27+.42*Math.sin(4*t+i)));temp.updateMatrix();
    birds.setMatrixAt(i*2+(side>0?1:0),temp.matrix);
   }
   birds.instanceMatrix.needsUpdate=true;
  });
 }
 flush();renderer.shadowMap.needsUpdate=true;dirty=true;canvas.dataset.scene=id;
}
let dirty=true;
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();dirty=true;}
// Focus on the built entrance in plaza coordinates instead of the plot centroid.
// x, y, z, horizontal framing, initial yaw, elevation, label.
const closeups={
 stadium:[0,1,-96,148,.1,.96,'경기장'],
 cityhall:[0,3.8,.1,24,.14,.127,'정문'],
 'ai-center':[8.5,3.3,-1,16.5,-.18,.15,'정문'],
 'dongtan-office':[0,4.5,-.8,29,.17,.18,'정문'],
 'hyohaeng-office':[-4,4.9,-.4,22,.17,.18,'정문'],
 'byeongjeom-office':[-3,4,-.6,23,-.15,.17,'정문'],
 'manse-office':[0,5.2,-1.4,37,.09,.095,'동측 입구'],
 gukhwa:[-1.85,1.94,-5.2,16.8,-.22,.16,'선착장'],
 baekmi:[2.2,1.69,-4,17.3,.26,.22,'어촌마을'],
 goldcoast:[1,1.59,-2.1,16.9,.79,.18,'해안 데크'],
 redlight:[0,4.4,-4,16.7,.27,.16,'등대'],
 ippa:[8,21,-4,16.5,-.4,.24,'홍암과 등대'],
 seohae:[-11,8.4,-7,18.3,.36,.21,'승강장'],
 temple:[0,4,3.1,14.1,.28,.097,'단청'],
 royal:[0,4.03,9.2,12,.25,.12,'홍살문'],
 garden:[0,3.1,3.81,14,.27,.15,'온실 입구'],
};
function updateRuler(d){
 const metresPerPixel=2*d*Math.tan(cam.fov*Math.PI/360)/innerHeight;
 const range=metresPerPixel*85,step=10**Math.floor(Math.log10(range));
 const units=(range/step>=5?5:range/step>=2?2:1)*step;
 const el=$('#ruler');
 el.style.width=(units/metresPerPixel)+'px';
 const label=+units.toPrecision(3)+' m';
 if(el.textContent!==label)el.textContent=label;
}
function draw(){
 if(metric)return renderMetric();
 // Orbit the building centre instead of the street edge for elevation studies.
 let frame=near&&closeups[activeId];
 if(aspect&&halls.has(activeId)){
  const [,,,width,depth]=halls.get(activeId);
  const z=-depth/2-4.5;
  const span=Math.max(config[0],1.28*Math.hypot(width,depth));
  const entrySide=['dongtan-office','hyohaeng-office'].includes(activeId)?-1:1;
  frame=aspect===4?[entrySide*4,1,13.3,cam.aspect>1?42:40]:[0,config[3],z,span];
 }
 const [x,y,z,w]=study?.frame||frame||[0,near&&activeId.startsWith('street-')?Math.min(config[3],3.4):config[3],near?0:focusZ,config[0]];
 const d=w*(study?.geo&&cam.aspect>1?1.29:1)/(.865*Math.min(cam.aspect,1.25)*zoom);
 updateRuler(d);
 const elevation=Math.max(pitch,(.5-.5*Math.cos(angle))*.55);
 const r=d*Math.cos(elevation);
 cam.position.set(x+r*Math.sin(angle),y+d*Math.sin(elevation),z+r*Math.cos(angle));
 cam.lookAt(x,y,z);renderer.render(study?.world||scene,cam);
}
const pointers=new Map();
const distance=()=>{const [a,b]=[...pointers.values()];return b?Math.hypot(a.x-b.x,a.y-b.y):0;};
function adjust(k){zoom=Math.max(.73,Math.min(2.6,zoom*k));dirty=true;}
canvas.onpointerdown=e=>{if(store.active||street.active)return;canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});setSpin(false);};
canvas.onpointermove=e=>{
 const p=pointers.get(e.pointerId);if(!p)return;const old=distance();
 if(pointers.size===1){if(study?.geo)$('#planView').textContent='북쪽 위로';angle-=(e.clientX-p.x)*.008;pitch=T.MathUtils.clamp(pitch+(e.clientY-p.y)*.006,metric?(level===1?-.65:-.37):.07,metric?(level===2?.34:.81):1.38);}
 p.x=e.clientX;p.y=e.clientY;if(old>2)adjust(distance()/old);dirty=true;
};
canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>pointers.delete(e.pointerId);
canvas.onwheel=e=>{e.preventDefault();adjust(Math.exp(-e.deltaY*.001));};
$('#near').onclick=()=>{
 if(near){reset();dirty=true;return;}
 setAspect(0);near=true;setSpin(false);angle=config[2]+.22;pitch=.12;zoom=1.68;
 const frame=closeups[selector.value];
 if(frame){angle=frame[4];pitch=frame[5];zoom=1;}
 if(selector.value==='lake')pitch=.16;
 $('#near').textContent='전경';dirty=true;
};
$('#out').onclick=()=>adjust(.8);$('#in').onclick=()=>adjust(1.25);$('#spin').onclick=()=>setSpin(!spin);$('#reset').onclick=()=>{reset();dirty=true;};
function stepPlace(n){
 const highlights=Object.values(lists).find(list=>list.includes(selector.value))||lists.scenic;
 const i=highlights.indexOf(selector.value);
 selector.value=highlights[i<0?(n>0?0:highlights.length-1):(i+n+highlights.length)%highlights.length];
 selector.dispatchEvent(new Event('change'));
}
for(const b of document.querySelectorAll('[data-step]'))b.onclick=()=>stepPlace(Number(b.dataset.step));
selector.onchange=()=>{show(selector.value);if(parent===window)history.replaceState(null,'','?id='+selector.value);};
if(parent!==window){$('#back').textContent='‹ 돌아가기';$('#back').onclick=e=>{e.preventDefault();parent.postMessage('sia-close-view',location.origin);};}
const walk=walkingUI(canvas,selector,()=>{if(!walk.active)visit?.reset();reset();dirty=true;cam.fov=walk.active?(innerWidth<innerHeight?80:70):47;cam.updateProjectionMatrix();});
$('#walk').onclick=()=>{if(metric)show(selector.value,false);if(visit){setSpin(false);visit.park();dirty=true;}else walk.start(selector.value);};
$('#skipPark').onclick=()=>visit?.finish();
const street=nearbyWalk(canvas,walk,selector);
const store=walkStore(canvas,walk);
document.querySelectorAll('#shops26 button').forEach((btn,i)=>btn.onclick=()=>{
 if(!metric?.stores||store.active)return;
 setPlay(false);setSpin(false);store.enter(1-i,metric.titles26[1-i]);
});
import {atlas27} from './atlas27.js';
const atlas=atlas27(renderer,()=>{setPlay(false);setSpin(false);dirty=true});
$('#trail27').onclick=()=>atlas.open(activeId,land,true);
$('#hall27').onclick=()=>atlas.open(activeId,land,false);
$('#drive27').onclick=()=>$('#depart').click();
$('#yeoul28').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='expand28'){
  b.textContent=document.body.classList.toggle('wide28')?'복귀':'크게';return;
 }
 const key=b.dataset.stop;
 visit28(key);
 if(parent===window)history.replaceState(null,'','?id=yeoul&spot='+key);
};
const params=new URLSearchParams(location.search);
resize();addEventListener('resize',resize);show(params.get('id'),(!arrival||!!heights[params.get('id')])&&params.get('walk')!=='1'&&params.get('detail')!=='1');
if(activeId==='yeoul'&&metric&&Object.hasOwn(stops28,params.get('spot')))visit28(params.get('spot'));
if(params.get('explore')==='trail'&&land)atlas.open(activeId,land,true);
else if(params.get('explore')==='hall'&&land)atlas.open(activeId,land,false);
else if(params.get('walk')==='1'||(arrival&&selector.value.startsWith('visit-'))){
 walk.start(selector.value);
 if(params.has('guided')){
  if(paces[1].value==='1.45')paces[1].value='3.3';
  walk.tour();
 }
 if(selector.value.startsWith('visit-'))$('#cityWalk').click();
}
if(halls.has(selector.value)&&!walk.active&&!visit?.parking){
 const target=['front','side','rear','roof','plaza'].indexOf(params.get('view'));
 for(let i=0;i<target;i++)aspectButton.click();
}
if(!walk.active&&!visit?.parking){
 if(params.get('compare')==='site'&&footprints[selector.value])siteButton.click();
 else if(params.get('compare')==='size')modelButton.click();
}
if(!study&&params.get('detail')==='1'&&!walk.active&&!visit?.parking)$('#near').click();
if(params.has('street'))street.open(params.get('street')||selector.value);
let last=0,exhibition60=null;
function tick(t){
 if(exhibition60&&exhibition60.id!==walk.gallery){exhibition60.dispose();exhibition60=null}
 requestAnimationFrame(tick);if(document.hidden||(!dirty&&!spin&&!anim.length&&!street.active&&!walk.active&&!atlas.active&&!store.active&&!visit?.parking))return;
 if(!dirty&&t-last<32)return;
 if(street.active){street.draw(renderer,Math.min(.1,(t-last)*.001));last=t;return;}
 if(atlas.active){atlas.draw();last=t;return;}
 if(store.active){store.draw(renderer,Math.min(.1,(t-last)*.001));last=t;return;}
 if(metric&&playing){
  progress=Math.min(metric.length,progress+Math.min(.15,(t-last)/1000)*Number($('#routePace30').value));
  positionLabel();if(progress>=metric.length)setPlay(false);
 }
 if(spin){
  const dt=Math.min(.1,(t-last)/1000);
  sweepTime+=dt;
  // Keep the entrance visible throughout the close-up sweep.
  if(near&&closeups[activeId])angle=sweepOrigin+.42*Math.sin(sweepTime*.38);
  else angle+=dt*.2;
 }
 for(const f of anim)f(t*.001);
 if(visit?.parking){visit.camera(cam,t);renderer.render(scene,cam);}
 else if(walk.active){
  const dt=Math.min(.08,(t-last)*.001),world=visit?.update(dt)||scene;
  const previous=walk.gallery;
  walk.render(cam,dt);
  if(previous!==walk.gallery||!walk.active){last=t;return}
  if(walk.gallery&&!exhibition60)exhibition60={id:walk.gallery,...galleryScene(T,walk.gallery)};
  renderer.render(exhibition60?.scene||world,cam);walk.drawHero(renderer,cam);
 }
 else draw();
 last=t;dirty=false;
}
requestAnimationFrame(tick);

$('#depart').onclick=()=>{
 const id=selector.value;
 if(arrival&&id===new URLSearchParams(location.search).get('id')&&parent!==window)parent.postMessage('sia-close-view',location.origin);
 else if(parent!==window)parent.postMessage({action:'drive',id},location.origin);
 else if(halls.has(id)){
  const route=id==='dongtan-office'?'?travel=1':id==='byeongjeom-office'?'?district=byeongjeom&office=1':'?office='+id.replace('-office','');
  location.assign('./dongtan.html'+route);
 }
 else location.assign('./dongtan.html?go='+encodeURIComponent(id));
};
