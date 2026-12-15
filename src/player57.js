import {plans as apartmentPlans} from './households69.js?v=yard74'
import {stations,vehicles,routesAt,gap,fresh,activity,railTrip} from './life57.js'
import {rooms,motor} from './rooms57.js?v=friends76'
import {driveModel} from '../sculta/live.js'
import {cityRun} from './transit55.js'
import {sample} from './work-lines.js'
import {companion,heroName} from './cast70.js?v=friends76'
import {sign} from './workplace55.js'

export function garage(car,animate){
 const parts=car.children.map(m=>[m,m.visible]),models=[],turn=[],rider=companion()
 let current=0
 return {
  get kind(){return current},
  select(k){
   current=k
   if(k&&!models[k]){
    const m=k===1?driveModel(24,{n:4,color:'파랑'}):motor()
    models[k]=m;turn[k]=animate(m);car.add(m)
   }
   for(const [m,v] of parts)m.visible=!k&&v
   models.forEach((m,i)=>m.visible=k===i)
  },
  draw(foot,travel,steer,braking,dt){
   if(current)turn[current](travel,steer,braking,dt)
   rider(car,0,.8,-.19,0,current===2&&!foot)
  }
 }
}

const node=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;return el}
function button(text,action,parent){
 const b=node('button',text);b.onclick=action;parent.append(b);return b
}
const fmt=d=>d>999?(d/1000).toFixed(1)+' km':Math.round(d)+' m'
export function player(hud,api){
 const modal=node('dialog',''),bar=node('section',''),stage=rooms()
 modal.id='daily57';bar.id='stage57';bar.hidden=true
 hud.append(modal,bar)
 const open=button('교통 · 생활',()=>menu(),hud);open.id='life57'
 const title=node('strong',''),body=node('div',''),head=node('section','')
 head.className='dayTitle';head.append(title);button('닫기',()=>modal.close(),head)
 modal.append(head,body)
 const key='sia-koriyo-life-57'
 let state,mode='',data,bus,ride,from=0,to=0,began=0,exit=false,storage=true,station=false,last=0
 function save(){
  try{localStorage.setItem(key,JSON.stringify(state))}catch{storage=false}
 }
 function init(){
  if(state)return
  try{state=JSON.parse(localStorage.getItem(key))}catch{storage=false}
  if(!state?.home||!state.job){state=fresh(api.p());save()}
 }
 function page(label){
  title.textContent=label;body.replaceChildren();modal.scrollTop=0
  if(!modal.open){api.stop();modal.showModal()}
 }
 function add(text,fn){return button(text,fn,body)}
 function info(text){body.append(node('p',text))}
 function show(kind){
  mode=kind;bar.hidden=false;hud.classList.add('inside57');bar.replaceChildren()
  modal.close();api.stop()
 }
 function leave(){
  mode='';bar.hidden=true;hud.classList.remove('inside57')
  if(bus)bus.removeFromParent()
  if(ride){ride.label.removeFromParent();ride.label.geometry.dispose();ride.label.material.map.dispose();ride.label.material.dispose()}
  ride=null;api.stop()
 }
 function choose(call){
  page('차량 호출')
  info('원하는 차를 고르면 가까운 도로로 와요.')
  vehicles.forEach((name,k)=>add(name,()=>{modal.close();call(k)}))
 }
 function menu(){
  init();page(heroName()+'의 하루')
  info(state.day+'일차  ·  활력 '+state.energy+'  ·  '+state.coins+' 코인')
  const siteKey=new URLSearchParams(location.search).get('home71')
  if(siteKey&&/^\d+-\d+(-2)?$/.test(siteKey))add('단지 시설 · 야간 조명',()=>location.href='./households.html?v=friends76&site='+siteKey+'&slot='+((Number(document.getElementById('traffic-hour')?.value==='auto'?Math.floor(Date.now()/3600000+9)%24:document.getElementById('traffic-hour')?.value)*2)||0))
  const p=api.p()
  let nearest,meters=Infinity
  apartmentPlans.forEach((plan,k)=>plan.sites.forEach((s,i)=>{
   if(!s.source)return
   const d=Math.hypot(p.x-s.x,p.z-s.z)
   if(d<meters){meters=d;nearest=k+'-'+i}
  }))
  const key=siteKey&&/^\d+-\d+(-2)?$/.test(siteKey)?siteKey:nearest
  if(key){
   const [k,i]=key.split('-'),s=apartmentPlans[k]?.sites[i]
   const h=document.getElementById('traffic-hour')?.value
   if(s?.units)add(heroName()+' 집 탐험 · '+s.name,()=>location.href='./home.html?site='+key+'&slot='+(h==='auto'?Math.floor(Date.now()/3600000+9)%24:+h||0)*2)
  }
  add('화성시 세대 · 생활 지도',()=>location.href='./households.html?v=friends76')
  add('버스  ·  주변 정류장',buses)
  add('GTX-A  ·  동탄역',()=>railMenu(0))
  for(const k of ['home','job']){
   const label=k==='home'?'우리 집':'내 직장'
   add(label+'  ·  '+fmt(gap(api.p(),state[k])),()=>place(k,label))
  }
  info(state.worked?'오늘 근무 완료 · 집에서 쉬면 다음 날이 시작돼요.':'직장에서 일하면 하루에 100코인을 받아요.')
  if(!storage)info('이 브라우저에서는 이번 플레이 동안만 저장돼요.')
 }
 function place(k,label){
  page(label)
  info('현재 위치에서 '+fmt(gap(api.p(),state[k]))+' · 게임 속 가상 공간')
  add('이동해서 들어가기',()=>{
   api.jump(state[k]);show(k)
   const s=node('b',label+' · '+state.day+'일차');bar.append(s)
   button(k==='home'?'잠자기':'근무하기',e=>{
    s.textContent=activity(state,k);save();e.currentTarget.disabled=true
    api.day(k==='home'?'0':'2')
   },bar)
   button('밖으로',leave,bar)
  })
  add('현재 위치로 변경',()=>{
   page(label+' 위치 설정')
   info('지금 서 있는 곳에 출입구를 등록할까요?')
   add('여기로 등록',()=>{
    const {x,z,rise}=api.p()
    state[k]={x,z,rise};save();place(k,label)
   })
   add('취소',menu)
  })
  add('뒤로',menu)
 }
 async function buses(){
  page('주변 버스');info('정류장 찾는 중…')
  try{
   data??=await (await fetch('./data/transit55.json')).json()
   if(!modal.open||title.textContent!=='주변 버스')return
   const list=routesAt(data,api.p())
   page('주변 버스')
   if(!list.length){
    info('2.5km 안에 연결 가능한 노선이 없어요.')
    add('동탄역으로 이동',()=>{api.jump({x:-81,z:46});buses()})
   }else{
    const input=node('input','');input.placeholder='버스 번호 · 정류장 검색';input.setAttribute('aria-label',input.placeholder)
    const choices=node('div','')
    body.append(input,choices)
    info('정류장으로 바로 이동해 탑승해요. 운행 시간은 게임에서 단축해요.')
    function filter(){
     choices.replaceChildren()
     const q=input.value.trim().toLowerCase()
     const matches=list.filter(o=>(o.line+' '+o.name).toLowerCase().includes(q))
     if(!matches.length)choices.append(node('p','일치하는 노선이 없어요.'))
     for(const o of matches.slice(0,80)){
      const dest=data.st[o.seq[o.start+o.count-1]][0]
      button(o.line+' · '+o.name+' ('+fmt(o.d)+') → '+dest,()=>stops(o),choices)
     }
    }
    input.oninput=filter;filter()
   }
  }catch{page('버스');info('데이터를 열 수 없어요. 다시 시도해 주세요.')}
  add('뒤로',menu)
 }
 function stops(o){
  page(o.line+' · '+o.name)
  info('내릴 정류장을 고르세요.')
  const select=node('select','');select.setAttribute('aria-label','하차 정류장')
  for(let i=o.j+1;i<o.count;i++)select.add(new Option(data.st[o.seq[o.start+i]][0],i))
  body.append(select)
  add('정류장 이동 · 버스 타기',async e=>{
   const btn=e.currentTarget;btn.disabled=true
   try{
    const chunk=await (await fetch('./data/transit55-'+Math.floor(o.i/25)+'.json')).json()
    if(!modal.open||!btn.isConnected)return
    const {r}=cityRun(data,o.i,chunk,o.part,o.start+o.j)
    bus??=driveModel(21,{n:2,color:'초록'})

    const label=sign(bus,o.line,0,2.56,-4.43,1.86,.48,'#122c38','#ffde73')
    label.rotation.y=Math.PI
    ride={r,time:r.stops[o.j].time,end:+select.value,start:o.j,rate:5,label}
    began=last=performance.now();show('bus')
    const s=node('b','승차 중');bar.append(s)
    button('5배',ev=>{ride.rate=ride.rate===5?20:ride.rate===20?1:5;ev.currentTarget.textContent=ride.rate+'배'},bar)
    button('다음 정류장 하차',()=>{ride.end=Math.min(ride.end,ride.pose.i+1)},bar)
    move(began)
   }catch{btn.disabled=false;info('이 구간을 불러오지 못했어요.')}
  })
  add('다른 노선',buses)
 }
 function move(t){
  if(mode!=='bus')return
  const {r,end}=ride,dt=Math.max(0,t-last)/1000;last=t
  if(t-began>1600)ride.time=Math.min(r.stops[end].time,ride.time+Math.min(dt,(t-began-1600)/1000)*ride.rate)
  const a=ride.pose=sample(r,ride.time)
  const p=api.p()
  Object.assign(p,{x:a.x,z:a.z,yaw:a.h,rise:0})
  if(ride.time>=r.stops[end].time){
   const [x,z,h,name]=r.stops[end].curb
   api.jump({x,z,yaw:h});leave();api.note(name+' 하차');return
  }
  bar.firstChild.textContent=r.line+' · '+(a.station?'정차 '+r.stops[a.i].name:'다음 '+r.stops[a.i+1].name)
 }
 function draw(scene,camera,look,actor,t){
  const a=ride.pose
  if(bus.parent!==scene)scene.add(bus)
  bus.position.set(a.x,.2,a.z);bus.rotation.y=Math.PI-a.h
  const f=Math.max(0,Math.min(1,(t-began)/1500)),x=Math.sin(a.h),z=-Math.cos(a.h)
  actor(scene,a.x+x*2.8-z*(3.4-f*2.5),.22+.5*f,a.z+z*2.8+x*(3.4-f*2.5),a.h-Math.PI/2,f<.9)
  const side=f<1?10:3.9
  camera.set(a.x-x*(f<1?4:12)-side*z,f<1?4:5,a.z-z*(f<1?4:12)+side*x)
  look.set(a.x,1.65,a.z)
 }
 function railMenu(i){
  page('GTX-A · '+stations[i]+'역')
  info(i?'화성시 밖에서는 승강장과 열차를 이용할 수 있어요.':'동탄역 승강장으로 이동해서 탑승해요.')
  stations.forEach((name,j)=>{
   if(j!==i)add(name+'역까지 타기',()=>{
    if(!i)api.jump({x:-81,z:46})
    from=i;to=j;exit=station=false;began=performance.now()
    show('rail');bar.append(node('b','GTX-A · 승차 중'))
    button('다음 역 하차',()=>{const a=railTrip(from,to,(performance.now()-began)/1000);to=a.next},bar)
   })
  })
  if(!i)add('뒤로',menu)
 }
 function render(renderer,t){
  if(!mode||mode==='bus')return false
  if(mode!=='rail'){stage(renderer,mode,t);return true}
  const elapsed=Math.max(0,(t-began)/1000)
  const a=railTrip(from,to,elapsed)
  if(a.arrived&&!exit){
   exit=true;bar.replaceChildren(node('b',stations[to]+'역 · 하차 중'))
  }
  const end=elapsed-2-Math.abs(to-from)*6
  if(!exit)bar.firstChild.textContent=elapsed<2?'GTX-A · '+stations[from]+'역 승차':a.moving?'GTX-A · 다음은 '+stations[a.next]+'역':stations[a.index]+'역 정차'
  if(exit&&end>=2.2&&!station){
   station=true;bar.replaceChildren(node('b',stations[to]+'역 승강장'))
   if(!to)button('동탄역 밖으로',leave,bar)
   button('다시 타기',()=>railMenu(to),bar)
   if(to)button('동탄 바로 복귀',leave,bar)
  }
  stage(renderer,'rail',t,{...a,exit,elapsed:exit?end:elapsed})
  return true
 }
 return {init,choose,move,render,draw,get bus(){return mode==='bus'},get locked(){return !!mode||modal.open},get paused(){return modal.open}}
}
