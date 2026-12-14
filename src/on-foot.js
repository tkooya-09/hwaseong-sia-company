import {shopType} from './shop-map.js?v=city32'
import {hours} from './daily.js'

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
export function wallDistance(ring,x,z){
 let inside=false,best=Infinity
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[i],[c,d]=ring[j],u=c-a,v=d-b
  if((b>z)!==(d>z)&&x<a+(z-b)*u/v)inside=!inside
  const f=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v||1),0,1)
  best=Math.min(best,(x-a-u*f)**2+(z-b-v*f)**2)
 }
 return inside?0:Math.sqrt(best)
}
const cache=new WeakMap()
function bounds(row){
 if(cache.has(row))return cache.get(row)
 const ring=row[0]
 let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity
 for(const [x,z] of ring){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,z);b=Math.max(b,z)}
 const box={l,r,t,b,ring,row}
 cache.set(row,box)
 return box
}
export function shopsAt(row){
 const list=[...(row.tenants||[])]
 for(const s of row.streetShops||[]){
  if(!s.text||s.status||list.some(x=>x.name===s.text))continue
  list.push({id:shopType(s.text),name:s.text})
 }
 return list
}

export function onFoot(canvas,park,ride,enter,day){
 const hud=document.createElement('section'),out=document.createElement('button')
 out.id='step-out';out.textContent='내리기';out.title='현재 위치에 차를 세우고 걷기'
 hud.id='walking';hud.hidden=true
 hud.innerHTML=`<div class="footbar"><b>도보</b><span id="walk-status"></span><button id="ride">다시 타기</button></div>
 <div id="door" hidden><button id="enter-shop"></button><button id="more-shop">다음 매장</button></div>
 <div class="footpad"><button data-move="a" aria-label="왼쪽으로 돌기">↶</button><button data-move="d" aria-label="오른쪽으로 돌기">↷</button>
 <button id="pace">뛰기</button><button data-move="s" aria-label="뒤로 걷기">↓</button><button data-move="w" aria-label="앞으로 걷기">↑</button></div>`
 document.body.append(out,hud)
 const get=id=>hud.querySelector('#'+id),keys=new Set(),touch=new Map()
 let walker=null,drag,rows=[],nextScan=0,sceneRef,lastX,lastZ,run=false,choice=0,doors=[],selected=null
 const clear=()=>{keys.clear();touch.clear();drag=null}
 function scan(scene,t){
  if(!walker)return
  const {x,z}=walker
  if(sceneRef===scene&&t<nextScan&&Math.hypot(x-lastX,z-lastZ)<5)return
  sceneRef=scene;lastX=x;lastZ=z;nextScan=t+900;rows=[]
  scene.traverseVisible(group=>{
   const plot=group.userData.surveyPlot
   if(!plot)return
   for(const row of plot.buildings){
    const box=bounds(row)
    if(x>box.l-18&&x<box.r+18&&z>box.t-18&&z<box.b+18)rows.push(box)
   }
  })
 }
 function free(x,z){
  const {px,pz,heading}=walker,dx=x-px,dz=z-pz
  if(Math.abs(dx*Math.cos(heading)+dz*Math.sin(heading))<1.26&&Math.abs(dx*Math.sin(heading)-dz*Math.cos(heading))<2.65)return false
  return !rows.some(b=>x>b.l-.4&&x<b.r+.4&&z>b.t-.4&&z<b.b+.4&&wallDistance(b.ring,x,z)<.38)
 }
 out.onclick=()=>{
  if(walker)return
  const {x,z,yaw,scene,level}=park()
  walker={x,z,px:x,pz:z,yaw,heading:yaw,pitch:0,level}
  sceneRef=null;scan(scene,0)
  for(const distance of [2.2,-2.2,1.55,-1.55]){
   const a=x+distance*Math.cos(yaw),b=z+distance*Math.sin(yaw)
   if(free(a,b)){walker.x=a;walker.z=b;break}
  }
  if(walker.x===x&&walker.z===z){walker.x+=3*Math.sin(yaw);walker.z-=3*Math.cos(yaw)}
  hud.hidden=false;document.body.classList.add('walking')
  doors=[];choice=0;selected=null;get('door').hidden=true;get('walk-status').textContent='화면을 밀어 둘러보세요'
 }
 get('ride').onclick=()=>{
  clear();walker=null;rows=[];sceneRef=null;hud.hidden=true
  document.body.classList.remove('walking');ride()
 }
 get('pace').onclick=()=>{run=!run;get('pace').textContent=run?'걷기':'뛰기'}
 for(const el of hud.querySelectorAll('[data-move]')){
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);touch.set(e.pointerId,el.dataset.move)}
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>touch.delete(e.pointerId)
 }
 const names={ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'}
 for(const ev of ['keydown','keyup'])window.addEventListener(ev,e=>{
  if(!walker||document.querySelector('#market[open]'))return
  const k=names[e.key]||e.key.toLowerCase()
  if(['w','s','a','d','shift'].includes(k)){
   e.preventDefault();e.stopImmediatePropagation()
   if(ev==='keydown')keys.add(k);else keys.delete(k)
  }
 },true)
 window.addEventListener('blur',clear)
 document.addEventListener('visibilitychange',clear)
 canvas.addEventListener('pointerdown',e=>{
  if(!walker)return
  e.stopImmediatePropagation()
  if(drag)return
  canvas.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:walker.yaw,pitch:walker.pitch}
 },true)
 canvas.addEventListener('pointermove',e=>{
  if(!walker||drag?.id!==e.pointerId)return
  e.stopImmediatePropagation()
  walker.yaw=drag.yaw+(drag.x-e.clientX)*Math.PI/Math.max(320,innerWidth)
  walker.pitch=clamp(drag.pitch+(e.clientY-drag.y)*.005,-.85,1.22)
 },true)
 canvas.addEventListener('lostpointercapture',()=>drag=null)
 get('more-shop').onclick=()=>{choice=(choice+1)%doors.length;refresh()}
 get('enter-shop').onclick=()=>{if(selected&&hours(selected.id,day.phase()).open){clear();enter(selected)}}
 function refresh(){
  const {x,z,px,pz,yaw}=walker
  const d=Math.hypot(x-px,z-pz),angle=Math.atan2(px-x,z-pz)-yaw
  const arrow='↑↗→↘↓↙←↖'[(Math.round(angle*4/Math.PI)%8+8)%8]
  get('ride').textContent=d<=4?'다시 타기':'차로 복귀'
  const text=d<4?'간판을 보고 상점에 다가가세요':'내 차 '+arrow+' '+Math.round(d)+' m'
  if(get('walk-status').textContent!==text)get('walk-status').textContent=text
  const nearby=[]
  for(const b of rows){
   const dist=wallDistance(b.ring,x,z)
   if(dist>5.5)continue
   for(const shop of shopsAt(b.row))nearby.push({shop,dist})
  }
  nearby.sort((a,b)=>a.dist-b.dist)
  const previous=doors[0]?.name
  doors=nearby.map(item=>item.shop)
  if(previous!==doors[0]?.name||choice>=doors.length)choice=0
  selected=doors[choice]
  get('door').hidden=!selected
  if(!selected)return
  get('more-shop').hidden=doors.length<2
  const h=hours(selected.id,day.phase()),btn=get('enter-shop')
  const label=selected.name+(h.open?' · 들어가기':' · 영업 종료 '+h.label)
  btn.disabled=!h.open
  if(btn.textContent!==label)btn.textContent=label
 }
 function move(dt,t,scene){
  if(!walker)return
  scan(scene,t)
  const down=k=>keys.has(k)||[...touch.values()].includes(k)
  walker.yaw+=dt*1.9*(Number(down('d'))-Number(down('a')))
  const step=(Number(down('w'))-Number(down('s')))*dt*(run||down('shift')?5.4:2.4)
  const n=Math.max(1,Math.ceil(Math.abs(step)/.18))
  if(step)for(let j=0;j<n;j++){
   const x=walker.x+Math.sin(walker.yaw)*step/n,z=walker.z-Math.cos(walker.yaw)*step/n
   if(free(x,walker.z))walker.x=x
   if(free(walker.x,z))walker.z=z
  }
  refresh()
 }
 return {get state(){return walker},move}
}
