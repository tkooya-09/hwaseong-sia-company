import {weatherFeed} from './live-weather.js?v=live7';
import * as T from './game/three.module.js';
import {precipitation} from './race-weather.js?v=sky7';
import {roadWeather} from './surface-light.js?v=town80';

// GITS hourly counts, both directions. 2025-12-24,26,29. Arithmetic mean of
// 3907-01, 4301-01, 4302-03, 8201-04, 8202-02 (15 station-days), rounded.
// https://gits.gg.go.kr/gtdb/web/trafficDb/trafficVolume/alwaysTrafficVolumeByTime.do
export const hourly=[270,183,139,150,380,1310,2268,2901,2757,2514,2486,2437,2303,2578,2809,2936,2959,2931,2439,1809,1409,899,605,410];
export function profile(hour,weather){
 const volume=hourly[hour],load=volume/2959;
 // Counts determine relative demand. Queue speeds and the GPU budget are game estimates.
 const pressure=Math.max(0,(load-.7)/.3);
 const grip=weather==='snow'?.64:weather==='rain'?.82:1;
 return {weather,volume,load,grip,capacity:Math.round(6+load*29),spacing:86-56*load,
  pace:(1.13-pressure*.53)*grip,autoLimit:pressure>0?Math.round((130-96*pressure)*grip):Infinity};
}
export function travelConditions(scene,sun,skyLight,renderer,driver){
 const get=id=>document.getElementById(id),query=new URLSearchParams(location.search);
 const dialog=get('conditions'),button=get('conditions-open'),weather=get('weather'),hour=get('traffic-hour');
 const sky=scene.background,normalFog=scene.fog.density,clouds=new T.Color();
 const groups={},update={};
 for(const kind of ['rain','snow']){
  const group=groups[kind]=new T.Group();group.name=kind;
  update[kind]=precipitation(group,kind==='snow');
 }
 const pad=n=>String(n).padStart(2,'0');
 for(let i=0;i<24;i++)hour.add(new Option(pad(i)+'시'+(i===7||i===8?' · 출근':i===17||i===18?' · 퇴근':''),i));
 hour.value=/^(?:[01]?\d|2[0-3])$/.test(query.get('hour'))?String(+query.get('hour')):'auto';
 if(['clear','rain','snow','cloud','fog'].includes(query.get('weather')))weather.value=query.get('weather');
 let current,mode,autoHour,lastNight,reading=null;
 const info=get('weather-info'),status=get('weather-state');
 const feed=weatherFeed(driver,(value,detail)=>{
  reading=value;status.textContent=detail;sync();
 });
 function sync(){
  autoHour=Math.floor(Date.now()/3600000+9)%24;
  const h=hour.value==='auto'?autoHour:+hour.value;
  const auto=weather.value==='auto';
  info.hidden=!auto;
  mode=auto?(reading?.mode||'clear'):weather.value;
  driver.rainHeavy=auto&&reading?.amount>=.6;
  current=profile(h,mode);
  driver.conditions=current;
  roadWeather.value=mode==='rain'?1:mode==='snow'?2:0;
  for(const g of Object.values(groups))g.visible=false;
  get('volume').textContent=pad(h)+'시 · 지점당 평균 '+current.volume.toLocaleString('ko-KR')+'대/시간';
  button.textContent=(auto?'자동 '+(reading?.text||'날씨'):weather.selectedOptions[0].text)+' · '+pad(h)+'시';
  lastNight=null;
 }
 button.onclick=()=>dialog.showModal();
 hour.onchange=sync;
 weather.onchange=()=>{
  reading=null;status.textContent='게임 위치 날씨 조회 중';
  sync();feed(weather.value==='auto');
 };
 weather.onchange();
 return (active,night,overview,x,z,surface,t)=>{
  if(hour.value==='auto'&&autoHour!==Math.floor(Date.now()/3600000+9)%24)sync();
  const snow=mode==='snow',wet=snow||mode==='rain',overcast=mode!=='clear';
  if(lastNight!==night){
   lastNight=night;
   scene.background=overcast?clouds.set(night?(snow?'#27374e':'#152438'):(snow?'#cddbe5':'#829aae')):sky;
   scene.fog.color.set(night?'#253448':overcast?clouds:'#c2cfda');
   scene.fog.density=mode==='fog'?.011:wet?(snow?.007:.0048):night?.00078:normalFog;
   sun.intensity=night?.32:overcast?(snow?1.38:.91):2.42;
   skyLight.intensity=night?.55:wet?1.28:1.22;
   renderer.toneMappingExposure=night?1.14:1.27;
  }
  active.background=scene.background;active.fog=scene.fog;
  if(wet){
   const g=groups[mode];
   if(g.parent!==active)active.add(g);
   g.visible=!overview&&surface> -6.15;
   if(g.visible)update[mode]({...driver.position,x,z},t);
  }
  return wet;
 };
}
