import * as T from './game/three.module.js';
import {paths} from './trails27.js';
const labels={
 yeoul:'반석산 팔각정',royal:'정자각',garden:'한옥형 유리온실',lake:'수변 공연장',central:'분수 광장 회랑',
 wetland:'철새 관찰대',dangseong:'성곽 전망대',botong:'호숫가 정자',pinebeach:'해송 전망 데크',fossil:'화석 전시실'
};
const V=(...p)=>new T.Vector3(...p);
function architecture(scene,id){
 const bins=new Map(),cube=new T.BoxGeometry(),pole=new T.CylinderGeometry(.5,.5,1,16),ball=new T.SphereGeometry(.5,12,8);
 function put(c,x,y,z,w,h,d,ry=0,rx=0,geo=cube){
  const key=geo.id+':'+c;
  if(!bins.has(key))bins.set(key,{geo,c,poses:[]});
  bins.get(key).poses.push(new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,0,'YXZ')),V(w,h,d)));
 }
 const wood=0x9e5b36,red=0x983f2d,teal=0x245a50,stone=0xd0c8b5,slate=0x293f50,cream=0xffe7ba;
 const royal=id==='royal',oct=id==='yeoul'||id==='botong',glass=id==='garden',shore=id==='pinebeach'||id==='wetland'||id==='lake'||id==='botong';
 const w=royal?16:glass?22:oct?10:14,d=royal?10:glass?14:10;
 put(shore?0x5c9da6:0x829f67,0,-.57,0,110,1,110);
 for(let i=0;i<42;i++){
  const a=i*2.4,r=15+i%9*2,x=Math.sin(a)*r,z=Math.cos(a)*r;
  if(z>9||shore&&x<0)continue;
  const h=3+i%6;
  put(wood,x,h*.4,z,.28,h,.28,0,0,pole);
  for(let j=0;j<3;j++)put([0x31624b,0x467852,0x63894c][j],x+j*.48,h+j*.71,z,4-j*.6,2.9,4-j*.5,0,0,ball);
 }
 if(shore)for(let i=0;i<80;i++)put(0xa1ced0,-5-(i*13%37),-.038,Math.sin(i*1.7)*26,1+i%3,.012,.09);
 for(let i=0;i<5;i++)if(!royal)put(stone,0,.075+i*.15,d/2+2-i*.4,4,.15,.48);
 for(let i=0;i<Math.ceil(d/.25);i++)put(i%3?0xb9875a:0xc7986a,0,.72,i*.25-d/2+.125,w,.16,.243);
 put(0x867e71,0,.36,0,w,.64,d);
 function roof(x,z,width,depth,y,turn=0){
  for(const s of [-1,1])for(let i=0;i<9;i++){
   const r=(i+.5)/9,b=s*(depth/2+1)*r,h=y+depth*.2*(1-r)**1.7;
   put(glass?0x80baca:slate,x+b*Math.sin(turn),h,z+b*Math.cos(turn),width+2,.19,(depth/2+1)/8,turn,s*.56*(1-r)**.7);
   for(const t of [-1,1]){
    const dx=t*(width/2+.89);
    put(0x536475,x+dx*Math.cos(turn)+b*Math.sin(turn),h+.15,z-dx*Math.sin(turn)+b*Math.cos(turn),.2,.3,(depth/2+1)/8,turn,s*.56*(1-r)**.7);
   }
  }
  put(slate,x,y+depth*.2,z,width+2.6,.43,.44,turn);
 }
 function column(x,z){
  put(stone,x,1,z,.68,.4,.68,0,0,pole);
  put(red,x,2.85,z,.42,3.6,.42,0,0,pole);
  for(let j=0;j<4;j++)put([teal,red,teal,cream][j],x,4.05+j*.2,z,.66+j*.22,.19,.7+j*.21);
 }
 if(oct){
  const radius=id==='yeoul'?5.36:4.4;
  put(wood,0,.78,0,radius*2,.24,radius*2,0,0,new T.CylinderGeometry(.5,.5,1,8));
  for(let i=0;i<8;i++){
   const a=(i+.5)*Math.PI/4,x=Math.sin(a),z=Math.cos(a);
   column(x*(radius-.72),z*(radius-.72));
   for(let j=0;j<3;j++)put([teal,red,cream][j],Math.sin(i*Math.PI/4)*(radius-.72)*.924,4.32+j*.2,Math.cos(i*Math.PI/4)*(radius-.72)*.924,radius*.7,.2,.33,i*Math.PI/4);
   if(i!==0)for(let j=0;j<2;j++)put(wood,Math.sin(i*Math.PI/4)*(radius-.72)*.924,1.23+j*.65,Math.cos(i*Math.PI/4)*(radius-.72)*.924,radius*.7,.15,j?.14:.55,i*Math.PI/4);
  }
  for(let j=0;j<12;j++){
   const r=1-j/12;
   put(j%2?slate:0x384c5c,0,5+2.9*(1-r)**1.75,0,(radius+1)*2*r,.45,(radius+1)*2*r,Math.PI/8,0,new T.CylinderGeometry(Math.max(0,.5-1/24/r),.5,1,8));
  }
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4,edge=(radius-.72)*.924;
   for(let j=-4;j<=4;j++){
    const b=a+j*.083;
    put(j%2?wood:teal,Math.sin(b)*2.84,4.71,Math.cos(b)*2.84,.115,.17,5.83,b,.043);
    if(i!==0)put(red,Math.sin(a)*edge+j*.29*Math.cos(a),1.59,Math.cos(a)*edge-j*.29*Math.sin(a),.073,.58,.073,a);
   }
   put(cream,0,4.54,0,.19,.11,2.25,a);
   put(teal,Math.sin(a)*1.15,4.6,Math.cos(a)*1.15,1,.23,.19,a);
  }
  for(let i=-14;i<=14;i++){
   const width=2*Math.sqrt(Math.max(0,(radius-.64)**2-(i*.31)**2));
   if(width)put(i%2?0xb6764a:0xbb8050,0,.907,i*.31,width,.015,.30);
  }
  put(0xb69754,0,8,0,.4,1,.4,0,0,pole);
 }else if(royal||glass){
  roof(0,0,w,d,5);
  for(const side of [-1,1]){
   for(let i=0;i<=6;i++)if(side<0||i!==3)column((i-3)*(w-1)/6,side*(d/2-.5));
   put(teal,0,4.68,side*(d/2-.5),w,.42,.49);
   for(let i=-15;i<=15;i++)put(wood,i*w/32,4.84,side*d/2,.16,.18,2.1);
   for(let i=0;i<16;i++){
    const x=(i-7.5)*w/16;
    if(side>0&&Math.abs(x)<2)continue;
    put(glass?0x80baca:0x732e26,x,2.63,side*(d/2-.66),w/16-.055,3.55,.08);
    for(const y of [1.4,3.2,4])put(glass?cream:wood,x,y,side*(d/2-.58),w/16,.065,.08);
   }
  }
  for(let i=-5;i<=5;i++){
   const x=i*w/11;
   put(wood,x,4.71,0,.12,.19,d);
   for(const sign of [-1,1]){
    put(glass?cream:teal,x,5.17+d*.077,sign*(d/2+1)*.48,.1,.12,(d/2+1)*1.06,0,sign*.31);
    if(royal)put(red,x,4.54,sign*3,.25,.14,1.1);
   }
  }
  for(const sign of [-1,1])for(let i=-4;i<=4;i++){
   const x=sign*(w/2-.52),z=i*d/9;
   put(glass?0x80baca:0x803529,x,2.67,z,.095,3.7,d/9-.04);
   put(wood,x,2.67,z+d/18,.19,3.7,.11);
  }
  if(royal){
   put(stone,0,.38,8,6.6,.75,6);
   roof(0,8,6.6,6,4.94,Math.PI/2);
   for(const x of [-2.8,2.8])for(const z of [7,10.5])column(x,z);
   for(let j=0;j<5;j++)put(stone,0,.075+j*.15,13-j*.4,4,.15,.48);
   put(red,0,1.25,-2.5,4,.9,1.3);put(wood,0,1.76,-2.5,4.29,.13,1.47);
  }else for(let i=0;i<72;i++){
   const x=(i%2?1:-1)*(2.5+Math.floor(i/12)*1.35),z=i%12-5.5;
   put(0x426c3f,x,1.24,z,1.7,1+i%4*.47,1.43,0,0,ball);
   for(let j=0;j<4;j++)put([0xffcb54,0xf28c95,cream][i%3],x+.48*Math.sin(i+j),1.8+i%4*.19,z+.43*Math.cos(j),.29,.28,.32,0,0,ball);
  }
 }else{
  const fort=id==='dangseong',museum=id==='fossil',stage=id==='lake',birds=id==='wetland',sand=id==='pinebeach';
  for(const s of [-1,1]){
   for(let j=0;j<5;j++)put(fort?stone:teal,s*6.4,2.99,j*2-4,.32,4.4,.32);
   for(let j=0;j<20;j++)put(wood,s*6.5,1.43,j*.48-4.6,.09,1.28,.1);
   put(wood,s*6.5,2.1,0,.2,.15,9.6);
  }
  if(fort){
   for(let j=0;j<9;j++)for(let i=-7;i<=7;i++)if(Math.abs(i)>1||j>6)put([0x736f60,0x928e7c,stone][(i+j+9)%3],i+(j%2)*.31,1+j*.52,-4,.98,.495,1.55);
   roof(0,0,14,9,5.2);
  }else{
   for(let j=0;j<29;j++){
    const x=j*.5-7,y=5.2+(stage?2*Math.cos(x*.22):sand?.19*x:0);
    put(museum?slate:j%2?wood:cream,x,y,0,.51,.21,10.4);
   }
   if(museum||birds||stage)for(let i=0;i<22;i++){
    const y=.9+i*.19;
    if(!birds||y<2.2||y>3.4)put(museum?0x934d39:birds?wood:slate,0,y,-4.8,14,.18,.22);
   }
   if(stage)for(let j=-5;j<=5;j++)put(0x91dadf,j,3,-4.5,.21,1.8+Math.sin(j),.18);
   if(museum)for(let i=-1;i<=1;i++){
    put(cream,i*4,1.3,-1,3,1,2.6);
    for(let j=0;j<6;j++)put(j%2?0xbf8b61:0xa96e45,i*4+.7*Math.cos(j),2,-1+.74*Math.sin(j),.61,.55,.64,0,0,ball);
   }
   if(id==='central')for(let i=0;i<20;i++){
    const x=Math.cos(i*.314)*2,z=Math.sin(i*.314)*2;
    put(0x78cce1,x,1.5,z,.1,1.4+Math.sin(i)*.6,.1,0,0,pole);
   }
   if(birds||sand)for(const x of [-3,3]){
    put(slate,x,1.57,-3,.14,1.55,.14,0,0,pole);
    for(const dx of [-.14,.14])put(slate,x+dx,2.38,-3,.22,.7,.22,0,Math.PI/2,pole);
   }
  }
 }
 for(const {geo,c,poses} of bins.values()){
  const mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({color:c,transparent:c===0x80baca,opacity:c===0x80baca?.42:1}),poses.length);
  poses.forEach((p,i)=>mesh.setMatrixAt(i,p));scene.add(mesh);
 }
 return w;
}

