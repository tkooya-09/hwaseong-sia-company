import * as T from './game/three.module.js';
import {GLTFLoader} from './game/vendor/loaders/GLTFLoader.js';
import {label} from './garage-walk.js?v=trip4';

const shops=[
 {title:'시아 편의점',color:0x077769,trim:0xc7ed73,items:['딸기우유','삼각김밥','생수']},
 {title:'호숫가 카페',color:0x813f29,trim:0xffd89b,items:['코코아','레몬차','케이크']}
];
export function walkStore(canvas,walk){
 const ui=document.getElementById('shopPanel'),names=ui.querySelector('strong'),items=ui.querySelector('.products'),note=ui.querySelector('output');
 const cam=new T.PerspectiveCamera(52,1,.04,60);
 const rooms=[];
 let active=null,hero=null,goal=null,product=-1,giftIndex=-1,clock=0,order=false,loading;
 function build(kind,title){
  const spec=shops[kind],scene=new T.Scene(),cube=new T.BoxGeometry(),mats=new Map();
  scene.background=new T.Color(0xcbe4ed);
  const cylinder=new T.CylinderGeometry(.45,.5,1,18);
  function block(c,x,y,z,w,h,d,geo=cube){
   if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c}));
   const mesh=new T.Mesh(geo,mats.get(c));mesh.position.set(x,y,z);mesh.scale.set(w,h,d);scene.add(mesh);return mesh;
  }
  const wood=kind?0xa56c46:0x46747c,cream=0xffefd1;
  scene.add(new T.HemisphereLight(0xfff9ee,0xffdbc1,2.1));
  const key=new T.DirectionalLight(0xfff6e4,1.6);key.position.set(6,10,4);scene.add(key);
  block(0xf6edda,0,4.12,0,10,.18,10);
  block(0x8ba09b,0,-.14,0,40,.2,38);
  block(kind?0xddb784:0xe4eadc,0,-.06,0,10,.12,10);
  for(let i=-5;i<=5;i++)block(0xb3a78c,0,.002,i,10,.004,.018);
  block(kind?0xf6deb9:0xe2f0e4,0,2,-5,10,4,.14);
  block(spec.color,0,2.5,-4.87,10,1.1,.08);
  label(scene,title,0,2.5,-4.78,kind?'#813f29':'#077769');
  block(wood,0,.49,-2.88,6,.98,1);
  block(cream,0,1.03,-2.88,6.2,.12,1.14);
  block(spec.trim,0,.8,-2.36,6,.08,.05);
  block(0x24343a,1.9,1.37,-2.82,.75,.5,.13);
  block(0x96dccc,1.9,1.37,-2.74,.65,.39,.02);
  for(let i=-2;i<=2;i++){
   block(wood,i*1.6,3.6,-2.4,.035,.8,.035);
   block(spec.color,i*1.6,3.13,-2.4,.52,.32,.52,cylinder);
   block(0xffed9b,i*1.6,2.96,-2.4,.38,.06,.38,cylinder);
  }
  for(const side of [-1,1]){
   block(cream,side*5,2,0,.15,4,10);
   block(0x84c7cc,side*3.15,1.8,4.95,3.7,3.6,.12);
   block(spec.color,side*1.28,1.8,4.95,.15,3.6,.22);
   for(let i=0;i<3;i++){
    const z=i*2.1-1;
    if(kind){
     block(wood,side*3.35,.82,z,1.45,.12,1.45,cylinder);
     block(0x3c3930,side*3.35,.4,z,.17,.8,.17,cylinder);
     for(const k of [-1,1]){
      block(0x226257,side*3.35,.45,z+k*.77,.73,.15,.58);
      block(0x226257,side*3.35,.7,z+k*1.02,.73,.68,.1);
     }
     block(cream,side*3.35,1,z,.28,.24,.28,cylinder);
    }else{
     block(0xd2d9ce,side*3.85,.83,z,1.15,1.66,1.95);
     for(let j=0;j<4;j++){
      block(spec.color,side*3.64,.25+j*.46,z,1.12,.07,1.98);
      for(let k=0;k<5;k++)block([0xffbc30,0xe04a38,0x7ab8dc,0xa1c54c,0xe995a7][(k+i+j)%5],side*3.26,.46+j*.46,z-.76+k*.38,.27,.32,.3);
     }
    }
   }
  }
  block(spec.color,0,3.8,5,10,1.2,.26);
  label(scene,title,0,3.82,5.15,kind?'#813f29':'#077769');
  for(let i=-7;i<=7;i++)block(i%2?cream:spec.trim,i*.64,3.13,5.39,.64,.13,1.01).rotation.x=.16;
  const doors=[-1,1].map(k=>block(0xb0d6dc,k*.6,1.45,5,1.16,2.9,.09));
  // Fluted front and counter equipment.
  for(let i=0;i<30;i++)block(wood,-2.9+i*.2,.39,-2.35,.055,.71,.058);
  if(kind){
   block(0x453731,-2,1.45,-2.98,1.04,.67,.54);
   block(0xc4b49f,-2,1.65,-2.65,1.1,.22,.19);
   for(const x of [-2.28,-1.75]){
    block(0x32251d,x,1.46,-2.58,.08,.21,.09,cylinder);
    block(cream,x,1.21,-2.58,.2,.2,.2,cylinder);
    block(0x5c3520,x,1.314,-2.58,.16,.008,.16,cylinder);
   }
  }else{
   for(let j=0;j<3;j++){
    block(0xb6cbca,-2,1.16+j*.28,-2.85,1.3,.045,.64);
    for(let i=0;i<5;i++)block([0xfaab60,0x659da1,0xcc6459][j],-2.49+i*.24,1.3+j*.28,-2.75,.18,.21,.21);
   }
  }
  const goods=spec.items.map((_,i)=>{
   const x=i*.65-1.36;
   const c=block((kind?[0x824c31,0xffbe37,0xf29399]:[0xff83af,0x214c45,0x58b6f8])[i],x,1.33,-2.7,.43,.46,.43,(kind&&i!==2||!kind&&i===2)?cylinder:cube);
   block(cream,x,1.59,-2.7,.44,.06,.44,c.geometry);
   return c;
  });
  const shadow=block(0x9f947b,0,.018,0,.75,.017,.75,cylinder);
  const gifts=goods.map(o=>{const gift=o.clone();gift.visible=false;gift.scale.multiplyScalar(.55);scene.add(gift);return gift;});
  const front=scene.children.filter(o=>o.isMesh&&(o.position.z>4.8||o.position.y>4));
  return {scene,kind,doors,goods,shadow,gifts,front};
 }
 let serial=0,overview=false;
 const toggle=document.createElement('button');
 ui.firstElementChild.insertBefore(toggle,ui.querySelector('button'));
 const back=ui.firstElementChild.lastElementChild;
 toggle.onclick=()=>{overview=!overview;toggle.textContent=overview?'가까이':'전체 보기';};
 async function enter(kind,locationTitle){
  const token=++serial,title=locationTitle||shops[kind].title;
  overview=false;toggle.disabled=true;toggle.textContent='전체 보기';back.textContent=locationTitle?'편의시설 복귀':'산책로 복귀';
  walk.stop();
  if(rooms[kind]?.title!==title){
   const old=rooms[kind];
   if(old){
    if(hero)old.scene.remove(hero);
    old.scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});
   }
   rooms[kind]={...build(kind,title),title};
  }
  active=rooms[kind];clock=0;giftIndex=-1;product=-1;order=false;
  const spec=shops[kind];names.textContent=title;note.textContent='입장 중';items.replaceChildren();
  document.body.classList.add('shopping');
  for(const [i,name] of spec.items.entries()){
   const button=document.createElement('button');button.textContent=name;
   button.onclick=()=>{product=i;order=true;goal.set(0,.05,-1.55);note.textContent=name+' 받으러 가는 중';};
   items.append(button);
  }
  items.hidden=true;
  goal=new T.Vector3(0,.05,1);
  try{
   loading??=new GLTFLoader().loadAsync('./assets/sportscar/sportscar.glb').then(r=>r.scene.getObjectByName('Koriyo'));
   const model=await loading;if(!active||token!==serial)return;hero=model;
   active.scene.add(hero);hero.position.set(0,.05,8);hero.rotation.y=Math.PI;
  }catch{note.textContent='캐릭터를 불러오지 못했어요. 나가기 후 다시 시도하세요.';loading=null;}
 }
 function leave(){serial++;active=null;document.body.classList.remove('shopping');}
 document.getElementById('mart').onclick=()=>enter(0);
 document.getElementById('cafe').onclick=()=>enter(1);
 back.onclick=leave;
 window.addEventListener('keydown',e=>{if(active){e.stopImmediatePropagation();if(e.key==='Escape')leave();}},true);
 const ray=new T.Raycaster(),floor=new T.Plane(new T.Vector3(0,1,0),-.05);
 canvas.addEventListener('pointerdown',e=>{
  if(!active||items.hidden)return;
  const p=new T.Vector3();ray.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},cam);
  if(ray.ray.intersectPlane(floor,p)){
   goal.set(T.MathUtils.clamp(p.x,-1.85,1.85),.05,T.MathUtils.clamp(p.z,-1.7,3.5));
   order=false;note.textContent='바닥을 눌러 이동 · 메뉴를 골라 보세요';
  }
 },true);
 return {enter,get active(){return !!active;},draw(renderer,dt){
  if(!hero)return;
  const {kind,scene,shadow,doors}=active;
  const p=hero.position,d=goal.clone().sub(p);d.y=0;
  const moving=d.length()>.025;
  if(moving){clock+=dt;hero.rotation.y=Math.atan2(d.x,d.z);p.addScaledVector(d.normalize(),Math.min(p.distanceTo(goal),dt*2.45));}
  else if(items.hidden){toggle.disabled=false;items.hidden=false;note.textContent='바닥을 눌러 이동 · 메뉴를 골라 보세요';}
  else if(order){order=false;giftIndex=product;hero.rotation.y=0;note.textContent=shops[kind].items[product]+' 받았어요! · 게임 체험';}
  const swing=moving?Math.sin(clock*12):0;
  ['Left_hip','Right_hip','Left_shoulder','Right_shoulder'].forEach((joint,i)=>{hero.getObjectByName(joint).rotation.x=swing*[.58,-.58,-.52,.52][i];});
  p.y=.05+.04*Math.abs(swing);shadow.position.set(p.x,.015,p.z);
  doors.forEach((door,i)=>door.position.x=(i?1:-1)*(.6+1.2*T.MathUtils.clamp(8-p.z,0,1)));
  active.gifts.forEach((o,i)=>{
   o.visible=i===giftIndex;
   o.position.set(p.x+.17*Math.cos(hero.rotation.y)+.17*Math.sin(hero.rotation.y),p.y+.39,p.z+.17*Math.cos(hero.rotation.y)-.17*Math.sin(hero.rotation.y));
  });
  cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?77:57;cam.updateProjectionMatrix();
  active.front.forEach(o=>o.visible=!overview);
  if(overview){
   const distance=9+6/Math.max(.4,cam.aspect);
   cam.fov=2*Math.atan(Math.max(6.4/cam.aspect,6.7)/distance)*180/Math.PI;
   cam.updateProjectionMatrix();
   cam.position.set(0,1+distance*.79,distance*.613);
   cam.lookAt(0,1,0);renderer.render(scene,cam);return;
  }
  cam.position.set(p.x*.4,p.z>4?2.1:2.1+Math.min(1,4-p.z)*1.1,p.z+4.1);
  cam.lookAt(p.x*.65,cam.aspect>1?.15:.8,p.z-1.7);renderer.render(scene,cam);
 }};
}
