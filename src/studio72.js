import * as T from './game/three.module.js'
import {portrait} from './portrait70.js?v=studio72'
import {companion} from './koriyo-walk.js?v=friend68'
import {selectHero,heroId} from './cast70.js?v=studio72'
import {heroes,cast,style,hairNames,outfitNames,readLook} from './styles72.js'
const $=q=>document.querySelector(q),canvas=$('canvas'),frame=parent!==window
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,20)
let renderer,model,who,look,full=false,yaw=0,drag,wave=0,last=0,raf=0,backup
const sun=new T.DirectionalLight(0xffeee3,1.88),rim=new T.DirectionalLight(0xffdfbb,2.65)
sun.position.set(-4,6,5);rim.position.set(3,3,-3);scene.add(sun,rim,new T.HemisphereLight(0xfff8f1,0xffe6ee,1.33))
const params=new URLSearchParams(location.search)
const current=params.get('preview')||heroId()
for(const p of heroes){
 const b=document.createElement('button')
 b.dataset.id=p.id;b.dataset.group=p.girl?'f':'m'
 b.innerHTML='<span></span><b>'+p.name+'</b>'
 b.firstChild.style.backgroundPosition=(p.i%5)*25+'% '+Math.floor(p.i/5)*100/3+'%'
 b.setAttribute('aria-current',p.id===current)
 $('#grid').append(b)
}
function filter(k){
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===k))
 document.querySelectorAll('[data-group]').forEach(b=>b.hidden=k!=='all'&&b.dataset.group!==k)
}
for(const b of document.querySelectorAll('[data-filter]'))b.onclick=()=>filter(b.dataset.filter)
filter('all')
function row(label,k,items){
 const r=document.createElement('div')
 r.className='row'
 r.innerHTML='<label for="'+k+'">'+label+'</label><button aria-label="이전 '+label+'">‹</button><select id="'+k+'"></select><button aria-label="다음 '+label+'">›</button>'
 const select=r.querySelector('select')
 items.forEach((s,i)=>select.add(new Option((i+1)+' · '+s,i)))
 select.value=look[k]
 select.onchange=()=>{
  look=style(look.i,k==='h'?+select.value:look.h,k==='o'?+select.value:look.o)
  full=k==='o';build()
 }
 r.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{select.selectedIndex=(select.selectedIndex+(i?1:-1)+items.length)%items.length;select.onchange()})
 $('#dress').append(r)
}
function reset(){
 cancelAnimationFrame(raf)
 if(model){model.update(null,0,0,0,0,false);model.dispose?.();model=null}
}
function build(){
 reset()
 $('#full').textContent=full?'얼굴':'전신'
 model=look?portrait(look.girl,look):(backup??={update:companion()})
 last=performance.now();raf=requestAnimationFrame(draw)
}
function choose(id){
 who=id;wave=yaw=0;full=false
 look=readLook(id)
 $('main').classList.add('edit')
 $('#list').hidden=true;$('figure').hidden=$('aside').hidden=false
 $('#back').textContent='전체 보기'
 $('h1').textContent=cast[id]
 $('#dress').replaceChildren()
 if(look){row('헤어','h',hairNames(look.girl));row('의상','o',outfitNames(look.girl))}
 $('#apply').textContent=cast[id]+(frame?' 선택하기':' 선택하고 출발')
 if(!renderer){
  renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
  renderer.setPixelRatio(Math.min(2,devicePixelRatio))
  new ResizeObserver(()=>{if(canvas.clientWidth)renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)}).observe(canvas)
 }
 renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)
 build();window.scrollTo(0,0)
}
for(const b of document.querySelectorAll('[data-id]'))b.onclick=()=>choose(b.dataset.id)
$('#apply').onclick=()=>{
 if(!who)return
 if(frame)parent.postMessage({siaHero:who,h:look?.h,o:look?.o},location.origin)
 else{
  selectHero(who,look?.h,look?.o)
  location.assign('./dongtan.html?walk=1&travel=1&v=studio72&hero='+who)
 }
}
$('#back').onclick=()=>{
 if(who){
  reset();who=null;$('main').classList.remove('edit');$('#list').hidden=false
  $('figure').hidden=$('aside').hidden=true;$('h1').textContent='주인공 20명'
  $('#back').textContent=frame?'닫기':'돌아가기';return
 }
 if(frame)parent.postMessage({siaHero:'close'},location.origin)
 else location.assign('./index.html')
}
$('#full').onclick=e=>{full=!full;e.currentTarget.textContent=full?'얼굴':'전신'}
$('#wave').onclick=()=>wave=1.9
$('#front').onclick=()=>yaw=0
canvas.onpointerdown=e=>{drag=[e.clientX,yaw];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag)yaw=drag[1]+(e.clientX-drag[0])*5/canvas.clientWidth}
canvas.onlostpointercapture=()=>drag=null
function draw(t){
 const dt=Math.max(0,Math.min(.1,(t-last)/1000));last=t
 wave=Math.max(0,wave-dt)
 const ratio=canvas.clientWidth/canvas.clientHeight,mascot=who==='koriyo'
 const h=Math.max(full?2.42:1.42,(full?1.29:1.06)/ratio)
 camera.position.set(0,full?(mascot?.54:.61):mascot?.91:1.19,4)
 camera.left=-ratio*h/2;camera.right=-camera.left;camera.top=h/2;camera.bottom=-h/2;camera.updateProjectionMatrix()
 model.update(scene,0,0,0,Math.PI-yaw,true,0,{wave,pace:0},dt)
 renderer.render(scene,camera);raf=requestAnimationFrame(draw)
}
if(frame)$('#back').textContent='닫기'
if(Object.hasOwn(cast,params.get('id')))choose(params.get('id'))
