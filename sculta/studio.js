import {finishModel,renderCPU} from './depth.js?v=relief1'
const studioModel=opt=>finishModel(vehicle(opt.k)?buildCar(opt):sculpt(opt),opt)
import {sculpted,sculpt,catalog,limit,buildCar,vehicle,roadCar,glb,stl,textured,types,paints,read,design} from './live.js'
import {current} from './revision.js'
import {browser,recipe} from './browse.js?v=homes102'
import {init} from './engine.js'
import * as T from '../src/game/three.module.js'
import {GLTFLoader} from '../src/game/vendor/loaders/GLTFLoader.js'
const $=id=>document.getElementById(id),stage=$('stage'),q=$('q'),status=$('status')
const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.01,120),group=new T.Group(),sun=new T.DirectionalLight(0xfff1de,2.15)
const fill=new T.HemisphereLight(0xf9fdff,0xb6c1cf,1.98)
sun.position.set(5,8,4);scene.add(group,sun,fill)
const paperFloor=document.createElement('canvas');paperFloor.width=paperFloor.height=256
const floorCtx=paperFloor.getContext('2d'),fade=floorCtx.createRadialGradient(128,128,0,128,128,128)
fade.addColorStop(0,'#081422dc');fade.addColorStop(.55,'#0814229a');fade.addColorStop(1,'#08142200')
floorCtx.fillStyle=fade;floorCtx.fillRect(0,0,256,256)
const contact=new T.Mesh(new T.PlaneGeometry(1.46,2.55),new T.MeshBasicMaterial({map:new T.CanvasTexture(paperFloor),transparent:true,depthWrite:false}))
contact.rotation.x=-Math.PI/2;contact.visible=false;scene.add(contact)
let renderer,active,zoom=1,yaw,pitch,spin=false,token=0,engine
let hd=new URLSearchParams(location.search).get('quality')!=='lite'
const shadow=new T.Mesh(new T.PlaneGeometry(12,12),new T.ShadowMaterial({opacity:.2,color:0x24344b}))
shadow.rotation.x=-Math.PI/2;shadow.receiveShadow=true;scene.add(shadow)
const rim=new T.DirectionalLight(0xcce6ff,1.6);rim.position.set(-3,4,-5);scene.add(rim)
function quality(){
 $('quality').textContent=hd?'정밀 모드':'경량 모드'
 $('quality').setAttribute('aria-pressed',String(hd))
 shadow.visible=hd;sun.castShadow=hd
 if(renderer){renderer.shadowMap.enabled=hd;renderer.shadowMap.needsUpdate=true}
}
$('quality').onclick=()=>{hd=!hd;quality();make()}
import {gestures} from './gestures.js?v=2'
const pose=gestures($('gestures'),()=>{if(renderer)renderer.shadowMap.needsUpdate=true;draw()})
let portrait=false
let soft,queued=false
function draw(){
 if(!renderer){
  if(!active||queued)return
  queued=true
  requestAnimationFrame(()=>{
   queued=false
   if(!soft){
    soft=document.createElement('canvas')
    soft.style.cssText='width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 8px 6px #152c4526)'
    stage.prepend(soft)
    let begin
    soft.onpointerdown=e=>{soft.setPointerCapture(e.pointerId);begin=[e.clientX,e.clientY,yaw,pitch]}
    soft.onpointermove=e=>{if(begin&&soft.hasPointerCapture(e.pointerId)){
      yaw=begin[2]-(e.clientX-begin[0])*.012
      pitch=Math.max(-1.48,Math.min(1.48,begin[3]+(e.clientY-begin[1])*.009));draw()
    }}
    soft.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.001))}
   }
   const sz=spin?384:Math.min(900,Math.max(448,Math.round(stage.clientHeight*1.35)))
   soft.width=soft.height=sz
   const data=renderCPU(group,yaw,pitch,zoom,sz)
   soft.getContext('2d').putImageData(new ImageData(data,sz,sz),0,0)
  })
  return
 }
 cam.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar((active?.car?Math.max(roadCar(active.k)?2.4:active.k===37?4.44:3.67,3.48/cam.aspect):(active?.tree?Math.max(3.68,active.tall*(stage.clientHeight<450?5.52:4.75)):active?.shape?(stage.clientHeight<450?Math.max(3.78,active.tall*5.84):3.82):stage.clientHeight<440?4.58:3.9)/Math.min(1,cam.aspect))/zoom)
 if(portrait&&active?.face){
  cam.position.setLength(active.face.radius*5.55/zoom/Math.min(1,cam.aspect)).add(active.face.target)
  cam.lookAt(active.face.target)
 }else cam.lookAt(0,0,0)
 renderer.render(scene,cam)
}
function reset(){portrait=false;if(spin)$('spin').click();zoom=1;yaw=active?.car?.925:active?.k>=40&&active.k<65?.43:active?.k>=220?.41:.57;pitch=active?.k>=408?.38:active?.k>=385?.56:active?.k>=335?.26:active?.k>=330?.56:active?.k>=320?.095:active?.k>=220?.235:active?.k>=120?(active.tall<.32?.72:active.tall>.8?.12:.32):active?.k>=110?.59:active?.car?.235:active?.k>=78&&active.k<90?([85,88,89].includes(active.k)?.55:active.k===78?.16:.275):active?.k>=65&&active.k<78?.075:active?.k>=40&&active.k<65?.14:.34;draw()}
try{
 renderer=new T.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));stage.prepend(renderer.domElement)
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false
 sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.00018;sun.shadow.normalBias=.003
 Object.assign(sun.shadow.camera,{left:-1.8,right:1.8,bottom:-1.8,top:1.8,near:1,far:16});sun.shadow.camera.updateProjectionMatrix()
 // Large diffusers reflected in glass and paint.
 const paper=document.createElement('canvas');paper.width=512;paper.height=256
 const ctx=paper.getContext('2d'),sky=ctx.createLinearGradient(0,0,0,256)
 ;['#b9d7ed','#fafbfc','#606b83','#8c919b','#e3e4e7'].forEach((c,i)=>sky.addColorStop(i/4,c))
 ctx.fillStyle=sky;ctx.fillRect(0,0,512,256);ctx.fillStyle='#fff';ctx.fillRect(32,47,104,62);ctx.fillRect(301,40,49,75)
 ctx.fillStyle='#172030';ctx.fillRect(0,108,512,40)
 ctx.fillStyle='#ffffff';ctx.fillRect(0,96,512,10);ctx.fillRect(76,110,36,39);ctx.fillRect(318,110,64,39)
 ctx.fillStyle='#19232f';ctx.fillRect(0,0,512,74);ctx.fillRect(0,156,512,100)
 ctx.fillStyle='#fff';ctx.fillRect(30,30,212,26);ctx.fillRect(262,12,200,38);ctx.fillRect(340,65,104,10)
 const env=new T.CanvasTexture(paper);env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace;scene.environment=env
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
const get=()=>engine??=init().catch(e=>{engine=null;throw e})
$('words').textContent=types.join(' · ')+' / '+Object.keys(paints).join(' · ')
const list=catalog(select)
const panel=document.createElement('div')
panel.id='aptPanel'
panel.hidden=true
$('browse-info').after(panel)
panel.innerHTML='<div id="aptTypes"></div><div id="aptTone"><strong></strong><button>자동 배색</button></div><div id="aptPaint"></div>'
const aptFields=[
 ['배치','판상형 쌍둥이형 중정형 ㄱ자형 계단형 중앙타워 V자형 부채형 T자형 마름모형 엇갈림형 삼동형 십자형 연결다리형 네동형 날개형 사선형 대각선형 삼각배치 나비형'],
 ['외벽','전면발코니 수직프레임 교차형 수평띠 모서리형 투톤형 격층형 편측형 깊은테라스 격자형'],
 ['지붕','평지붕 우진각 삼연봉 캐노피 계단지붕']
].map(([name,items],i)=>{
 const field=document.createElement('select')
 field.setAttribute('aria-label',name)
 field.add(new Option(name+' 선택',''))
 field.options[0].disabled=true
 items.split(' ').forEach((label,index)=>field.add(new Option(label,index)))
 field.onchange=()=>{
  const v=Math.max(0,active.n-51),step=[1,20,200][i],count=[20,10,5][i]
  select(51+v+(Number(field.value)-Math.floor(v/step)%count)*step)
 }
 const label=document.createElement('label');label.append(document.createElement('span'),field);$('aptTypes').append(label)
 return field
})
function repaint(color){q.value=recipe({...active,color});make()}
$('aptTone').querySelector('button').onclick=()=>repaint(undefined)
for(const [name,hex] of Object.entries(paints)){
 const b=document.createElement('button')
 b.title=name;b.setAttribute('aria-label',name);b.style.background='#'+hex
 b.onclick=()=>repaint(name)
 $('aptPaint').append(b)
}
function apartmentPanel({k,n,color}){
 panel.hidden=k!==4
 if(k!==4)return
 const v=n-51
 aptFields.forEach((field,i)=>field.selectedIndex=v<0?0:1+Math.floor(v/[1,20,200][i])%[20,10,5][i])
 for(const field of aptFields)field.previousSibling.textContent=field.selectedOptions[0].text+' ▾'
 const tone=color||(v>=0?Object.keys(paints)[(v*7+Math.floor(v/24)*3)%24]:'기본')
 $('aptTone').querySelector('strong').textContent='외벽 · '+tone+(color?'':' (자동)')
 for(const b of $('aptPaint').children)b.setAttribute('aria-pressed',b.title===tone)
}
const shopPanel=document.createElement('div')
shopPanel.id='shops'
shopPanel.hidden=true
$('browse-info').after(shopPanel)
shopPanel.innerHTML='<div><button>만세구형</button><button>효행구형</button></div><div><select aria-label="상점 업종"></select><select aria-label="건물 배치"></select><select aria-label="외벽 구성"></select></div><small></small>'
const districtButtons=shopPanel.querySelectorAll('button')
const [tenant,plan,finish]=shopPanel.querySelectorAll('select')
const plans='전면차양 짧은별동 ㄱ자점포 상층후퇴 후면증축 돌출상가 열주거리 계단테라스 쌍동상가 코너타워 옥상정원'.split(' ')
for(let i=220;i<320;i++)tenant.add(new Option(types[i],i))
plans.forEach((s,i)=>plan.add(new Option(s,i)))
;['수평차양','전면유리','벽돌발코니','목재루버','수직프레임'].forEach((s,i)=>finish.add(new Option(s,i)))
const shopBase=()=>active.n>=156?156:101
districtButtons.forEach((btn,i)=>btn.onclick=()=>select(101+i*55+(active.n<=100?0:(active.n-101)%55)))
tenant.onchange=()=>select(active.n>100?active.n:101,+tenant.value)
plan.onchange=finish.onchange=()=>select(shopBase()+Number(plan.value)+11*Number(finish.value))
function shopView(k,n){
 shopPanel.hidden=k<220||k>=320
 if(shopPanel.hidden)return
 const offset=Math.max(0,n-101)%55
 districtButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(n>100&&i===Number(n>=156))))
 tenant.value=k;plan.value=offset%11;finish.value=Math.floor(offset/11)
 shopPanel.querySelector('small').textContent=n<=100?'기존 모형 · 지역을 선택하면 새 건물을 볼 수 있어요':(n>=156?'효행구':'만세구')+'형 · '+((k-220)*55+offset+1).toLocaleString('ko')+' / 5,500 · 지역 특성을 참고한 설계안'
}
const plantPanel=document.createElement('div')
plantPanel.id='plants'
plantPanel.hidden=true
$('browse-info').after(plantPanel)
plantPanel.innerHTML='<div><button>만세구형</button><button>효행구형</button></div><div><select aria-label="산업시설"></select><select aria-label="배치"></select></div><div><select aria-label="지붕"></select><select aria-label="규모"></select></div><small></small>'
const dBtns=plantPanel.querySelectorAll('button')
const [industry,layout,roof,grade]=plantPanel.querySelectorAll('select')
for(let i=408;i<428;i++)industry.add(new Option(types[i],i))
for(const [el,labels] of [[layout,'단일동 사무동연결 후면별동 전면사옥 쌍동 중간사옥 삼연동 돌출별동 소형사옥 복합동'],[roof,'경사지붕 태양광지붕 컬러강판 채광띠지붕 천창지붕'],[grade,'규모Ⅰ 규모Ⅱ 규모Ⅲ 규모Ⅳ 규모Ⅴ']]){
 labels.split(' ').forEach((name,i)=>el.add(new Option(name,i)))
 el.onchange=()=>select((active.n>250?251:1)+Number(layout.value)+10*Number(roof.value)+50*Number(grade.value))
}
industry.onchange=()=>select(active.n,Number(industry.value))
dBtns.forEach((b,i)=>b.onclick=()=>select(1+i*250+(active.n-1)%250))
function plantView(k,n){
 plantPanel.hidden=k<408||k>=428
 if(plantPanel.hidden)return
 const offset=(n-1)%250
 dBtns.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(n>250))))
 industry.value=k;layout.value=offset%10;roof.value=Math.floor(offset/10)%5;grade.value=Math.floor(offset/50)
 plantPanel.querySelector('small').textContent=(n>250?'효행구':'만세구')+'형 · '+((k-408)*250+offset+1).toLocaleString('ko')+' / 5,000 · 지역별 설계안'
}
const homesPanel=document.createElement('div')
homesPanel.id='homes'
homesPanel.hidden=true
$('browse-info').after(homesPanel)
homesPanel.innerHTML='<div><button>만세구형</button><button>효행구형</button></div><div><select aria-label="주택과 시설 유형"></select><select aria-label="건물 배치"></select></div><div><select aria-label="외관 구성"></select><select aria-label="건물 규모"></select></div><small></small>'
const homeButtons=homesPanel.querySelectorAll('button')
const [house,scheme,facade,area]=homesPanel.querySelectorAll('select')
for(let j=428;j<452;j++)house.add(new Option(types[j],j))
for(const [el,labels] of [[scheme,'독립동 짧은날개 ㄱ자형 앞마당 후퇴형 연결동 측면확장 긴날개 분리형 상층테라스'],[facade,'외관Ⅰ 외관Ⅱ 외관Ⅲ 외관Ⅳ 외관Ⅴ'],[area,'규모Ⅰ 규모Ⅱ 규모Ⅲ 규모Ⅳ 규모Ⅴ']]){
 labels.split(' ').forEach((s,i)=>el.add(new Option(s,i)))
 el.onchange=()=>select((active.n>250?251:1)+Number(scheme.value)+Number(facade.value)*10+Number(area.value)*50)
}
const halfCount=k=>k>=448?25:250
house.onchange=()=>{
 const k=Number(house.value),size=halfCount(k),prev=halfCount(active.k)
 select(1+(active.n>prev?size:0)+(active.n-1)%size,k)
}
homeButtons.forEach((b,i)=>b.onclick=()=>{const m=halfCount(active.k);select(1+i*m+(active.n-1)%m)})
function homesView(k,n){
 homesPanel.hidden=k<428
 if(k<428)return
 const count=halfCount(k),i=(n-1)%count,site=k>=448
 homeButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===Number(n>count))))
 house.value=k;scheme.value=i%10;facade.value=Math.floor(i/10)%5;area.value=Math.floor(i/50)
 scheme.hidden=facade.parentElement.hidden=site
 homesPanel.querySelector('small').textContent=(n>count?'효행구':'만세구')+'형 · '+((k-(site?448:428))*count+i+1).toLocaleString('ko')+' / '+(site?'100':'5,000')+' · 지역별 설계안'
}
function select(n,k=active?.k??20){q.value=k===4&&active?.k===4?recipe({...active,n}):types[k]+' '+n+'번';make()}
$('variant').onchange=e=>active?.k>=335&&active.k<385?select(1,+e.target.value):select(+e.target.value)
const updateBrowse=browser(s=>{q.value=s;make(false)},()=>active)
document.querySelector('#browse [data-mode="kind"]').click()
for(const [label,angle] of [['정면',0],['측면',Math.PI/2],['후면',Math.PI]]){
 const el=document.createElement('button');el.textContent=label
 el.onclick=()=>{if(spin)$('spin').click();portrait=false;yaw=angle;pitch=.12;zoom=active?.face||active?.k>=120?1:angle===Math.PI/2?.95:Math.min(1.37,Math.max(1,1.48/cam.aspect));draw()}
 $('views').append(el)
}
const faceButton=document.createElement('button')
faceButton.textContent='얼굴 확대'
faceButton.onclick=()=>{if(spin)$('spin').click();portrait=true;yaw=.25;pitch=.075;zoom=1;draw()}
$('views').append(faceButton)
for(const color of ['빨강','주황','노랑','초록','파랑','흰색','회색','검정']){
 const el=document.createElement('button');el.title=color;el.setAttribute('aria-label',color)
 el.style.setProperty('--paint','#'+paints[color])
 el.onclick=()=>{q.value=color+' '+types[active.k]+' '+active.n+'번';make()}
 $('colors').append(el)
}
const examples=['만세구 단독주택 51번','효행구 빌라 331번','비닐하우스 17번','공사장 39번','만세구 금속가공공장 51번','효행구 물류창고 311번','만세구 카페 113번','효행구 약국 203번','논 3번','송산포도밭 3번','제부도매바위 2번','비봉습지공원 3번','벼','보리','포도','사과','배','하천 4번','폭포 8번','바위섬 17번','편의점 45번','주유소 12번','카페 33번','음식점 27번','맨홀 45번','전봇대 45번','가드레일 45번','호랑이 35번','스쿨버스 5번','사자 17번','해바라기 35번','장미 72번','수국 14번','연꽃 27번','몬스테라 82번','기린 72번','소나무 82번','스포츠카 56번','책장 39번','파란색 아파트 14층 발코니 22번','빨간 스포츠카','노란색 버스정류장 32번','AI혁신센터 4층 14번','초록색 정자 48번','화성시청 5층 태양광']
let ex=0
$('example').onclick=()=>{q.value=examples[ex++%examples.length];make()}
document.querySelector('form').onsubmit=e=>{e.preventDefault();make()}
function lock(flag){$('haul').disabled=flag;$('drive').disabled=flag;for(const b of $('bar').children)if(b.id!=='quality')b.disabled=flag}
function display(obj,opt,bytes,code,s){
 pose(null,null)
 const box=new T.Box3().setFromObject(obj),size=box.getSize(new T.Vector3())
 obj.position.sub(box.getCenter(new T.Vector3()))
 obj.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;m.material.envMapIntensity=vehicle(opt.k)?.92:.52}})
 shadow.position.y=-size.y/size.length()-.005
 if(renderer)renderer.shadowMap.needsUpdate=true
 group.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});group.clear();group.add(obj);group.scale.setScalar(2/size.length())
 const {k,n}=opt,name=k>=335&&k<385?types[k]:types[k]+' '+String(n).padStart(2,'0')+'번'
 list(k,n)
 apartmentPanel(opt)
 shopView(k,n)
 plantView(k,n)
 homesView(k,n)
 const car=vehicle(k)
 $('haul').hidden=!car||roadCar(k)
 $('drive').textContent=roadCar(k)?'시아 드라이브에서 운전하기':'시아 드라이브에 배치하기'
 contact.visible=car;contact.position.y=shadow.position.y+.001
 const herb=k>=78&&k<90
 fill.intensity=car?.54:herb?1.42:1.98;sun.intensity=car?1.62:herb?1.7:2.15
 const animal=k>=40&&k<65
 $('options').hidden=false
 $('colors').hidden=!car&&(k<320||k>=330)
 faceButton.hidden=!renderer||!obj.userData.face||(!animal&&k<320)
 if(animal){fill.intensity=1.42;sun.intensity=1.73}
 for(const el of $('colors').children)el.setAttribute('aria-pressed',opt.color===el.title)
 $('title').textContent=[name,opt.f?opt.f+'층':'',opt.color,opt.solar&&k<10?'태양광':'',opt.balcony&&k<10?'발코니':''].filter(Boolean).join(' ')
 const cm=(herb||animal)&&size.y<1||k>=120&&Math.max(size.x,size.y,size.z)<1
 const dim=x=>cm?Math.round(x*100):x.toFixed(1)
 $('meta').textContent='폭 '+dim(size.x)+' × 깊이 '+dim(size.z)+' × 높이 '+dim(size.y)+(cm?' cm':' m')
 if(!renderer)$('meta').textContent+=' · 기본 렌더링'
 else if(bytes&&opt.hd&&obj.getObjectByProperty('isMesh',true)&&!$('feedback').textContent&&(k<10||k>=65&&k<90))$('meta').textContent+=' · 사진 재질 1K'
 if(animal)$('meta').textContent+=' · 캐릭터 모형'
 else if(bytes&&opt.hd&&!car&&(k<40||k>=90))$('meta').textContent+=' · Sculta'
 const changed=active?.k!==k
 const fp=obj.userData.face
 const face=fp?{target:new T.Vector3(...fp).add(obj.position).multiplyScalar(2/size.length()),radius:2*fp[3]/size.length()}:null
 active={...opt,face,tree:k>=65&&k<90,tall:size.y/size.length(),bytes,code,name,s,car:car?obj:null,shape:sculpted(k)?obj:null}
 const visit=$('visit')
 visit.hidden=k>=320||k<40||k>=90&&k<220
 visit.textContent=k>=220?'상점 안으로 걸어보기':'이 섬에서 만나기'
 if(k>=220)visit.href='../shop.html?type='+(k-220)
 else
 if(!visit.hidden)visit.href='/games/friends/?island='+((n-1)*5+(k-40+(k>=65?3:0))%5+1)
 if(opt.hd&&bytes&&sculpted(k))obj.traverse(m=>{if(m.material?.map){m.material.bumpMap=m.material.map;m.material.bumpScale=k<10?.018:k>=78?.0004:k<65?.001:.004;m.material.needsUpdate=true}})
 if(changed||!renderer)reset();else draw()
 if(!bytes)updateBrowse(opt,false)
}
// Display the same dimensions while the external exporter is starting.
function preview(opt){
 const root=new T.Group()
 function add(shape,c,x,y,z,w,h,d,r=0){
  const geo=shape==='C'?new T.CylinderGeometry(d,w,h,24):shape==='O'?new T.SphereGeometry(1,20,14):new T.BoxGeometry(w,h,d)
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:'#'+c,roughness:.55}))
  if(shape==='O')mesh.scale.set(w,h,d)
  mesh.rotation.z=-r*Math.PI/180;mesh.position.set(x,y,z);root.add(mesh)
  return mesh
 }
 design(opt,opt.k>=20?add:(c,x,y,z,w,h,d,shape)=>{
  if(!shape){add('B',c,x,y,z,w,h,d);return}
  const [radius,len]=shape.match(/[\d.]+/g).map(Number)
  add('C',c,x,y,z,radius,len,radius).rotation.x=Math.PI/2
 })
 return root
}
async function make(record=true){
 const id=++token,s=q.value.trim()

 lock(true);$('feedback').textContent='';status.textContent='모형 제작 중…'
 try{
 const opt={...read(s),hd}
 if(vehicle(opt.k)){
  const obj=studioModel(opt)
  display(obj,opt,glb(obj),null,s)
  updateBrowse(opt,record);status.textContent='';lock(false);return
 }
 const native=sculpted(opt.k)
 const code=native?null:design(opt)
 if(renderer){
  display(native?studioModel(opt):preview(opt),opt,null,code,s)
  status.textContent=''
  $('meta').textContent+=' · 미리보기'
  $('src').disabled=$('link').disabled=false
 }
 const build=native?null:await get()
 if(id!==token)return
 let bytes=native?glb(renderer?active.shape:studioModel(opt)):await build(code,'glb')
 if(opt.hd&&opt.k<320)try{bytes=await textured(bytes,opt.k)}catch(e){if(id===token)$('feedback').textContent='사진을 불러오지 못해 기본 재질로 표시합니다.'}
 if(id!==token)return
 const face=renderer&&native?active.shape.userData.face:null
 const {scene:obj,animations}=await new GLTFLoader().parseAsync(bytes.slice().buffer,'')
 if(face)obj.userData.face=face
 if(id!==token)return
 display(obj,opt,bytes,code,s)
 if(renderer&&opt.k>=320&&opt.k<330)pose(obj,animations)
 updateBrowse(opt,record);status.textContent='';lock(false)
 }catch(e){if(id===token){if(active?.bytes)lock(false);status.textContent=active?.s===s?'':active?'이전 모형을 표시하고 있어요.':'입력과 네트워크를 확인하세요.';$('feedback').textContent=e.message}}
}
function save(bytes,name){const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([bytes],{type:'application/octet-stream'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
$('glb').onclick=()=>save(active.bytes,active.name+'.glb')
$('src').onclick=async()=>{
 const a=active
 if(!a.car&&!a.shape)return save(a.code,a.name+'.sculta')
 try{
  const url=current(a.shape?'./sculpt.js':'./coupe.js')
  const res=await fetch(url);if(!res.ok)throw Error('코드를 불러오지 못했습니다.')
  let source=(await res.text()).replace('../src/game/three.module.js',new URL('../src/game/three.module.js',url).href)
   .replace("import {current} from './revision.js'",'')
   .replace(/const \{paints\}=await import.+/, 'const paints='+JSON.stringify(paints))
  if(a.shape&&source.includes("const {piece}=await import")){
   const parts=await fetch(current('./parts.js'))
   if(!parts.ok)throw Error('스컬타 부품 파일을 불러오지 못했습니다.')
   const partsText=await parts.text()
   source=source.replace("const {piece}=await import(current('./parts.js'))",()=>partsText)
  }
  save(source+'\nexport default '+(a.shape?'sculpt':'buildCar')+'('+JSON.stringify(read(a.s)).slice(0,-1)+',"hd":'+a.hd+'})',a.name+'.mjs')
 }catch(e){$('feedback').textContent=e.message}
}
$('stl').onclick=async()=>{const a=active;try{save(a.car||a.shape?stl(a.k>=320?sculpt(a):a.car||a.shape):await (await get())(a.code,'stl'),a.name+'.stl')}catch(e){$('feedback').textContent=e.message}}
$('drive').onclick=()=>launch(false)
$('haul').onclick=()=>launch(true)
function launch(haul){
 if(!active||$('drive').disabled)return
 const {k,n,color,f,solar,balcony,hd}=active
 const text=recipe(active)
 const url=new URL('../dongtan.html',location.href)
 url.searchParams.set('studio',text)
 if(haul)url.searchParams.set('haul','1')
 // Drive always receives the detailed version of a studio model.
 location.assign(url)
}
$('link').onclick=async()=>{const url=location.origin+location.pathname+'?q='+encodeURIComponent(active.s)+(active.hd?'':'&quality=lite');try{await navigator.clipboard.writeText(url);$('feedback').textContent='링크를 복사했습니다.'}catch{prompt('링크 복사',url)}}
$('zip').onclick=async()=>{
 const k=active?.k??20,p=$('progress'),detail=hd,shop=k>=408||k>=220&&k<320,start=shop?1+Math.floor((active.n-1)/5)*5:k===4?1+Math.floor((active.n-1)/10)*10:1,end=shop?start+4:k===4?start+9:limit(k);$('zip').disabled=true
 try{
 p.textContent='묶음 준비 중…'
 const {Zip,ZipDeflate}=await import('https://cdn.jsdelivr.net/npm/fflate@0.8.2/esm/browser.js'),build=vehicle(k)||sculpted(k)?null:await get(),chunks=[]
 const zip=new Zip((error,chunk)=>{if(error)throw error;chunks.push(chunk)})
 for(let n=start;n<=end;n++){
 p.textContent=types[k]+' · '+n+' / '+end
 const opt={k,n,hd:detail}
 const raw=build?await build(design(opt),'glb'):glb(studioModel(opt))
 const file=new ZipDeflate(types[k]+'-'+String(n).padStart(2,'0')+'.glb',{level:1})
 zip.add(file);file.push(detail&&k<320?await textured(raw,k):raw,true)
 if(n%3===0)await new Promise(r=>setTimeout(r,10))
 }
 zip.end();save(new Blob(chunks),types[k]+'-'+(k===4||shop?start+'-'+end:end)+'.zip');p.textContent=types[k]+' '+(end-start+1)+'개 압축 완료'
 }catch(e){p.textContent='압축 실패 · '+e.message}finally{$('zip').disabled=false}
}
list(20,1)
quality()
const initial=new URLSearchParams(location.search).get('q')?.slice(0,140)
q.value=initial||q.value
make(!!initial)