export function atlas27(renderer,stop){
 const panel=document.createElement('section');
 panel.id='atlas27';panel.hidden=true;
 panel.innerHTML=`<div><strong></strong><button>돌아가기</button></div><article><output></output><input type="range" min="0" max="100" value="0" aria-label="구간 위치"><nav><button></button><button></button><button>−</button><button>＋</button></nav><small></small></article>`;
 document.body.append(panel);
 const [back,next,mode,out,into]=panel.querySelectorAll('button'),q=k=>panel.querySelector(k),slider=q('input');
 let scene,cam,drag,az,el,zoom,id,land,terrain,index,inside,scale,focus,span,trace,marker,route,km,dirty;
 function clear(){
  scene?.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});
  scene=null;drag=null;
 }
 function close(){clear();panel.hidden=true;document.body.classList.remove('atlas27');}
 back.onclick=close;
 window.addEventListener('keydown',e=>{if(!scene)return;e.stopImmediatePropagation();if(e.key==='Escape'){e.preventDefault();close()}},true);
 panel.onpointerdown=e=>{if(e.target===panel){panel.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]}};
 panel.onpointerup=panel.onpointercancel=panel.onlostpointercapture=()=>drag=null;
 panel.onpointermove=e=>{
  if(!drag)return;
  az-=(e.clientX-drag[0])*.009;el=T.MathUtils.clamp(el+(e.clientY-drag[1])*.008,inside?-.75:.05,inside?.75:1.48);
  dirty=true;drag=[e.clientX,e.clientY];
 };
 function magnify(k){zoom=T.MathUtils.clamp(zoom*k,.65,inside?2:4);dirty=true}
 out.onclick=()=>magnify(.8);into.onclick=()=>magnify(1.25);
 panel.onwheel=e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.001))};
 function position(){
  const t=+slider.value/100;
  if(terrain){
   const p=trace.getPointAt(t);marker.position.copy(p);marker.position.y+=10;
   q('output').textContent=route[0]+' '+(index+1)+'  ·  '+Math.round(t*km)+' / '+km+' m  ·  추정 고도 '+Math.round(p.y/scale-3)+' m';
  }else q('output').textContent=inside?'입구에서 안쪽으로 · '+slider.value+'%':'외관 · 화면을 끌어 회전';
  dirty=true;
 }
 slider.oninput=position;
 function relief(){
  const sample=land.sample,geo=new T.PlaneGeometry(1,1,140,140),pos=geo.attributes.position,colors=[],c=new T.Color();
  for(let i=0;i<pos.count;i++){
   const x=(i%141-70)*15,z=(Math.floor(i/141)-70)*15,h=sample(x,z);
   pos.setXYZ(i,x,h*scale,z);
   c.set(0x83b69a).lerp(new T.Color(0x326d56),Math.min(1,h/75)).lerp(new T.Color(0xc3ab79),T.MathUtils.clamp((h-75)/100,0,1));
   if(h%10<.65)c.multiplyScalar(.77);colors.push(...c.toArray());
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
  scene.add(new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true})));
  for(const [j,r] of paths[id].entries()){
   const pts=[];
   for(let i=1;i<r[1].length;i++){
    const [a,b]=r[1][i-1],[x,z]=r[1][i],n=Math.ceil(Math.hypot(x-a,z-b)/6);
    for(let k=i===1?0:1;k<=n;k++){
     const u=a+(x-a)*k/n,v=b+(z-b)*k/n;
     pts.push(V(u,(sample(u,v)+3)*scale,v));
    }
   }
   if(pts.length<2)continue;
   if(index!==j){
    scene.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0xfff4ce})));continue;
   }
   route=r;trace=new T.CatmullRomCurve3(pts,false,'centripetal');trace.arcLengthDivisions=pts.length*3;
   km=Math.round(pts.reduce((a,p,i)=>i?a+Math.hypot(p.x-pts[i-1].x,p.z-pts[i-1].z):0,0));
   const bounds=new T.Box3().setFromPoints(pts),size=bounds.getSize(V());
   span=Math.max(size.x,size.z,size.y,270)*1.27;focus=bounds.getCenter(V());
   scene.add(new T.Mesh(new T.TubeGeometry(trace,pts.length*2,span*.005,6,false),new T.MeshBasicMaterial({color:0xffc240})));
   marker=new T.Mesh(new T.SphereGeometry(span*.022,18,12),new T.MeshBasicMaterial({color:0xf53f38}));scene.add(marker);
  }
 }
 function build(){
  clear();scene=new T.Scene();scene.background=new T.Color(terrain?0xe1ede6:0xc3dfef);
  scene.add(new T.HemisphereLight(0xfff9eb,0xe9dac6,1.77));
  const sun=new T.DirectionalLight(0xfff5e3,2.18);sun.position.set(-4,6,3);scene.add(sun);
  cam=new T.PerspectiveCamera(48,1,terrain?1:.035,terrain?18000:350);
  az=inside?0:terrain?.12:.44;el=inside?.01:terrain?.88:.31;zoom=1;
  slider.hidden=!terrain&&!inside;
  if(terrain)relief();else{span=architecture(scene,id)*1.47;focus=V(0,3,0)}
  next.textContent=terrain?'다음 구간':inside?'외관 보기':'안으로';
  mode.textContent=terrain?'높이 ×'+scale:'정면';
  q('small').innerHTML=terrain?'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> · SRTM 30 m · 주변 지도 구간, 통행 미확인':'설계도 없이 재구성한 관람용 모형';
  position();
 }
 next.onclick=()=>{if(terrain)index=(index+1)%Math.min(paths[id].length,3);else inside=!inside;slider.value=0;build()};
 mode.onclick=()=>{if(terrain){scale=scale===1?3:1;build()}else{az=0;el=inside?0:.15;zoom=1;dirty=true}};
 return {get active(){return !!scene},close,open(key,ground,map){
  if(!paths[key])return;
  stop();id=key;land=ground;terrain=map;inside=false;scale=1;slider.value=index=0;
  q('strong').textContent=map?document.querySelector('h1').textContent+' · 지형':labels[id];
  build();panel.hidden=false;document.body.classList.add('atlas27');
 },draw(){
  if(!dirty&&cam.aspect===innerWidth/innerHeight)return;
  dirty=false;cam.aspect=innerWidth/innerHeight;cam.fov=inside?Math.min(98,76/zoom):48;cam.updateProjectionMatrix();
  const dir=V(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));
  if(inside){
   cam.position.set(0,2.45,(id==='royal'?12:4)*(1-slider.value/100)-.35);
   cam.lookAt(cam.position.clone().sub(dir));
  }else{
   cam.position.copy(focus).addScaledVector(dir,span*1.24/Math.min(1,cam.aspect)/zoom);
   cam.lookAt(focus);
  }
  renderer.render(scene,cam);
 }};
}
