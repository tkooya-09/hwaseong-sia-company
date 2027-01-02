import {read,cars,choose,cup,trophies,parts,costs,levels,upgrade,performanceSpec} from './race-career.js?v=race98';
import {districts} from './race-courses.js';
const $=id=>document.getElementById(id),dialog=$('garage');
const money=n=>n.toLocaleString('ko-KR')+' CR';
let district=0;
export function season(k,mode=document.getElementById("weather").value){
 district=k;
 const s=read(),t=trophies(s),c=cup(s,k);
 $('credits').textContent=money(s.cash);
 $('selectedCar').textContent=cars[s.car].name+'  ›';
 $('season').innerHTML='<div class="line"><b>'+districts[k].name+' 챔피언십</b><em>'+(c.won?'🏆 우승':c.score+' / 100점')+'</em></div><div class="meter"><i style="width:'+Math.min(100,c.score)+'%"></i></div><div class="line"><small>완주 '+c.count+' / 10</small><small>구청 트로피 '+t+' / 4</small></div>';
 $('finalRace').innerHTML=t===4?'<a href="./race-stage.html?race=29&office=manse&final=1&mode='+mode+'">'+(s.final===1?'🏆 화성시 챔피언':'화성시 결승전')+' · 만세구청 → 화성시청　›</a>'+(s.time?'<small>결승 최고 '+s.final+'위 · '+s.time.toFixed(2)+'초</small>':''):'화성시 결승전까지 트로피 '+(4-t)+'개';
 document.querySelectorAll('nav button').forEach((b,i)=>b.classList.toggle('won',cup(s,i).won));
 return s;
}
function tuning(s){
 const slot=$('tuning'),up=levels(s),spec=performanceSpec(s.car,up);
 slot.innerHTML='<div class="line"><b>'+spec.name+' 튜닝</b><small>차량별 5단계</small></div>';
 const labels=c=>[Math.round(c.top*3.6)+' km/h · 가속 '+c.acc.toFixed(1)+' m/s²','접지력 '+Math.round(c.grip*100)+'% · 제동 '+Math.round(c.braking*100)+'%',c.duration.toFixed(1)+'초 · 충전 '+Math.round(c.charge*100)+'%'];
 parts.forEach((part,i)=>{
  const level=up[i],cost=costs[level],row=document.createElement('div');
  row.className='upgrade';
  const next=up.slice();next[i]++;
  const info=document.createElement('div');
  info.innerHTML='<b>'+part+'　<em>Lv. '+level+'</em></b><small>'+labels(spec)[i]+'</small>'+(cost?'<small>→ '+labels(performanceSpec(s.car,next))[i]+'</small>':'');
  const b=document.createElement('button');
  b.textContent=cost?money(cost):'최대 강화';b.disabled=!cost||s.cash<cost;
  b.setAttribute('aria-label',part+' 강화 '+b.textContent);
  b.onclick=()=>{
   if(!confirm(spec.name+' '+part+'을 '+money(cost)+'에 '+(level+1)+'단계로 강화할까요?'))return;
   if(!upgrade(s.car,i,level))alert('잔액이나 차량 정보가 변경됐습니다. 저장 설정과 잔액을 확인하세요.');
   garage();season(district);
  };
  row.append(info,b);slot.append(row);
 });
}
const styles=document.createElement('style')
styles.textContent=`
#garage{width:min(95vw,535px)}
#display100{margin:0 0 14px;border-radius:15px;background:#0e1826;border:1px solid #36495f;overflow:hidden}
#display100 .head100{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:9px 12px}
#display100 .head100 button{min-width:44px;font-size:24px;line-height:1}
#display100 .head100 div{text-align:center}
#display100 .head100 b{font-size:18px;display:block}
#display100 small{font-size:12px;color:#b6cadf}
#display100 canvas{display:block;width:100%;aspect-ratio:2;cursor:grab;touch-action:pan-y;background:linear-gradient(#0c1520,#4a6279 56%,#172330)}
#display100 canvas:active{cursor:grabbing}
#display100 .bar100{display:flex;padding:10px;gap:6px}
#display100 .bar100 button{font-size:14px;min-height:42px}
#pick100{background:#c7fc56;color:#152800;flex:1}
#pick100:disabled{background:#26394c;color:#c9d9ea}
#garage .model{grid-template-columns:35% 1fr;gap:10px}
#garage .model .preview100{grid-column:auto;display:block;padding:0;background:linear-gradient(#354960,#192634);color:white;overflow:hidden}
#garage .model .preview100 canvas{display:block;width:100%;aspect-ratio:2}
#garage .model .preview100 span{display:block;padding:5px 0;font-size:12px}
#garage .model .preview100[aria-pressed=true]{outline:1px solid #b8d9e6}
`
document.head.append(styles)
const viewer=document.createElement('section')
viewer.id='display100'
viewer.setAttribute('aria-label','경주 차량 미리보기')
viewer.innerHTML=`<div class="head100"><button id="prev100" aria-label="이전 차량">‹</button><div aria-live="polite"><b id="car100"></b><small id="meta100"></small></div><button id="next100" aria-label="다음 차량">›</button></div>
 <canvas id="studio100" tabindex="0" aria-label="차량을 좌우로 끌거나 좌우 방향키로 회전"></canvas>
 <div class="bar100"><button id="spin100" aria-pressed="false">자동 회전</button><button id="pick100"></button></div>`
