import * as T from './game/three.module.js'
import {bay} from './coast-map.js'
const views=[
 ['제부도등대',-42036,18,2338,-42083,5,2289],
 ['제부 마리나',-41759,23,2584,-41674,2,2517],
 ['해상 케이블카',-40991,51,2639,-40868,39,2537],
 ['전곡항',-39476,23,1422,-39418,1,1341],
 ['전곡항 갯벌',-39416,75,2013,-39219,0,1902],
 ['제부 해변',-42518,21,4912,-42439,7,4842],
 ['궁평항 피싱피어',-37269,23,9550,-37191,3,9469],
 ['백미리 갯벌',-37164,13,6577,-37065,1,6504],
 ['국화도 선착장',-47497,47,15560,-47722,7,15425],
 ['국화도와 매박섬',-47712,164,14963,-48104,6,14746],
 ['도지섬',-48581,99,16353,-48317,5,16043],
 ['입파도 홍암',-49825,40,9443,-49689,11,9560],
 ['입파도 등대',-49253,128,10267,-49417,78,10155],
 ['제부도 바닷길',-39645,24,2742,-39852,1,2664]]
const V=(...v)=>new T.Vector3(...v)
const ports=[[-37268,9528],[-37480,9680],[-39890,10950],[-43950,13450],[-46990,15280],[-47480,15457],[-47428,14960],[-47720,13630],[-48640,11670],[-49080,10880],[-49083,10675],[-48490,10670],[-45000,10660],[-39600,10100],[-37580,9650],[-37268,9528]]
// Round corners locally, without letting a long segment pull a turn onto land.
const route=new T.CurvePath()
let last=V(ports[0][0],0,ports[0][1])
const ends=[]
for(let i=1;i<ports.length;i++){
 const [x,z]=ports[i],p=V(x,0,z),q=ports[i+1]
 if(q){
  const next=V(q[0],0,q[1]),r=Math.min(72,last.distanceTo(p)*.26,p.distanceTo(next)*.26)
  const a=p.clone().lerp(last,r/last.distanceTo(p)),b=p.clone().lerp(next,r/p.distanceTo(next))
  route.add(new T.LineCurve3(last,a));route.add(new T.QuadraticBezierCurve3(a,p,b));last=b
 }else route.add(new T.LineCurve3(last,p))
 if(i%5===0)ends.push(route.getLength())
}
export const routeAt=f=>route.getPoint(Math.max(0,Math.min(1,f)))
const stops=[0,...ends.map(d=>d/ends.at(-1))]
export function cableAt(t){
 const q=Math.max(0,Math.min(t*6,5.999999)),i=Math.floor(q),f=q-i
 const [x,z]=bay.cable[i],[u,v]=bay.cable[i+1],h=[13,38,49,52,44,35,14]
 return V(x+(u-x)*f+1.65,h[i]*(1-f)+h[i+1]*f-18*f*(1-f)-2.48,z+(v-z)*f+2.73)
}
function craft(boat){
 const model=new T.Group()
 function box(color,x,y,z,w,h,d,roll=0){
  const a=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color,roughness:.6}))
  a.position.set(x,y,z);a.rotation.z=roll;model.add(a)
 }
 const ivory=0xfff7de,frame=0x213946,glass=0x20566b,sun=0xffac38
 if(!boat){
  box(frame,0,1.74,0,.14,1.58,.16)
  box(0x4f6772,0,2.46,0,.34,.22,.92)
  box(0x283e46,0,1.09,0,.33,.23,1.46)
  box(0xd9492d,0,-.87,0,2.48,.61,2.48)
  box(ivory,0,.9,0,2.51,.18,2.5)
  for(const s of [-1,1]){
   box(glass,s*1.19,.12,0,.07,1.41,2.27)
   box(glass,0,.12,s*1.19,2.28,1.41,.07)
   box(sun,0,-.53,s*1.24,2.36,.085,.05)
   box(frame,0,.12,s*1.236,.055,1.42,.055)
   box(frame,s*1.233,.12,0,.055,1.42,.055)
   box(0xd9e1de,0,.41,s*1.232,2.32,.046,.035)
   box(0xb4d6dc,s*1.232,.41,0,.035,.046,2.32)
   box(0x2f434d,0,-1.19,0,2.31,.11,2.3)
   for(let k=0;k<5;k++)box(0x962f29,.32+k*.14,-.9,s*1.247,.075,.16,.025)
   for(const j of [-1,1])box(frame,s*1.16,.12,j*1.16,.12,1.5,.12)
  }
 }else{
  const hull=new T.CylinderGeometry(1,.64,1.87,16),p=hull.attributes.position
  for(let i=0;i<p.count;i++){
   const z=p.getZ(i)
   p.setXYZ(i,p.getX(i)*2.27*(1-z*.24),p.getY(i)+.48*Math.max(0,z)**3,z*7.5)
  }
  hull.computeVertexNormals()
  const bottom=new T.Mesh(hull,new T.MeshStandardMaterial({color:0x145875}))
  bottom.position.y=.39;model.add(bottom)
  box(ivory,0,1.36,0,3.89,.22,8.04)
  box(ivory,0,2.35,-.45,3.05,2.1,3.14)
  box(0xe47739,0,3.54,-.45,3.47,.24,3.6)
  box(glass,0,2.85,1.145,2.76,.82,.08)
  box(glass,0,2.85,-2.05,2.76,.82,.08)
  box(ivory,0,2.85,-2.1,.095,.87,.1)
  for(let k=0;k<5;k++)box(0x91b5b0,-.46+k*.23,3.73,-.24,.13,.13,1.24)
  box(frame,0,4.84,-1.06,.1,2.4,.1)
  box(ivory,0,5.47,-1.06,1.95,.1,.14)
  box(sun,.52,5.91,-1.06,1,.47,.08)
  for(const s of [-1,1]){
   box(glass,s*1.55,2.85,-.45,.08,.83,2.68)
   box(ivory,s*.57,2.85,1.2,.085,.9,.07)
   box(ivory,s*1.89,1.96,0,.08,.07,7.93)
   for(const j of [-3.9,-2,0,2,3.9])box(ivory,s*1.89,1.7,j,.07,.55,.07)
   for(const j of [-2.8,-.4,1.8])box(frame,s*2.09,.94,j,.26,.72,.45)
   box(0x33878a,s*.77,1.74,-3.15,1.23,.57,1.1)
   for(let i=0;i<5;i++)box(0x195561,s*.77,1.52+i*.11,-3.716,1.24,.04,.032)
   box(0xf3dfbb,s*.77,2.06,-3.15,1.3,.1,1.14)
   box(frame,s*1.74,2.61,-3.96,.085,2.46,.085)
   box(0x89a7ac,0,3.82,-3.96,3.54,.085,.09)
   box(ivory,s*1.31,1.82,4.69,.065,.87,.075)
   box(ivory,s*1.3,2.26,4.35,.085,.08,1.21)
   box(0xf3b438,s*1.87,1.38,0,.11,.11,7.7)
   box(0x1b3e54,s*1.11,2.85,-2.12,.07,.88,.04)
   for(const j of [-3.3,-2.37]){
    const tyre=new T.Mesh(new T.TorusGeometry(.29,.09,6,16),new T.MeshStandardMaterial({color:0x242f39}))
    tyre.rotation.y=Math.PI/2;tyre.position.set(s*1.98,1.04,j);model.add(tyre)
   }
   const ring=new T.Mesh(new T.TorusGeometry(.34,.09,6,18),new T.MeshStandardMaterial({color:0xf76a27}))
   ring.rotation.y=Math.PI/2;ring.position.set(s*1.65,2.16,-1.48);model.add(ring)
  }
  const trail=new T.Mesh(new T.PlaneGeometry(8,22),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{age:{value:0}},vertexShader:'varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 st;uniform float age;void main(){float u=abs(st.x-.5);float w=sin(st.y*112.+sin(u*68.)+age*9.);float a=(1.-smoothstep(.012,.12,abs(u-.52+st.y*.38+.02*w)))*st.y;gl_FragColor=vec4(.83,.98,1.,a*.78);}' }))
  trail.rotation.x=-Math.PI/2;trail.position.set(0,.19,-13);model.add(trail);model.userData.trail=trail
 }
 return model
}
function cabinInterior(isBoat){
 const g=new T.Group(),mats=new Map()
 function box(c,x,y,z,w,h,d,angle=0){
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.64}))
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),mats.get(c))
  m.position.set(x,y,z);m.rotation.x=angle;g.add(m)
 }
 const iron=0x21343d,teal=0x0b5d60,ivory=0xe8dfcf
 const W=isBoat?1.51:1.2,H=isBoat?1.02:.93,L=isBoat?1.52:1.18
 box(iron,0,-H,0,W*2,.1,L*2)
 box(ivory,0,H,0,W*2,.1,L*2)
 for(const s of [-1,1]){
  for(const j of [-1,1]){
   box(iron,s*W,0,j*L,.13,2*H,.12)
   box(ivory,s*(W-.06),0,j*(L-.07),.051,2*H,.041)
   box(iron,0,j*(H-.08),s*L,2*W,.12,.1)
  }
  box(iron,s*W,0,0,.08,2*H,.075)
  box(iron,s*W,-.54,0,.09,.09,2*L)
  box(iron,0,-.53,s*L,2*W,.085,.083)
  box(isBoat?teal:0xc85533,0,-.78,s*L,2*W,.46,.11)
  box(0xf8eed3,0,.61,s*L,2*W,.038,.06)
  if(!isBoat){
   box(0x61737c,s*(W-.24),-.61,0,.44,.18,L*1.87)
   box(0x354e5c,s*(W-.11),-.36,0,.11,.43,L*1.9)
   box(0xd3dbdf,s*(W-.07),.36,0,.045,.04,L*1.93)
  }
 }
 if(isBoat){
  box(iron,0,-.65,1.21,2.81,.43,.49)
  box(0x354854,0,-.405,1.205,2.78,.09,.54,-.23)
  for(let i=0;i<2;i++){
   const X=i?.54:-.58
   box(iron,X,-.34,1.13,.49,.26,.09,.24)
   box(i?0x207576:0x416ba8,X,-.33,1.073,.433,.20,.018,.24)
   for(let n=0;n<7;n++)box(i?0x64e8af:0xb9d7f3,X-.155+n*.051,-.34+.038*Math.sin(n),1.05,.029,.045,.01)
  }
  const wheel=new T.Mesh(new T.TorusGeometry(.234,.025,8,30),new T.MeshStandardMaterial({color:0x273238}))
  wheel.position.set(0,-.5,.876);g.add(wheel)
  for(let n=0;n<3;n++){
   const a=n*2*Math.PI/3
   box(0x9babb2,.11*Math.cos(a),-.5+.11*Math.sin(a),.876,.212,.025,.027);g.children.at(-1).rotation.z=a
  }
  box(0x32414a,0,-.5,.876,.085,.085,.09)
 }
 return g
}

