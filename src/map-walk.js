import {PLACES,distanceMetres} from './twin-data.js';
const R=6371008.8,rad=Math.PI/180;
function inRing([x,y],ring){let inside=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [a,b]=ring[i],[c,d]=ring[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;}return inside;}
export function insideCity(point,geometry){const polygons=geometry?.type==='Polygon'?[geometry.coordinates]:geometry?.type==='MultiPolygon'?geometry.coordinates:[];return polygons.some(rings=>inRing(point,rings[0])&&!rings.slice(1).some(hole=>inRing(point,hole)));}
export function offsetMetres(p,east,north){return [p[0]+east/(R*Math.cos(p[1]*rad))/rad,p[1]+north/R/rad];}
export class MapWalker{
 constructor(point,geometry){this.point=[...point];this.geometry=geometry;this.heading=0;this.distance=0;this.target=null;this.moving=false;}
 place(point){if(!insideCity(point,this.geometry))return false;this.point=[...point];this.target=null;this.moving=false;return true;}
 targetAt(point){if(!insideCity(point,this.geometry)||distanceMetres(this.point,point)>300)return false;this.target=[...point];return true;}
 step(dt,input=[0,0],speed=3,bearing=0){
  this.moving=false;dt=Math.min(.1,Math.max(0,dt));let [x,y]=input;
  if(x||y){this.target=null;const n=Math.hypot(x,y),a=bearing*rad;[x,y]=[(x*Math.cos(a)+y*Math.sin(a))/n,(-x*Math.sin(a)+y*Math.cos(a))/n];}
  else if(this.target){const d=distanceMetres(this.point,this.target);if(d<.15){this.target=null;return false;}x=(this.target[0]-this.point[0])*Math.cos(this.point[1]*rad);y=this.target[1]-this.point[1];const n=Math.hypot(x,y);x/=n;y/=n;speed=Math.min(speed,d/Math.max(dt,.001));}
  else return false;
  const next=offsetMetres(this.point,x*speed*dt,y*speed*dt);
  if(!insideCity(next,this.geometry)){this.target=null;return false;}
  this.heading=Math.atan2(x,y);this.distance+=distanceMetres(this.point,next);this.point=next;this.moving=true;return true;
 }
}
export function initMapWalk({getView,onStart=()=>{}}){
 const host=document.createElement('section');host.id='map-walk';host.setAttribute('aria-label','코리요 지도 산책');
 host.innerHTML=`<button id="walk-toggle" aria-expanded="false" disabled><img src="./assets/koriyo-sculpt/map-marker.png" alt="">코리요 산책</button><div id="walk-panel" hidden><div class="walk-title"><b>코리요와 화성 산책</b><button id="walk-stop" aria-label="산책 끝내기">×</button></div><p id="walk-message" role="status">지도를 준비하고 있어요.</p><div class="walk-actions"><button id="walk-focus">코리요 찾기</button><button id="walk-place">화면 중심으로</button><button id="walk-speed" aria-pressed="false">걷기</button></div><div class="walk-lower"><div class="walk-pad" aria-label="이동 방향"><button data-step="0,1" aria-label="앞으로 이동">▲</button><button data-step="-1,0" aria-label="왼쪽 이동">◀</button><button id="walk-pause" aria-label="이동 멈추기">■</button><button data-step="1,0" aria-label="오른쪽 이동">▶</button><button data-step="0,-1" aria-label="뒤로 이동">▼</button></div><p class="walk-help">방향키·WASD 또는 버튼을 길게 누르세요.<br>지도에서 가까운 곳을 누르면 이동합니다.<small>자유 이동 · 도로 경로·건물 충돌 미적용</small></p></div><output id="walk-position" aria-live="off"></output></div>`;
 document.body.append(host);const el=id=>host.querySelector('#'+id);let adapter=null,geometry=null,walker=null,active=false,fast=false,frame=0,last=0,keys=new Set(),pointer=null;
 fetch('./data/hwaseong-boundary.geojson').then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{geometry=data.geometry;if(!geometry||!['Polygon','MultiPolygon'].includes(geometry.type))throw Error();el('walk-toggle').disabled=!adapter;}).catch(()=>{el('walk-toggle').disabled=true;el('walk-toggle').textContent='산책 경계를 불러오지 못했어요';});
 const say=text=>el('walk-message').textContent=text;
 function state(){return {point:walker.point,heading:walker.heading,moving:walker.moving,time:performance.now()/1000};}
 function clearInput(){keys.clear();pointer=null;if(walker){walker.target=null;walker.moving=false;} }
 function paint(){adapter.update(state());el('walk-position').textContent=`${walker.point[1].toFixed(5)}° N · ${walker.point[0].toFixed(5)}° E · ${Math.round(walker.distance)} m 산책`;}
 function tick(t){if(!active)return;const modal=document.querySelector('dialog[open]');if(modal)clearInput();const input=modal?[0,0]:pointer||[(keys.has('ArrowRight')||keys.has('d')?1:0)-(keys.has('ArrowLeft')||keys.has('a')?1:0),(keys.has('ArrowUp')||keys.has('w')?1:0)-(keys.has('ArrowDown')||keys.has('s')?1:0)];walker.step((t-last)/1000,input,fast?9:3,adapter.bearing?.()||0);last=t;paint();frame=requestAnimationFrame(tick);}
 function stop(){active=false;cancelAnimationFrame(frame);clearInput();adapter?.stop();host.classList.remove('is-active');document.body.classList.remove('map-walking');el('walk-panel').hidden=true;el('walk-toggle').setAttribute('aria-expanded','false');el('walk-toggle').hidden=false;}
 function start(){if(!adapter||!geometry)return;onStart();const center=getView().center,start=insideCity(center,geometry)?center:PLACES.find(p=>p.id==='cityhall').center;walker=new MapWalker(start,geometry);active=true;host.classList.add('is-active');document.body.classList.add('map-walking');el('walk-panel').hidden=false;el('walk-toggle').hidden=true;el('walk-toggle').setAttribute('aria-expanded','true');try{adapter.start(state());adapter.focus(walker.point);paint();say('코리요가 도착했어요! 가까운 곳을 누르거나 방향 버튼으로 이동하세요.');last=performance.now();frame=requestAnimationFrame(tick);}catch{stop();el('walk-toggle').textContent='코리요 다시 불러오기';}}
 el('walk-toggle').onclick=start;el('walk-stop').onclick=stop;
 el('walk-focus').onclick=()=>adapter.focus(walker.point);
 el('walk-place').onclick=()=>{clearInput();if(walker.place(getView().center)){paint();adapter.focus(walker.point);say('화면 중심에서 다시 산책합니다.');}else say('화성시 경계 안의 육지나 섬을 화면 중심에 놓아 주세요.');};
 el('walk-speed').onclick=()=>{fast=!fast;el('walk-speed').textContent=fast?'달리기':'걷기';el('walk-speed').setAttribute('aria-pressed',String(fast));};
 el('walk-pause').onclick=()=>{clearInput();say('잠시 쉬고 있어요.');};
 for(const button of host.querySelectorAll('[data-step]')){const vector=button.dataset.step.split(',').map(Number);button.addEventListener('pointerdown',e=>{e.preventDefault();clearInput();pointer=vector;button.setPointerCapture?.(e.pointerId);});for(const event of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(event,()=>{pointer=null;});button.addEventListener('click',e=>{if(e.detail===0){walker.step(.1,vector,fast?9:3,adapter.bearing?.()||0);paint();}});}
 const keyName=e=>e.key.length===1?e.key.toLowerCase():e.key;
 function keydown(e){const key=keyName(e);if(!active||document.querySelector('dialog[open]')||e.target.closest?.('input,select,textarea,[contenteditable=true]')||e.ctrlKey||e.altKey||e.metaKey)return;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d'].includes(key)){e.preventDefault();e.stopPropagation();keys.add(key);}}
 window.addEventListener('keydown',keydown,true);window.addEventListener('keyup',e=>keys.delete(keyName(e)),true);window.addEventListener('blur',clearInput);document.addEventListener('visibilitychange',()=>{clearInput();last=performance.now();});
 return {get active(){return active;},setAdapter(next){const wasActive=active;if(active){cancelAnimationFrame(frame);clearInput();adapter.stop();}adapter=next;el('walk-toggle').disabled=!adapter||!geometry;if(wasActive&&adapter){adapter.start(state());adapter.focus(walker.point);last=performance.now();frame=requestAnimationFrame(tick);}else if(wasActive)stop();},pick(point){if(!active)return false;if(walker.targetAt(point))say('선택한 곳으로 이동 중 · ■ 버튼으로 멈출 수 있어요.');else say('화성시 경계 안에서 코리요와 300 m 이내인 지점을 선택하세요.');return true;},place(point){if(!active)return;clearInput();if(walker.place(point)){paint();adapter.focus(point);say('선택한 지역에서 산책을 이어갑니다.');}else say('이 화면 중심은 화성시 경계 밖입니다. 가까운 화성시 지점을 선택하세요.');},stop};
}