$('tuning').before(viewer)
const canvas=$('studio100')
let studio,loading,current=0,angle=.96,rotating=false,drag=null,frame=0,prev=0
const images=[]
function paintCard(button,i,s){
 const car=cars[i],owned=s.owned.includes(i),active=s.car===i
 button.textContent=active?'탑승 중':owned?'탑승':!car.price?'무료 탑승':money(car.price)+' 구입'
 button.disabled=active||(!owned&&s.cash<car.price)
 button.onclick=()=>{
  if(!owned&&car.price&&!confirm(car.name+'을 '+money(car.price)+'에 구입하고 탑승할까요?'))return
  if(!choose(i,!owned)){alert('잔액 또는 브라우저 저장 설정을 확인해 주세요.');return}
  garage();season(district);dialog.scrollTop=0
 }
}
function select(i,move=false){
 current=(i+cars.length)%cars.length
 const car=cars[current],s=read(),spec=performanceSpec(current,levels(s,current))
 $('car100').textContent=car.name
 $('meta100').textContent=String(current+1).padStart(2,'0')+' / '+cars.length+' · '+car.style+' · '+Math.round(spec.top*3.6)+' km/h'
 paintCard($('pick100'),current,s)
 dialog.querySelectorAll('.preview100').forEach((el,j)=>el.setAttribute('aria-pressed',String(j===current)))
 if(move){
  dialog.scrollTop=0
  if(!viewer.hidden)canvas.focus({preventScroll:true})
 }
 schedule()
}
$('prev100').onclick=()=>select(current-1)
$('next100').onclick=()=>select(current+1)
function spin(on){
 rotating=on;prev=0
 $('spin100').setAttribute('aria-pressed',String(on))
 $('spin100').textContent=on?'멈춤':alternate?'각도 자동 전환':'자동 회전'
 schedule()
}
$('spin100').onclick=()=>spin(!rotating)
canvas.onpointerdown=e=>{spin(false);drag=e.clientX;canvas.setPointerCapture(e.pointerId)}
canvas.onlostpointercapture=()=>drag=null
canvas.onpointermove=e=>{
 if(drag!==null){angle+=(e.clientX-drag)*.013;drag=e.clientX;schedule()}
}
canvas.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();spin(false);angle+=e.key==='ArrowLeft'?-.3:.3;schedule()
 }
}

