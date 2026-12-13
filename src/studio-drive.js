import * as T from './game/three.module.js'
import {GLTFLoader} from './game/vendor/loaders/GLTFLoader.js'
import {types,read,design} from '../sculta/models.js?v=people2'
import {buildCar,roadCar,vehicle} from '../sculta/coupe.js?v=town1'
import {sculpted,sculpt} from '../sculta/sculpt.js?v=people2'
import {glb} from '../sculta/car-files.js?v=people2'
import {textured} from '../sculta/photo.js?v=town1'
import {init} from '../sculta/engine.js'

// Only model parameters cross between pages. Source text and remote asset URLs are never executed.
export async function model(opt){
 if(vehicle(opt.k))return buildCar({...opt,rolling:roadCar(opt.k)||!!opt.haul})
 let bytes=sculpted(opt.k)?glb(sculpt(opt)):await (await init())(design(opt),'glb')
 if(opt.hd&&opt.k<320)try{bytes=await textured(bytes,opt.k)}catch(error){console.warn(error)}
 const {scene,animations}=await new GLTFLoader().parseAsync(bytes.slice().buffer,'')
 scene.animations=animations
 return scene
}
export async function useStudio(car,params){
 const panel=document.createElement('details')
 panel.id='studio-tools'
 panel.style.cssText='position:fixed;top:32%;right:8px;z-index:28;background:#102437ee;border:1px solid #91bbd7;border-radius:14px;color:white;font:600 13px system-ui;max-width:232px;box-shadow:0 3px 18px #00193240'
 const title=document.createElement('summary')
 title.style.cssText='padding:11px 12px;cursor:pointer'
 title.textContent='모형 준비 중'
 panel.append(title);document.body.append(panel)
 const actions=document.createElement('div')
 actions.style.cssText='display:flex;gap:6px;flex-wrap:wrap;padding:0 9px 10px'
 panel.append(actions)
 function button(label,fn){
  const b=document.createElement('button')
  b.textContent=label;b.onclick=fn
  b.style.cssText='font:inherit;color:#092844;background:#e2f2ff;border-radius:9px;padding:7px 10px;min-height:39px;flex:auto;border:0'
  actions.append(b);return b
 }
 const query=params.get('studio').slice(0,140),hd=true
 const back=()=>{const u=new URL('./sculta/',location.href);u.searchParams.set('q',query);if(!hd)u.searchParams.set('quality','lite');location.assign(u)}
 try{
  const opt={...read(query),hd,haul:params.get('haul')==='1'},driving=roadCar(opt.k)||vehicle(opt.k)&&opt.haul,obj=await model(opt)
  obj.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true;if(m.material.map&&sculpted(opt.k)){m.material.bumpMap=m.material.map;m.material.bumpScale=opt.k<10?.018:opt.k>=78?.0004:opt.k<65?.001:.004}}})
  let mixer,last=performance.now()
  if(opt.k>=320&&obj.animations.length){
   mixer=new T.AnimationMixer(obj)
   mixer.clipAction(obj.animations[0]).play()
   for(const [i,label] of ['숨쉬기','걷기','손 인사'].entries())button(label,()=>{mixer.stopAllAction();mixer.clipAction(obj.animations[i]).play()})
  }
  const caption=types[opt.k]+' '+opt.n+'번'
  const bounds=new T.Box3().setFromObject(obj),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3())
  obj.position.set(-center.x,-bounds.min.y,-center.z)
  let enabled=true,side=1,actual=false,place=true,turn=0
  const wrapper=new T.Group();wrapper.add(obj)
  const originals=car.children.map(child=>[child,child.visible])
  function toggle(){
   wrapper.visible=enabled
   if(driving)for(const [o,v] of originals)o.visible=enabled?false:v
   title.textContent=caption+(enabled?driving?' · 운전 중':' · 배치됨':' · 꺼짐')
  }
  if(driving){
   const factor=Math.min(1,5.3/size.z);wrapper.scale.set(factor/car.scale.x,factor,factor);car.add(wrapper)
  }else{
   button('여기에 배치',()=>{place=true;enabled=true;toggle();panel.open=false})
   button('좌우 변경',()=>{side*=-1;place=true})
   button('90° 회전',()=>{turn+=Math.PI/2;wrapper.rotation.y+=Math.PI/2})
   if(opt.k<320){const sizeBtn=button('원래 크기',()=>{actual=!actual;sizeBtn.textContent=actual?'전시 크기':'원래 크기';place=true})}
  }
  button(driving?'차량 전환':'표시 전환',()=>{enabled=!enabled;toggle()})
  button('제작소로',back)
  toggle()
  const wheels=obj.children.filter(o=>o.name.startsWith('axle'))
  const rear=obj.getObjectByName('Tail lens')
  return (scene,x,z,dx,dz,surface,travel,steer,braking)=>{
   if(mixer&&enabled){const now=performance.now();mixer.update(Math.min(.1,(now-last)/1000));last=now}
   if(driving){
    for(const wheel of wheels){
     wheel.rotation.order='YXZ'
     wheel.rotation.x=(wheel.rotation.x+travel/((wheel.userData.radius||.356)*wrapper.scale.z))%(Math.PI*2)
     if(wheel.position.z>0)wheel.rotation.y=-steer
    }
    if(rear)rear.material.emissiveIntensity=braking?3:.65
   }else if(place){
    place=false
    const span=Math.max(size.x,size.y,size.z)
    const scale=actual||opt.k>=320?1:Math.min(1.75,4.5/span)
    wrapper.scale.setScalar(scale)
    const extent=wrapper.scale.x*Math.max(size.x,size.z)
    const ahead=6+extent*1.35,lateral=side*(2.25+extent*.5)
    wrapper.position.set(x+dx*ahead-dz*lateral,surface+(opt.k>=110?.3:.2),z+dz*ahead+dx*lateral)
    wrapper.rotation.y=Math.atan2(-dx,-dz)+turn
    scene.add(wrapper)
   }
  }
 }catch(error){
  console.warn(error);title.textContent='모형 적용 실패';button('제작소로',back)
 }
}
