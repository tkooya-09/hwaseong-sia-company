import {companion as koriyo} from './koriyo-walk.js?v=friend68'
import {createHero} from './game/hero-friends.js'
export const cast=Object.freeze({koriyo:'코리요',alkong:'알콩이',dalkong:'달콩이',trex:'티렉스'})
const key='sia-friends-76'
let active='koriyo'
export function selectHero(id){
 if(typeof id!=='string'||!Object.hasOwn(cast,id))return false
 active=id
 try{localStorage.setItem(key,id)}catch{}
 return true
}
try{
 const q=new URLSearchParams(location.search).get('hero')
 if(q)selectHero(q)
 else selectHero(localStorage.getItem(key))
}catch{}
export const heroId=()=>active
export const heroName=()=>cast[active]

function friend(id){
 const {root,body,animate}=createHero(id)
 const head=body.getObjectByName(id+'-head')
 const scale={alkong:.498,dalkong:.456,trex:.548}[id]
 root.scale.setScalar(scale)
 let phase=0,clock=0,lastX,lastZ
 return (scene,x,y,z,yaw,show,neck=0,motion={},dt=1/60)=>{
  if(!show){root.visible=false;lastX=undefined;return false}
  if(root.parent!==scene)scene.add(root)
  const d=lastX==null?0:Math.hypot(x-lastX,z-lastZ)
  lastX=x;lastZ=z;clock+=dt
  const speed=motion.pace??d/Math.max(.001,dt)
  phase+=Math.min(1.3,speed*dt*4.5)
  root.visible=true;root.position.set(x,y-.016,z);root.rotation.y=Math.PI-yaw
  animate(clock,speed>.1,phase,(motion.wave||0)>0&&(motion.wave||0)<1.9)
  head.rotation.y+=neck;head.rotation.x=-.35*(motion.slope||0)
  body.position.y-=.31*(motion.sit||0)
  body.rotation.x=.12*(motion.sit||0)-.13*(motion.air||0)
  return true
 }
}
export function companion(preview){
 const cache=new Map()
 let last
 return (...args)=>{
  const active=Object.hasOwn(cast,preview)?preview:heroId()
  if(!args[5]&&!last)return false
  if(last!==active){
   if(last)cache.get(last)(null,0,0,0,0,false)
   if(!cache.has(active))cache.set(active,active==='koriyo'?koriyo():friend(active))
   last=active
  }
  return cache.get(active)(...args)
 }
}
export function wardrobe(hud,stop,changed){
 const slot=hud.querySelector('.footbar b')
 const pick=document.createElement('button')
 pick.id='choose70';pick.textContent=heroName()+' ▾'
 pick.setAttribute('aria-label','친구 변경')
 slot.replaceWith(pick)
 const dialog=document.createElement('dialog')
 dialog.id='cast70';dialog.setAttribute('aria-label','친구 선택')
 hud.append(dialog)
 let frame
 pick.onclick=()=>{
  stop()
  frame=document.createElement('iframe')
  frame.title='친구 선택';frame.src='./heroes.html?v=friends76&preview='+active
  dialog.replaceChildren(frame);dialog.showModal()
 }
 dialog.onclose=()=>{dialog.replaceChildren();frame=null}
 window.addEventListener('message',e=>{
  if(!frame||e.source!==frame.contentWindow||e.origin!==location.origin)return
  const id=e.data?.siaHero
  if(id==='close'){dialog.close();return}
  if(!Object.hasOwn(cast,id))return
  if(!selectHero(id))return
  const url=new URL(location.href)
  if(url.searchParams.has('hero')){
   url.searchParams.set('hero',id)
   history.replaceState(history.state,'',url)
  }
  pick.textContent=heroName()+' ▾'
  dialog.close();changed()
 })
 return dialog
}