// All ten thumbnails and the turntable share a single WebGL context.
// Idle static previews do not schedule frames.
function schedule(){
 if(studio&&dialog.open&&!frame&&!document.hidden)frame=requestAnimationFrame(draw)
}
function draw(now){
 try{render(now)}catch{frame=0;fallback()}
}
function render(now){
 frame=0
 if(!dialog.open||document.hidden||!studio)return
 if(rotating&&prev)angle+=Math.min(60,now-prev)*(alternate?.0011:.00066)
 prev=now
 const pending=images.findIndex(el=>!el.dataset.ready)
 if(pending!==-1){
  const el=images[pending]
  studio(pending,.97)
  el.getContext('2d').drawImage(canvas,0,0,el.width,el.height)
  el.dataset.ready='1'
 }
 studio(current,angle)
 if(rotating||pending!==-1)schedule()
}
// The non-WebGL preview uses rear and quarter views of the same ten cars.
let alternate=false
function previewLabels(){
 dialog.querySelectorAll('.preview100').forEach((btn,i)=>{
  btn.querySelector('span').textContent='각도별 보기'
  btn.setAttribute('aria-label',cars[i].name+' 각도별 미리보기')
 })
}
async function atlasStudio(){
 const img=new Image()
 img.src=new URL('./race-cars.webp',import.meta.url)
 await img.decode()
 alternate=true;previewLabels();spin(false)
 canvas.width=720;canvas.height=360
 const ctx=canvas.getContext('2d')
 if(!ctx)throw Error('미리보기 초기화 실패')
 return (i,yaw)=>{
  const x=Math.sin(yaw-.36),column=Math.min(2,Math.round(Math.abs(x)*2.45))
  ctx.clearRect(0,0,720,360)
  ctx.save();ctx.translate(360,293);ctx.scale(1,.18)
  const base=ctx.createRadialGradient(0,0,0,0,0,302)
  base.addColorStop(0,'#03090efa');base.addColorStop(1,'#03090e00')
  ctx.fillStyle=base;ctx.fillRect(-310,-310,620,620)
  ctx.restore()
  ctx.save();ctx.translate(360,0);if(x<0)ctx.scale(-1,1)
  ctx.drawImage(img,column*360,i*234,360,234,-360,-74,720,468)
  ctx.restore()
 }
}
async function prepare(){
 const opts={alpha:true,antialias:true,powerPreference:'low-power'}
 const context=canvas.getContext('webgl2',opts)||canvas.getContext('webgl',opts)
 if(!context)return atlasStudio()
 const [T,{build},{reflections}]=await Promise.all([
  import('./game/three.module.js'),import('./race-model98.js?v=100'),import('./race-light.js')
 ])
 const renderer=new T.WebGLRenderer({canvas,context})
 const w=Math.min(1000,Math.round((canvas.clientWidth||446)*Math.max(1.5,devicePixelRatio)))
 renderer.setSize(w,Math.round(w*.5),false)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(25,2,.1,50),models=[]
 scene.environment=reflections()
 const key=new T.DirectionalLight(0xffefd8,2.5),rim=new T.DirectionalLight(0xa1ccff,2.1)
 key.position.set(2,4,3);rim.position.set(-3,1,-4)
 scene.add(key,rim,new T.HemisphereLight(0xf5faff,0x9ba7ba,1.35))
 const disc=new T.Mesh(new T.CylinderGeometry(3.24,3.26,.14,80),new T.MeshStandardMaterial({color:0x52687c,metalness:.43,roughness:.31}))
 disc.position.y=-.076;scene.add(disc)
 const line=new T.Mesh(new T.RingGeometry(3.16,3.18,90),new T.MeshBasicMaterial({color:0x94d3f6}))
 line.rotation.x=-Math.PI/2;scene.add(line)
 let visible
 return (i,yaw)=>{
  if(visible)visible.visible=false
  if(!models[i]){models[i]=build(i);scene.add(models[i])}
  visible=models[i];visible.visible=true
  camera.position.set(Math.sin(yaw)*7.08,2.19,Math.cos(yaw)*7.08)
  camera.lookAt(0,.615,0)
  renderer.render(scene,camera)
 }
}
function fallback(){
 viewer.hidden=true
 studio=null
 dialog.querySelectorAll('.preview100').forEach((btn,j)=>{
  btn.textContent=cars[j].style
  btn.style.borderTop='6px solid '+cars[j].color
  btn.disabled=true
 })
}
async function loadStudio(){
 if(!loading)loading=prepare()
 try{studio=await loading;schedule()}catch{fallback()}
}
dialog.addEventListener('close',()=>{
 cancelAnimationFrame(frame);frame=0;spin(false);drag=null
})
document.addEventListener('visibilitychange',schedule)
function garage(){
 const s=read()
 $('balance').textContent=money(s.cash)
 tuning(s);$('models').replaceChildren()
 cars.forEach((car,i)=>{
  const item=document.createElement('div')
  item.className='model'+(i===s.car?' selected':'')
  item.innerHTML='<button class="preview100" aria-label="'+car.name+' 회전 미리보기"><span>360° 보기</span></button><div><b>'+car.name+'</b><small>'+car.style+' · '+Math.round(performanceSpec(i,levels(s,i)).top*3.6)+' km/h</small></div>'
  const preview=item.querySelector('button'),b=document.createElement('button')
  if(!images[i]){
   const thumb=document.createElement('canvas')
   thumb.width=320;thumb.height=160;images[i]=thumb
  }
  preview.prepend(images[i])
  preview.onclick=()=>select(i,true)
  paintCard(b,i,s)
  item.append(b);$('models').append(item)
 })
 if(viewer.hidden)fallback()
 else if(alternate)previewLabels()
 select(s.car)
}
$('openGarage').onclick=()=>{garage();dialog.showModal();dialog.scrollTop=0;loadStudio()}
$('closeGarage').onclick=()=>dialog.close()
if(location.hash==='#garage')$('openGarage').click()
