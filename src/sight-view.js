// The preview owns a separate WebGL context only while it is visible.
export function openView(sight){
 if(document.querySelector('#sight-view'))return;
 const dialog=document.createElement('dialog'),frame=document.createElement('iframe');
 dialog.id='sight-view';dialog.setAttribute('aria-label',sight.name+' 3D 보기');
 frame.title=sight.name+' 3D 보기';frame.src='./scenery.html?id='+encodeURIComponent(sight.id);
 dialog.append(frame);document.body.append(dialog);
 const receive=e=>{
  if(e.origin===location.origin&&e.source===frame.contentWindow&&e.data==='sia-close-view')dialog.close();
 };
 window.addEventListener('message',receive);
 dialog.onclose=()=>{window.removeEventListener('message',receive);dialog.remove();};
 dialog.showModal();
}
