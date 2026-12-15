import * as T from './game/three.module.js'
import {companion,heroName} from './cast70.js?v=friends76'
import {plans} from './households69.js?v=yard74'
import {room} from './home-scenes75.js'
import {residents} from './residents75.js'
const $=id=>document.getElementById(id),q=new URLSearchParams(location.search)
let siteId=q.get('site')||'6-12'
const locate=id=>{const [k,i]=id.split('-');return plans[k]?.sites?.[i]}
if(!/^\d+-\d+(-2)?$/.test(siteId)||!locate(siteId)?.units)siteId='6-12'
const site=locate(siteId),slot=Math.max(0,Math.min(47,Math.floor(Number(q.get('slot')??32)||0))),night=slot>=36||slot<12
$('back').href='./households.html?v=friends76&site='+siteId+'&slot='+slot
$('title').textContent=site.name;document.title=heroName()+'의 우리 집 · 코리요와 친구들'
const canvas=$('world'),renderer=new T.WebGLRenderer({canvas,antialias:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,180)
const sun=new T.DirectionalLight(0xffefdd,2),sky=new T.HemisphereLight(0xfff9ef,0xd1cece,1.8)
sun.position.set(-4,10,5);scene.add(sun,sky)
const hero=companion(),shadow=new T.Mesh(new T.CircleGeometry(.52,32),new T.MeshBasicMaterial({color:0x172c31,transparent:true,opacity:.24,depthWrite:false}))
shadow.rotation.x=-Math.PI/2;scene.add(shadow)
const rooms=new Map(),keys=new Set(),stick=$('stick')
let stage,set,x=0,z=0,yaw=Math.PI,t=0,last=performance.now(),path=[],arrival=null,wide=false,joy=[0,0],level=1,travel,doors=0,wave=0,people,action,ready=false
const dist=(a,b)=>Math.hypot(a-x,b-z)
function size(){
 renderer.setSize(innerWidth,innerHeight,false)
 const a=innerWidth/innerHeight
 const r=wide&&stage==='flat'?Math.max(7.4/a,7.2):Math.max(1,Math.min(1.75,1/a))*(stage==='yard'?(wide?10:5.6):wide?8:stage==='flat'?5.05:4.15)
 Object.assign(camera,{left:-a*r,right:a*r,top:r,bottom:-r});camera.updateProjectionMatrix()
}
addEventListener('resize',size)
function show(name,a,b){
 if(set)set.root.visible=false
 if(!rooms.has(name)){
  const world=room(name,site,night);rooms.set(name,world);scene.add(world.root)
  if(name==='yard')people=residents(world.root,site,slot)
 }
 stage=name;set=rooms.get(name);set.root.visible=true
 x=a;z=b;path=[];arrival=null;doors=0;wave=0
 const outside=name==='yard'
 scene.background=new T.Color(outside?(night?0x162e4e:0xb6dcca):0xe0d0bc)
 sun.intensity=outside&&night?.6:1.8;sky.intensity=outside&&night?.82:1.7
 sun.color.set(outside&&night?0xabbfff:0xffefdd)
 size();menu();update([])
}
function go(a,b,fn){
 if(travel)return
 path=set.nav.route(x,z,a,b)
 arrival=()=>{if(dist(a,b)<.52)fn?.();else $('hint').textContent='가까운 빈 곳까지 이동했어요'}
}
function hall(){level=1;show('hall',0,3.75)}
function openLift(){
 const sel=$('floor')
 sel.replaceChildren()
 for(let j=1;j<=site.floors;j++)sel.add(new Option(j+'층'+(j===1?' · 공동현관':''),j))
 sel.value=String(level===1?Math.min(10,site.floors):1)
 $('floorInfo').textContent='현재 '+level+'층 · 최고 '+site.floors+'층'
 $('lift').showModal()
}
function chooseLift(){go(0,-.58,openLift)}
$('cancel').onclick=()=>$('lift').close()
$('ride').onclick=()=>{
 const target=+$('floor').value
 $('lift').close()
 if(target===level)return
 travel={start:t,target,from:level,duration:Math.min(6,1.3+Math.abs(target-level)*.14)}
 $('level').hidden=false;$('routes').hidden=true;$('action').disabled=true;joy=[0,0];keys.clear()
}
function ride(){
 const {target,start,from,duration}=travel,d=t-start,clamp=v=>Math.max(0,Math.min(1,v))
 const a=clamp((d-2.2)/duration),e=d-duration-2.2
 doors=Math.max(0,Math.min(clamp(d*1.8),clamp((2.2-d)*1.8))+Math.min(clamp(e*1.8),clamp((2.2-e)*1.8)))
 z=-.58-1.9*clamp(d-.58)+1.9*clamp(e-.58);x=0;yaw=e>0?Math.PI:0
 level=Math.round(from+(target-from)*a*a*(3-2*a))
 $('level').textContent=(target>from?'▲ ':'▼ ')+level+'층'
 $('hint').textContent=d<2.2?'탑승 중':e<0?'엘리베이터 이동 중':'도착했어요'
 if(e>=2.2){
  travel=null;doors=0;$('level').hidden=true;$('routes').hidden=false;$('action').disabled=false;menu()
  if(level>1)go(3.4,-.47,()=>show('flat',3.65,2.4))
 }
}
const destinations=[['거실',.35,2.5],['주방',-4.34,-.76],['침실',.15,-.81],['욕실',5,-2.45],['베란다',0,5.36]]
function menu(){
 const rows=stage==='yard'?[['현관',0,-14.7,hall],['놀이터',-32,4.7],['편의점',18.2,-2.8],['주차장',-2.3,11.1],['경비실',-8,2.35]]:
 stage==='hall'?[['엘리베이터',0,-.58,openLift],level===1?['단지로',0,4,()=>show('yard',0,-13)]:['집으로',3.4,-.47,()=>show('flat',3.65,2.4)]]:
 destinations
 $('routes').replaceChildren()
 for(const [label,a,b,f] of rows){
  const button=document.createElement('button');button.textContent=label
  button.onclick=()=>go(a,b,f||(()=>{wave=t+1.9}))
  $('routes').append(button)
 }
}
function update(events){
 if(travel)return
 let place,hint,label
 if(stage==='yard'){
  const index=x< -22?0:x>9&&z<7?1:z>9?2:-1
  place=['놀이터','편의점','주차장'][index]||'단지 산책'
  hint=path.length?'걸어가는 중 · 스틱으로 방향 전환':events[index]||'바닥을 누르거나 이동 스틱을 움직여 보세요'
  label=dist(0,-14.7)<1.65?'현관 들어가기':'현관으로';action=()=>go(0,-14.7,hall)
 }else if(stage==='hall'){
  place=level+'층 · '+(level===1?'공동현관':'복도')
  hint=level===1?'엘리베이터에서 원하는 층을 골라 보세요':'우리 집으로 이동하세요'
  label=level===1?'엘리베이터':'집으로'
  action=level===1?chooseLift:()=>go(3.4,-.47,()=>show('flat',3.65,2.4))
 }else{
  place=level+'층 · '+(z<0?(x< -2?'주방':x<3?'침실':'욕실'):z>4.2?'베란다':'거실')
  hint=path.length?'걸어가는 중':'가상 평면 · 방 이름을 눌러 이동하세요'
  label='집 나가기';action=()=>go(3.65,2.4,()=>show('hall',3.4,-.47))
 }
 for(const [id,v] of [['hint',hint],['status',place],['action',label]])if($(id).textContent!==v)$(id).textContent=v
}
$('action').onclick=()=>action?.()
$('zoom').onclick=()=>{wide=!wide;$('zoom').textContent=wide?'가까이':'넓게';size()}
function slide(e){
 const r=stick.getBoundingClientRect(),a=e.clientX-r.left-r.width/2,b=e.clientY-r.top-r.height/2
 const f=Math.max(34,Math.hypot(a,b));joy=[a/f,b/f]
 $('knob').style.transform='translate('+joy[0]*32+'px,'+joy[1]*32+'px)'
}
stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);slide(e)}
stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))slide(e)}
stick.onlostpointercapture=()=>{joy=[0,0];$('knob').style.transform=''}
window.onkeydown=e=>{if(!$('lift').open)keys.add(e.key.toLowerCase())}
window.onkeyup=e=>keys.delete(e.key.toLowerCase())
window.onblur=()=>{keys.clear();joy=[0,0]}
canvas.onclick=e=>{
 const ray=new T.Raycaster(),point=new T.Vector3()
 ray.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},camera)
 if(ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),point))go(point.x,point.z)
}
function step(dt){
 const key=(k,v)=>+(keys.has(k)||keys.has(v))
 let a=joy[0]+key('arrowright','d')-key('arrowleft','a'),b=joy[1]+key('arrowdown','s')-key('arrowup','w')
 let speed=stage==='yard'?4.9:2.72
 if(Math.hypot(a,b)>.06){path=[];arrival=null}
 else if(path.length){
  const [u,v]=path[0];a=u-x;b=v-z
  const len=Math.hypot(a,b)
  if(len<=speed*dt){path.shift();speed=len/dt}
  if(len>.00001){a/=len;b/=len}
 }else{const f=arrival;arrival=null;f?.();return}
 const k=speed*dt/Math.max(1,Math.hypot(a,b))
 if(stage==='hall'&&z+b*k<-.87)b=0
 if(set.nav.valid(x+a*k,z))x+=a*k
 if(set.nav.valid(x,z+b*k))z+=b*k
 if(a||b)yaw=Math.atan2(a,-b)
}
show('yard',0,-10)
function draw(now){
 const dt=Math.min(.15,Math.max(.001,(now-last)/1000));last=now;t+=dt
 const a=x,b=z
 if(travel)ride()
 else if(!$('lift').open){const n=Math.ceil(dt/.04);for(let i=0;i<n&&!travel&&!$('lift').open;i++)step(dt/n)}
 if(stage==='hall')set.doors.forEach((panel,i)=>panel.position.x=(i?1:-1)*(.71+1.39*doors))
 const events=stage==='yard'?people(t):[]
 const y=stage==='yard'?(Math.abs(x)<5&&z<6&&z>=-12?.22:z>12?.07:.13):stage==='flat'&&z>4.2?.09:.045
 ready=hero(scene,x,y,z,yaw,true,0,{pace:Math.min(5,Math.hypot(x-a,z-b)/dt),wave:Math.max(0,1.9-(wave-t))},dt)
 shadow.position.set(x,y+.01,z);shadow.visible=ready
 if(ready)update(events)
 else if(t>8)$('hint').textContent='캐릭터를 불러오지 못했어요. 새로고침해 주세요.'
 const v=stage==='yard'?1.06:stage==='hall'?1.29:1.64
  const cx=stage==='flat'?x*(wide?0:.8):stage==='yard'&&x>9&&z<0&&x<21?x*.6+15.5*.4:x,cz=stage==='flat'?(wide?1:z*.78+.45):z
 camera.position.set(cx,21*v,cz+21);camera.lookAt(cx,.6,cz)
 renderer.render(scene,camera);requestAnimationFrame(draw)
}
requestAnimationFrame(draw)
