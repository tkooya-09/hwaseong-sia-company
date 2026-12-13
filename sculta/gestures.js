import {AnimationMixer} from '../src/game/three.module.js'
export function gestures(panel,redraw){
 let mixer,clips,frame,last,choice=matchMedia('(prefers-reduced-motion: reduce)').matches?'Rest':'Idle'
 const buttons=new Map()
 function step(t){
  if(!mixer)return
  frame=requestAnimationFrame(step)
  if(t-last<32)return
  mixer.update(Math.min(.1,(t-last)/1000));last=t;redraw()
 }
 function play(id){
  choice=id
  cancelAnimationFrame(frame)
  mixer?.stopAllAction()
  for(const [key,b] of buttons)b.setAttribute('aria-pressed',key===choice)
  if(!mixer)return
  mixer.update(0)
  if(id!=='Rest'){
   mixer.clipAction(clips.find(c=>c.name===id)).reset().play()
   last=performance.now();frame=requestAnimationFrame(step)
  }
  redraw()
 }
 for(const [id,label] of Object.entries({Idle:'숨쉬기',Walk:'걷기',Wave:'손 인사',Rest:'기본 자세'})){
  const b=document.createElement('button')
  b.textContent=label;b.onclick=()=>play(id);panel.append(b);buttons.set(id,b)
 }
 return (root,list)=>{
  cancelAnimationFrame(frame)
  mixer?.stopAllAction()
  clips=list
  panel.hidden=!list?.length
  mixer=panel.hidden?null:new AnimationMixer(root)
  if(mixer)play(choice)
 }
}
