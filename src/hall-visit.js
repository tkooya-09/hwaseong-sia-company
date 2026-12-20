import * as T from './game/three.module.js';
import {GLTFLoader} from './game/vendor/loaders/GLTFLoader.js';
// Representative departments from the city's public floor guides. Local paths are game coordinates.
const offices={
 'ai-center':[37.200207,126.8299881,8.5,'#193574',['서버실','관제센터','AI스마트전략실 AI허브','대중교통과 첨단산업과 교통정책과 AI랩']],
 cityhall:[37.200554,126.829867,0,'#146359',['징수과 세정과 장애인복지과 위생정책과','중앙회의실 정책기획관 행정지원과','정보통신과 홍보담당관 균형발전과 통합돌봄과','건축과 기후환경정책과 자치분권과','대회의실 안전정책과 복지정책과 도시정책과']],
 'dongtan-office':[37.19678,127.096186,0,'#973a3f',['그린파킹파크 로비','트램건설추진단','차량등록과(차량등록2팀) NH농협은행','돌봄복지과 가정보육과 도시환경과','민원여권과 세무과','안전건설과 도시건축과','자치행정과 경제교통과 중회의실 구청장실','대회의실 직원식당']],
 'manse-office':[37.135046,126.924616,0,'#185382',['민원토지과 자치행정과 경제교통과 안전건설과 돌봄복지과 환경관리과 세무1과 도시건축과 허가민원1과']],
 'byeongjeom-office':[37.2085,127.035905,-3,'#226663',['민원토지과 자치행정과 도시건축과','세무과 안전건설과 경제환경과','돌봄복지과 대강당']],
 'hyohaeng-office':[37.208963,126.958883,-4,'#37546b',['민원토지과 세무과 전자민원발급실 농협','안전건설과 돌봄복지과 도시건축과 소회의실','자치행정과 구청장실 경제환경과 자살예방센터 영상회의실 중회의실','대회의실 구내식당']]
};
const el=id=>document.getElementById(id);
function dispose(group){
 group?.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose();}});
}
// District floor guides: www.hscity.go.kr/{district}/intro/{code}ItOfficeGdcc.jsp
const addresses={
 'dongtan-office':'동탄구 동탄역로 122',
 'byeongjeom-office':'병점구 병점3로 23',
 'manse-office':'만세구 향남읍 향남로 470',
 'hyohaeng-office':'효행구 봉담읍 최루백로 165'
};
function lobby(name,color,level,rooms,id){
 const s=new T.Scene(),cube=new T.BoxGeometry(),mat=new Map();
 s.background=new T.Color('#c2dfef');
 s.add(new T.HemisphereLight(0xfffaf4,0xe4ebf7,2.1));
 const sun=new T.DirectionalLight(0xfff2dd,1.6);sun.position.set(-5,8,6);s.add(sun);
 function box(c,x,y,z,w,h,d){
  if(!mat.has(c))mat.set(c,new T.MeshLambertMaterial({color:c}));
  const m=new T.Mesh(cube,mat.get(c));m.position.set(x,y,z);m.scale.set(w,h,d);s.add(m);return m;
 }
 function sign(label,x,y,z,w,h,bg=color,angle=0){
  const cv=document.createElement('canvas');cv.width=1024;cv.height=Math.round(1024*h/w);
  const ctx=cv.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,1024,cv.height);
  ctx.fillStyle='white';ctx.font='700 '+Math.round(cv.height*.62)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,512,cv.height*.5,960);
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));
  m.position.set(x,y,z);m.rotation.y=angle;s.add(m);
 }
 const wood='#c79d75',trim='#384f5e',pale='#f2f0e9';
 box('#e4e3dc',0,.03,13,16,.1,18);box(pale,0,4.25,13,16,.2,18);
 for(let i=-7;i<=7;i++)box('#c3c5c2',i,.082,13,.014,.003,18);
 for(let z=5;z<22;z++){
  box('#c3c5c2',0,.082,z,16,.003,.014);
  if(z%3===0)for(let i=-1;i<=1;i++)box('#ffffff',i*4,4.13,z,2,.05,.47);
 }
 box(pale,0,2,4,16,4.4,.22);
 for(let i=-17;i<=17;i++)box(wood,i*.18,2.1,4.22,.14,4.2,.23);
 sign(name+'   '+level+'F',0,2.9,4.36,5.2,.89);
 box(wood,0,.58,7,5.4,1,1.2);box(trim,0,1.12,7,5.65,.1,1.37);
 sign(level===1?'종합안내   INFORMATION':'층별 안내',0,.65,7.61,2.7,.47);
 for(const k of [-1,1]){
  box(trim,k*1.45,1.42,7,.7,.44,.12);
  box('#a1bdc6',k*5.4,1.43,4.25,2.2,2.8,.15);
  box(trim,k*5.4,1.43,4.36,.045,2.8,.04);
  sign('승강기',k*5.4,3.13,4.36,1.8,.45);
  box(pale,k*7.9,2,13,.23,4.4,18);
  for(let j=0;j<5;j++){
   const z=6.6+j*3.12;
   box(trim,k*7.7,1.48,z,.21,2.87,2.83);
   for(const a of [-1,1])box('#78a0ae',k*7.57,1.5,z+a*.67,.08,2.63,1.28);
   box(wood,k*7.53,1.42,z,.1,.14,2.83);
   sign(rooms[j*2+(k>0?1:0)]||'화성특례시',k*7.49,3.21,z,2.75,.56,color,-k*Math.PI/2);
  }
  for(const z of [10,16]){
   box(wood,k*6,.49,z,1.1,.24,3.2);box(color,k*6.48,.94,z,.16,.86,3.2);
   for(const a of [-1,1])box(trim,k*6,.26,z+a*1.28,.8,.45,.1);
  }
  for(const z of [8,13,19]){
   box('#eae5dc',k*6,.44,z,.68,.74,.68);
   for(let j=-2;j<=2;j++)box(j%2?'#488466':'#285d48',k*6+j*.11,1.15,z,.17,1.05-Math.abs(j)*.14,.4).rotation.z=-j*.26;
  }
  box('#86acbb',k*4,2,22,7.9,4,.2);
 }
 for(let i=-4;i<=4;i++)box(trim,i*1.88,2,21.82,.09,4,.1);
 sign('출구   EXIT',0,3,21.68,2.1,.52,color,Math.PI);
 for(let j=0;j<Math.ceil(rooms.length/3);j++)sign(rooms.slice(j*3,j*3+3).join('   ·   '),0,2.13-j*.5,4.37,6,.48,trim);
 if(addresses[id]){
  // Freestanding directory to the right of the central walking path.
  const x=3.45,z=10.8;
  box(trim,x,.15,z,2.85,.14,.72);
  box(trim,x,1.53,z,2.72,2.66,.17);
  box('#f9faf6',x,1.54,z+.09,2.61,2.52,.025);
  const row=(label,y,h,bg)=>sign(label,x,y,z+.11,2.5,h,bg);
  const main=id==='manse-office';
  row(name+'  |  '+(main?'본관 1층 동측':level+'층'),2.55,.38,color);
  row(addresses[id],2.18,.27,trim);
  for(let j=0;j<rooms.length;j+=3)row(rooms.slice(j,j+3).join(' · '),1.83-j*.093,.24,'#27544e');
  if(main){
   row('남양 현장민원실은 별도 청사입니다',.88,.22,'#79442d');
   row('남양읍 역골동로 112-34  4층',.59,.24,trim);
  }
 }
 return s;
}
export function visitHall(id,name,scene,walk,{box,textSign,tree}){
 const [lat,lng,door,color,floors]=offices[id],stadium=id==='manse-office',deck=id==='dongtan-office';
 const side=deck||id==='hyohaeng-office'?-1:1,extent=stadium?31:deck?14:20;
 const btn=el('enterHall'),floor=el('hallFloor'),body=document.body;
 el('roadview').href='https://map.kakao.com/link/roadview/'+lat+','+lng;
 floor.replaceChildren(...floors.map((r,i)=>new Option((i+1)+'층  ·  '+r.replaceAll(' ',' / '),i)));
 floor.disabled=floors.length===1;
 const n=stadium?9:deck?4:6;
 box('#515b65',0,.05,20.5,extent*2,.12,13.4);
 // Continue the entry lane into a two-way frontage road outside the visitor lot.
 // Keep the road beside the whole campus even when the visitor parking row is short.
 const setback=({cityhall:62,'dongtan-office':52,'manse-office':139,'byeongjeom-office':45,'hyohaeng-office':38})[id]||extent+13.5;
 const road=side*setback,extension=setback-extent-13.5;
 if(extension>0){
  const mid=side*(extent+9+extension/2);
  box('#505b64',mid,.048,23.5,extension,.12,7.4);
  for(const k of [-1,1])box('#c3c7c1',mid,.16,23.5+3.74*k,extension,.18,.24);
  for(let j=0;j<extension-1;j+=4)box('#fff7da',side*(extent+9.8+j),.133,23.5,1.55,.02,.09);
 }
 box('#505b64',side*(extent+4.5),.048,23.5,9.02,.12,7.4);
 box('#414e58',road,.05,23.5,9,.12,280);
 for(const a of [-1,1]){
  box('#e7b43e',road+a*.12,.127,23.5,.085,.018,280);
  if(a===side)box('#f8f5eb',road+a*4.18,.13,23.5,.11,.018,280);
  else for(const q of [-1,1])box('#f8f5eb',road+a*4.18,.13,23.5+q*72,.11,.018,136);
  // Kerbs and inset storm grates stop short of the crossing.
  box('#c4c5ba',a*(extent+1.45)/2,.16,13.76,extent-1.45,.17,.27);
  for(let j=5;j<extent;j+=7){
   box('#27343c',a*j,.124,14.01,.95,.018,.22);
   for(let k=-4;k<=4;k++)box('#879398',a*j+.1*k,.137,14.01,.04,.015,.23);
  }
  const x=side*(extent+4.5),z=23.5+a*1.73,dir=a*side;
  box('#f9f8ed',x,.136,z,2.36,.02,.16);
  for(const k of [-1,1])box('#f9f8ed',x+dir*.81,.136,z+k*.28,.97,.02,.16,k*dir*.64);
  box('#c3c7c1',x,.16,23.5+a*3.74,8.96,.18,.24);
 }
 for(let j=0;j<4;j++)box('#fff7da',side*(extent+1.15+j*2.12),.133,23.5,1.08,.02,.09);
 box('#fbf9ef',side*(setback-5.2),.145,25.24,.22,.022,3.15);
 // The bay opposite the moving car is always clear. Mark its transfer strip.
 const ax=-side*3;
 box('#286ca5',ax,.132,17.04,2.79,.016,4.53);
 const mark=textSign('',ax-side*.29,.158,17.12,1.66,1.66,'#286ca5','#ffffff');
 mark.rotation.x=-Math.PI/2;
 // Draw in normalized coordinates so mobile emoji fonts cannot replace or squash the marking.
 const canvas=mark.material.map.image,pen=canvas.getContext('2d');
 pen.scale(canvas.width/100,canvas.height/100);
 pen.strokeStyle=pen.fillStyle='#ffffff';pen.lineCap=pen.lineJoin='round';pen.lineWidth=7;
 pen.beginPath();pen.arc(38,15,9,0,Math.PI*2);pen.fill();
 pen.beginPath();pen.arc(37,64,24,.36,Math.PI*1.42);pen.stroke();
 pen.beginPath();pen.moveTo(39,29);pen.lineTo(44,53);pen.lineTo(66,53);pen.lineTo(80,79);pen.lineTo(90,75);
 pen.moveTo(42,37);pen.lineTo(63,37);pen.stroke();
 mark.material.map.needsUpdate=true;
 for(let i=0;i<11;i++)box('#f5f7f3',ax+side*1.04,.15,15.19+i*.37,.67,.015,.083,-side*.52);
 box('#f5f7f3',ax+side*.69,.15,17.04,.075,.015,4.51);
 for(let j=-n;j<=n;j++){
  const x=j*3;
  if(j!==0){
   for(const a of [-1,1])box('#faf9e9',x+a*1.46,.12,16.9,.07,.014,5.5);
   box('#eeeedd',x,.12,14.2,2.93,.014,.09);
   box('#252c33',x,.2,14.83,1.8,.17,.17);
   for(const a of [-1,1])box('#ffc541',x+a*.53,.21,14.83,.32,.19,.18);
   if(Math.abs(j)>1&&j%3!==0){
    const c=['#ebebe6','#233343','#a5b1b7','#fcfcfa'][Math.abs(j+2)%4];
    const high=j%2===0,roof=high?1.67:1.47;
    box('#26303b',x,.41,17,1.77,.27,4.2);
    box(c,x,.76,17,1.85,.62,4.33);
    box('#273d4c',x,1.23,17,1.68,roof-1.04,2.38);
    box(c,x,roof,17,1.65,.085,2.45);
    box('#37424d',x,.59,19.19,1.76,.09,.07);
    box('#f1efe9',x,.77,19.19,.5,.14,.04);
    for(const a of [-1,1]){
     box('#992634',x+a*.61,.947,19.19,.51,.125,.07);
     box('#f75e45',x+a*.78,.91,19.24,.16,.05,.04);
     box('#274052',x,1.05+(roof-1.05)/2,17+a*1.4,1.59,Math.hypot(.45,roof-1.05),.08,0,-a*Math.atan2(.45,roof-1.05));
     for(const b of [-1,1]){
      box('#1d2326',x+a*.86,.44,17+b*1.39,.26,.59,.61);
      box('#99a8b2',x+a*.995,.44,17+b*1.39,.033,.34,.36);
      box(c,x+a*.81,(roof+1.03)/2,17+b*1.4,.09,Math.hypot(.45,roof-1.05),.09,0,-b*Math.atan2(.45,roof-1.05));
     }
     box(c,x+a*.85,1.25,17,.08,roof-1,.1);
     box(c,x+a*.96,1.16,16.2,.21,.14,.22);
    }
   }
  }
  box('#f9d459',x,.12,26.69,2.88,.015,.09);
 }
 for(let j=0;j<14;j++)box('#f8f6ec',0,.13,14.4+j*.89,2.35,.018,.41);
 // Aim each tile along the approach, including the offset AI entrance.
 const landing={cityhall:3.4,'ai-center':1.58,'dongtan-office':2.5,
  'byeongjeom-office':2.4,'hyohaeng-office':2.8,'manse-office':1.7}[id];
 const approach=landing+1.34;
 const dz=14.12-landing,len=Math.hypot(door,dz),yaw=-Math.atan2(door,dz);
 const count=Math.ceil(len/.41),step=len/count;
 for(let n=0;n<count;n++){
  const u=(n+.5)/count,x=door*(1-u),z=landing+dz*u;
  box('#e7ae40',x,.09,z,.38,.034,step-.015,yaw);
  for(const off of [-.12,0,.12]){
   const px=x+off*Math.cos(yaw),pz=z-off*Math.sin(yaw);
   if(n===0||n===count-1){
    for(const v of [-.11,0,.11])box('#ffda75',px+v*Math.sin(yaw),.115,pz+v*Math.cos(yaw),.065,.016,.065,yaw);
   }else box('#f5c75d',px,.114,pz,.042,.015,step-.06,yaw);
  }
 }
 for(const k of [-1,1]){
  box('#506378',k*3,.58,13.3,.19,1,.19);
  box('#fbd266',k*3,.94,13.3,.21,.15,.21);
  for(let j=0;j<5;j++)tree(k*(5+j*3.6),39,4+j%3);
 }
 if(deck){
  box('#c7cccf',0,3.68,16.8,28,.37,5.9);
  for(const a of [-1,1]){
   box('#536876',0,3.73,16.8+a*2.94,28.16,.51,.16);
   box('#e6e9e9',0,3.96,16.8+a*3.04,28.26,.11,.18);
   box('#5c6f79',0,3.34,16.8+a*2.44,27.9,.34,.28);
  }
  for(let j=-6;j<=6;j++){
   box('#98a8af',j*2.2,3.91,16.8,.09,.11,5.78);
   box('#657681',j*2.2,3.4,16.8,.16,.18,5.38);
   if(j%2===0)box('!#fff4d9',j*2.2,3.27,16.8,.17,.085,1.94);
  }
  for(let j=-4;j<=4;j+=2)for(const z of [14.4,19.3])if(j){
   box('#e3e5e2',j*3+.5*Math.sign(j)*3,1.8,z,.38,3.5,.38);
   box('#c64137',j*3+.5*Math.sign(j)*3,1.4,z,.4,.4,.4);
  }
 }
 const sx=side*(extent-2);
 box('#304654',sx,1.58,19.85,.14,3,.14);
 textSign(stadium?'P   동측 출입구':deck?'P   그린파킹파크':'P   방문 주차',sx,2.86,20,3.7,.94,'#165684','white');
 if(addresses[id]){
  box('#304654',sx,2.05,19.92,3.72,.58,.1);
  textSign(addresses[id],sx,2.05,20,3.67,.54,'#203f53','white');
 }
 const car=new T.Group();scene.add(car);
 const fallback=new T.Mesh(new T.BoxGeometry(1.87,.88,4.27),new T.MeshStandardMaterial({color:'#be1d34'}));fallback.position.y=.57;car.add(fallback);
 let driver,closed=false,inside=null,start=0,guide=false;
 new GLTFLoader().loadAsync('./assets/sportscar/sportscar.glb').then(({scene:m})=>{
  if(closed){dispose(m);return;}
  car.remove(fallback);dispose(fallback);
  const bounds=new T.Box3().setFromObject(m),center=bounds.getCenter(new T.Vector3());
  m.position.set(-center.x,-bounds.min.y,-center.z);car.add(m);driver=m.getObjectByName('Koriyo');if(driver)driver.visible=!!start;
 }).catch(()=>{});
 const path=new T.CatmullRomCurve3([[extent+6,23.5],[12,23.5],[7,23.5],[4.2,22.3],[3,19.6],[3,17]].map(([x,z])=>new T.Vector3(side*x,.13,z)));
 function drive(t){
  car.position.copy(path.getPointAt(t));
  const d=path.getTangentAt(t);car.rotation.y=Math.atan2(d.x,d.z);
 }
 drive(1);
 function reset(){
  start=0;guide=false;body.classList.remove('parking','indoor');walk.inside=false;
  dispose(inside);inside=null;floor.selectedIndex=0;drive(1);
 }
 function park(){
  if(start){finish();return;}
  if(driver)driver.visible=true;start=performance.now()||1;body.classList.add('parking');drive(0);
 }
 function finish(){
  if(driver)driver.visible=false;drive(1);start=0;body.classList.remove('parking');walk.start(id);
  Object.assign(walk.pos,{carSide:side,x:side*1.36,z:17,pitch:.11});
 }
 function moveIndoor(){
  walk.stop();guide=false;dispose(inside);
  inside=lobby(name,color,floor.selectedIndex+1,floors[floor.selectedIndex].split(' '),id);
  body.classList.add('indoor');walk.inside=true;
  Object.assign(walk.pos,{x:0,z:16,yaw:0,pitch:.025});
  btn.textContent='밖으로 나가기';
 }
 floor.onchange=moveIndoor;
 const near=()=>Math.hypot(walk.pos.x-door,walk.pos.z-approach)<1.65;
 btn.onclick=()=>{
  walk.stop();
  if(inside){
   reset();Object.assign(walk.pos,{x:door,z:approach,yaw:Math.PI,pitch:.04});
  }else if(near())moveIndoor();
  else guide=!guide;
 };
 return {park,finish,reset,close(){closed=true;reset();floor.onchange=btn.onclick=null;},
  get parking(){return !!start;},
  camera(cam,t){
   const u=Math.min(1,Math.max(0,(t-start)/5100));
   drive(u*(1.45-.45*u));
   const p=car.position;cam.position.set(p.x+side*1.2,5.6,p.z+10.3);cam.lookAt(p.x-side*.55,1.32,p.z-2.3);
   if(u===1)finish();
  },
  update(dt){
   if(inside)return inside;
   const p=walk.pos;
   if(guide){
    const dx=door-p.x,dz=p.z-approach;
    p.yaw=Math.atan2(dx,dz);p.pitch=.09;
    const d=Math.min(1,dt*4.6/Math.max(.001,Math.hypot(dx,dz)));
    p.x+=dx*d;p.z-=dz*d;if(near())guide=false;
   }
   btn.textContent=near()?'청사 입장':guide?'걷기 중지':'현관으로 걷기';
   return scene;
  }};
}
