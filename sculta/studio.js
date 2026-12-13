import * as T from '../src/game/three.module.js'
import {GLTFLoader} from '../src/game/vendor/loaders/GLTFLoader.js'
import {types,paints,read,design} from './models.js?v=10k'
const $=id=>document.getElementById(id),stage=$('stage'),q=$('q'),kind=$('kind'),status=$('status')
const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.01,120),group=new T.Group(),sun=new T.DirectionalLight(0xfff1de,2.15)
sun.position.set(5,8,4);scene.add(group,sun,new T.HemisphereLight(0xf9fdff,0xb6c1cf,1.98))
let renderer,active,zoom=1,yaw,pitch,spin=false,token=0,engine
function draw(){
 if(!renderer)return
 cam.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(3.9/zoom/Math.min(1,cam.aspect))
 cam.lookAt(0,0,0);renderer.render(scene,cam)
}
function reset(){zoom=1;yaw=.57;pitch=.34;draw()}
try{
 renderer=new T.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));stage.prepend(renderer.domElement)
 new ResizeObserver(()=>{cam.aspect=stage.clientWidth/stage.clientHeight;cam.updateProjectionMatrix();renderer.setSize(stage.clientWidth,stage.clientHeight,false);draw()}).observe(stage)
 const c=renderer.domElement
 let start
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,yaw,pitch]}
 c.onpointermove=e=>{if(start&&c.hasPointerCapture(e.pointerId)){yaw=start[2]-(e.clientX-start[0])*.012;pitch=Math.max(-1.48,Math.min(1.48,start[3]+(e.clientY-start[1])*.009));draw()}}
 c.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.001))}
}catch{renderer=null}
function scale(x){zoom=Math.min(4,Math.max(.5,zoom*x));draw()}
$('plus').onclick=()=>scale(1.18);$('minus').onclick=()=>scale(.85);$('reset').onclick=reset
function tick(){if(spin){yaw+=.007;draw();requestAnimationFrame(tick)}}
$('spin').onclick=()=>{spin=!spin;$('spin').textContent=spin?'멈춤':'회전';if(spin)tick()}
reset()
async function init(){
 for(const host of ['https://cdn.jsdelivr.net/npm/','https://unpkg.com/']){
 try{
 const url=host+'sculta-3d@0.4.6/'
 const [api,bin]=await Promise.all([import(url+'lib/edge.mjs'),fetch(url+'wasm/sculta.wasm',{signal:AbortSignal.timeout(16000)}).then(r=>r.arrayBuffer())])
 const wasm=await WebAssembly.compile(bin)
 return (code,fmt)=>api.exportMesh(code,fmt,{scene:true,strict:true,wasm,size:640,view:'iso'})
 }catch(e){console.warn(e)}
 }
 throw Error('엔진을 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 만들어 주세요.')
}
const get=()=>engine??=init().catch(e=>{engine=null;throw e})
$('words').textContent=types.join(' · ')+' / '+Object.keys(paints).join(' · ')
const family=$('family'),starts=[0,10,20,40,65,90,110],limit=k=>k<20?50:100
;['건축물 · 500','도시시설물 · 500','자동차 · 2,000','동물 · 2,500','식물 · 2,500','가구 · 2,000'].forEach((x,i)=>family.add(new Option(x,i)))
function list(k){
 const j=starts.findIndex(v=>v>k)-1
 family.value=j;kind.replaceChildren();$('grid').replaceChildren()
 for(let i=starts[j];i<starts[j+1];i++)kind.add(new Option(types[i]+' · '+limit(i),i))
 kind.value=k
 for(let n=1;n<=limit(k);n++){const el=document.createElement('button');el.textContent=String(n).padStart(2,'0');el.onclick=()=>select(n);$('grid').append(el)}
 $('zip').textContent=types[k]+' '+limit(k)+'개 받기 · ZIP'
}
list(0)
family.onchange=()=>{list(starts[+family.value]);select(1)}
function select(n){q.value=types[+kind.value]+' '+n+'번';make()}
kind.onchange=()=>{list(+kind.value);select(1)}
$('next').onclick=()=>select((active?.n||0)%limit(+kind.value)+1)
$('prev').onclick=()=>select(((active?.n||1)+limit(+kind.value)-2)%limit(+kind.value)+1)
const examples=['기린 72번','소나무 82번','스포츠카 56번','책장 39번','파란색 아파트 14층 발코니 22번','빨간 스포츠카','노란색 버스정류장 32번','AI혁신센터 4층 14번','초록색 정자 48번','화성시청 5층 태양광']
let ex=0
$('example').onclick=()=>{q.value=examples[ex++%examples.length];make()}
document.querySelector('form').onsubmit=e=>{e.preventDefault();make()}
function lock(flag){for(const b of $('bar').children)b.disabled=flag}
async function make(){
 const id=++token,s=q.value.trim()
 lock(true);$('feedback').textContent='';status.textContent='모형 제작 중…'
 try{
 const opt=read(s),code=design(opt),build=await get(),bytes=await build(code,'glb')
 if(id!==token)return
 const obj=(await new GLTFLoader().parseAsync(bytes.slice().buffer,'')).scene
 if(id!==token)return
 const box=new T.Box3().setFromObject(obj),size=box.getSize(new T.Vector3())
 obj.position.sub(box.getCenter(new T.Vector3()))
 group.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});group.clear();group.add(obj);group.scale.setScalar(2/size.length())
 const {k,n}=opt,name=types[k]+' '+String(n).padStart(2,'0')+'번'
 if(+kind.value!==k)list(k)
 Array.from($('grid').children).forEach((b,l)=>b.classList.toggle('on',l===n-1))
 $('title').textContent=[name,opt.f?opt.f+'층':'',opt.color,opt.solar&&k<10?'태양광':'',opt.balcony&&k<10?'발코니':''].filter(Boolean).join(' ')
 $('meta').textContent='폭 '+size.x.toFixed(1)+' × 깊이 '+size.z.toFixed(1)+' × 높이 '+size.y.toFixed(1)+' m'
 active={...opt,bytes,code,name,s};reset()
 if(!renderer){const png=await build(code,'png');if(id!==token)return;const u=URL.createObjectURL(new Blob([png]));stage.style.background='center / contain no-repeat url('+u+')';document.querySelector('.controls').hidden=true}
 status.textContent='';lock(false)
 }catch(e){if(id===token){status.textContent=active?'이전 모형을 표시하고 있어요.':'입력과 네트워크를 확인하세요.';$('feedback').textContent=e.message}}
}
function save(bytes,name){const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([bytes],{type:'application/octet-stream'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
$('glb').onclick=()=>save(active.bytes,active.name+'.glb')
$('src').onclick=()=>save(active.code,active.name+'.sculta')
$('stl').onclick=async()=>{const a=active;try{save(await (await get())(a.code,'stl'),a.name+'.stl')}catch(e){$('feedback').textContent=e.message}}
$('link').onclick=async()=>{const url=location.origin+location.pathname+'?q='+encodeURIComponent(active.s);try{await navigator.clipboard.writeText(url);$('feedback').textContent='링크를 복사했습니다.'}catch{prompt('링크 복사',url)}}
$('zip').onclick=async()=>{
 const k=+kind.value,p=$('progress');$('zip').disabled=true
 try{
 p.textContent='묶음 준비 중…'
 const {zipSync}=await import('https://cdn.jsdelivr.net/npm/fflate@0.8.2/esm/browser.js'),build=await get(),files={}
 for(let n=1;n<=limit(k);n++){
 p.textContent=types[k]+' · '+n+' / '+limit(k)
 files[types[k]+'-'+String(n).padStart(2,'0')+'.glb']=await build(design({k,n}),'glb')
 if(n%3===0)await new Promise(r=>setTimeout(r,10))
 }
 save(zipSync(files,{level:1}),types[k]+'-'+limit(k)+'.zip');p.textContent=types[k]+' '+limit(k)+'개 압축 완료'
 }catch(e){p.textContent='압축 실패 · '+e.message}finally{$('zip').disabled=false}
}
q.value=new URLSearchParams(location.search).get('q')?.slice(0,140)||q.value
make()
