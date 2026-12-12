import {sights} from './sights.js';
// The preview owns a separate WebGL context only while it is visible.
export function openView(sight,launch){
 if(document.querySelector('#sight-view'))return;
 const dialog=document.createElement('dialog'),frame=document.createElement('iframe');
 dialog.id='sight-view';dialog.setAttribute('aria-label',sight.name+' 3D 보기');
 frame.title=sight.name+' 3D 보기';frame.src='./scenery.html?v=go1&id='+encodeURIComponent(sight.id);
 dialog.append(frame);document.body.append(dialog);
 const receive=e=>{
  if(e.origin!==location.origin||e.source!==frame.contentWindow)return;
  if(e.data==='sia-close-view')dialog.close();
  if(e.data?.action==='drive'){
   const next=sights.find(s=>s.id===e.data.id);
   if(next&&launch){dialog.close();launch(next);}
  }
 };
 window.addEventListener('message',receive);
 dialog.onclose=()=>{window.removeEventListener('message',receive);dialog.remove();};
 dialog.showModal();
}
