import {initStreetScene} from './vworld-streets.js';
import {initMapWalk} from './map-walk.js';
import {vworldWalkAdapter} from './map-walk-adapters.js';
import {PLACES,REGIONS,CITY_VIEW,CITY_BOUNDS,initialView,interiorUrl,viewUrl,inCityExtent} from './twin-data.js';
import {initProviders} from './map-providers.js';
const $=id=>document.getElementById(id),message=t=>$('vw-status').textContent=t,initial=initialView(location.search);
let selected=initial.place||(initial.point?{name:'선택한 위치',center:initial.center,zoom:initial.zoom}:CITY_VIEW);
let api=null,ready=false,shown=true,timer;
const height=p=>p.zoom<=11?65000:p.zoom<13?24000:p.zoom<15?6500:1000;
const viewer=()=>window.ws3d?.viewer||window.viewer;
function currentView(){const pos=viewer()?.camera?.positionCartographic;if(pos&&window.Cesium){const center=[Cesium.Math.toDegrees(pos.longitude),Cesium.Math.toDegrees(pos.latitude)];if(inCityExtent(...center))return {center,zoom:selected.zoom};}return selected;}
const walk=initMapWalk({getView:currentView});
const openProviders=initProviders(currentView,{vworld:true});$('providers-open').onclick=()=>openProviders();
for(const p of PLACES){const option=document.createElement('option');option.value=p.id;option.textContent=p.name;$('vw-place').append(option);}
for(const r of REGIONS){const button=document.createElement('button');button.textContent=r.name;button.onclick=()=>choose(PLACES.find(p=>p.id===r.id));$('vw-regions').append(button);}
function updateLink(p){const href=p.interior?interiorUrl(p.id):null;$('vw-interior').hidden=!href;if(href){$('vw-interior').href=href;$('vw-interior').textContent=p.name+' 내부 ↗';}}
function fly(p){
 if(!ready)return;
 try{
  const v=viewer();if(!v?.camera||!window.Cesium)throw Error();
  const destination=p===CITY_VIEW&&Cesium.Rectangle?Cesium.Rectangle.fromDegrees(...CITY_BOUNDS[0],...CITY_BOUNDS[1]):Cesium.Cartesian3.fromDegrees(...p.center,height(p));
  v.camera.flyTo({destination,orientation:{heading:0,pitch:Cesium.Math.toRadians(p.zoom<=11?-90:-60),roll:0},duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:1.5});
 }catch{message('장소 이동을 적용하지 못했어요. 새로고침하면 선택한 위치로 시작합니다.');}
}
function choose(p){selected=p;updateLink(p);$('vw-place').value=p.id||'';history.replaceState(null,'',p.id?'?place='+encodeURIComponent(p.id):p===CITY_VIEW?location.pathname:viewUrl('vworld.html',p.center,p.zoom));if(walk.active&&p!==CITY_VIEW)walk.place(p.center);else fly(p);}
$('vw-place').value=selected.id||'';updateLink(selected);
$('vw-overview').onclick=()=>choose(CITY_VIEW);
$('vw-place').onchange=()=>choose(PLACES.find(p=>p.id===$('vw-place').value)||CITY_VIEW);
$('settings-open').onclick=()=>$('vw-settings').showModal();$('settings-close').onclick=()=>$('vw-settings').close();
$('key-form').onsubmit=e=>{e.preventDefault();const key=$('api-key').value.trim();if(!/^[A-Za-z0-9_-]{16,200}$/.test(key)){$('key-status').textContent='발급받은 인증키의 영문·숫자·하이픈을 확인하세요.';return;}try{sessionStorage.setItem('sia-vworld-key',key);location.reload();}catch{$('key-status').textContent='이 브라우저에서 탭 저장소를 사용할 수 없습니다. 일반 브라우저에서 다시 열어 주세요.';}};
$('vw-retry').onclick=()=>location.reload();
function recover(text){message(text);$('recovery-message').textContent=text;$('vw-recovery').hidden=false;}
$('key-clear').onclick=()=>{try{sessionStorage.removeItem('sia-vworld-key');location.reload();}catch{$('key-status').textContent='탭 저장소에 접근할 수 없습니다.';}};
$('vw-buildings').onclick=()=>{try{const layer=api.getLayerElement('facility_build');if(!layer)throw Error();shown=!shown;shown?layer.show():layer.hide();$('vw-buildings').setAttribute('aria-pressed',String(shown));$('vw-buildings').textContent=shown?'건물 표시':'건물 숨김';}catch{message('건물 레이어에 접근하지 못했어요. 제공 지역과 API 연결 상태를 확인해 주세요.');}};
async function boundary(){
 try{const v=viewer(),C=window.Cesium;if(!v?.dataSources||!C?.GeoJsonDataSource)return;
 const response=await fetch('./data/hwaseong-boundary.geojson');if(!response.ok)return;
 const layer=await C.GeoJsonDataSource.load(await response.json(),{stroke:C.Color.GOLD,fill:C.Color.TRANSPARENT,strokeWidth:3,clampToGround:true});v.dataSources.add(layer);
 }catch{console.warn('VWorld city boundary unavailable');}
}
const connection=window.SIA_VWORLD_CONNECTION||{configured:false,source:'none'};
$('connection-info').textContent=connection.source==='site'?'사이트 기본 키 사용 · 개발키 만료일 '+connection.expires:connection.source==='session'?'이 탭에 입력한 키 사용 중 · 기본 연결로 복원할 수 있습니다.':'연결된 키가 없습니다. 등록된 사이트 주소에서 열거나 키를 입력하세요.';
if(!connection.configured){message('화성시 전체 브이월드 3D는 인증키 연결이 필요합니다. 기본 지도는 키 없이 사용할 수 있어요.');$('vw-settings').showModal();}
else if(!window.vw?.Map){recover('브이월드 지도 엔진을 불러오지 못했습니다. 네트워크 상태 또는 인증키의 등록 도메인을 확인하고 다시 연결해 주세요.');}
else {try{
 message('화성시 전체 브이월드 3D 엔진을 준비하고 있어요…');timer=setTimeout(()=>{if(!ready)recover('3D 초기화가 지연되고 있습니다. 브라우저의 WebGL 지원과 인증키 등록 도메인을 확인하거나 기본 지도를 이용해 주세요.');},25000);
 vw.ws3dInitCallBack=()=>{ready=true;clearTimeout(timer);$('vw-recovery').hidden=true;$('vw-buildings').disabled=false;try{api.getLayerElement('facility_build')?.show();}catch{}message('브이월드 3D 엔진 연결 · 영상·건물 자료는 위치에 따라 순차적으로 표시됩니다.');fly(selected);boundary();
  const v=viewer();
  if(v?.scene?.globe){
   v.useBrowserRecommendedResolution=false;
   v.resolutionScale=1;
   v.scene.globe.maximumScreenSpaceError=1;
   const aa=v.scene.postProcessStages?.fxaa;
   if(aa)aa.enabled=true;
   v.scene.requestRender?.();
  }
  initStreetScene(v,window.Cesium,$('vw-evening'));
  if(v?.entities&&v?.scene&&window.Cesium)walk.setAdapter(vworldWalkAdapter(v,window.Cesium,point=>walk.pick(point)));if(v?.camera?.moveEnd?.addEventListener)v.camera.moveEnd.addEventListener(()=>{const p=v.camera.positionCartographic;if(!p||!window.Cesium)return;const lon=Cesium.Math.toDegrees(p.longitude),lat=Cesium.Math.toDegrees(p.latitude);if(!inCityExtent(lon,lat))fly(CITY_VIEW);});
 };
 const position=new vw.CameraPosition(new vw.CoordZ(...selected.center,height(selected)),new vw.Direction(0,selected.zoom<=11?-90:-60,0));
 api=new vw.Map();api.setOption({mapId:'vmap',initPosition:position,logo:true,navigation:true});api.setMapId('vmap');api.setInitPosition(position);api.setLogoVisible(true);api.setNavigationZoomVisible(false);api.start();
 }catch{clearTimeout(timer);recover('3D 지도 초기화에 실패했습니다. WebGL을 지원하는 브라우저에서 다시 연결하거나 기본 지도를 이용해 주세요.');}}
