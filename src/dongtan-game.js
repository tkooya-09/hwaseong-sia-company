import * as T from './game/three.module.js';
import {GLTFLoader} from './game/vendor/loaders/GLTFLoader.js';
import {MapDriver} from './map-drive.js';
import {RoadNetwork} from './road-network.js';

const $=id=>document.getElementById(id);
const geo=([x,z])=>[127.097+x/88600,37.2-z/111195];
const local=([lng,lat])=>[(lng-127.097)*88600,(37.2-lat)*111195];
const keys=new Set(), touches=new Map();
let cockpit=false;
function batch(){return {pos:[],uv:[],color:[],index:[]};}
function vertex(b,x,h,z,u,v,c){b.pos.push(x,h,z);b.uv.push(u,v);b.color.push(c.r,c.g,c.b);}
function quad(b,c,a,d,e,f,uv=[[0,0],[1,0],[1,1],[0,1]]){
 const i=b.pos.length/3;
 for(const [j,p] of [a,d,e,f].entries())vertex(b,...p,...uv[j],c);
 b.index.push(i,i+1,i+2,i,i+2,i+3);
}
function surface(b,ring,h,c){
 const pts=ring.map(p=>new T.Vector2(...p)), start=b.pos.length/3;
 for(const [x,z] of ring)vertex(b,x,h,z,0,0,c);
 for(const [a,d,e] of T.ShapeUtils.triangulateShape(pts,[]))b.index.push(start+a,start+e,start+d);
}
function mesh(scene,b,map){
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(b.pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2));g.setAttribute('color',new T.Float32BufferAttribute(b.color,3));g.setIndex(b.index);g.computeVertexNormals();
 scene.add(new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,map:map||null,side:T.DoubleSide})));
}
function facade(){
 const c=document.createElement('canvas');c.width=128;c.height=96;
 const g=c.getContext('2d');g.fillStyle='#ece8dc';g.fillRect(0,0,128,96);
 g.fillStyle='#c2c0b7';g.fillRect(0,89,128,7);
 for(const x of [10,72]){
 const glass=g.createLinearGradient(0,10,0,76);glass.addColorStop(0,'#759aa9');glass.addColorStop(.55,'#bed6dc');glass.addColorStop(1,'#536e7a');
 g.fillStyle='#646d72';g.fillRect(x,12,45,59);g.fillStyle=glass;g.fillRect(x+3,15,39,50);g.fillStyle='#e6e6dc';g.fillRect(x+21,15,3,50);g.fillRect(x-2,70,49,5);}
 const tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;return tex;
}
function city(scene,data,texture){
 const wall=batch(),flat=batch(),road=batch(),roadNodes=new Map(), trees=[],lamps=[];
 const asphalt=new T.Color('#454e56'),pave=new T.Color('#b6ada0'),yellow=new T.Color('#ecc861'),white=new T.Color('#f3f0df');
 for(const ring of data.parks)surface(flat,ring,.015,new T.Color('#86a875'));
 for(const ring of data.water)surface(flat,ring,.025,new T.Color('#6fa7b9'));
 for(const [i,[ring,h]] of data.buildings.entries()){
  const tint=new T.Color(['#ece9db','#c6d6db','#ead0bb','#c4c9c7','#d3dbdc'][i%5]);
  surface(flat,ring,h,new T.Color('#b0b8b6'));
  for(let j=0;j<ring.length;j++){
   const [x,z]=ring[j],[u,v]=ring[(j+1)%ring.length],n=Math.max(1,Math.round(Math.hypot(u-x,v-z)/5.6)),levels=Math.max(1,Math.round(h/3.2));
   quad(wall,tint,[x,0,z],[u,0,v],[u,h,v],[x,h,z],[[0,0],[n,0],[n,levels],[0,levels]]);
  }
 }
 for(const [,nodes,width] of data.roads){
  for(let j=1;j<nodes.length;j++){
   const a=data.points[nodes[j-1]],b=data.points[nodes[j]],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(!len)continue;
   const nx=-dz/len,nz=dx/len;
   function strip(r,h,color,start=0,end=len,offset=0){
    const pt=(t,w)=>[a[0]+dx*t/len+nx*(w+offset),h,a[1]+dz*t/len+nz*(w+offset)];
    quad(road,color,pt(start,-r),pt(start,r),pt(end,r),pt(end,-r));
   }
   if(width>=9 && len>=20){
    for(let t=12;t<len-5;t+=33){
     const x=a[0]+dx*t/len,z=a[1]+dz*t/len,r=width/2+1;
     trees.push([x+nx*r,z+nz*r]);lamps.push([x-nx*r,z-nz*r,nx,nz]);
    }
   }
   strip(width/2+1.6,.08,pave);strip(width/2,.13,asphalt);
   for(const id of [nodes[j-1],nodes[j]])roadNodes.set(id,Math.max(width,roadNodes.get(id)||0));
   if(width>=9){strip(.10,.18,yellow);for(let t=4;t<len-3;t+=12)strip(.09,.19,white,t,Math.min(t+4,len),width*.26);}
  }
 }
 for(const [id,width] of roadNodes){
  const [x,z]=data.points[id];const ring=Array.from({length:10},(_,i)=>[x+Math.cos(i*Math.PI/5)*width/2,z+Math.sin(i*Math.PI/5)*width/2]);
  surface(road,ring,.15,asphalt);
 }
 mesh(scene,flat);mesh(scene,wall,texture);mesh(scene,road);
 const obj=new T.Object3D();
 function instances(items,geometry,color,transform){
  if(!items.length){geometry.dispose();return;}
  const group=new T.InstancedMesh(geometry,new T.MeshLambertMaterial({color}),items.length);
  for(const [i,item] of items.entries()){
   obj.rotation.set(0,0,0);obj.scale.set(1,1,1);transform(item,i,obj);obj.updateMatrix();group.setMatrixAt(i,obj.matrix);
  }
  scene.add(group);
 }
 instances(trees,new T.CylinderGeometry(.14,.21,3.2,7),0x76644e,([x,z],i,o)=>o.position.set(x,1.6,z));
 instances(trees,new T.IcosahedronGeometry(1,1),0x588150,([x,z],i,o)=>{o.position.set(x,4.1,z);o.scale.set(2.1,2.5+(i%3)*.2,1.8);o.rotation.y=x;});
 instances(lamps,new T.CylinderGeometry(.08,.14,7,6),0x66747a,([x,z],i,o)=>o.position.set(x,3.5,z));
 instances(lamps,new T.BoxGeometry(.48,.19,2.1),0xc4c8bc,([x,z,nx,nz],i,o)=>{o.position.set(x+nx*.85,7,z+nz*.85);o.rotation.y=Math.atan2(nx,nz);});
}
// Keep only nearby blocks on the GPU, sharing one facade atlas across the district.
function streamCity(scene,data){
 const blocks=new Map(),loaded=new Map(),size=440,texture=facade();
 function block([x,z]){
  const key=Math.floor(x/size)+','+Math.floor(z/size);
  if(!blocks.has(key))blocks.set(key,{points:data.points,roads:[],buildings:[],parks:[],water:[]});
  return blocks.get(key);
 }
 for(const property of ['parks','water','buildings'])for(const item of data[property]){
  const ring=property==='buildings'?item[0]:item;
  if(ring.length>=3)block(ring[0])[property].push(item);
 }
 for(const [direction,nodes,width] of data.roads)for(let i=1;i<nodes.length;i++){
  block(data.points[nodes[i-1]]).roads.push([direction,[nodes[i-1],nodes[i]],width]);
 }
 let queue=[],previous='';
 return (x,z)=>{
  const col=Math.floor(x/size),row=Math.floor(z/size),key=col+','+row;
  if(key!==previous){
   previous=key;queue=[];
   const wanted=new Set();
   for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
    const id=(col+a)+','+(row+b);wanted.add(id);
    if(blocks.has(id)&&!loaded.has(id))queue.push({id,d:a*a+b*b});
   }
   queue.sort((a,b)=>b.d-a.d);
   for(const [id,group] of loaded)if(!wanted.has(id)){
    group.traverse(m=>{m.geometry?.dispose();m.material?.dispose();});scene.remove(group);loaded.delete(id);
   }
  }
  if(queue.length){const {id}=queue.pop(),group=new T.Group();city(group,blocks.get(id),texture);loaded.set(id,group);scene.add(group);}
 };
}
async function start(){
 const renderer=new T.WebGLRenderer({canvas:$('world'),antialias:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene();scene.background=new T.Color('#b9dbea');scene.fog=new T.FogExp2('#c8dfe6',.0012);
 scene.add(new T.HemisphereLight(0xfffaf0,0xa4ac93,1.8));
 const sun=new T.DirectionalLight(0xffe4bb,2.0);sun.position.set(-300,480,190);scene.add(sun);
 const ground=new T.Mesh(new T.PlaneGeometry(25000,25000),new T.MeshLambertMaterial({color:0x9eaf8d}));ground.rotation.x=-Math.PI/2;scene.add(ground);
 const response=await fetch('./data/dongtan-game.gz');if(!response.ok)throw Error('지도 데이터');
 const data=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();const stream=streamCity(scene,data);
 const network=new RoadNetwork({points:data.points.map(geo),ways:data.roads.filter(r=>r[3])});
 const spawn=[127.097,37.2],driver=new MapDriver(spawn,null,network);if(!driver.position)throw Error('출발 차도');
 const car=(await new GLTFLoader().loadAsync('./assets/sportscar/sportscar.glb')).scene;scene.add(car);
 const camera=new T.PerspectiveCamera(57,1,.15,5500);
 function resize(){renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();}resize();addEventListener('resize',resize);
 for(const button of document.querySelectorAll('[data-key]')){
  button.onpointerdown=e=>{button.setPointerCapture(e.pointerId);touches.set(e.pointerId,button.dataset.key);};
  button.onlostpointercapture=button.onpointercancel=button.onpointerup=e=>touches.delete(e.pointerId);
 }
 const alias={ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d',' ':'s'};
 onkeydown=e=>{const k=alias[e.key]||e.key.toLowerCase();if(['w','a','s','d','shift'].includes(k)){e.preventDefault();keys.add(k);}};
 onkeyup=e=>keys.delete(alias[e.key]||e.key.toLowerCase());onblur=()=>{keys.clear();touches.clear();driver.halt();};
 let notice=0;
 $('reset').onclick=()=>driver.place(spawn);
 $('turn').onclick=()=>{if(!driver.turnAround()){notice=performance.now()+2000;$('msg').hidden=false;$('msg').textContent='양방향 도로에서 정차 후 유턴하세요.';}};
 $('view').onclick=()=>{cockpit=!cockpit;$('view').textContent=cockpit?'차량 뒤':'운전석';};
 const atlas=document.createElement('canvas');atlas.width=atlas.height=1600;const ctx=atlas.getContext('2d');
 const mapPx=x=>800+x*.11;
 ctx.fillStyle='#c8d1b7';ctx.fillRect(0,0,1600,1600);ctx.strokeStyle='#5c6771';
 for(const [,ns,w] of data.roads){ctx.beginPath();ctx.lineWidth=Math.max(1,w*.11);ns.forEach((id,i)=>{const p=data.points[id];ctx[i?'lineTo':'moveTo'](mapPx(p[0]),mapPx(p[1]));});ctx.stroke();}
 const mini=$('mini').getContext('2d');let prev=performance.now();$('msg').hidden=true;
 function frame(t){
  const held=k=>keys.has(k)||Array.from(touches.values()).includes(k);
  driver.drive((t-prev)/1000,[Number(held('d'))-Number(held('a')),Number(held('w'))],held('shift'),0,held('s'));prev=t;
  const [x,z]=local(driver.point),dx=Math.sin(driver.heading),dz=-Math.cos(driver.heading);
  stream(x,z);car.visible=!cockpit;car.position.set(x,.2,z);car.rotation.y=Math.PI-driver.heading;
  camera.position.set(x-dx*(cockpit?-1:13),cockpit?1.6:6.8,z-dz*(cockpit?-1:13));camera.lookAt(x+dx*18,cockpit?1.5:1.8,z+dz*18);
  $('speed').textContent=Math.round(driver.speed*3.6)+' km/h';
  mini.drawImage(atlas,mapPx(x)-34,mapPx(z)-34,68,68,0,0,200,200);mini.save();mini.translate(100,100);mini.rotate(driver.heading);mini.beginPath();mini.moveTo(0,-14);mini.lineTo(9,10);mini.lineTo(-9,10);mini.closePath();mini.fillStyle='#e84132';mini.fill();mini.restore();
  if(notice&&t>notice){notice=0;$('msg').hidden=true;}renderer.render(scene,camera);requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
}
start().catch(error=>{$('msg').textContent='동탄 3D 장면을 열지 못했어요. '+error.message;});