export function coastTour(params,drive,day){
 document.body.classList.add('coastOpen')
 const hint=document.createElement('div')
 hint.id='seaCaption'
 hint.innerHTML='<b>서해안</b><span>끌어서 둘러보기</span><button>시점 복원</button>'
 document.body.append(hint)
 let yaw=0,tilt=0,drag
 const reset=()=>{yaw=tilt=0;drag=null}
 hint.querySelector('button').onclick=reset
 const light=document.createElement('button'),hide=document.createElement('button')
 light.textContent=['아침','낮','노을','밤'][day.phase()]
 light.onclick=()=>{day.set(String((day.phase()+1)%4));light.textContent=['아침','낮','노을','밤'][day.phase()]}
 hide.textContent='전체 보기'
 hide.onclick=()=>{const hidden=host.classList.toggle('folded');hide.textContent=hidden?'조작 표시':'전체 보기'}
 hint.append(light,hide)

 const canvas=document.getElementById('world'),events=new AbortController()
 canvas.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  drag=[e.clientX,e.clientY,yaw,tilt];canvas.setPointerCapture(e.pointerId)
 },{signal:events.signal})
 canvas.addEventListener('pointermove',e=>{
  if(!drag||!e.isPrimary)return
  yaw=drag[2]+(e.clientX-drag[0])*.006
  tilt=Math.max(-.6,Math.min(.55,drag[3]+(e.clientY-drag[1])*.004))
 },{signal:events.signal})
 for(const k of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(k,()=>drag=null,{signal:events.signal})
 function turn(row){
  if(!yaw&&!tilt)return row
  const [label,x,y,z,u,h,v]=row,d=V(u-x,h-y,v-z),r=d.length()
  const theta=Math.atan2(d.x,d.z)+yaw,phi=Math.max(-1.28,Math.min(1.25,Math.asin(d.y/r)+tilt))
  return [label,x,y,z,x+r*Math.sin(theta)*Math.cos(phi),y+r*Math.sin(phi),z+r*Math.cos(theta)*Math.cos(phi)]
 }
 const host=document.createElement('div')
 host.id='coastNav'
 host.innerHTML=`<div class="shoreNav"><button data-do="prev" aria-label="이전 장소">‹</button><select aria-label="해안 전망 선택"></select><button data-do="next" aria-label="다음 장소">›</button><button data-do="drive">차로 복귀</button></div>
 <div class="shoreTrips"><button data-do="lift">케이블카 탑승</button><button data-do="boat">어선 탑승</button></div>
 <div class="riding"><div class="travelTitle"><strong></strong><button data-do="exit">내리기</button></div><input type="range" aria-label="이동 위치" min="0" max="1000" value="0"><div class="seaKeys"><button data-do="play">일시정지</button><button data-do="rate">1배</button><button data-do="eye">탑승 시점</button><button data-do="skip">다음 지점</button></div></div>`
 document.body.append(host)
 const $=s=>host.querySelector(s),btn=id=>$('[data-do="'+id+'"]'),picker=$('select'),slider=$('input')
 views.forEach(([name],i)=>picker.add(new Option(name,i)))
 let vista=({beach:5,port:3,cable:2,mud:4,gung:6,baek:7,guk:8,ippa:11,tide:13})[params.get('office')]||0
 let kind='',progress=0,rate=1,paused=false,eye=false,age=0,lastTime,active=true
 const ship=craft(true),lift=craft(false),bridge=cabinInterior(true),cabin=cabinInterior(false)
 picker.value=vista
 function go(i){reset();vista=(i+views.length)%views.length;picker.value=vista}
 picker.onchange=()=>{go(+picker.value);picker.blur()}
 function ride(k){
  reset();kind=k;host.classList.toggle('onboard',!!kind);progress=k==='boat'?(vista===8||vista===9||vista===10?stops[1]:vista===11||vista===12?stops[2]:0):.004
  paused=false;rate=1;eye=false;lastTime=null;sync()
 }
 function sync(){
  btn('play').textContent=paused?'출발':'일시정지';btn('rate').textContent=rate+'배'
  btn('eye').textContent=eye?'외부 시점':'탑승 시점'
  btn('skip').textContent=progress>=1?'처음으로':kind==='lift'?'도착지':'다음 항구'
 }
 function close(){
  if(!active)return
  if(ship.parent)ship.parent.userData.liftTrip=null
  document.body.classList.remove("coastOpen");events.abort();hint.remove();active=false;for(const obj of [ship,lift,bridge,cabin])obj.removeFromParent();host.remove()
 }
 slider.oninput=()=>{progress=+slider.value/1000;sync()}
 host.onclick=e=>{
  switch(e.target.dataset.do){
   case 'prev':go(vista-1);break
   case 'next':go(vista+1);break
   case 'drive':close();drive();break
   case 'boat':case 'lift':ride(e.target.dataset.do);break
   case 'exit':go(kind==='lift'?progress<.5?3:1:progress<stops[1]/2?6:progress<(stops[1]+stops[2])/2?8:progress<(stops[2]+1)/2?11:6);ride('');break
   case 'eye':eye=!eye;reset();break
   case 'play':if(progress>=1){progress=0;paused=false}else paused=!paused;break
   case 'rate':rate=rate===1?3:rate===3?6:1;break
   case 'skip':progress=progress>=1?0:kind==='boat'?stops.find(s=>s>progress+.0001)??1:1;paused=true;break
  }
  sync()
 }
 if(['lift','boat'].includes(params.get('ride')))ride(params.get('ride'))
 function frame(t){
  const phaseLabel=['아침','낮','노을','밤'][day.phase()]
  if(light.textContent!==phaseLabel)light.textContent=phaseLabel
  ship.visible=kind==='boat'&&!eye;lift.visible=kind==='lift'&&!eye
  bridge.visible=kind==='boat'&&eye;cabin.visible=kind==='lift'&&eye
  if(ship.parent)ship.parent.userData.liftTrip=kind==='lift'?progress:null
  if(!kind)return turn(views[vista])
  const boat=kind==='boat',model=boat?ship:lift,at=boat?routeAt:cableAt
  const dt=lastTime==null?0:Math.min(.45,(t-lastTime)*.001)
  lastTime=t
  if(!paused){age+=dt;progress=Math.min(1,progress+dt*rate/(boat?205:95));if(progress===1){paused=true;sync()}}
  const p=at(progress),dir=at(progress+.00025).sub(at(progress-.00025)).setY(0).normalize()
  if(boat)p.y=.085+.058*Math.sin(age*1.57)
  model.position.copy(p);model.rotation.set(0,Math.atan2(dir.x,dir.z),Math.sin(age*1.26)*(boat?.018:.009),'YXZ')
  if(boat){const trail=model.userData.trail;trail.material.uniforms.age.value=age;trail.visible=!paused}
  const moored=boat&&paused&&stops.some(s=>Math.abs(s-progress)<.00001)
  if(moored){
   const dest=progress===stops[1]?V(-47700,0,15419):progress===stops[2]?V(-49404,0,10350):V(-37187,0,9449)
   dir.copy(dest.sub(p).setY(0).normalize())
  }
  const room=boat?bridge:cabin
  room.position.copy(p);room.position.y+=boat?2.57:0
  room.rotation.set(0,Math.atan2(dir.x,dir.z),model.rotation.z,'YXZ')
  const cam=p.clone().addScaledVector(dir,eye?(boat?-.28:-.17):boat?-19:-9)
  const look=p.clone().addScaledVector(dir,eye?38:boat?6:3)
  if(!eye)cam.addScaledVector(V(-dir.z,0,dir.x),boat?8:4.5)
  cam.y+=eye?(boat?2.57:0):boat?8:3.1;look.y+=eye?(boat?.97:-5.25):boat?1.32:-1
  if(moored&&!eye){cam.y+=6;look.y+=2}
  slider.value=Math.round(progress*1000)
  $('strong').textContent=(moored?(progress===stops[1]?'국화도 도착':progress===stops[2]?'입파도 도착':'궁평항'):boat?(progress>=1?'궁평항 도착':progress<stops[1]?'궁평항 → 국화도':progress<stops[2]?'국화도 → 입파도':'입파도 → 궁평항'):'전곡 → 제부 케이블카')+'  '+Math.round(progress*100)+'%'
  return turn([kind,...cam.toArray(),...look.toArray()])
 }
 return {frame,close,attach(scene){if(active&&ship.parent!==scene)scene.add(ship,lift,bridge,cabin)}}
}
