import {forecast} from './civic-model.js?v=desk2'
import {population,groupByTown,stats,towns,districtNames,districtIndex,parseVisit,packedTeams,readTeams} from './civic-towns.js'
import {ticketDay,snapshot,followTicket,desks,stamp,stateOf,close} from './civic-tickets.js'
const $=id=>document.getElementById(id)
const options=new URLSearchParams(location.search)
const display={before:'발급 전',wait:'대기 중',active:'상담 중',done:'처리 완료',carry:'마감 · 미처리'}
export function startQueue({guide,renderPeople,hidePeople}){
 const box=$('queue'),place=$('queuePlace'),toggle=$('queuePlay'),slider=$('queueSlider')
 const config=parseVisit(options)
 const roster=readTeams(options.get('staff'))
 roster.set(config.town,config.team)
 let people,tickets=[],desk=2,selected,time=0,playing=false,last=0,frame=0,painted=-1
 const counters=desks.map((name,i)=>{
  const button=document.createElement('button')
  button.innerHTML=name+'<strong>—</strong><span></span><span></span>'
  button.onclick=()=>{desk=i;selectTicket();paint(true)}
  $('qCounters').append(button)
  return button
 })
 place.replaceChildren(...towns.map(t=>new Option(districtNames[districtIndex(t)]+' '+t,t)))
 place.value=config.town
 function selectTicket(){
  selected=followTicket(tickets,desk,time)
 }
 function data(){
  if(!people)people=groupByTown(population())
  const {town,team,month,load}=config
  tickets=ticketDay(forecast(stats[town],month,load),team,people.get(town))
  $('queueConfig').textContent=month+'월 모의 하루 · 방문량 '+load+'배 · '+team.reduce((a,b)=>a+b)+'명 근무'
  $('qSim').href='./city.html?'+new URLSearchParams({area:town,load,team:team.join(','),staff:packedTeams(roster)})+'#civic'
  $('sim').href=$('qSim').getAttribute('href')
  $('officeName').textContent=town+' 가상 민원실'
  selectTicket()
 }
 function paint(force=false){
  const minute=Math.floor(time)
  if(!force&&painted===minute)return
  painted=minute
  const g=snapshot(tickets,time)
  const amounts=[g.done.length,g.active.length,g.wait.length+g.carry.length,g.before.length]
  $('queueClock').textContent=stamp(time)
  slider.value=minute;slider.setAttribute('aria-valuetext',stamp(time))
  $('qSummary').textContent='처리 '+amounts[0]+' · 상담 '+amounts[1]+' · '+(time<close?'대기 ':'미처리 ')+amounts[2]+' · 방문 전 '+amounts[3]+'건'
  ;[...$('queueProgress').children].forEach((bar,i)=>{bar.style.flex=String(amounts[i])+' 0 0';bar.hidden=!amounts[i];bar.style.display=amounts[i]?'block':'none'})
  for(let i=0;i<3;i++){
   const active=g.active.filter(t=>t.desk===i)
   const wait=(time>=close?g.carry:g.wait).filter(t=>t.desk===i)
   const button=counters[i]
   button.setAttribute('aria-pressed',String(desk===i))
   button.children[0].textContent=active[0]?.code||(time>=close?'마감':'—')
   button.children[1].textContent='상담 '+active.length+' / '+config.team[i]+'명'
   button.children[2].textContent=(time>=close?'미처리 ':'대기 ')+wait.length+'건'
  }
  const t=selected
  $('passCode').textContent=t?.code||'—'
  $('passOwner').textContent=t?(t.person?'시민 '+t.person:'추가 방문자'):'방문 없음'
  $('passStatus').textContent=t?desks[desk]+' · '+display[stateOf(t,time)]:desks[desk]+' · 방문 없음'
  $('passTimeline').textContent=t?'발급 '+stamp(t.issued)+' · '+(t.start===null?'당일 호출 없음':'호출 '+stamp(t.start)+' · 완료 '+stamp(t.finish)+' · 대기 '+(t.start-t.issued)+'분'):'다른 창구를 선택해 주세요.'
  $('toCall').disabled=t?.start==null
  $('nextPass').disabled=!t
  renderPeople(g,time,t)
 }
 function stop(){
  cancelAnimationFrame(frame);playing=false
  toggle.textContent=time>=close?'다시 보기':'재생'
  toggle.setAttribute('aria-pressed','false')
 }
 function loop(now){
  if(!playing)return
  time=Math.min(close,time+Math.min(350,now-last)*Number($('queueRate').value)/1000)
  last=now;paint()
  if(time>=close)stop()
  else frame=requestAnimationFrame(loop)
 }
 function jump(m){
  time=Math.max(0,Math.min(close,m))
  stop();paint(true)
 }
 toggle.onclick=()=>{
  if(playing){stop();return}
  if(!canvas.hidden&&canvas.getBoundingClientRect().top<0)box.scrollIntoView({block:'start'})
  if(time>=close){time=0;selectTicket();paint(true)}
  playing=true;toggle.textContent='정지';toggle.setAttribute('aria-pressed','true')
  last=performance.now();frame=requestAnimationFrame(loop)
 }
 $('nextPass').onclick=()=>{
  const all=tickets.filter(t=>t.desk===desk)
  selected=all[(all.indexOf(selected)+1)%all.length]
  if(selected){jump(selected.issued);if(!canvas.hidden&&canvas.getBoundingClientRect().bottom<80)box.scrollIntoView({block:'start'})}
 }
 $('toCall').onclick=()=>{if(selected?.start!=null)jump(selected.start)}
 $('queueEnd').onclick=()=>jump(close)
 slider.oninput=()=>jump(Number(slider.value))
 place.onchange=()=>{
  config.town=place.value
  config.team=roster.get(config.town)||[2,1,1]
  data();jump(time)
 }
 $('toGuide').onclick=e=>{
  e.preventDefault();stop();guide(desk)
  $('detail').scrollIntoView({block:'nearest'})
 }
 const canvas=document.querySelector('.room canvas'),anchor=document.querySelector('.room nav')
 const moveScene=()=>{
  if(box.open){
   if(canvas.parentElement!==box.querySelector('.qstage'))box.querySelector('.qstage').prepend(canvas)
  }else if(canvas.parentElement!==anchor.parentElement)anchor.before(canvas)
 }
 box.ontoggle=()=>{
  moveScene()
  if(!box.open){stop();hidePeople();return}
  if(!tickets.length)data()
  paint(true)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 window.addEventListener('pagehide',stop)
 if(/^[012]$/.test(options.get('desk')))desk=Number(options.get('desk'))
 $('seeScene').onclick=()=>box.scrollIntoView({block:'start'})
 if(location.hash==='#queue'||options.get('queue')==='1'){
  box.open=true;moveScene();data()
  const requested=tickets.find(t=>t.code===options.get('ticket'))
  if(requested){desk=requested.desk;selected=requested;time=selected.issued}
  paint(true)
 }
 return {
  refresh(){if(box.open&&tickets.length)paint(true)},
  choose(i){if(i<0){box.open=false;return}desk=i;if(box.open&&tickets.length){selectTicket();paint(true)}}
 }
}