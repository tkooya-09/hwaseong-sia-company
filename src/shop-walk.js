import {companion} from './cast70.js?v=friends76'
import {skyView} from './sky.js'
import {dayClock,selector,register,hours,times} from './daily.js'
import * as T from './game/three.module.js'
import {shops,shopType,groups,palette} from './shop-map.js?v=life1'
import {readMappedNames} from './mapped-names.js?v=life1'
import {crowd} from './crossing-people.js?v=jobs74'
import {buildCar} from '../sculta/live.js'
const $=id=>document.getElementById(id),params=new URLSearchParams(location.search)
const district=params.get('district')==='byeongjeom'?'byeongjeom':'dongtan'
const embedded=parent!==window
if(embedded&&params.has('walk'))$('leave').style.display='none'
$('leave').textContent=embedded?(params.has('walk')?'거리로':'주행으로'):params.has('row')?'지도에서 보기':'제작소로'
let exit='./dongtan.html?district='+district
$('leave').onclick=()=>{if(embedded)parent.postMessage('endVisit',location.origin);else location.href=exit}
// Lightweight shop replay for browsers with no WebGL context.
function planView(){
 const old=$('view'),canvas=old.cloneNode(false);old.replaceWith(canvas)
 const g=canvas.getContext('2d'),num=Number(params.get('customer')),item=params.get('goods')||'상품'
 const start=performance.now()
 $('leave').textContent=embedded?'시민 목록':'돌아가기'
 document.querySelector('footer').style.display='none'
 $('address').textContent='장보기 · 2D 미리보기'
 $('note').textContent=item+' × '+(+params.get('qty')||1)+' · '+Number(params.get('amount')).toLocaleString('ko-KR')+'원'
 let paid=false
 const path=[[0,180,396],[4,180,233],[6.9,111,196],[9.5,111,196],[12.4,180,126],[16.6,180,126],[21.5,180,374],[25,255,398]]
 function draw(now){
  const W=innerWidth,H=innerHeight,d=Math.min(devicePixelRatio,2),u=Math.min(25,(now-start)/1000)
  if(canvas.width!==Math.round(W*d)||canvas.height!==Math.round(H*d)){canvas.width=Math.round(W*d);canvas.height=Math.round(H*d)}
  g.setTransform(d,0,0,d,0,0);g.fillStyle='#16313a';g.fillRect(0,0,W,H)
  const scale=Math.max(.3,Math.min((W-18)/360,(H-215)/430))
  g.translate((W-360*scale)/2,143+(H-205-430*scale)/2);g.scale(scale,scale)
  function box(x,y,w,h,c,r=5){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
  function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  function label(x,y,t,c='#18343a'){g.fillStyle=c;g.textAlign='center';g.font='bold 14px system-ui';g.fillText(t,x,y,150)}
  box(0,0,360,430,'#a5bab7',15);box(6,6,348,339,'#f7e8ca',11)
  for(let y=16;y<342;y+=22)box(7,y,346,1,'#ead6af')
  box(103,57,154,41,'#18665e');box(98,53,164,9,'#c89055');label(180,83,'계산대','#fff')
  for(const x of [22,277]){
   box(x,125,61,158,'#805438')
   for(let r=0;r<6;r++)for(let c=0;c<3;c++)if(!(u>8&&r===2&&x===22&&c===2))box(x+5+c*18,132+r*24,15,19,['#ffce58','#fb855e','#89d3bb','#a6cce3'][r%4],3)
  }
  label(52,115,item);label(306,115,'진열대')
  const open=(u>1&&u<3.5)||(u>19&&u<23)
  for(const x of [6,224])box(x,333,130,12,'#32666e')
  box(136-(open?42:0),333,44,12,'#71c8d1');box(180+(open?42:0),333,44,12,'#71c8d1')
  label(180,365,'입구')
  let j=1;while(j<path.length-1&&u>=path[j][0])j++
  const [a,x,y]=path[j-1],[b,X,Y]=path[j],f=(u-a)/(b-a),px=x+(X-x)*f,py=y+(Y-y)*f
  function actor(x,y,c){
   dot(x,y,21,'#0002');box(x-16,y-4,32,22,c,9);dot(x,y-8,13,'#ffce9f');box(x-14,y-23,28,12,'#493128',7)
  }
  actor(180,31,'#008776');actor(px,py,'#2873b0')
  if(u>=8)box(px+14,py,15,17,u<15?'#ffce58':'#b47836')
  if(u>=15&&!paid){paid=true;if(embedded)parent.postMessage('customerPaid',location.origin)}
  $('activity').textContent='시민 '+(num+1)+' · '+(u<4?'입장 중':u<9.5?'상품 고르기':u<12.4?'계산대로 이동':u<15?'결제 중':u<21.5?'결제 완료':'장보기 완료')
  $('hint').textContent=paid?'가상 결제 완료 · 상단 버튼으로 돌아가기':'가상 장보기 · 입장 → 상품 선택 → 계산'
  if(u<25)requestAnimationFrame(draw)
 }
 window.addEventListener('resize',()=>{if(performance.now()-start>=25000)draw(performance.now())})
 requestAnimationFrame(draw)
}
async function start(){
 let id=Number(params.get('type')??10),name=shops[id],address=''
 if(params.has('row')){
  const data=await readMappedNames(district)
  const record=data.stores[Number(params.get('row'))]
  if(!record||record[2]<0)throw Error('건물과 연결된 상점을 찾지 못했습니다.')
  ;[name,address]=record;id=shopType(name);exit+='&businessBuilding='+record[2]
 }else if(!name)throw Error('업종을 확인해 주세요.')
 else exit='./sculta/?q='+encodeURIComponent(name)
 if(params.has('walk')&&embedded&&params.has('shopName'))name=params.get('shopName').slice(0,80)
 if(params.has('customer')&&params.has('store'))name=params.get('store').slice(0,80)
 const group=Math.floor(id/10),dining=group>=1&&group<=3,service=group===5||group===7||group===9
 const hue=palette[group]||'#396574',kind=shops[id]||'일반 매장'
 $('name').textContent=name
 $('address').textContent=address?address+' · '+kind:groups[group]+' · 체험 매장'
 $('note').textContent=(address?'2025. 6. 상호 기준 · ':'')+'가상 거리·실내'
 const canvas=$('view')
 let renderer
 try{renderer=new T.WebGLRenderer({canvas,antialias:true})}
 catch(error){if(params.has('customer'))return planView();throw error}
 const camera=new T.PerspectiveCamera(66,1,.035,110),scene=new T.Scene()
 scene.background=new T.Color(0xc4def1);scene.fog=new T.Fog(0xd5e8f3,26,80)
 renderer.setPixelRatio(Math.min(1.6,devicePixelRatio));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 function resize(){renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.fov=camera.aspect<.8?86:66;camera.updateProjectionMatrix()}
 window.addEventListener('resize',resize);resize()
 const sun=new T.DirectionalLight(0xffefd8,2.04)
 sun.position.set(9,16,10);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024)
 Object.assign(sun.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:.5,far:55})
 sun.shadow.normalBias=.021;sun.shadow.bias=-.00035
 const sky=new T.HemisphereLight(0xfff8ec,0xe9e3dc,1.84),lamp=new T.PointLight(0xffdc95,0,12,1.4)
 lamp.position.set(0,3,-3);scene.add(sun,sky,lamp)
 const materials=new Map(),cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(.5,.5,1,16),orb=new T.SphereGeometry(.5,14,10)
 const ink='#183139',cream='#fff6de',oak='#bd8050',brown='#77472e',silver='#96a8aa',light='#ffefc0',green='#407756'
 function piece(c,x,y,z,w,h,d,g=cube){
  if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.73,emissive:c===light?0xffcc7a:0,emissiveIntensity:.49}))
  const m=new T.Mesh(g,materials.get(c));m.position.set(x,y,z);m.scale.set(w,h,d)
  m.castShadow=true;m.receiveShadow=true;scene.add(m);return m
 }
 const B=piece,P=(c,x,y,z,w,h)=>piece(c,x,y,z,w,h,w,cyl),E=(c,x,y,z,w,h,d=w)=>piece(c,x,y,z,w,h,d,orb)
 function sign(text,x,y,z,w,h,c=hue,angle=0){
  const cv=document.createElement('canvas');cv.width=768;cv.height=Math.max(76,Math.round(768*h/w))
  const g=cv.getContext('2d');g.fillStyle=c;g.fillRect(0,0,cv.width,cv.height)
  g.fillStyle='#fff9ea';g.textAlign='center';g.textBaseline='middle';g.font='800 '+Math.round(cv.height*.61)+'px system-ui'
  g.fillText(text,384,cv.height*.5,718)
  const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}));o.position.set(x,y,z);o.rotation.y=angle;scene.add(o);return o
 }
 const blockers=[]
 function obstacle(x,z,w,d){blockers.push([x-w/2-.24,x+w/2+.24,z-d/2-.24,z+d/2+.24])}
 const S=[-1,1]
 function plant(x,z){
  P('#c17b54',x,.254,z,.49,.49)
  for(let i=0;i<8;i++)E(i%2?green:'#679354',x+.165*Math.sin(i*2.4),.74+i*.047,z+.183*Math.cos(i*2.4),.23,.7,.27).rotation.z=.52*Math.sin(i*2.4)
  obstacle(x,z,.55,.55)
 }
 // Continuous walkable shell, with two sliding glass doors.
 B('#818b88',0,-.25,0,140,.2,110)
 B('#bdb9af',0,-.085,4.5,86,.16,9)
 B('#454d54',0,-.19,14,110,.1,10)
 for(let n=-12;n<=12;n++)B(cream,n*4,-.131,14,2,.02,.12)
 for(let i=-8;i<=8;i++)B('#939895',i*1.5,.002,4.5,.013,.006,9)
 for(let i=0;i<6;i++)B('#939895',0,.002,i*1.5,25,.005,.013)
 B('#dbac38',0,.008,7.3,64,.015,.34)
 B('#e5d8bd',0,-.065,-4.5,11,.13,9)
 for(let i=0;i<17;i++)B(i%2?'#d9b484':'#e2c398',0,.007,-.269-i*.528,10.94,.016,.515)
 B('#f1e7d8',0,2,-9,11,4,.18)
 B('#faf4e8',0,4,-4.59,11.25,.19,9.36)
 const doors=[]
 const glazing=new T.MeshStandardMaterial({color:'#a8d8e9',opacity:.23,transparent:true,depthWrite:false,roughness:.19})
 for(const s of S){
  B('#f5eee0',s*5.5,2,-4.55,.18,4,9.22)
  B(hue,s*3.34,.31,0,4.34,.62,.19)
  for(const x of [1.22,3.35,5.43])B(ink,s*x,1.61,0,.104,3.22,.137)
  const pane=B(cream,s*3.32,1.774,0,4.18,2.28,.045);pane.material=glazing;pane.castShadow=false
  const door=new T.Group();scene.add(door);doors.push(door)
  for(const m of [B(ink,s*.552,1.43,0,.062,2.86,.115),B(ink,0,2.83,0,1.2,.076,.12),B(ink,0,.064,0,1.2,.112,.12),B(cream,0,1.465,0,1.16,2.73,.04),B(hue,0,1.238,.04,1.21,.119,.066)]){
   if(m.scale.y===2.73){m.material=glazing;m.castShadow=false}
   door.add(m)
  }
  plant(s*4.83,1.06)
  for(const z of [-1.46,-4.446,-7.46]){
   B(ink,s*2,3.675,z,.051,.55,.051)
   P(hue,s*2,3.414,z,.61,.22);P(light,s*2,3.297,z,.544,.034)
  }
 }
 B(hue,0,3.51,0,11.36,1.17,.43)
 const board=sign(name,0,3.532,.23,7.3,.944)
 for(let i=-8;i<=8;i++)B(i%2||!dining?hue:cream,i*.664,2.922,.683,.669,.094,1.166).rotation.x=.169
 B(ink,0,4.142,0,11.55,.115,.651)
 // Neighboring offices, cross-street blocks, bus shelter.
 for(const s of S){
  B(s===1?'#a3bbc4':'#e0b697',s*11.1,4.6,-4.64,10.96,9.2,9)
  for(const y of [1.69,4.57,7.47])for(let j=0;j<4;j++)B('#446374',s*(6.93+j*2.64),y,-.078,2.19,2.19,.13)
  B(ink,s*9.6,1.34,.017,2.07,2.68,.152)
  sign(s===1?'SIA 오피스':'생활문화센터',s*9.6,3.017,.154,4.66,.75,ink)
 }
 for(let j=-5;j<=5;j++){
  B(['#d6cabc','#b4c7cf','#b6bec4'][Math.abs(j)%3],j*9,4.5,25,8.8,9+Math.abs(j%3)*3,9)
  for(let r=0;r<3;r++)for(let i=-1;i<=1;i++)B('#4b6c7d',j*9+i*2.55,1.56+r*2.99,20.43,2.14,1.99,.11)
  if(j!==0){P(brown,j*6.8,1.68,6.5,.238,3.36);E(green,j*6.8,3.61,6.5,2.65,3.31)}
 }
 for(const x of [-5.9,-2.3])P(ink,x,1.324,6.7,.117,2.648)
 B(hue,-4.1,2.71,7.43,4.14,.184,1.72)
 sign('SIA  순환버스',-4.1,2.375,6.61,3.15,.51,hue,Math.PI)
 B(oak,-4.1,.535,7.085,2.95,.158,.538)
 for(const x of [-5.24,-2.98])P(ink,x,.239,7,.069,.488)
 obstacle(-4.1,7.1,3.62,.86)
 const counter=group===4?'차량 접수':group===7?'안내 · 접수':dining?'주문 · 픽업':group===9?'안내 데스크':'계산대'
 B(hue,0,.51,-6.921,5.88,1.018,.861);B(oak,0,1.066,-6.921,6.04,.111,1.02)
 obstacle(0,-6.921,6.04,1.02)
 sign(counter,0,.665,-6.478,2.45,.542)
 B(ink,1.87,1.373,-6.91,.719,.427,.091);P(ink,1.87,1.193,-6.91,.088,.243)
 sign(kind,0,2.598,-8.877,4.646,.831)
 const goods=['#e46243','#efbf59','#438867','#7a96b9','#bc688b']
 for(const s of S){
  const x=s*4.032
  if(dining){
   for(const z of [-2.145,-4.93]){
    P(ink,x,.431,z,.089,.872);P(oak,x,.897,z,1.32,.102)
    P(cream,x,.992,z,.268,.12)
    for(const f of S){
     const p=z+f*.926
     B(brown,x,.47,p,.63,.103,.592);B(hue,x,.779,p+f*.243,.617,.602,.111)
     for(const t of S)B(ink,x+t*.248,.236,p,.071,.466,.375)
    }
    obstacle(x,z,1.32,2.44)
   }
   for(let j=0;j<5;j++)P(goods[j],j*.347-1.5,1.243,-6.77,.19,.239)
  }else if(group===4){
   for(let j=0;j<4;j++){
    const o=new T.Mesh(new T.TorusGeometry(.451,.172,10,28),materials.get(ink))
    o.position.set(x,.67,-1.4-j*1.59);o.rotation.y=1.571;scene.add(o)
   }
   obstacle(x,-3.798,1.22,6.02)
  }else if(group===8){
   for(const z of [-2.34,-4.83]){
    B(hue,x,.079,z,1.581,.123,2.04)
    for(let j=0;j<3;j++)E(goods[j],x+.384*(j-1),.318,z+.495,.378,.378)
   }
  }else if(service&&id!==70){
   for(const z of [-2.16,-4.494]){
    B(oak,x,.78,z,1.927,.115,.875)
    for(const f of S)B(ink,x+f*.821,.397,z,.094,.791,.76)
    B(ink,x,.982,z,.655,.427,.112);B(hue,x,.442,z+.818,.661,.147,.618)
    B(hue,x,.81,z+1.097,.664,.795,.146);obstacle(x,z+.367,1.968,1.642)
   }
  }else{
   for(const z of [-2.29,-5.51]){
    B(brown,x+s*.32,1.14,z,.117,2.218,2.668)
    for(let r=0;r<5;r++){
     const y=.203+r*.47
     B(oak,x,y,z,.837,.076,2.719)
     for(let j=0;j<8;j++)B(goods[(r+j+id+5)%5],x-.13*s,y+.21,z-1.127+j*.319,.361,.326,.249)
    }
    obstacle(x,z,.838,2.72)
   }
  }
 }
 plant(4.14,-7.96);plant(-4.14,-7.94)
 const bus=buildCar({k:21,n:41,hd:false})
 bus.rotation.y=-Math.PI/2;bus.position.z=10.84;bus.position.y=-.124
 scene.add(bus)
 const people=crowd(scene,12,'시민'),bag=B('#ce8d4c',0,0,0,.352,.432,.207)
 const activity=$('activity'),hint=$('hint'),action=$('action'),watch=$('watch')
 const koriyo=companion()
 const held=new Set(),pos=new T.Vector3(0,1.62,params.has("walk")&&embedded?-.68:6.08)
 let yaw=0,pitch=.033,auto=null,t=0,tracking=false,door=0,last=performance.now(),visitor=false
 let streetClock;try{if(embedded&&params.has('walk'))streetClock=sessionStorage.getItem('siaDay')}catch{}
 // A common aisle stays between fittings and the glass entrance.
 const customer=Number(params.get('customer'))
 const watching=params.has('customer')&&Number.isInteger(customer)&&customer>=0&&customer<10000
 const product=watching?(params.get('goods')||'상품').slice(0,15):'오늘의 추천'
 let guest,subject,paid=false
 if(watching){
  if(!embedded)exit='./dongtan.html?drive=1&models=on'
  const {indoorCustomer}=await import('./citizens-10000.js?v=jobs74')
  guest=indoorCustomer(customer,Math.max(6,Math.min(90,+params.get('years')||32)),Math.max(0,Math.min(4,Math.floor(+params.get('body')||0))),+params.get('aid'))
  scene.add(guest.mesh)
  document.querySelector('footer').style.display='none'
  $('leave').textContent=embedded?'시민 목록':'돌아가기'
 }
 // Feature stand, two shelves with cartons, price strip and scanner.
 const retail=group<4
 let carton
 if(retail){
  B(oak,-2.53,.112,-3.51,.66,.21,1.51)
  B(hue,-2.8,.83,-3.51,.089,1.57,1.52)
  for(let r=0;r<3;r++){
   const y=.29+r*.427
   B(oak,-2.52,y,-3.51,.64,.06,1.52)
   for(let j=0;j<6;j++){
    const z=-4.1+j*.231
    const box=B(goods[(r+id)%5],-2.39,y+.181,z,.236,.3,.18)
    if(j===3&&r===2)carton=box
    else B(cream,-2.265,y+.192,z,.014,.106,.133)
   }
  }
  sign(product,-2.50,1.645,-3.51,1.47,.304,hue,Math.PI/2)
  obstacle(-2.53,-3.51,.66,1.52)
 }
 B(ink,.25,1.154,-6.66,.42,.07,.31)
 const scan=B('#68edcb',.25,1.192,-6.65,.28,.012,.107)
 const routeShop=[[0,0,4.25],[5,0,-2.14],[6.9,-1.63,-3.43],[9.5,-1.63,-3.43],[12.4,.14,-5.85],[16.6,.14,-5.85],[21.5,.3,.86],[25,3.45,3.32]]
 function visit(u){
  let j=1
  while(j<routeShop.length-1&&u>=routeShop[j][0])j++
  const [a,x,z]=routeShop[j-1],[b,X,Z]=routeShop[j],f=Math.min(1,Math.max(0,(u-a)/(b-a)))
  const moving=(x!==X||z!==Z)&&u<25
  const p={x:x+(X-x)*f,z:z+(Z-z)*f,angle:moving?Math.atan2(X-x,Z-z):u<10?-Math.PI/2:u<17?Math.PI:Math.PI/2}
  if(guest){
   const reaching=!moving&&u<17
   guest.update(p.x,.025,p.z,p.angle,reaching?(u<10?(u-6.9)*1.88:(u-12.4)*1.18):u,moving,reaching)
  }else personAt(p,moving,u)
  if(carton){
   carton.visible=u<15
   if(u<8.2)carton.position.set(-2.39,1.325,-3.407)
   else if(u<12.4)carton.position.set(p.x+.26*Math.cos(p.angle)+.27*Math.sin(p.angle),.94,p.z-.26*Math.sin(p.angle)+.27*Math.cos(p.angle))
   else carton.position.set(.25,1.35,-6.65)
  }
  scan.visible=u>=13&&u<15.4
  if(watching&&u>=15&&!paid){paid=true;if(embedded)parent.postMessage('customerPaid',location.origin)}
  return p
 }
 function personAt(p,moving,u){people.person(p.x,.024,p.z,p.angle,4,u*6.66,moving?1:0,true)}
 const day=dayClock(),picker=selector(day),panorama=skyView(day,true)
 try{if(streetClock)sessionStorage.setItem('siaDay',streetClock)}catch{}
 if(embedded&&!watching)day.listen(()=>parent.postMessage({siaTime:day.mode},location.origin))
 document.querySelector('.line').prepend(picker)
 let phase=-1,open=true
 if(watching)picker.style.display="none"
 const shopping=register(id,name,()=>hours(id,day.phase()).open)
 function updateDay(){
  const i=day.phase()
  if(i===phase)return
  phase=i
  const h=hours(id,i);open=watching||h.open
  picker.options[0].text='자동 · '+times[i]
  $('note').textContent='가상 영업 '+h.label+' · '+(open?'영업 중':'영업 종료')
  scene.background.set([0xffdfb8,0xbddaef,0xd4877a,0x122441][i])
  scene.fog.color.copy(scene.background)
  sky.intensity=[1.54,1.97,.79,.29][i]
  sun.position.set([17,8,-14,-8][i],[9,20,6,12][i],9)
  sun.color.set([0xffdda8,0xfff5ed,0xff994e,0x89b6ff][i])
  sun.intensity=[1.84,2.17,1.51,.32][i]
  lamp.intensity=open?[6,4,19,25][i]:0
  materials.get(light).emissiveIntensity=open?(i>=2?2:.6):0
  board.material.color.setScalar(open?(i>=2?1.6:1):.19)
  if(!open&&visitor&&auto)stop()
 }
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
 // Coordinates are on the pedestrian side of the curb. The bus pauses twice per cycle.
 function citizens(time){
  const u=watching?Math.min(25,time):time%60
  const arriving=u<30?u:u-30
  bus.position.x=1.74-(arriving<6?-.773*(6-arriving)**2:arriving<12?0:Math.min(48,.753*(arriving-12)**2))
  bus.visible=Math.abs(bus.position.x)<34
  people.reset()
  const person=(x,z,angle,seed,moving)=>people.person(x,.024,z,angle,seed,time*6.66+seed,moving?1:0,true)
  if(open)person(0,-7.94,0,6,false)
  function route(path,seed){
   for(let j=1;j<path.length;j++){
    const [a,x,z]=path[j-1],[b,X,Z]=path[j]
    if(u<a||u>=b)continue
    const f=(u-a)/(b-a),px=x+(X-x)*f,pz=z+(Z-z)*f
    const walking=x!==X||z!==Z,angle=walking?Math.atan2(X-x,Z-z):z<0?Math.PI:0
    person(px,pz,angle,seed,walking)
    return {x:px,z:pz,angle}
   }
  }
  if(phase===0)route([[6.6,-1.73,9.62],[9,-1.73,6.16],[17.8,9.56,5.08],[21.3,9.56,0]],3)
  if(phase===2)route([[23,9.58,.02],[26.5,9.58,4.62],[35.3,-1.71,5.916],[37.7,-1.71,8.64],[39,-1.71,8.64],[40,-1.71,9.66]],7)
  const shopper=subject=open&&(watching||retail)?(u<=25?visit(u):null):open&&route([[0,0,4],[9,0,-5.84],[16,0,-5.84],[24,.53,3.73]],4)
  if(!shopper&&carton){carton.visible=true;carton.position.set(-2.39,1.325,-3.407)}
  bag.visible=!!shopper&&u>=15
  if(bag.visible)bag.position.set(shopper.x+.336*Math.cos(shopper.angle),.484,shopper.z-.336*Math.sin(shopper.angle))
  for(const s of S)person(s*((time*(s>0?1.13:1.29)+12)%39-19.5),s>0?2.28:5.95,s*Math.PI/2,s+3,true)
  people.finish()
  activity.textContent=!open?'영업 종료 · 시간 변경 가능':u<6?times[phase]+' · 버스 도착 중':u<10&&phase===0?'출근 · 승객 하차':u<16?'시민이 매장에 들어갑니다':u<20?'쇼핑 · 계산 중':u<30?'쇼핑을 마치고 정류장으로':u<36?'정류장 대기':u<41?'버스 승차':u<50?'버스가 출발했습니다':'다음 순환버스 · '+Math.ceil(66-u)+'초'
  if(watching){
   const step=u<3.4?'입장 중':u<6.9?'진열대로 이동':u<9.5?'상품 고르기':u<12.4?'계산대로 이동':u<15?'결제 중':u<21?'결제 완료':'장보기 완료'
   activity.textContent='시민 '+(customer+1)+' · '+step
   $('note').textContent=product+' × '+(+params.get('qty')||1)+' · '+Number(params.get('amount')).toLocaleString('ko-KR')+'원'
  }else if(open&&retail&&shopper)activity.textContent=u<6.9?'매장 입장':u<9.5?'진열대에서 상품 선택':u<15?'계산대로 이동 · 결제':'구매 완료 · 퇴장'
  return !!shopper&&Math.abs(shopper.z)<2.25
 }
 function stop(){auto=null;tracking=false;watch.textContent='거리 생활 보기'}
 const key=k=>({ArrowUp:'w',ArrowLeft:'a',ArrowRight:'d',ArrowDown:'s'})[k]||k.toLowerCase()
 onkeydown=e=>{if(e.target.matches('select,dialog *'))return;const k=key(e.key);if('wasd'.includes(k)&&k.length===1){e.preventDefault();stop();held.add(k)}}
 onkeyup=e=>held.delete(key(e.key))
 onblur=()=>held.clear()
 for(const button of document.querySelectorAll('[data-k]')){
  button.onpointerdown=e=>{stop();button.setPointerCapture(e.pointerId);held.add(button.dataset.k);button.classList.add('pressed')}
  button.onlostpointercapture=()=>{held.delete(button.dataset.k);button.classList.remove('pressed')}
 }
 let drag
 canvas.onpointerdown=e=>{stop();canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]}
 canvas.onpointermove=e=>{
  if(!drag)return
  yaw+=(e.clientX-drag[0])*.0055;pitch=clamp(pitch+(e.clientY-drag[1])*.004,-1,1)
  drag=[e.clientX,e.clientY]
 }
 canvas.onlostpointercapture=()=>drag=null
 watch.onclick=()=>{
  if(tracking){stop();return}
  auto=null;tracking=true;watch.textContent='직접 걷기'
 }
 action.onclick=()=>{
  if(auto){stop();return}
  if(!open&&pos.z>=0){day.set("1");updateDay()}
  stop();visitor=pos.z>=0
  // A clear aisle between the two furniture rows connects the street to the counter.
  auto=visitor?[[0,4],[0,-2.51]]:[[0,-3.3],[0,5.71]]
  if(Math.abs(pos.x)<2.68)auto.shift()
 }
 function valid(x,z){
  if(!open&&pos.z>=0&&z<0)return false
  if(z< -6.08||z>8.55||Math.abs(x)>15||z<.41&&Math.abs(x)>5.17)return false
  if(Math.abs(z)<.345&&Math.abs(x)>.88)return false
  return !blockers.some(([l,r,a,b])=>x>l&&x<r&&z>a&&z<b)
 }
 function frame(now){
  const dt=Math.min(.09,(now-last)/1000);last=now;t+=dt
  updateDay()
  if(!watching&&!panorama.active&&shopping(pos.z<-.35&&!tracking&&!auto,open)){held.clear();requestAnimationFrame(frame);return}
  const near=citizens(t)
  let dx=0,dz=0
  if(panorama.active){held.clear()}else if(auto){
   const [x,z]=auto[0],d=Math.hypot(x-pos.x,z-pos.z)
   if(d<.18){auto.shift();if(!auto.length){stop();yaw=visitor?.355:0;pitch=visitor?.11:.069}}
   else{
    dx=(x-pos.x)/d;dz=(z-pos.z)/d;yaw=Math.atan2(dx,-dz);pitch=.065
   }
  }else if(!tracking){
   const a=Number(held.has('d'))-Number(held.has('a')),b=Number(held.has('w'))-Number(held.has('s'))
   dx=Math.cos(yaw)*a+Math.sin(yaw)*b;dz=Math.sin(yaw)*a-Math.cos(yaw)*b
  }
  const step=dt*2.87/Math.max(1,Math.hypot(dx,dz))
  const old=pos.clone()
  if(valid(pos.x+dx*step,pos.z))pos.x+=dx*step
  if(valid(pos.x,pos.z+dz*step))pos.z+=dz*step
  if(auto&&dx*dx+dz*dz>.1&&pos.distanceTo(old)<.00001)stop()
  const sliding=near||(open||pos.z<0)&&Math.abs(pos.z)<2.41&&Math.abs(pos.x)<2.44
  door=clamp(door+dt*(sliding?2.9:-1.82),0,1)
  doors.forEach((o,i)=>o.position.set((i?1:-1)*(.599+door*1.146),0,.13))
  if(tracking){
   camera.position.set(13.5,8.01,15.94)
   camera.lookAt(0,1.15,5.53)
  }else{
   camera.position.copy(pos);camera.position.y+=Math.sin(t*11)*.024*Math.min(1,Math.hypot(dx,dz))
   camera.rotation.set(-pitch,-yaw,0,'YXZ')
  }
  if(params.has('walk')&&embedded){
   const bx=pos.x-Math.sin(yaw)*2.1,bz=pos.z+Math.cos(yaw)*2.1
   const visible=!tracking&&Math.abs(pitch)<.53&&[.25,.5,.75,1].every(f=>valid(pos.x+(bx-pos.x)*f,pos.z+(bz-pos.z)*f))
   if(koriyo(scene,pos.x,.03,pos.z,yaw,visible)){
    camera.position.set(bx,2.04,bz)
    camera.lookAt(pos.x+Math.sin(yaw),1.12-Math.tan(pitch)*3,pos.z-Math.cos(yaw))
   }
   if(!tracking&&pos.z>1.65){parent.postMessage('endVisit',location.origin);return}
  }
  if(watching&&subject){
   const {x,z}=subject
   const blend=clamp((-z-2.08)/1.25,0,1)
   camera.position.set(.32+(x+1.13)*blend,2.2,z+3.15-.75*blend)
   camera.lookAt(x,.97,z-.39)
  }
  const inside=pos.z<0
  action.textContent=auto?'멈추기':inside?'밖으로 걷기':open?'매장 안으로 걷기':'낮으로 바꿔 입장'
  hint.textContent=tracking?times[phase]+' · 가상 거리 생활':auto?'걷는 중 · 화면을 밀면 직접 조작':inside?counter+' · 화면을 밀어 둘러보세요':'↑ 앞으로 걷기 · 화면을 밀어 둘러보기'
  if(watching)hint.textContent=paid?'가상 결제 완료 · 상단 버튼으로 돌아가기':'가상 장보기 · 입장 → 상품 선택 → 계산'
  canvas.dataset.location=tracking?'street':inside?'inside':'outside'
  panorama.update(scene,camera,phase,panorama.weather,now*.001,sun,sky)
  materials.get(green).color.set(['#9abb63','#407756','#cb692d','#afbec1'][panorama.season])
  renderer.render(scene,camera);requestAnimationFrame(frame)
 }
 if(params.get('view')==='life')watch.click()
 requestAnimationFrame(frame)
}
start().catch(e=>{$('name').textContent='상점을 열지 못했습니다';$('hint').textContent=e.message;console.error(e)})
