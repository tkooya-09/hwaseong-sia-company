import {portrait} from './portrait70.js?v=people73'
import {companion as mascot} from './koriyo-walk.js?v=friend68'
import {cast,readLook,saveLook,style,valid} from './styles72.js'
export {cast}
let chosen,version=0
let active='koriyo'
const key='sia-hero-70'
export function selectHero(id,h,o){
 if(!Object.hasOwn(cast,id))return
 active=id
 chosen=readLook(id)
 if(chosen&&valid(h)&&valid(o)){
  chosen=style(chosen.i,h,o)
  saveLook(id,h,o)
 }
 version++
 try{localStorage.setItem(key,id)}catch{}
}
try{
 const q=new URL(location.href).searchParams.get('hero')
 if(Object.hasOwn(cast,q))selectHero(q)
 else if(Object.hasOwn(cast,localStorage.getItem(key)))selectHero(localStorage.getItem(key))
}catch{}
export const heroId=()=>active
export const heroName=()=>cast[active]
export function companion(){
 const cache=new Map()
 let last,lastVersion=-1
 return (...args)=>{
  if(lastVersion!==version){
   last?.update(null,0,0,0,0,false)
   last=null;lastVersion=version
  }
  if(!args[5]&&!last)return false
  if(!last){
   const code=active+'-'+chosen?.h+'-'+chosen?.o
   last=cache.get(code)
   if(!last)last=active==='koriyo'?{update:mascot()}:portrait(chosen.girl,chosen)
   cache.delete(code);cache.set(code,last)
   if(cache.size>3){
    const k=[...cache.keys()].find(k=>!k.startsWith('koriyo'))
    cache.get(k).dispose();cache.delete(k)
   }
  }
  return last.update(...args)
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
  frame.title='주인공 선택';frame.src='./heroes.html?v=people73&preview='+active
  dialog.replaceChildren(frame);dialog.showModal()
 }
 dialog.onclose=()=>{dialog.replaceChildren();frame=null}
 window.addEventListener('message',e=>{
  if(!frame||e.source!==frame.contentWindow||e.origin!==location.origin)return
  const id=e.data?.siaHero
  if(id==='close'){dialog.close();return}
  if(!Object.hasOwn(cast,id))return
  selectHero(id,e.data.h,e.data.o)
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
