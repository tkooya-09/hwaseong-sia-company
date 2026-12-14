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

export function onFoot(canvas,park,ride,enter,day,records=[]){
 const hud=document.createElement('section'),out=document.createElement('button')
 out.id='step-out';out.textContent='내리기';out.title='현재 위치에 차를 세우고 걷기'
 hud.id='walking';hud.hidden=true
 hud.innerHTML=`<div class="footbar"><b>코리요</b><span id="walk-status"></span><button id="ride">다시 타기</button></div>
 <div id="guide"><button id="aim">상점 찾기</button><button id="switch-store">다음</button><button id="walk-cam">눈높이</button></div>
 <div id="door" hidden><button id="enter-shop"></button><button id="more-shop">다음 매장</button></div>
 <div class="footpad"><button data-move="a" aria-label="왼쪽으로 돌기">↶</button><button data-move="d" aria-label="오른쪽으로 돌기">↷</button>
 <button id="pace">뛰기</button><button data-move="s" aria-label="뒤로 걷기">↓</button><button data-move="w" aria-label="앞으로 걷기">↑</button></div>`
 document.body.append(out,hud)
 const get=id=>hud.querySelector('#'+id),keys=new Set(),touch=new Map()
 let walker=null,drag,rows=[],nextScan=0,sceneRef,lastX,lastZ,run=false,choice=0,doors=[],selected=null
 let targets=[],target=null,follow=true,lastHint=0
 const clear=()=>{keys.clear();touch.clear();drag=null}
 function scan(scene,t){
  if(!walker)return
  const {x,z}=walker
  if(sceneRef===scene&&t<nextScan&&Math.hypot(x-lastX,z-lastZ)<5)return
  sceneRef=scene;lastX=x;lastZ=z;nextScan=t+650;rows=[];const stores=[]
  scene.traverseVisible(group=>{
   const plot=group.userData.surveyPlot
   if(!plot)return
   for(const row of plot.buildings){
    const box=bounds(row)
    if(x>box.l-450&&x<box.r+450&&z>box.t-450&&z<box.b+450){
     const tenants=shopsAt(row)
     if(!tenants.length&&['commercial','retail'].includes(row[3]?.[0])&&!row.specialSite){
      const id=[0,10,11,60][Math.abs(Math.round(box.l+box.t))%4]
      tenants.push({name:'가상 '+({0:'편의점',10:'카페',11:'빵집',60:'서점'})[id],id})
     }
     box.stores=tenants
     if(tenants.length){
      const [a,b]=nearestWall(box.ring,x,z)
      stores.push({x:a,z:b,box,shop:tenants[0],d:Math.hypot(a-x,b-z)})
     }
    }
    if(x>box.l-18&&x<box.r+18&&z>box.t-18&&z<box.b+18)rows.push(box)
   }
  })
  if(!stores.length){
   let best=Infinity,ref
   for(const r of records){
    const d=Math.hypot(r.x-x,r.z-z)
    if(d<=1800&&d<best){best=d;ref={x:r.x,z:r.z,shop:r,d}}
   }
   if(ref)stores.push(ref)
  }
  targets=stores.sort((a,b)=>a.d-b.d)
  target=targets.find(s=>s.box&&s.box===target?.box)||targets[0]
  get('switch-store').hidden=targets.length<2
 }
 function nearestWall(ring,x,z){
  let best=Infinity,point=ring[0]
  for(let i=0;i<ring.length;i++){
   const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length],u=c-a,v=d-b
   const k=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v||1),0,1)
   const l=a+k*u,r=b+k*v,q=(l-x)**2+(r-z)**2
   if(q<best){best=q;point=[l,r]}
  }
  return point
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
  sceneRef=null;target=null;lastHint=0;run=false;get("pace").textContent="뛰기";scan(scene,0)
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
 get('walk-cam').onclick=()=>{follow=!follow;get('walk-cam').textContent=follow?'눈높이':'코리요 보기'}
 function aim(){
  if(!target)return
  walker.yaw=Math.atan2(target.x-walker.x,walker.z-target.z);walker.pitch=0;refresh()
 }
 get('aim').onclick=aim
 get('switch-store').onclick=()=>{if(targets.length){target=targets[(targets.indexOf(target)+1)%targets.length];aim()}}
 get('more-shop').onclick=()=>{choice=(choice+1)%doors.length;refresh()}
 get('enter-shop').onclick=()=>{if(selected){clear();enter({...selected,dayVisit:!hours(selected.id,day.phase()).open})}}
 function refresh(){
  const {x,z,px,pz,yaw}=walker
  const d=Math.hypot(x-px,z-pz),angle=Math.atan2(px-x,z-pz)-yaw
  const arrow='↑↗→↘↓↙←↖'[(Math.round(angle*4/Math.PI)%8+8)%8]
  get('ride').textContent=d<=4?'다시 타기':'차로 복귀'
  const text=d<4?'상점명을 누르면 그쪽을 봐요':'내 차 '+arrow+' '+Math.round(d)+' m'
  if(get('walk-status').textContent!==text)get('walk-status').textContent=text
  const guide=get('aim')
  if(target){
   const dx=target.x-x,dz=target.z-z,angle=Math.atan2(dx,-dz)-yaw
   const dir='↑↗→↘↓↙←↖'[(Math.round(angle*4/Math.PI)%8+8)%8]
   guide.textContent=dir+' '+Math.ceil(Math.hypot(dx,dz))+'m · '+target.shop.name
   guide.title='누르면 매장 쪽을 바라봅니다'
  }else guide.textContent='가까운 상점 없음'
  const nearby=[]
  for(const b of rows){
   const dist=wallDistance(b.ring,x,z)
   if(dist>8)continue
   for(const shop of b.stores||[])nearby.push({shop,dist:dist-(target?.box===b?10:0)})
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
  const label=(h.open?'들어가기':'낮으로 입장')+' · '+selected.name
  btn.disabled=false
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
  if(t>=lastHint){refresh();lastHint=t+120}
 }
 function followDistance(){
  if(!follow||!walker||Math.abs(walker.pitch)>.62)return 0
  for(let d=.45;d<=3.3;d+=.24){
   const x=walker.x-Math.sin(walker.yaw)*d,z=walker.z+Math.cos(walker.yaw)*d
   if(rows.some(b=>x>b.l-.35&&x<b.r+.35&&z>b.t-.35&&z<b.b+.35&&wallDistance(b.ring,x,z)<.34))return d-.4
  }
  return 3.3
 }
 return {get state(){return walker},move,followDistance}
}
