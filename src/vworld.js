import {PLACES,initialView,interiorUrl} from './twin-data.js';
const $=id=>document.getElementById(id),message=t=>$('vw-status').textContent=t;
const selected=initialView(location.search).place||PLACES.find(p=>p.id==='cityhall');
let api=null,ready=false,shown=true,timer;
for(const p of PLACES){const option=document.createElement('option');option.value=p.id;option.textContent=p.name;$('vw-place').append(option);}
$('vw-place').value=selected.id;
function updateLink(p){const href=p.interior?interiorUrl(p.id):null;$('vw-interior').hidden=!href;if(href){$('vw-interior').href=href;$('vw-interior').textContent=p.name+' 내부 ↗';}}
updateLink(selected);
$('settings-open').onclick=()=>$('vw-settings').showModal();$('settings-close').onclick=()=>$('vw-settings').close();
$('key-form').onsubmit=e=>{e.preventDefault();const key=$('api-key').value.trim();if(!/^[A-Za-z0-9_-]{16,200}$/.test(key)){$('key-status').textContent='발급받은 인증키의 영문·숫자·하이픈을 확인하세요.';return;}try{sessionStorage.setItem('sia-vworld-key',key);location.reload();}catch{$('key-status').textContent='이 브라우저에서 탭 저장소를 사용할 수 없습니다. 일반 브라우저에서 다시 열어 주세요.';}};
$('key-clear').onclick=()=>{try{sessionStorage.removeItem('sia-vworld-key');location.reload();}catch{$('key-status').textContent='탭 저장소에 접근할 수 없습니다.';}};
$('vw-place').onchange=()=>{const p=PLACES.find(p=>p.id===$('vw-place').value);updateLink(p);history.replaceState(null,'','?place='+encodeURIComponent(p.id));if(!ready)return;const viewer=window.ws3d?.viewer;try{if(!viewer?.camera||!window.Cesium)throw Error();viewer.camera.flyTo({destination:Cesium.Cartesian3.fromDegrees(p.center[0],p.center[1],p.zoom<14?12000:800),orientation:{heading:0,pitch:Cesium.Math.toRadians(-60),roll:0},duration:1.5});}catch{message('장소 이동을 적용하지 못했어요. 새로고침하면 선택한 장소로 시작합니다.');}};
$('vw-buildings').onclick=()=>{try{const layer=api.getLayerElement('facility_build');if(!layer)throw Error();shown=!shown;shown?layer.show():layer.hide();$('vw-buildings').setAttribute('aria-pressed',String(shown));$('vw-buildings').textContent=shown?'건물 표시':'건물 숨김';}catch{message('건물 레이어에 접근하지 못했어요. 제공 지역과 API 연결 상태를 확인해 주세요.');}};
let key='';try{key=sessionStorage.getItem('sia-vworld-key')||'';}catch{}
if(!key){message('브이월드 인증키 연결이 필요합니다.');$('vw-settings').showModal();}
else if(!window.vw?.Map){message('브이월드 SDK를 불러오지 못했습니다. 인증키·등록 도메인·네트워크를 확인해 주세요.');$('vw-settings').showModal();}
else {try{message('브이월드 3D 엔진을 준비하고 있어요…');timer=setTimeout(()=>{if(!ready)message('3D 초기화가 지연되고 있습니다. 인증키의 등록 도메인과 기기의 WebGL 지원을 확인하거나 기존 실제 지도로 돌아가세요.');},25000);
vw.ws3dInitCallBack=()=>{ready=true;clearTimeout(timer);$('vw-buildings').disabled=false;message('브이월드 3D 엔진 연결 · 영상·건물 자료는 위치에 따라 순차적으로 표시됩니다.');};
const position=new vw.CameraPosition(new vw.CoordZ(selected.center[0],selected.center[1],selected.zoom<14?12000:800),new vw.Direction(0,-60,0));
api=new vw.Map();api.setOption({mapId:'vmap',initPosition:position,logo:true,navigation:true});api.setMapId('vmap');api.setInitPosition(position);api.setLogoVisible(true);api.setNavigationZoomVisible(false);api.start();
}catch{clearTimeout(timer);message('3D 지도 초기화에 실패했습니다. 연결 설정을 확인하거나 기존 실제 지도를 이용해 주세요.');}}
