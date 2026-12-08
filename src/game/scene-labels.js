import * as T from './three.module.js';
// Screen-sized labels: readable beyond facades, no huge world-space signboards.
export function placeLabels(candidates,width,height,{top=125,bottom=170,limit=6,exclude=[]}={}){
 const placed=[];for(const c of candidates){const w=c.w??Math.min(156,Math.max(46,Array.from(c.text).reduce((n,ch)=>n+(ch.charCodeAt(0)>255?11.8:6.4),16))),h=c.h??24;for(const dy of [0,-h-8,-2*(h+8),h+8,2*(h+8)]){const x=c.clampX?Math.max(8,Math.min(width-w-8,c.x-w/2)):c.x-w/2;const b={x,y:c.y+dy-h,w,h};if(b.x<8||b.x+w>width-8||b.y<top||b.y+h>height-bottom)continue;if(exclude.some(a=>b.x<a.x+a.w+6&&b.x+b.w+6>a.x&&b.y<a.y+a.h+6&&b.y+b.h+6>a.y))continue;if(placed.some(a=>b.x<a.x+a.w+6&&b.x+b.w+6>a.x&&b.y<a.y+a.h+5&&b.y+b.h+5>a.y))continue;placed.push({...c,...b});break}if(placed.length>=limit)break}return placed;
}
export function createSceneLabels(anchors){
 const host=document.createElement('div');host.id='scene-labels';host.setAttribute('aria-hidden','true');document.body.append(host);const nodes=anchors.map(a=>{const e=document.createElement('span');e.className='scene-place-label';e.textContent=a.text;host.append(e);return e}),p=new T.Vector3();
 let exclusions=[],exclusionAt=-Infinity,exclusionKey='';
 function controlsBounds(width,height,overview){
  const ids=['wallet-card','defense-hud','dongtan-warning','city-view-controls','minimap-card','pad','touch-actions','bubble'];
  const key=[width,height,overview,document.getElementById('dongtan-warning')?.hidden,document.getElementById('bubble')?.className].join('|'),now=performance.now();
  if(key!==exclusionKey||now-exclusionAt>250){exclusionKey=key;exclusionAt=now;exclusions=[];for(const id of ids){const e=document.getElementById(id);if(!e||e.hidden)continue;const style=getComputedStyle(e);if(style.display==='none'||style.visibility==='hidden')continue;const r=e.getBoundingClientRect();if(r.width&&r.height)exclusions.push({x:r.left,y:r.top,w:r.width,h:r.height})}}
  return exclusions;
 }
 function update(camera,hero,{overview=false,hidden=false,width=innerWidth,height=innerHeight}={}){host.hidden=hidden;if(hidden)return;camera.updateMatrixWorld();const candidates=[];anchors.forEach((a,i)=>{nodes[i].hidden=true;const d=Math.hypot(a.x-hero.x,a.z-hero.z);if(!overview&&(a.region||d>52))return;p.set(a.x,a.y,a.z).project(camera);if(p.z<-1||p.z>1)return;candidates.push({i,text:a.text,x:(p.x+1)*width/2,y:(1-p.y)*height/2,score:overview?(a.region?0:100)+d*.01:d})});candidates.sort((a,b)=>a.score-b.score);for(const c of placeLabels(candidates,width,height,{top:overview?195:140,bottom:overview?75:125,limit:5,exclude:controlsBounds(width,height,overview)})){const e=nodes[c.i];e.hidden=false;e.style.left=c.x+'px';e.style.top=c.y+'px';e.style.maxWidth=c.w+'px'}}
 return {update,host};
}
