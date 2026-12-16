// Scale only the drawing buffer. Simulation timing, route and UI stay in CSS units.
export function quality(renderer,ceiling){
 const menu=document.getElementById('render-mode'),stat=document.getElementById('render-stat')
 const key='sia.quality79'
 let mode='auto',ratio=ceiling,elapsed=0,count=0,fast=0
 try{mode=localStorage.getItem(key)||mode}catch{}
 function apply(next){
  ratio=Math.min(ceiling,Math.max(Math.min(.75,ceiling),next))
  if(renderer.getPixelRatio()!==ratio)renderer.setPixelRatio(ratio)
 }
 function select(value){
  mode=['high','eco'].includes(value)?value:'auto'
  if(menu)menu.value=mode
  apply(mode==='eco'?.85:mode==='high'?ceiling:Math.min(1.35,ceiling))
  elapsed=count=fast=0
  if(stat)stat.textContent='해상도 '+Math.round(ratio*100)+'%'
 }
 select(mode)
 menu?.addEventListener('change',()=>{
  select(menu.value)
  try{localStorage.setItem(key,mode)}catch{}
 })
 return ms=>{
  if(document.hidden||ms<=0||ms>500){count=elapsed=fast=0;return}
  elapsed+=ms;count++
  if(elapsed<2400||count<12)return
  const fps=1000*count/elapsed
  if(mode==='auto'){
   fast=fps>48?fast+1:0
   if(fps<26)apply(ratio-.15)
   if(fast>=3){apply(ratio+.1);fast=0}
  }
  if(stat)stat.textContent=Math.round(fps)+' FPS · 해상도 '+Math.round(ratio*100)+'%'
  elapsed=count=0
 }
}
