import {portrait} from './portrait70.js'
import {companion as mascot} from './koriyo-walk.js?v=friend68'
export const cast={jun:'하준',rin:'하린',koriyo:'코리요'}
let active='koriyo'
const key='sia-hero-70'
export function selectHero(id){
 if(!Object.hasOwn(cast,id))return
 active=id
 try{localStorage.setItem(key,id)}catch{}
}
try{
 const q=new URL(location.href).searchParams.get('hero')
 if(Object.hasOwn(cast,q))selectHero(q)
 else if(Object.hasOwn(cast,localStorage.getItem(key)))active=localStorage.getItem(key)
}catch{}
export const heroId=()=>active
export const heroName=()=>cast[active]
export function companion(){
 const cache={}
 let last
 return (...args)=>{
  if(last!==active&&last)cache[last]?.(null,0,0,0,0,false)
  last=active
  if(!args[5]&&!cache[last])return false
  cache[last]??=last==='koriyo'?mascot():portrait(last==='rin').update
  return cache[last](...args)
 }
}
export function wardrobe(hud,stop,changed){
 const slot=hud.querySelector('.footbar b')
 const pick=document.createElement('button')
 pick.id='choose70';pick.textContent=heroName()+' ▾'
 pick.setAttribute('aria-label','주인공 변경')
 slot.replaceWith(pick)
 const dialog=document.createElement('dialog')
 dialog.id='cast70';dialog.setAttribute('aria-label','주인공 선택')
 hud.append(dialog)
 let frame
 pick.onclick=()=>{
  stop()
  frame=document.createElement('iframe')
  frame.title='주인공 선택';frame.src='./heroes.html?preview='+active
  dialog.replaceChildren(frame);dialog.showModal()
 }
 dialog.onclose=()=>{dialog.replaceChildren();frame=null}
 window.addEventListener('message',e=>{
  if(!frame||e.source!==frame.contentWindow||e.origin!==location.origin)return
  const id=e.data?.siaHero
  if(id==='close'){dialog.close();return}
  if(!Object.hasOwn(cast,id))return
  selectHero(id)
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
