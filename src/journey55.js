import * as T from './game/three.module.js'
import {campus,sign,boxes} from './workplace55.js'
import {sites,lines} from './work-lines.js'
import {crowd} from './crossing-people.js?v=studio72'
import {trip,phases} from './day-trip.js'
const $=q=>document.querySelector(q),canvas=$('canvas'),select=$('select'),range=$('input')
const query=new URLSearchParams(location.search),buttons=[...document.querySelectorAll('nav button')]
const renderer=new T.WebGLRenderer({canvas,antialias:true})
renderer.setPixelRatio(Math.min(1.7,devicePixelRatio))
const scene=new T.Scene(),cam=new T.PerspectiveCamera(48,1,.12,320)
const light=new T.DirectionalLight(0xffefd3,2.1)
light.position.set(-23,42,-25)
scene.add(light,new T.HemisphereLight(0xffffff,0xc7d9e5,1.74))
const b=boxes(scene)
b(60,-.18,0,420,.32,220,0x739c66)
b(60,.01,-2,400,.04,9,0x414b55)
b(60,.1,8.6,400,.2,12.4,0xc5c6bc)
b(60,.1,-9,400,.2,5,0xc5c6bc)
b(60,.035,-2,400,.02,.105,0xffbb33)
for(const z of [2,-6])b(60,.035,z,400,.02,.12,0xf6f1de)
for(let i=-55;i<215;i+=3){
 b(i,.205,8.55,.022,.01,12,0x9ca6a9)
 b(i,.21,5.7,3,.03,.24,0xeab94e)
}
for(let i=-60;i<236;i+=15){
 const height=9+Math.abs(Math.sin(i))*20
 b(i,height/2,61,14,height,24,0xefe9dc)
 for(let j=2;j<height;j+=3)b(i,j,48.94,11,1.6,.14,0x7799ab)
}
for(let i=22;i<=110;i+=22){
 b(i,5,25,21,10,18,0xebe7db)
 for(let j=0;j<3;j++){
  b(i,1.6+3*j,15.9,19,2.45,.22,0x487180)
  for(let u=-9;u<10;u+=3)b(i+u,1.6+3*j,15.7,.12,2.55,.18,0xd8ebf1)
 }
 b(i,3.11,15.36,20,.26,1.5,0x197a74)
}
const trunk=new T.CylinderGeometry(.13,.22,3,8),leaf=new T.IcosahedronGeometry(1,1)
const bark=new T.MeshStandardMaterial({color:0x76543f}),leaves=[0x46915b,0x287845,0x80aa52].map(color=>new T.MeshStandardMaterial({color,flatShading:true}))
for(let i=-33;i<190;i+=9){
 const z=i%2?12:38
 if(Math.abs(i-143)<5||Math.abs(i+8)<5||Math.abs(i-5)<3||Math.abs(i-126)<3)continue
 const m=new T.Mesh(trunk,bark);m.position.set(i,1.65,z);scene.add(m)
 for(let j=0;j<3;j++){
  const a=new T.Mesh(leaf,leaves[j]);a.position.set(i+j-1,3.7+(j===1?1:0),z+j%2)
  a.scale.set(1.42,1.9,1.47);scene.add(a)
 }
}
for(let i=0;i<4;i++){
 const x=2+42*i
 b(x-3,1.7,6.6,.13,3,.13,0x203443)
 b(x-3,2.7,6.6,.8,1,.22,0x086b78)
 b(x-3,2.87,6.6,.84,.2,.27,0xffffff)
 b(x,3.25,7.9,5.1,.17,2.22,0x1c5960)
 for(const dx of [-2.15,2.15])b(x+dx,1.7,8.6,.12,3,.12,0x335462)
 b(x,.65,8,3.4,.16,.58,0x9a6034)
}
b.finish()
const house=new T.Group(),a=boxes(house)
a(0,10,-6,18,20,12,0xefe6dd)
for(let j=0;j<6;j++)for(const x of [-6,0,6]){
 if(!j&&!x)continue
 a(x,j*3.1+2,.1,4.4,2.22,.22,0x447080)
 a(x,j*3.1+2,.22,.1,2.22,.1,0xffffff)
 a(x,j*3.1+.93,.35,5,.2,.9,0xdde6e8)
}
a(0,1.8,.12,3.8,3.6,.3,0x214352);a(0,3.6,.68,5,.22,2,0x273d44)
a.finish();sign(house,'101동',0,4.23,.4,4,1.1);house.rotation.y=Math.PI;scene.add(house)
const bus=new T.Group(),body=boxes(bus)
body(0,.99,0,10.4,1.25,2.55,0x057c78)
body(0,2.09,-.64,10.3,1.44,1.22,0x142c3d)
for(const x of [-5.1,5.1])body(x,2.09,0,.13,1.44,2.5,0x142c3d)
const glass=new T.Mesh(new T.BoxGeometry(10.25,1.4,.02),new T.MeshStandardMaterial({color:0x557989,transparent:true,opacity:.27}))
glass.position.set(0,2.13,1.26);bus.add(glass)
const doors=[]
for(const side of [-1,1]){
 for(let i=-4;i<=4;i++)body(i*1.09,2.14,side*1.26,side===1?.065:.98,1.15,.03,0x39576a)
 body(0,1.36,side*1.28,10.33,.16,.06,0xebf9ec)
 body(0,2.87,side*1.27,10.3,.18,.04,0xf8fbf7)
 for(const x of [-3.36,2.06]){
  for(const [rad,color] of [[.51,0x192128],[.28,0xb0bec2]]){
   const mesh=new T.Mesh(new T.CylinderGeometry(rad,rad,.22,22),new T.MeshStandardMaterial({color}))
   mesh.rotation.x=Math.PI/2;mesh.position.set(x,.55,side*(rad>.3?1.25:1.28));bus.add(mesh)
  }
 }
 body(5.23,.77,.9*side,.08,.29,.59,0xffe4a1)
}
body(0,3,0,10.3,.16,2.56,0xf1f5f4);body(-.5,3.23,0,4.9,.32,1.96,0xc7d3d5)
for(const x of [-.72,3.16]){
 for(const d of [-1,1]){
  const panel=new T.Group(),bars=boxes(panel)
  bars(0,1.48,1.32,.62,2.34,.09,0x122532)
  bars(0,1.69,1.39,.48,1.76,.06,0x50727c)
  bars.finish();bus.add(panel);doors.push({panel,x,d})
 }
}
body.finish();scene.add(bus)
const citizens=crowd(scene,12,'통근 시민')
let out=query.get('hour')==='18',running=true,t=0,speed=1,r,work,label,angle=0,drag
for(const [id,name] of sites)select.add(new Option(name,id))
if(sites.some(s=>s[0]===query.get('site')))select.value=query.get('site')
function dispose(g){
 if(!g)return
 g.removeFromParent();g.traverse(m=>{m.geometry?.dispose();m.material?.map?.dispose();m.material?.dispose();if(m.isInstancedMesh)m.dispose()})
}
const jump=phases.map((second,i)=>{
 const e=document.createElement('button')
 e.onclick=()=>{t=second+.05;angle=0}
 $('#steps').append(e);return e
})
function reset(){
 t=0;angle=0
 r=lines.find(l=>l.id===select.value&&l.out===out)
 buttons.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(+out===i)))
 const words=[out?'직장':'집','승차','이동','하차','걷기',out?'집':'직장']
 jump.forEach((e,i)=>e.textContent=words[i])
 const sky=out?0xf3ccb1:0xa2d8ed
 scene.background=new T.Color(sky);scene.fog=new T.Fog(sky,55,170)
 light.color.set(out?0xffc18e:0xfff4e8)
 house.position.set(out?143:-8,.2,14.6)
 dispose(work);dispose(label)
 work=campus(r.id);work.position.set(out?-8:143,.2,16.1);work.rotation.y=Math.PI;scene.add(work)
 label=sign(bus,r.line,4.24,2.24,1.35,1.51,.68,'#142935','#ffed83')
 $('#number').textContent=r.line+'번'
 $('#drive').href='dongtan.html?office='+r.id+'&hour='+(out?'18&time=2':'8&time=0')+'&v=network55'
 history.replaceState(null,'','?site='+r.id+'&hour='+(out?18:8))
}
select.onchange=reset;buttons.forEach((e,i)=>e.onclick=()=>{out=!!i;reset()})
range.oninput=()=>{t=+range.value}
$('#play').onclick=()=>{running=!running;$('#play').textContent=running?'일시정지':'재생'}
$('#speed').onclick=()=>{speed=speed===4?1:speed*2;$('#speed').textContent=speed+'배속'}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e.clientX}
canvas.onpointermove=e=>{if(drag!=null){angle+=(e.clientX-drag)*.009;drag=e.clientX}}
canvas.onlostpointercapture=()=>drag=null
reset()
let last=performance.now(),width,height
const fade=(a,b)=>T.MathUtils.smoothstep(t,a,b)
function frame(now){
 if(canvas.clientWidth!==width||canvas.clientHeight!==height){
  width=canvas.clientWidth;height=canvas.clientHeight
  renderer.setSize(width,height,false);cam.aspect=width/height;cam.updateProjectionMatrix()
 }
 if(running&&!document.hidden)t+=Math.min(.15,(now-last)/1000)*speed
 last=now
 if(t>56){out=!out;reset()}
 range.value=t
 const s=trip(t),p=s.phase
 bus.position.x=s.bus
 for(const {panel,x,d} of doors){
  const open=x>0?fade(9,10)-fade(12.4,13):fade(37.2,38)-fade(41,42)
  panel.position.x=x+d*(.31+.61*open)
 }
 citizens.reset()
 if(t<53)citizens.person(s.x,s.y,s.z,s.yaw,3,t*8,s.walk?1:0,true)
 for(let i=0;i<4;i++)citizens.person(42*i+.8,.2,5.33,Math.PI,7+i,now*.001,.04,true)
 citizens.finish()
 const side=fade(5,10)-fade(40,46),wide=fade(0,3)-fade(47,53)
 const rot=Math.PI-.47+side*(-Math.PI+1.02)+angle
 const dist=(wide*9+(1-wide)*19)*(cam.aspect<1?1.08:1)
 const tx=s.x,tz=s.z
 cam.position.set(tx+Math.sin(rot)*dist,5.3+side*1.5+(1-wide)*3,tz+Math.cos(rot)*dist)
 cam.lookAt(tx,1.6+3*(1-wide),tz)
 renderer.render(scene,cam)
 $('#phase').textContent=[out?'직장에서 출발':'집에서 출발','버스 승차','버스로 이동','버스 하차',out?'집으로 걷기':'직장으로 걷기',out?'귀가 완료':'직장 도착'][p]
 $('#stop').textContent=p===5?(out?'101동':r.name):r.stops[s.stop].name
 jump.forEach((e,i)=>e.setAttribute('aria-pressed',String(i===p)))
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
