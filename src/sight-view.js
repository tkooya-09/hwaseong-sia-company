import {publicPlaces,aliases} from './arrival-places.js?v=school196';
import {driveSights as sights} from './sights.js?v=atlas27';
// The preview owns a separate WebGL context only while it is visible.
export function openView(sight,launch,walking=false,arrival=false,returned,complete){
 if(document.querySelector('#sight-view'))return;
 const dialog=document.createElement('dialog'),frame=document.createElement('iframe');
 dialog.id='sight-view';dialog.setAttribute('aria-label',sight.name+' 3D 보기');
 const guided=arrival&&!returned&&sights.some(s=>s.id===sight.id);
 frame.title=sight.name+' 3D 보기';frame.src='./scenery.html?v=visit60&id='+encodeURIComponent(aliases[sight.id]||sight.id)+(sight.streetTour?'&street=cityhall&fromTravel=1':'')+(arrival?'&arrival=1':'')+(guided?'&walk=1&guided=1':walking?'&walk=1':'')+(returned?'&garage=1':'');
 dialog.append(frame);document.body.append(dialog);
 const receive=e=>{
  if(e.origin!==location.origin||e.source!==frame.contentWindow)return;
  if(guided&&e.data?.action==='guided-complete'&&e.data.id===sight.id)complete?.();
  if(e.data==='sia-close-view')dialog.close();
  if(e.data?.action==='drive'){
   const next=[...sights,...publicPlaces].find(s=>s.id===e.data.id);
   if(next&&launch){dialog.close();launch(next);}
  }
 };
 window.addEventListener('message',receive);
 dialog.onclose=()=>{window.removeEventListener('message',receive);dialog.remove();returned?.();};
 dialog.showModal();
}
