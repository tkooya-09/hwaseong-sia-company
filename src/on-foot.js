import {crossingGuard} from './ped78.js'
import {collectCurbs,guideStep,regionalCurbs} from './curb77.js'
import {closest,across,lowRail,leap} from './rest68.js'
import {groundMotion} from './foot-ground.js?v=stride64'
import {dispatch,canBoard} from './pickup.js?v=lane67'
import {traceMap} from './walk-trace.js?v=route79'
import {exitSpot,stroll} from './roam.js?v=city84'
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

export function onFoot(canvas,park,ride,enter,day,records=[],options={}){
 const hud=document.createElement('section'),out=document.createElement('button')
 out.id='step-out';out.textContent='내리기';out.title='현재 위치에 차를 세우고 걷기'
 hud.id='walking';hud.hidden=true
 hud.innerHTML=`<div class="footbar"><b>코리요</b><span id="walk-status"></span><button id="ride">차 부르기</button></div>
 <div id="guide"><button id="aim">상점 찾기</button><button id="switch-store">다음</button><button id="orbit-face" aria-label="코리요 얼굴 보기">얼굴</button><button id="walk-cam">눈높이</button></div>
 <div id="walk-controls"><button id="auto-foot" aria-pressed="false">자동 걷기</button><button id="walk-speed">1배</button><button id="walk-return">걸어서 복귀</button><button id="walk-meter" aria-label="산책 경로와 차량 위치 표시" aria-pressed="true"></button></div>
 <canvas width="480" height="480" id="walk-trace" role="button" tabindex="0" aria-expanded="false" aria-label="가운데 화살표는 내 위치 · P는 주차 위치 · 눌러서 확대 또는 축소"></canvas>
 <div id="door"  hidden><button id="enter-shop"></button><button id="more-shop">다음 매장</button></div>
 <div id="actions68"><button id="jump68">점프</button><button id="wave68">인사</button><button id="seat68">벤치</button></div>
 <div class="footpad">
 <div id="walk-stick" aria-hidden="true"><span>이동</span></div>
 <div class="walk-arrows">
 <button data-move="a" aria-label="왼쪽으로 돌기">↶</button><button data-move="w" aria-label="앞으로 걷기">↑</button><button data-move="d" aria-label="오른쪽으로 돌기">↷</button>
 <button id="pace">뛰기</button><button data-move="s" aria-label="뒤로 걷기">↓</button><button id="turn-back">뒤돌기</button>
 </div></div>`
 document.body.append(out,hud)
 const get=id=>hud.querySelector('#'+id),keys=new Set(),touch=new Map()
 let pickup=null,walker=null,drag,rows=[],nextScan=0,sceneRef,lastX,lastZ,run=false,choice=0,doors=[],selected=null
 const trace=get('walk-trace'),drawTrace=traceMap(trace,()=>options.network?.()||home?.net)
 const zoom=()=>trace.setAttribute("aria-expanded",String(trace.getAttribute("aria-expanded")!=="true"))
 trace.onclick=zoom
 trace.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();zoom()}}
 get('walk-meter').onclick=()=>{trace.hidden=!trace.hidden;get('walk-meter').setAttribute('aria-pressed',String(!trace.hidden))}
 let history=[],poles=[],route=null,paired=false,distance=0,scale=1,home=null,note=''
 const curbs=[],guard=crossingGuard(),now=()=>options.clock?.()??performance.now()/1000
 let social=null,message='',until=0
 function tell(text){message=text;until=performance.now()+2300;refresh()}
 function stand(){
  if(!walker?.seat)return
  walker.seat=null
  get('seat68').textContent='벤치'
 }
 function jump(){
  if(!walker||walker.airTime||life?.locked)return
  stand()
  walker.airTime=.001
 }
 get('jump68').onclick=jump
 get('wave68').onclick=()=>{
  if(!walker||life?.locked)return
  manual();clear()
  const who=closest(social?.people||[],walker.x,walker.z,12)
  walker.wave=1.9
  if(who){
   if(!walker.seat){
    walker.facing=Math.atan2(who.x-walker.x,walker.z-who.z)
    walker.yaw=walker.facing+.22;walker.pitch=0
   }
   social.reply={seed:who.seed,until:performance.now()+2100}
   tell('시민과 인사했어요!')
  }else tell('반가워요!')
 }
 get('seat68').onclick=()=>{
  if(!walker||life?.locked)return
  if(walker.seat){stand();tell('일어났어요');return}
  if(walker.airTime||pickup)return
  const s=closest(social?.seats||[],walker.x,walker.z,65)
  if(!s){tell('보도 근처에서 벤치를 찾아보세요');return}
  const d=Math.hypot(s.x-walker.x,s.z-walker.z)
  manual();clear()
  if(d>2.35){
   walker.yaw=walker.facing=Math.atan2(s.x-walker.x,walker.z-s.z)
   tell('앞쪽 벤치까지 '+Math.ceil(d)+'m');return
  }
  if(![.25,.5,.75,1].every(t=>free(walker.x+(s.x-walker.x)*t,walker.z+(s.z-walker.z)*t))){
   tell('벤치 앞쪽으로 다가가세요');return
  }
  walker.seat=s;walker.facing=Math.atan2(s.fx,-s.fz)
  walker.yaw=walker.facing+Math.PI;walker.pitch=0
  follow=true;get('walk-cam').textContent='눈높이'
  tell('벤치에서 쉬는 중')
 }
 const auto=get('auto-foot')
 function manual(){
  if(pickup)pickup.freeLook=true
  if(paired)options.interrupt?.()
  route=null;paired=false;note=''
  auto.textContent='자동 걷기';auto.setAttribute('aria-pressed','false')
  get('walk-return').disabled=history.length<2
 }
 function startAuto(pair=false,returning=false){
  stand()
  if(!walker)return
  clear()
  paired=pair
  scale=pair?3:scale
  get('walk-speed').textContent=scale+'배'
  const net=options.network?.()||home.net
  const pos=walker.parked&&net===home.net&&Math.hypot(walker.x-walker.px,walker.z-walker.pz)<9?home.position:null
  route=stroll(net,walker,free,{gate:(p,q)=>guard.check(p,q,now(),true),position:pos,trace:history,returning,limit:pair?80:Infinity,fit:options.fit,elevation:options.elevation})
  if(!route){manual();note='연결 도로 없음';return}
  note='';auto.setAttribute('aria-pressed','true')
  auto.textContent='걷기 정지'
  get('walk-return').disabled=false
 }
 auto.onclick=()=>{if(route)manual();else startAuto()}
 get('walk-speed').onclick=()=>{scale=scale===1?3:scale===3?10:1;get('walk-speed').textContent=scale+'배'}
 get('walk-return').onclick=()=>{if(route)route.turn();else if(history.length>1)startAuto(false,true)}
 let targets=[],target=null,follow=true,lastHint=0
 const stick=get('walk-stick'),knob=stick.firstElementChild
 let thumb=null,heldTurn=0,previousTurn=0
 function releaseStick(){
  thumb=null;knob.style.transform=''
 }
 const fingers=new Map()
 let pinch=null
 const gap=()=>{
  const [a,b]=fingers.values()
  return Math.max(12,Math.hypot(a.x-b.x,a.y-b.y))
 }
 const clear=()=>{fingers.clear();pinch=null;keys.clear();touch.clear();drag=null;releaseStick();heldTurn=previousTurn=0}
 function scan(scene,t){
  if(!walker)return
  const {x,z}=walker
  if(sceneRef===scene&&t<nextScan&&Math.hypot(x-lastX,z-lastZ)<5)return
  sceneRef=scene;lastX=x;lastZ=z;nextScan=t+500;rows=[];poles=[];const stores=[]
  guard.scan(scene,walker)
  curbs.length=0
  scene.traverseVisible(group=>{
   collectCurbs(group.userData.walkways,x,z,curbs)
   const plot=group.userData.surveyPlot
   for(const list of [group.userData.trafficPosts,group.userData.lampSites,group.userData.treeSites]){
    if(!list)continue
    for(const [a,b] of list){
     if(Math.abs(a-x)<32&&Math.abs(b-z)<32)poles.push([a,b])
    }
   }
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
    if(x>box.l-30&&x<box.r+30&&z>box.t-30&&z<box.b+30)rows.push(box)
   }
  })
  regionalCurbs((options.network?.()||home.net)?.streetIndex,x,z,curbs)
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
  if(walker.parked&&Math.abs(dx*Math.cos(heading)+dz*Math.sin(heading))<1.26&&Math.abs(dx*Math.sin(heading)-dz*Math.cos(heading))<2.65)return false
  if(poles.some(([a,b])=>(x-a)**2+(z-b)**2<.5**2))return false
  return !rows.some(b=>x>b.l-.4&&x<b.r+.4&&z>b.t-.4&&z<b.b+.4&&wallDistance(b.ring,x,z)<.38)
 }
 function disembark(pair=false,initial=false){
  if(walker)return
  message="";until=0;social=null
  guard.reset();home=park()
  const {x,z,yaw,scene,level}=home
  walker={kind:options.kind?.()||0,parked:true,x,z,px:x,pz:z,yaw,heading:yaw,pitch:0,level,rise:level}
  sceneRef=null;target=null;lastHint=0;run=false;get("pace").textContent="뛰기";scan(scene,0)
  const spot=exitSpot(walker,free,home.net,home.position,options.fit,pair||initial)
   ||(initial&&exitSpot(walker,free,null,home.position,options.fit))
  if(!spot){
   walker=null;sceneRef=null;ride(false)
   options.notice?.('하차 공간이 좁아요. 조금 이동한 뒤 다시 내려 주세요.')
   return false
  }
  Object.assign(walker,spot)
  walker.facing=walker.bodyYaw=walker.yaw;walker.neck=0;walker.zoom=1;walker.zoomGoal=1
  follow=true;get("walk-cam").textContent="눈높이"
  walker.parked=!initial
  life?.init()
  history=[{...spot,y:level}]
  distance=0;manual();clear()
  scale=1;get('walk-speed').textContent='1배'
  hud.hidden=false;document.body.classList.add('walking')
  doors=[];choice=0;selected=null;get('door').hidden=true;get('walk-status').textContent='화면을 밀어 둘러보세요'
  if(pair||initial)startAuto(pair)
  refresh()
  return true
 }
 out.onclick=()=>{options.interrupt?.();disembark(false)}
 function board(continueTrip=false){
  if(!walker)return
  auto.disabled=false
  const walked=distance
  if(continueTrip)paired=false
  manual()

  pickup=null;clear();walker=null;home=null;history=[];rows=[];sceneRef=null;hud.hidden=true
  document.body.classList.remove('walking');ride(continueTrip,walked)
 }
 const life=options.player?.(hud,{
  p:()=>walker,day:phase=>day.set(phase),note:text=>{note=text;refresh()},
  stop:()=>{manual();clear()},
  jump:({x,z,yaw=0,rise=0})=>{
   stand();pickup=null;manual();clear()
   Object.assign(walker,{x,z,yaw,facing:yaw,bodyYaw:yaw,neck:0,pitch:0,rise,approach:null})
   history=[{x,z,y:rise}];sceneRef=null;lastHint=0;target=null
   get('door').hidden=true
  }
 })
 get('ride').onclick=()=>{
  stand()
  if(!walker)return
  manual();clear()
  if(pickup){
   walker.kind=pickup.old;options.select?.(walker.kind)
   pickup=null;walker.approach=null
   note='호출을 취소했어요';refresh();return
  }
  if(canBoard(walker)){board(false);return}
  if(life)life.choose(call)
  else call(0)
 }
 function call(kind){
  const net=options.network?.()||home.net
  pickup=dispatch(home.net,walker,options.elevation)
  if(net!==home.net&&(!pickup||pickup.score>9)){
   const other=dispatch(net,walker,options.elevation)
   if(other&&(!pickup||other.score<pickup.score))pickup=other
  }
  if(!pickup){note='도로 가까이에서 불러 주세요';refresh();return}
  pickup.old=walker.kind||0;walker.kind=kind;options.select?.(kind)
  pickup.elapsed=0;pickup.calledAt=performance.now()
  walker.approach=pickup.sample(0)
  walker.yaw=Math.atan2(walker.approach.x-walker.x,walker.z-walker.approach.z)
  walker.facing=walker.yaw;walker.pitch=0;refresh()
 }
 function approach(dt){
  if(!pickup)return
  pickup.elapsed=Math.max(pickup.elapsed+dt,(performance.now()-pickup.calledAt)/1000)
  const u=Math.min(1,pickup.elapsed/pickup.duration)
  const a=walker.approach=pickup.sample(u)
  if(!pickup.freeLook&&!thumb&&!drag&&!keys.size&&!touch.size&&!route)walker.facing=walker.yaw=Math.atan2(a.x-walker.x,walker.z-a.z)
  if(u<1)return
  const {net,goal:g}=pickup
  options.arrive(net,g)
  const level=options.elevation(g.edge,g.t)
  Object.assign(walker,{px:g.x,pz:g.z,heading:g.yaw,level,parked:true,approach:null})
  home={...home,net,position:{edge:g.edge,t:g.t},x:g.x,z:g.z,level,yaw:g.yaw}
  pickup=null;note='';refresh()
 }
 get('pace').onclick=()=>{run=!run;get('pace').textContent=run?'걷기':'뛰기'}
 // A quick press still turns even if it ends between rendered frames.
 const nudge=k=>k==='a'?-1:k==='d'?1:0
 function press(k){
  if(k!=='shift')manual()
  if(nudge(k)){walker.facing=walker.yaw+=nudge(k)*Math.PI/24;heldTurn=0}
 }
 get('turn-back').onclick=()=>{
  if(!walker)return
  manual();clear();walker.yaw=walker.facing+=Math.PI;walker.pitch=0;refresh()
 }
 function steer(e){
  if(!thumb||thumb.id!==e.pointerId)return
  const x=(e.clientX-thumb.x)/thumb.r,y=(thumb.y-e.clientY)/thumb.r
  const radius=Math.hypot(x,y),length=Math.max(1,radius)
  // Radial dead zone keeps shallow diagonal directions and caps speed at one.
  const strength=clamp((radius-.15)/.85,0,1)/(radius||1)
  thumb.right=x*strength;thumb.forward=y*strength
  knob.style.transform='translate('+x/length*thumb.r+'px,'+(-y/length*thumb.r)+'px)'
 }
 stick.onpointerdown=e=>{
  if(thumb||!walker||life?.locked)return
  manual();stick.setPointerCapture(e.pointerId)
  const rect=stick.getBoundingClientRect()
  thumb={id:e.pointerId,x:rect.left+rect.width/2,y:rect.top+rect.height/2,r:rect.width*.31}
  steer(e)
 }
 stick.onpointermove=steer
 stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{
  if(thumb?.id===e.pointerId)releaseStick()
 }
 for(const el of hud.querySelectorAll('[data-move]')){
  el.onpointerdown=e=>{
   if(!walker||life?.locked)return
   el.setPointerCapture(e.pointerId);touch.set(e.pointerId,el.dataset.move);press(el.dataset.move)
  }
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>touch.delete(e.pointerId)
 }
 const names={ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'}
 for(const ev of ['keydown','keyup'])window.addEventListener(ev,e=>{
  const k=names[e.key]||e.key.toLowerCase()
  if(ev==='keyup')keys.delete(k)
  if(!walker||chooser?.open||life?.locked||document.querySelector('dialog[open]')||e.target.closest?.('input,textarea,select,[contenteditable]')||e.ctrlKey||e.altKey||e.metaKey)return
  if(k===' '&&!e.target.closest?.('button')){e.preventDefault();if(ev==='keydown'&&!e.repeat)jump();return}
  if(['w','s','a','d','shift'].includes(k)){
   e.preventDefault();e.stopImmediatePropagation()
   if(ev==='keydown'&&!keys.has(k)&&!e.repeat){press(k);keys.add(k)}
  }
 },true)
 window.addEventListener('blur',clear)
 document.addEventListener('visibilitychange',clear)
 canvas.addEventListener('pointerdown',e=>{
  if(!walker)return
  e.stopImmediatePropagation()
  if(life?.locked||fingers.size>=2)return
  canvas.setPointerCapture(e.pointerId)
  const point={x:e.clientX,y:e.clientY}
  fingers.set(e.pointerId,point)
  if(fingers.size===2){
   pinch={span:gap(),zoom:walker.zoomGoal}
   drag=null
  }else drag={...point,moved:false}
 },true)
 canvas.addEventListener('pointermove',e=>{
  const point=fingers.get(e.pointerId)
  if(!walker||!point)return
  e.stopImmediatePropagation()
  point.x=e.clientX;point.y=e.clientY
  if(pinch){
   walker.zoomGoal=clamp(pinch.zoom*gap()/pinch.span,.5,1.85)
   return
  }
  if(!drag)return
  const dx=point.x-drag.x,dy=point.y-drag.y
  if(!drag.moved){
   if(Math.hypot(dx,dy)<6)return
   drag.moved=true;manual()
  }
  walker.yaw-=dx*Math.PI*(follow?2:1)/Math.max(320,innerWidth)
  if(!follow)walker.facing=walker.yaw
  walker.pitch=clamp(walker.pitch+dy*.004,follow?-.34:-.85,follow ? .29:1.22)
  drag.x=point.x;drag.y=point.y
 },true)
 for(const event of ['pointerup','pointercancel','lostpointercapture']){
  canvas.addEventListener(event,e=>{
   if(!fingers.delete(e.pointerId))return
   pinch=null
   const [remaining]=fingers.values()
   drag=remaining?{...remaining,moved:false}:null
  },true)
 }
 const name70=options.heroName||(()=>'코리요')
 const chooser=options.wardrobe?.(hud,()=>{manual();clear()},()=>{
  if(!walker)return
  follow=true;walker.yaw=walker.facing+Math.PI;walker.pitch=0
  walker.zoom=walker.zoomGoal=1;walker.wave=1.9
  get('walk-cam').textContent='눈높이';refresh()
 })
 function cameraLabel(){
  const front=follow&&Math.cos(walker.yaw-walker.facing)<-.5
  const face=get('orbit-face')
  face.textContent=front?'등 뒤':'얼굴'
  face.setAttribute('aria-label',name70()+(front?' 등 뒤에서 보기':' 얼굴 보기'))
 }
 get('orbit-face').onclick=()=>{
  if(!walker)return
  manual();clear()
  const front=follow&&Math.cos(walker.yaw-walker.facing)<-.5
  follow=true;walker.pitch=0
  walker.yaw=walker.facing+(front?0:Math.PI)
  get('walk-cam').textContent='눈높이'
  refresh()
 }
 get('walk-cam').onclick=()=>{
  follow=!follow
  if(pickup)pickup.freeLook=true
  walker.yaw=walker.facing;walker.pitch=0
  get('walk-cam').textContent=follow?'눈높이':name70()+' 보기'
  cameraLabel()
 }
 function aim(){
  if(!target)return
  manual();walker.facing=walker.yaw=Math.atan2(target.x-walker.x,walker.z-target.z);walker.pitch=0;refresh()
 }
 get('aim').onclick=aim
 get('switch-store').onclick=()=>{if(targets.length){target=targets[(targets.indexOf(target)+1)%targets.length];aim()}}
 get('more-shop').onclick=()=>{choice=(choice+1)%doors.length;refresh()}
 get('enter-shop').onclick=()=>{if(selected){clear();enter({...selected,dayVisit:!hours(selected.id,day.phase()).open})}}
 function refresh(){
  cameraLabel()
  const {x,z,px,pz,yaw}=walker
  const d=Math.hypot(x-px,z-pz),angle=Math.atan2(px-x,z-pz)-yaw
  const arrow='↑↗→↘↓↙←↖'[(Math.round(angle*4/Math.PI)%8+8)%8]
  if(life)get('life57').disabled=!!pickup
  get('ride').textContent=pickup?'호출 취소':canBoard(walker)?'타기':'차 부르기'
  get('walk-return').disabled=!!pickup||route?.mode==='back'||(!route&&history.length<2)
  auto.disabled=!!pickup
  const meter=get('walk-meter')
  meter.textContent=distance>=1000?(distance/1000).toFixed(2)+' km':Math.floor(distance)+' m'
  const near=closest(social?.seats||[],x,z,2.35)
  get('seat68').textContent=walker.seat?'일어나기':near?'앉기':'벤치'
  const text=performance.now()<until?message:walker.seat?'벤치에서 쉬는 중':pickup?'오는 중 · '+Math.ceil(walker.approach.remaining)+'m':note||(!walker.parked?(route?'자동 산책 중':'걸어서 탐험해요'):canBoard(walker)?'내 차 도착 · '+Math.ceil(d)+'m':route?(route.mode==='back'?'복귀 중':'자동 산책')+' · 차 '+arrow+' '+Math.round(d)+'m':d<4?'상점명을 누르면 그쪽을 봐요':'내 차 '+arrow+' '+Math.round(d)+' m')
  const line=guard.status(walker,now())||text
  if(get('walk-status').textContent!==line)get('walk-status').textContent=line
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
  if(life?.locked){life.move(t);return}
  social=Math.abs(walker.rise)<.25?scene.userData?.walkSocial:null
  if(walker.seat&&!social?.seats.some(s=>Math.hypot(s.x-walker.seat.x,s.z-walker.seat.z)<.1))stand()
  if(walker.airTime){
   walker.airTime+=dt
   walker.air=leap(walker.airTime)
   if(!walker.air)walker.airTime=0
  }
  walker.wave=Math.max(0,(walker.wave||0)-dt)
  scan(scene,t)
  approach(dt)
  walker.zoom+=(walker.zoomGoal-walker.zoom)*(1-Math.exp(-15*dt))
  const x0=walker.x,z0=walker.z
  const stride=walker.onSteps ? .62 : 1-Math.min(.28,Math.max(0,walker.slope||0)*1.45)
  if(route)walker.facing=walker.yaw
  if(route&&!drag){
   const before=route.distance
   const state=route.move(dt*(run?5.4:2.4)*scale*stride)
   walker.facing=walker.yaw
   distance+=route.distance-before
   if(state==='done'){
    if(paired){board(true);return}
    history=[{x:walker.x,z:walker.z,y:walker.rise}];manual();note='출발지 도착'
   }else if(state==='blocked'){manual();note='길이 막혀 멈췄어요'}
  }
  const down=k=>keys.has(k)||[...touch.values()].includes(k)
  const turn=Number(down('d'))-Number(down('a'))
  heldTurn=turn&&turn===previousTurn?heldTurn+dt:0
  previousTurn=turn
  if(turn)walker.facing=walker.yaw+=dt*turn*(.55+1.65*clamp((heldTurn-.08)/.32,0,1))
  const right=thumb?.right||0
  const forward=Number(down('w'))-Number(down('s'))+(thumb?.forward||0)
  const speed=Math.min(1,Math.hypot(forward,right))
  const step=speed*dt*(run||down('shift')?5.4:2.4)*scale*stride
  const direction=walker.yaw+Math.atan2(right,forward)
  if(speed||turn)stand()
  if(speed)walker.facing=direction
  const stops=social?.seats||[]
  function canStep(x,z){
   if(!free(x,z)||guard.check(walker,{x,z},now()))return false
   for(const s of stops){
    const q=across(s,x,z)
    const old=across(s,walker.x,walker.z)
    if(Math.abs(q.out)<.39&&Math.abs(q.along)<.94&&(Math.abs(old.out)>=.39||Math.abs(old.along)>=.94))return false
   }
   return walker.air>.22||!lowRail(stops,x,z)||lowRail(stops,walker.x,walker.z)
  }
  const n=Math.max(1,Math.ceil(step/.18))
  if(step)for(let j=0;j<n;j++){
   const nx=walker.x+Math.sin(direction)*step/n,nz=walker.z-Math.cos(direction)*step/n
   const {x,z}=guard.atStripe(walker)?{x:nx,z:nz}:guideStep(curbs,walker,nx,nz)
   if(canStep(x,z)){walker.x=x;walker.z=z;continue}
   if(canStep(x,walker.z))walker.x=x
   if(canStep(walker.x,z))walker.z=z
  }
  if(step){
   note=''
   const delta=Math.hypot(walker.x-x0,walker.z-z0)
   distance+=delta
   const last=history.at(-1)
   if(!last||Math.hypot(walker.x-last.x,walker.z-last.z)>.55){
    history.push({x:walker.x,z:walker.z,y:walker.rise})
   }
   walker.rise=Math.sign(walker.rise)*Math.max(0,Math.abs(walker.rise)-delta*.1)
  }
  const ease=1-Math.exp(-10*dt),seat=walker.seat
  walker.sit=(walker.sit||0)+((seat?1:0)-(walker.sit||0))*ease
  walker.offsetX=(walker.offsetX||0)+((seat?seat.x-walker.x+seat.fx*.08:0)-(walker.offsetX||0))*ease
  walker.offsetZ=(walker.offsetZ||0)+((seat?seat.z-walker.z+seat.fz*.08:0)-(walker.offsetZ||0))*ease
  groundMotion(walker,dt,walker.x-x0,walker.z-z0,options.terrain?.(walker.x,walker.z,walker.rise))
  // Turn via the shorter arc. The head anticipates the turn and settles as the body catches up.
  const diff=walker.facing-walker.bodyYaw
  const angle=Math.atan2(Math.sin(diff),Math.cos(diff))
  walker.bodyYaw+=clamp(angle*(1-Math.exp(-11*dt)),-8*dt,8*dt)
  walker.neck+=(clamp(angle*.58,-.55,.55)-walker.neck)*(1-Math.exp(-18*dt))
  if(t>=lastHint){refresh();drawTrace(walker,history,route?.next,t);lastHint=t+120}
 }
 function followDistance(){
  if(!follow||!walker)return 0
  const reach=3.3/Math.max(1,walker.zoom)
  for(let d=.45;d<=reach+.24;d+=.24){
   const x=walker.x-Math.sin(walker.yaw)*d,z=walker.z+Math.cos(walker.yaw)*d
   if(rows.some(b=>x>b.l-.35&&x<b.r+.35&&z>b.t-.35&&z<b.b+.35&&wallDistance(b.ring,x,z)<.34))return d-.4
  }
  return reach
 }
 return {life,get choosing(){return !!chooser?.open},get viewAngle(){const z=walker?.zoom||1;return follow?75+54*Math.max(0,1-z):clamp(75/z,40,95)},get state(){return walker},get paired(){return paired},move,followDistance,disembark,manual}
}
