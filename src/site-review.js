import * as T from './game/three.module.js'
import {surveyMesh} from './west-studio.js?v=audit287'
const key='sia-local-survey-v1'
const labels={bus_stop:'정류장',shelter:'쉼터',bench:'벤치',charging_station:'전기차 충전기',bicycle_parking:'자전거 거치대',telephone:'공중전화',factory:'공장',dock:'물류창고',cargo:'화물 야적장',farm:'농업창고',paddy:'논',crop:'밭',orchard:'과수원'}
const valid=r=>r&&Object.hasOwn(labels,r.kind)&&typeof r.name==='string'&&r.name.length<=40&&[r.x,r.z,r.a].every(Number.isFinite)&&Math.abs(r.a)<=7&&r.x>=-55000&&r.x<8000&&r.z>=-14500&&r.z<=23000
function parse(json){
 const rows=JSON.parse(json)
 if(!Array.isArray(rows)||rows.length>500||!rows.every(valid))throw Error('파일을 확인하세요.')
 return rows.map(({kind,name,x,z,a})=>({kind,name,x,z,a}))
}
function dimensions(k){
 return ['factory','dock'].includes(k)?[19,12]:k==='cargo'?[11,7]:k==='farm'?[13,9]:['paddy','crop','orchard'].includes(k)?[16,11]:[]
}
const geo=([x,z])=>[127.097+x/88600,37.2-z/111195]
const local=([lng,lat])=>[(lng-127.097)*88600,(37.2-lat)*111195]
const project=([lng,lat],z)=>{
 const size=256*2**z
 return [(lng+180)*size/360,(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*size/2]
}
const unproject=([x,y],z)=>{
 const size=256*2**z
 return [x/size*360-180,Math.atan(Math.sinh(Math.PI*(1-2*y/size)))*180/Math.PI]
}
export function siteReview(driver){
 const root=document.createElement('section')
 root.id='siteReview';root.hidden=true
 root.innerHTML=`<style>
 #siteReview{position:fixed;inset:0 0 0 50%;background:#f5f8f8;color:#163746;z-index:10002;display:flex;flex-direction:column;font:14px/1.4 system-ui}
 #siteReview[hidden],#siteReview [hidden]{display:none!important}
 body.checking #world{position:fixed!important;inset:0 auto auto 0!important;width:50vw!important;height:100dvh!important;z-index:10001;background:#93b9da}
 body.checking>header,body.checking>nav,body.checking>aside{visibility:hidden!important}
 #siteReview *{box-sizing:border-box}
 #siteReview button,#siteReview select,#siteReview input,#siteReview a{font:600 13px system-ui;min-width:0;height:38px;border-radius:9px;color:#143b4b;background:#fff;border:1px solid #cbdadf;padding:0 8px;white-space:nowrap}
 #siteReview button{cursor:pointer;touch-action:manipulation}
 #siteReview a{display:flex;align-items:center;text-decoration:none}
 #siteReview .main{background:#076d62;color:white;border-color:transparent}
 #siteReview .bar{display:flex;align-items:center;gap:5px}
 #siteReview .bar>*{flex:1}
 #siteReview .bar .fit{flex:0 0 auto}
 #siteReview .head{background:#103346;color:white;padding:7px 10px}
 #siteReview .body{padding:9px;display:grid;gap:7px;overflow-y:auto;min-height:100px;max-height:51%;grid-template-columns:minmax(0,1fr)}
 #siteReview .view{position:relative;flex:1;isolation:isolate;min-height:95px;overflow:hidden;background:#d9e7e7}
 #siteReview canvas{width:100%;height:100%;position:absolute;inset:0;touch-action:none;cursor:crosshair}
 #siteReview .view img{position:absolute;width:256px;height:256px;max-width:none;pointer-events:none}
 #siteReview .view a{position:absolute;bottom:0;right:0;border:0;background:#ffffffe6;font-size:11px;height:22px;border-radius:0}
 #siteReview .zoom{position:absolute;top:6px;left:7px;display:flex;gap:4px}
 #siteReview .zoom button{min-width:38px}
 #siteReview .tip{color:#06645f;font-size:12px;overflow-wrap:anywhere}
 @media(orientation:portrait){body.checking #world{width:100vw!important;height:34dvh!important}#siteReview{inset:34dvh 0 0 0}}
 @media(max-height:500px) and (orientation:landscape){#siteReview .body{max-height:48%}}
 </style>
 <div class="bar head"><b>지도 대조</b><button id="srPause" class="fit">주행 재개</button><button id="srExit" class="fit">닫기</button></div>
 <div class="view"><div id="srTiles"></div><canvas aria-label="지도에서 누락 위치 선택"></canvas>
 <div class="zoom"><button id="srPlus" aria-label="확대">＋</button><button id="srMinus" aria-label="축소">−</button><button id="srCenter">차량 위치</button></div>
 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a></div>
 <div class="body">
 <div class="tip" role="status" id="srTip"></div>
 <div class="bar"><select aria-label="시설 종류" id="srKind"></select><input id="srName" aria-label="시설 이름" placeholder="시설명 (선택)" maxlength="40"></div>
 <div class="bar"><button id="srTurn">회전 0°</button><button class="main" id="srSave">등록</button><button id="srNew">새 위치</button><button id="srDelete" hidden>삭제</button></div>
 <div class="bar"><select aria-label="내 등록 목록" id="srList"></select><a class="fit" id="srPhoto" target="_blank" rel="noopener">카카오 거리사진 ↗</a></div>
 <div class="bar"><small>이 브라우저에 저장</small><button class="fit" id="srExport">내보내기</button><button class="fit" id="srImport">불러오기</button></div>
 <input type="file" accept=".json,application/json" hidden id="srFile">
 </div>`
 document.body.append(root)
 const $=s=>root.querySelector('#sr'+s)
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d'),layer=$('Tiles')
 const group=new T.Group(),tiles=new Map()
 let useLocal=false,currentScene,sceneKey="",rows=[],index=-1,target=null,angle=0,zoom=18,paused=true,follow=true,center=driver.point.slice(),drag=null,last='',lastCell='',dirty=true
 let storageOK=true
 try{rows=parse(localStorage.getItem(key)||'[]')}catch{storageOK=false}
 for(const [k,v] of Object.entries(labels))$('Kind').add(new Option(v,k))
 function list(){
  $('List').replaceChildren(new Option('내 등록 '+rows.length+'건','-1'))
  rows.forEach((r,i)=>$('List').add(new Option((i+1)+'. '+(r.name||labels[r.kind]),i)))
  $('List').value=index
  $('Delete').hidden=index<0;$('Save').textContent=index<0?'등록':'수정 저장'
 }
 function status(s){$('Tip').textContent=s}
 function save(next){
  try{
   if(!storageOK)throw Error()
   localStorage.setItem(key,JSON.stringify(next));rows=next;dirty=true;return true
  }catch{status('저장할 수 없습니다. 브라우저 저장 권한과 용량을 확인하세요.');return false}
 }
 function select(i){
  index=i;target=null;angle=0;$('Name').value=''
  if(i>=0){
   const r=rows[i];target=[r.x,r.z];angle=r.a;center=geo(target);follow=false
   $('Kind').value=r.kind;$('Name').value=r.name
  }
  list();last='';paint()
  status(storageOK?(target?'지도에서 다시 눌러 위치를 수정할 수 있습니다.':'지도를 눌러 위치 선택 · 끌어서 이동'):'저장소를 읽지 못했습니다. 기존 기록은 유지됩니다.')
 }
 function paint(){
  if(root.hidden)return
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  const [cx,cy]=project(center,zoom),left=cx-w/2,top=cy-h/2
  const screen=pt=>{const [x,y]=project(pt,zoom);return [x-left,y-top]}
  const keep=new Set()
  if(!useLocal)for(let x=Math.floor(left/256);x<Math.ceil((left+w)/256);x++)for(let y=Math.floor(top/256);y<Math.ceil((top+h)/256);y++){
   const id=zoom+'/'+x+'/'+y;keep.add(id)
   let img=tiles.get(id)
   if(!img){
    img=new Image();img.alt='';img.onerror=()=>{if(img.isConnected){useLocal=true;img.hidden=true;if(!target)status('내장 지도 · 지도를 눌러 위치 선택');paint()}}
    img.src='https://tile.openstreetmap.org/'+id+'.png';tiles.set(id,img);layer.append(img)
   }
   img.style.left=Math.round(x*256-left)+'px';img.style.top=Math.round(y*256-top)+'px'
  }
  for(const [id,img] of tiles)if(!keep.has(id)){img.remove();tiles.delete(id)}
  canvas.width=w*2;canvas.height=h*2;ctx.scale(2,2)
  const [x,z]=local(center),px=256*2**zoom/360/88600
  const nearby=([u,v])=>Math.abs(u-x)<w/px*.55+100&&Math.abs(v-z)<h/px*.55+100
  if(useLocal){
   const roads=driver.roads,s=roads.streetIndex
   let streets=[]
   if(s)streets=roads.nearbyStreets(Math.floor(x/s.tile),Math.floor(z/s.tile),Math.ceil(Math.max(w,h)/px/480)+1)
   else for(const e of roads.edges){
    const a=local(roads.points[e.a])
    if(nearby(a))streets.push({points:[a,local(roads.points[e.b])],w:e.width||6,name:e.name})
   }
   ctx.fillStyle='#e1ebdf';ctx.fillRect(0,0,w,h)
   const path=points=>{ctx.beginPath();for(const point of points)ctx.lineTo(...screen(geo(point)))}
   for(const block of currentScene?.children||[]){
    const r=block.userData.surveyPlot
    if(!block.visible||!r)continue
    for(const [polys,col] of [[r.parks,'#c1dca5'],[r.water,'#aacedb'],[r.fields||[],'#d8db9d']]){
     ctx.fillStyle=col
     for(const ring of polys)if(ring.length&&nearby(ring[0])){path(ring);ctx.fill()}
    }
    for(const [ring,ht,skip,info] of r.buildings)if(!skip&&ring.length&&nearby(ring[0])){
     path(ring);ctx.closePath();ctx.fillStyle=info?.[0]==='industrial'?'#b7c8db':'#d1c8bf';ctx.fill()
     ctx.lineWidth=.85;ctx.strokeStyle='#ada39a';ctx.stroke()
    }
   }
   ctx.lineCap='round'
   for(const edge of [true,false])for(const road of streets){
    if(!road.points.some(nearby))continue
    path(road.points);ctx.strokeStyle=edge?'#a0aeb3':road.w>=12?'#ffdda3':'#fff'
    ctx.lineWidth=Math.max(1,road.w*px)+(edge?2:0);ctx.stroke()
   }
   const names=new Set()
   ctx.font='bold 12px system-ui'
   for(const {points,name} of streets){
    if(!name||names.has(name))continue
    const [a,b]=screen(geo(points[0]))
    if(a<12||b<52||a>w-80||b>h-20)continue
    ctx.lineWidth=3;ctx.strokeStyle='white';ctx.strokeText(name,a,b);ctx.fillStyle='#46575c';ctx.fillText(name,a,b);names.add(name)
   }
  }
  const metres=zoom>17?20:50
  ctx.fillStyle='#ffffffd9';ctx.fillRect(5,h-28,metres*px+18,25)
  ctx.fillStyle='#193d47';ctx.fillRect(12,h-9,metres*px,2);ctx.font='11px system-ui';ctx.fillText(metres+' m',12,h-12)
  function dot(pt,color,r){
   ctx.beginPath();ctx.arc(...screen(pt),r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='white';ctx.stroke()
  }
  rows.forEach((r,i)=>{if(i!==index)dot(geo([r.x,r.z]),'#007c68',6)})
  ctx.save();ctx.translate(...screen(driver.point));ctx.rotate(driver.heading);ctx.beginPath();ctx.moveTo(0,-13);ctx.lineTo(9,9);ctx.lineTo(0,5);ctx.lineTo(-9,9);ctx.closePath();ctx.fillStyle='#104ec1';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='white';ctx.stroke();ctx.restore()
  if(target)dot(geo(target),'#ec4d22',8)
  const [lng,lat]=target?geo(target):driver.point
  $('Photo').href='https://map.kakao.com/link/roadview/'+lat.toFixed(6)+','+lng.toFixed(6)
  $('Turn').textContent='회전 '+Math.round(angle*180/Math.PI)+'°'
 }
 function pause(on){paused=on;$('Pause').textContent=on?'주행 재개':'일시 정지'}
 function toggle(show){
  root.hidden=!show;document.body.classList.toggle('checking',show)
  if(show){follow=true;center=driver.point.slice();pause(true);select(-1)}
 }
 $('Exit').onclick=()=>toggle(false)
 $('Pause').onclick=()=>{pause(!paused);if(!paused)follow=true}
 $('Center').onclick=()=>{follow=true;center=driver.point.slice();paint()}
 $('Plus').onclick=()=>{zoom=Math.min(19,zoom+1);paint()}
 $('Minus').onclick=()=>{zoom=Math.max(15,zoom-1);paint()}
 $('Turn').onclick=()=>{angle=(angle+Math.PI/4)%(2*Math.PI);paint()}
 $('New').onclick=()=>select(-1)
 $('List').onchange=()=>select(+$('List').value)
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,project(center,zoom)];follow=false;pause(true)}
 canvas.onpointermove=e=>{
  if(!drag)return
  const [x,y,[a,b]]=drag
  if(Math.hypot(e.clientX-x,e.clientY-y)>4){center=unproject([a+x-e.clientX,b+y-e.clientY],zoom);paint()}
 }
 canvas.onpointercancel=()=>drag=null
 canvas.onpointerup=e=>{
  if(!drag)return
  const [x,y]=drag;drag=null
  if(Math.hypot(e.clientX-x,e.clientY-y)>4)return
  const r=canvas.getBoundingClientRect(),[u,v]=project(center,zoom)
  const loc=unproject([u+x-r.left-r.width/2,v+y-r.top-r.height/2],zoom)
  const pt=local(loc),match=rows.findIndex(m=>Math.hypot(pt[0]-m.x,pt[1]-m.z)<2.2)
  if(match>=0&&index<0){select(match);return}
  target=pt;status(loc[1].toFixed(6)+', '+loc[0].toFixed(6)+' · 주황색 위치에 저장');paint()
 }
 $('Save').onclick=()=>{
  if(!target)return status('지도에서 등록할 위치를 먼저 눌러 주세요.')
  const record={kind:$('Kind').value,name:$('Name').value.trim(),x:target[0],z:target[1],a:angle}
  if(!valid(record))return status('주행 지도 범위 안에서 선택해 주세요.')
  const next=rows.slice(),i=index<0?rows.length:index
  if(i>=500)return status('등록 한도는 500개입니다.')
  next[i]=record
  if(save(next)){select(i);status('이 기기에 저장했습니다. 가까운 시설은 3D에도 표시됩니다.')}
 }
 $('Delete').onclick=()=>{if(index>=0&&confirm('이 시설을 삭제할까요?')&&save(rows.filter((_,i)=>i!==index)))select(-1)}
 $('Export').onclick=()=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(rows)],{type:'application/json'}));a.download='SIA-facilities.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
 $('Import').onclick=()=>$('File').click()
 $('File').onchange=async()=>{
  const file=$('File').files[0];$('File').value=''
  if(!file)return
  try{
   if(file.size>300000)throw Error()
   const incoming=parse(await file.text()),next=rows.slice()
   for(const r of incoming)if(!next.some(m=>m.kind===r.kind&&m.x===r.x&&m.z===r.z))next.push(r)
   const n=next.length-rows.length
   if(next.length>500)throw Error()
   if(save(next)){select(-1);status(n+'건을 추가했습니다. 중복은 제외했습니다.')}
  }catch{status('시설 JSON 형식과 500건 제한을 확인하세요.')}
 }
 new ResizeObserver(paint).observe(canvas)
 const button=document.getElementById('reviewOpen')
 button.disabled=false;button.onclick=()=>toggle(true)
 document.addEventListener('keydown',e=>{if(!root.hidden&&e.key==='Escape')toggle(false)})
 if(new URLSearchParams(location.search).get('review')==='1')toggle(true)
 return {
  get paused(){return !root.hidden&&paused},
  frame(scene,x,z){
   if(group.parent!==scene)scene.add(group)
   const cell=Math.floor(x/120)+'/'+Math.floor(z/120)
   if(dirty||lastCell!==cell){
    lastCell=cell;dirty=false
    for(const m of [...group.children]){m.geometry.dispose();m.material.dispose();group.remove(m)}
    const near=rows.filter(r=>Math.hypot(r.x-x,r.z-z)<550)
    if(near.length)group.add(surveyMesh(near.map(r=>({item:[r.kind,r.x,r.z,...dimensions(r.kind),r.a]}))))
   }
   if(root.hidden)return
   const stamp=driver.point.map(v=>v.toFixed(6)).join()+driver.heading.toFixed(2)
   currentScene=scene
   const blocks=scene.children.filter(m=>m.userData.surveyPlot).map(m=>m.id).join(',')
   if(stamp!==last||sceneKey!==blocks){sceneKey=blocks;last=stamp;if(follow)center=driver.point.slice();paint()}
  }
 }
}
