import * as T from './game/three.module.js'
import {roads,local,geo,stagePath} from './race-track.js'
import {raceUI} from './race-ui.js?v=101'
import {build,animateWheels} from './race-model98.js?v=100'
import {read} from './race-career.js?v=race98'
import {courses} from './coast97.js?v=100'
import {conditions,condition} from './race-conditions.js'
import {avenue} from './race-street.js'
import {lens} from './race-lens.js'
import {daylight} from './race-light.js'
import {precipitation} from './race-weather.js?v=100'

const $=id=>document.getElementById(id)
const clamp=T.MathUtils.clamp
const sleepFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
export async function launch(){
 const query=new URLSearchParams(location.search),id=Number(query.get('race'))
 if(!query.has('race')||!Number.isInteger(id)||id<0||id>=40+courses.length){location.replace('./race.html');return}
 const canvas=$('world'),attributes={antialias:true,powerPreference:'high-performance',alpha:true}
 const context=canvas.getContext('webgl2',attributes)||canvas.getContext('webgl',attributes)
 const renderer=context?new T.WebGLRenderer({canvas,context}):null
 const render=lens(renderer)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.115,700)
 const mode=condition(location.search),night=mode==='night',reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const water=[6,19,40,41,48,50,51,58,61,63,64].includes(id),forest=[3,4,5,7,9,12,14,17,18,23,26,31,35,43,44,45,49,56,58,59,60,63].includes(id)
 const driver={roads:await roads()}
 $('loading').textContent='차량 11대와 도로를 준비하고 있습니다.'
 await sleepFrame()
 const flat=renderer?null:await (await import('./race-canvas.js')).compatibility(canvas,mode,water,forest,query.get('time')==='2')
 const car=renderer?build(read().car):null
 if(car)scene.add(car)
 const light=renderer&&daylight(scene,renderer,mode,query.get('time')==='2')
 const rain=renderer&&['rain','snow'].includes(mode)?precipitation(scene,mode==='snow'):null
 const headlamp=new T.SpotLight(0xe8f6ff,98,51,.51,.59,1.1)
 headlamp.visible=night||mode==='tunnel'
 if(headlamp.visible)scene.add(headlamp,headlamp.target)
 let view=0,notice,quality='auto',ratio=1,frameCount=0,msec=0,steady=0,last=0,dirty=true
 const names=['시네마틱','운전석','항공','저각','밀착 추적']
 const changeView=()=>{
  view=(view+1)%names.length
  $('statusView').textContent=names[view]+' 시점';clearTimeout(notice)
  notice=setTimeout(()=>$('statusView').textContent='',1150)
 }
 function resolution(reset){
  $('raceUI').classList.toggle('hd',quality==='high'&&!reduced)
  const small=Math.min(innerWidth,innerHeight)<760
  const limit=Math.min(devicePixelRatio||1,2,Math.sqrt(4200000/(innerWidth*innerHeight)))
  if(reset)ratio=quality==='high'?limit:quality==='eco'?Math.min(limit,.86):Math.min(limit,small?1.38:1.32)
  if(flat){flat.resize(ratio);dirty=true;return}
  const shadow=quality==='high'?2048:quality==='eco'?512:1024
  const sun=scene.children.find(o=>o.isDirectionalLight)
  if(sun.shadow.mapSize.x!==shadow){
   sun.shadow.map?.dispose()
   sun.shadow.map=null;sun.shadow.mapSize.set(shadow,shadow)
  }
  renderer.setPixelRatio(ratio);renderer.setSize(innerWidth,innerHeight,false)
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
  dirty=true
 }
 function sample(ms){
  if(quality!=='auto'||document.hidden)return
  frameCount++;msec+=ms
  if(msec<2200||frameCount<12)return
  const fps=frameCount*1000/msec
  steady=fps>51?steady+1:0
  const next=clamp(ratio+(fps<29?-.16:steady>=2?.09:0),.72,Math.max(.72,Math.min(devicePixelRatio,1.65,Math.sqrt(3300000/(innerWidth*innerHeight)))))
  if(next!==ratio){ratio=next;resolution(false);steady=0}
  frameCount=msec=0
 }
 const stage={
  flat:!!flat,
  controls(ui){
   ui.insertAdjacentHTML('beforeend','<span id="waypoint"></span><span id="statusView"></span><div id="settings"><a id="mapRace">지도 모드</a><select aria-label="그래픽 품질" id="quality"><option value="auto">화질 · 자동 ▾</option><option value="high">최고 화질 ▾</option><option value="eco">절전 모드 ▾</option></select></div>')
   $('mapRace').hidden=!!flat
   $('mapRace').href='./dongtan.html'+location.search
   const qualityMenu=$('quality')
   try{qualityMenu.value=localStorage.getItem('sia.race.quality')||'auto'}catch{}
   quality=qualityMenu.value||'auto';qualityMenu.value=quality
   qualityMenu.onchange=()=>{
    quality=qualityMenu.value
    try{localStorage.setItem('sia.race.quality',quality)}catch{}
    resolution(true)
   }
   resolution(true)
  },
  ready(ui,race,spec){
   stage.point=stagePath(race,water,id)
   stage.pose=r=>stage.point(r.s,r.lane*race.at(r.s).span)
   ui.classList.add('grid')
   ui.querySelector('.tag').textContent='SIA  /  '+(id<40?race.district.name:'TOUR')+'   '+String(id<40?id%10+1:id-39).padStart(2,'0')
   const destination=race.splits.at(-1).label
   ui.querySelector('p').innerHTML=[(race.length/1000).toFixed(2)+' km',night?'야간':query.get('time')==='2'?'노을':conditions[mode].label,spec.name,'11대 출전'].join('　·　')+
    '<br><span class="gridHelp">'+(id>=40?courses[id-40].stops[0].label+' → '+destination+' · ':'')+(flat?'호환 주행 · 2.5D':'경주용 가상 경관')+'</span>'+
    (matchMedia('(pointer:fine) and (min-width:920px)').matches?'<br><span class="gridHelp">방향키 운전　Shift 부스터　X 드리프트　C 시점</span>':'')
   const source=document.createElement('a')
   source.href='https://www.openstreetmap.org/copyright';source.id='source100';source.textContent='© OpenStreetMap contributors';source.target='_blank';source.rel='noopener'
   ui.querySelector('.sheet').append(source)
  }
 }
 const ui=raceUI(id,driver,car,local,geo,car,changeView,{},stage)
 const {race}=ui,r=race.player,point=stage.point
 const updateStreet=renderer&&avenue(scene,race,point,{id,water,forest,mode})
 let idle, lastS=0,side=r.lane*race.at(0).span,roll=0,stopped=false
 const aim=new T.Vector3()
 function follow(p,dt){
  const grid=ui.mode==='ready',wide=camera.aspect>1.42,phone=camera.aspect<.85
  const fast=clamp(r.v/75,0,1),rear=view===0,seat=view===1,aerial=view===2
  const height=grid?(wide?2.35:3):seat?1.22:aerial?(mode==='tunnel'?5.2:10.5):rear?(phone?4.9:3.6)+fast*.34:view===4?2.5:1.27
  const gap=grid?(wide?6.45:phone?8.5:7.4):seat?-.52:aerial?13:rear?(phone?14.7:9.5)+fast*.56:view===4?7.4:5.94
  const sideTarget=r.lane*race.at(r.s).span
  side+=(sideTarget-side)*(1-Math.exp(-dt*(seat?32:9)))
  const from=point(r.s-gap,grid?side+(wide?3.28:1.18):side)
  const focus=point(r.s+(grid?2.4:seat?22:aerial?15:rear?18:9),grid?side+(wide?-1.62:-.06):sideTarget*.88)
  const shake=reduced?0:r.impact*.063*Math.sin(race.time*77)
  camera.position.set(from.x,from.y+height+shake,from.z)
  const drop=grid?(wide?.55:phone?1.52:1.12):seat?.5:aerial?0:rear?.1:.9
  aim.set(focus.x,focus.y+drop,focus.z)
  camera.lookAt(aim)
  roll+=((reduced?0:r.roll*.016+r.drift*.035)-roll)*(1-Math.exp(-dt*5))
  camera.rotateZ(roll)
  const target=(grid?(wide?48:phone?62:52):seat?66:aerial?53:rear?(phone?61:50):55)+ui.lens
  camera.fov+=(target-camera.fov)*(grid||reduced?1:1-Math.exp(-dt*6))
  camera.updateProjectionMatrix()
  car.visible=!seat
 }
 function draw(t){
  if(stopped)return
  const ms=last?t-last:16,dt=clamp(ms*.001,.001,.1)
  if(!dirty&&['ready','finish','pause'].includes(ui.mode)&&idle===ui.mode){requestAnimationFrame(draw);return}
  idle=ui.mode;last=t;dirty=false
  if(ui.mode==='go')sample(Math.min(300,ms))
  ui.update(dt)
  if(flat){
   flat.draw(ui,point,view,dt)
  }else{
   const p=stage.pose(r)
   updateStreet(r.s,race.time,quality==='eco'||(quality==='auto'&&ratio<.96))
   ui.draw(scene,dt)
   car.position.set(p.x,p.y+.008,p.z)
   car.rotation.set(-p.pitch,Math.PI-p.h-ui.slide-r.roll*.076,0,'YXZ')
   animateWheels(car,r.s-lastS,clamp(ui.steering*.31+race.bend*.19,-.54,.54),ui.braking)
   lastS=r.s
   follow(p,dt)
   light(camera,point(r.s+15))
   if(headlamp.visible){
    const a=point(r.s+2,r.lane*4),b=point(r.s+14,r.lane*4)
    headlamp.position.set(a.x,a.y+.8,a.z);headlamp.target.position.set(b.x,b.y,b.z)
   }
   rain?.(p,race.time)
   render(scene,camera,T.MathUtils.smoothstep(r.v,27,86),quality==='high'&&!reduced&&ui.mode==='go')
  }
  const next=race.splits.find(stop=>stop.s>r.s)
  $('waypoint').textContent=ui.mode==='go'&&next?next.label+'  ·  '+(next.s-r.s>1000?((next.s-r.s)/1000).toFixed(1)+' km':Math.ceil(next.s-r.s)+' m'):''
  $('msg').hidden=true
  requestAnimationFrame(draw)
 }
 addEventListener('resize',()=>resolution(true))
 addEventListener('keydown',e=>{if(!e.repeat&&ui.mode==='go'&&e.key.toLowerCase()==='c')changeView()})
 canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault();stopped=true
  document.getElementById('pauseRace').click()
  $('msg').hidden=false;$('loading').textContent='그래픽 연결이 끊겼습니다. 다시 시작해 주세요.'
  $('retry').href=location.href;$('retry').hidden=false
 })
 draw(performance.now())
}
