import {providerLinks,viewUrl,CITY_CENTER} from './twin-data.js';
export function initProviders(getView,{vworld=false}={}){
 const dialog=document.createElement('dialog');dialog.className='provider-dialog';dialog.id='provider-dialog';dialog.setAttribute('aria-labelledby','provider-title');
 dialog.innerHTML=`<button class="dialog-close" aria-label="지도 연결 닫기">×</button><small>HWASEONG · REAL WORLD</small><h2 id="provider-title">이 위치 실제 보기</h2><p id="provider-location"></p><a id="provider-vworld" class="primary"></a><p class="provider-note">브이월드 3D는 사이트용 인증키 연결 후 표시됩니다. 상세 건물 제공 범위는 지역마다 다릅니다.</p><div class="provider-grid"><a data-provider="naver" target="_blank" rel="noopener noreferrer">네이버 지도 검색 ↗</a><a data-provider="kakao" target="_blank" rel="noopener noreferrer">카카오 지도 ↗</a><a data-provider="roadview" target="_blank" rel="noopener noreferrer">카카오 로드뷰 ↗</a><a data-provider="google" target="_blank" rel="noopener noreferrer">구글 위성지도 ↗</a></div><p class="provider-note">외부 지도는 새 창 또는 지도 앱에서 열립니다. 로드뷰는 촬영된 도로 주변에서 제공됩니다. 네이버는 선택한 장소명으로 검색합니다.</p>`;
 document.body.append(dialog);
 dialog.querySelector('button').onclick=()=>dialog.close();
 return function open(view=getView()){
  const center=view?.center||CITY_CENTER,name=view?.name||'화성시 지도 선택 위치',zoom=view?.zoom||16;
  const links=providerLinks(center,name);if(!links)return;
  dialog.querySelector('#provider-location').textContent=name+' · '+center[1].toFixed(5)+', '+center[0].toFixed(5);
  for(const a of dialog.querySelectorAll('[data-provider]'))a.href=links[a.dataset.provider];
  const link=dialog.querySelector('#provider-vworld');link.href=viewUrl(vworld?'twin.html':'vworld.html',center,zoom);link.textContent=vworld?'이 위치 기본 3D 지도 보기 →':'이 위치 브이월드 3D 보기 →';
  dialog.showModal();
 };
}
