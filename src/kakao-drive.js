// A site owner can supply the domain-registered public JavaScript app key here.
const siteKey='';
const storageKey='dongtan-kakao-js-key';
const byId=id=>document.getElementById(id);
function savedKey(){try{return localStorage.getItem(storageKey)||siteKey;}catch{return siteKey;}}
let sdkTask=null;
function loadMaps(key){
 if(window.kakao?.maps?.Map)return Promise.resolve(window.kakao.maps);
 if(sdkTask)return sdkTask;
 sdkTask=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  const timer=setTimeout(fail,14000);
  function fail(){clearTimeout(timer);script.remove();sdkTask=null;reject(Error('카카오맵 연결을 확인하세요. JavaScript 키, 지도 API 활성화, 등록 도메인을 확인해 주세요.'));}
  script.onerror=fail;
  script.onload=()=>{if(!window.kakao?.maps?.load){fail();return;}
   window.kakao.maps.load(()=>{clearTimeout(timer);resolve(window.kakao.maps);});
  };
  script.src='https://dapi.kakao.com/v2/maps/sdk.js?autoload=false&appkey='+encodeURIComponent(key);
  document.head.append(script);
 });
 return sdkTask;
}
export function initKakaoDrive(driver,gaze=()=>({yaw:0,pitch:0}),eyeView=()=>{}){
 const panel=byId('kakao-panel'),setup=byId('kakao-setup'),note=byId('kakao-note'),photo=byId('kakao-photo');
 const speed=byId('kakao-speed');
 const keyInput=byId('kakao-key'),toggle=byId('kakao-toggle'),external=byId('kakao-external');
 let api,viewer,client,map,marker,arrow,active=false,epoch=0,request=0,busy=false;
 let lastLookup=null,lastTime=-Infinity,lastHeading=null,currentPano=null,lastMap=null,panoPoint=null,lastLink='';
 const position=()=>new api.LatLng(driver.point[1],driver.point[0]);
 const pan=()=>(driver.heading*180/Math.PI+360)%360;
 function heading(){if(viewer&&currentPano)viewer.setViewpoint({pan:(pan()+gaze().yaw*180/Math.PI+360)%360,tilt:gaze().pitch*180/Math.PI,zoom:0});}
 function link(){const loc=driver.point[1].toFixed(6)+','+driver.point[0].toFixed(6);if(loc!==lastLink){external.href='https://map.kakao.com/link/roadview/'+loc;lastLink=loc;}}
 function status(message){note.textContent=message;note.hidden=!message;}
 const pair=byId('kakao-pair');
 let paired=false,lastGaze='';
 function pairMode(on){
  paired=on;document.body.classList.toggle('kakao-pair',on);pair.setAttribute('aria-pressed',String(on));
  pair.textContent=on?'로드뷰만':'3D와 대조';
  if(on){eyeView();lastGaze='';const rect=photo.parentElement.getBoundingClientRect();document.body.style.setProperty('--pair-top',rect.top+'px');document.body.style.setProperty('--pair-size',rect.height+'px');}
  requestAnimationFrame(()=>{if(active){viewer?.relayout();map?.relayout();}});
 }
 pair.onclick=()=>pairMode(!paired);
 new ResizeObserver(()=>{if(active&&paired){const rect=photo.parentElement.getBoundingClientRect();document.body.style.setProperty('--pair-top',rect.top+'px');document.body.style.setProperty('--pair-size',rect.height+'px');viewer?.relayout();}}).observe(photo.parentElement);
 function off(){
  active=false;pairMode(false);pair.hidden=true;epoch++;request++;busy=false;panel.hidden=true;
  document.body.classList.remove('kakao-drive','kakao-preview');toggle.setAttribute('aria-pressed','false');
  toggle.textContent='실사 주행';
 }
 async function on(){
  const token=++epoch;active=true;panel.hidden=false;document.body.classList.add('kakao-drive');
  toggle.setAttribute('aria-pressed','true');toggle.textContent='3D로 보기';link();
  const key=savedKey();setup.hidden=Boolean(key);document.body.classList.add('kakao-preview');
  if(!key){status('현재 3D 미리보기 · 카카오 로드뷰 연결');return;}
  status('현재 위치의 거리 사진을 찾는 중…');photo.style.visibility='hidden';
  try{
   api=await loadMaps(key);if(!active||epoch!==token)return;
   if(!map){
    map=new api.Map(byId('kakao-map'),{center:position(),level:3,draggable:false,scrollwheel:false});
    arrow=document.createElement('span');arrow.className='kakao-car-arrow';arrow.textContent='▲';arrow.setAttribute('aria-label','코리요 차량 위치');
    marker=new api.CustomOverlay({map,position:position(),content:arrow,xAnchor:.5,yAnchor:.5});
    viewer=new api.Roadview(photo);client=new api.RoadviewClient();
    api.event.addListener(viewer,'pano_changed',()=>{if(active&&currentPano)heading();});
   }
   document.body.classList.remove('kakao-preview');pair.hidden=false;
   map.relayout();viewer.relayout();currentPano=null;lastLookup=null;lastMap=null;lastHeading=null;lastTime=-Infinity;sync(performance.now());
  }catch(error){if(active&&token===epoch){status(error.message);setup.hidden=false;}}
 }
 function sync(t){
  if(!active)return;
  const kmh=Math.round(Math.abs(driver.speed)*3.6)+' km/h';if(speed.textContent!==kmh)speed.textContent=kmh;
  link();if(!map||!setup.hidden)return;
  const [lon,lat]=driver.point;
  if(!lastMap||lon!==lastMap[0]||lat!==lastMap[1]){
   const point=position();map.setCenter(point);marker.setPosition(point);lastMap=[lon,lat];
  }
  if(panoPoint&&Math.hypot((lon-panoPoint[0])*88600,(lat-panoPoint[1])*111195)>45){photo.style.visibility='hidden';status('이동한 위치의 거리 사진을 찾는 중…');panoPoint=null;}
  const bearing=pan();
  if(lastHeading===null||Math.abs((bearing-lastHeading+540)%360-180)>2){
   arrow.style.transform='rotate('+bearing+'deg)';heading();lastHeading=bearing;
  }
  if(paired){
   const view=gaze(),key=[bearing,view.yaw,view.pitch].map(n=>n.toFixed(3)).join(',');
   if(key!==lastGaze){heading();lastGaze=key;}
  }
  const moved=lastLookup?Math.hypot((lon-lastLookup[0])*88600,(lat-lastLookup[1])*111195):Infinity;
  if(busy||t-lastTime<650||moved<9)return;
  const target=position(),id=++request;lastLookup=[lon,lat];lastTime=t;busy=true;
  const timer=setTimeout(()=>{if(id!==request||!active)return;request++;busy=false;currentPano=null;lastLookup=null;lastTime=performance.now()+2500;photo.style.visibility='hidden';status('거리 사진 응답 대기 중…');},7500);
  client.getNearestPanoId(target,35,pano=>{
   clearTimeout(timer);if(id!==request||!active)return;busy=false;
   if(Math.hypot((lon-driver.point[0])*88600,(lat-driver.point[1])*111195)>45){currentPano=null;photo.style.visibility='hidden';status('이동한 위치의 거리 사진을 찾는 중…');lastLookup=null;return;}
   if(!pano){currentPano=null;photo.style.visibility='hidden';status('이 위치 주변 35m 안에 로드뷰가 없습니다. 이동하면 다시 찾습니다.');return;}
   panoPoint=[lon,lat];photo.style.visibility='visible';status('');
   if(pano!==currentPano){currentPano=pano;viewer.setPanoId(pano,target);heading();}
  });
 }
 toggle.onclick=()=>active?off():on();
 byId('kakao-back').onclick=off;
 setup.onsubmit=e=>{
  e.preventDefault();const key=keyInput.value.trim();if(!/^[a-f0-9]{32}$/i.test(key)){status('32자리 JavaScript 키를 입력해 주세요.');return;}
  try{localStorage.setItem(storageKey,key);}catch{status('이 브라우저에서 설정을 저장할 수 없습니다.');return;}
  keyInput.value='';on();
 };
 byId('kakao-config').onclick=()=>{setup.hidden=!setup.hidden;if(!setup.hidden)keyInput.focus();};
 if(new URLSearchParams(location.search).get('mode')==='roadview')on();
 sync.comparePosition=()=>{
  if(!active||!paired||!currentPano||photo.style.visibility==='hidden'||viewer?.getPanoId?.()!==currentPano)return null;
  const position=viewer.getPosition?.(),lon=position?.getLng(),lat=position?.getLat();
  return Math.hypot((lon-driver.point[0])*88600,(lat-driver.point[1])*111195)<=45?[lon,lat]:null;
 };
 return sync;
}
