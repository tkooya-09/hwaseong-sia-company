import {forecast,run,best} from './civic-model.js?v=desk2'
import {ticketDay,desks,stamp} from './civic-tickets.js'
import {groupByTown,packedTeams,readTeams} from './civic-towns.js'
export function startDesks({$,sum,fmt,stats,towns,gu,names,citizens,state}){
const labels=['등·초본','전입신고','복지 신청']
const params=new URLSearchParams(location.search)
const initial=params.get('area')
const residents=groupByTown(citizens)
const rosters=readTeams(params.get('staff'))
let visits=new Map(),selectedTickets=[],selectedTown='',selectedQuery=''
const plans=new Map()
let residentIndex=0
function refreshVisits(month,load){
 for(const t of towns){
  const team=rosters.get(t)||baseline
  const key=[month,load,...team].join('-')
  const old=plans.get(t)
  if(old?.key===key)continue
  if(old)for(const r of old.list)if(r.person)visits.delete(r.person)
  const volumes=forecast(stats[t],month,load)
  const list=ticketDay(volumes,team,residents.get(t))
  for(const r of list)if(r.person)visits.set(r.person,r)
  plans.set(t,{key,list,team:team.slice(),volumes,result:run(volumes,team)})
 }
 const all=[...plans.values()]
 const due=sum(all.map(v=>v.result.left)),visitsAll=sum(all.map(v=>v.result.total))
 $('citySummary').textContent='시 전체 '+fmt(visitsAll)+'건 방문 · '+fmt(due)+'건 미처리 · 직원 '+sum(all.flatMap(v=>v.team))+'명'
 $('citySummary').dataset.left=due
 $('citySummary').dataset.volume=visitsAll
 selectedTickets=plans.get(area.value).list
 if(selectedTown!==area.value){residentIndex=0;selectedTown=area.value}
 showVisitor()
}
function showVisitor(){
 const list=selectedTickets.filter(t=>t.person)
 const r=list[residentIndex%list.length]
 $('peekVisit').hidden=!r
 if(!r)return
 $('visitorCode').textContent='시민 '+r.person+' · '+r.code+' '+desks[r.desk]
 $('visitorTime').textContent='발급 '+stamp(r.issued)+' · '+(r.start===null?'마감까지 대기':'호출 '+stamp(r.start)+' · 완료 '+stamp(r.finish))
 $('enterVisit').href=selectedQuery+r.desk+'&ticket='+r.code+'#queue'
 $('locateVisit').onclick=()=>{
  $('time81').value=540+r.issued
  $('time81').dispatchEvent(new Event('input'))
  window.focusSite81?.()
  window.highlightVisitor?.(r.person)
  $('view81').scrollIntoView({block:'center'})
 }
}
$('otherVisit').onclick=()=>{residentIndex++;showVisitor()}

if(towns.includes(initial)&&/^[1-9]\d?,[1-9]\d?,[1-9]\d?$/.test(params.get('team'))){
 const saved=params.get('team').split(',').map(Number)
 if(sum(saved)<=12)rosters.set(initial,saved)
}
const baseline=[2,1,1]
const area=$('area'),demand=$('demand')
if(['1','1.5','2'].includes(params.get('load')))demand.value=params.get('load')
area.replaceChildren(...towns.map(t=>new Option(names[gu(t)]+' '+t,t)))
function update(action){
 const t=$('town').value
 if(!towns.includes(t))return
 area.value=t
 const month=Math.min(12,state().m+1),volume=forecast(stats[t],month,Number(demand.value))
 let team=rosters.get(t)||baseline.slice()
 const previous=run(volume,team)
 if(action==='auto'){
  const plan=best(volume,sum(team))
  if(run(volume,plan).score<previous.score)team=plan
 }else if(action==='reset')team=baseline.slice()
 else if(typeof action==='number'){
  const i=Math.abs(action)-1
  if(action>0&&sum(team)<12)team[i]++
  if(action<0&&team[i]>1)team[i]--
 }
 rosters.set(t,team)
 const result=run(volume,team),baseLine=run(volume,baseline)
 $('basis').textContent=month+'월 모의 하루 · '+t+' 가상 시민 '+fmt(citizens.filter(p=>p.t===t).length)+'명 / 전체 1만 명 · 실시간 정보 아님'
 $('team').textContent='배치 '+sum(team)+'명 / 최대 12명'
 $('counts').innerHTML=[['방문',result.total],['처리',result.done],['18시 미처리',result.left]].map(([key,v])=>'<div>'+key+'<b>'+v+'건</b></div>').join('')
 const link='./center.html?staff='+packedTeams(rosters)+'&area='+encodeURIComponent(t)+'&team='+team.join(',')+'&load='+demand.value+'&month='+month+'&desk='
 selectedQuery=link
 refreshVisits(month,Number(demand.value))
 $('playQueue').href=link+'2#queue'
 $('allocation').innerHTML=labels.map((label,i)=>'<div class="deskrow"><a href="'+link+i+'">'+label+' ↗<small>방문 '+volume[i]+' · 미처리 '+result.rows[i].left+'건</small></a><button data-step="-'+(i+1)+'" aria-label="'+label+' 한 명 줄이기" '+(team[i]===1?'disabled':'')+'>−</button><b>'+team[i]+'명</b><button data-step="'+(i+1)+'" aria-label="'+label+' 한 명 늘리기" '+(sum(team)>=12?'disabled':'')+'>＋</button></div>').join('')
 const peak=Math.max(1,...result.curve,...baseLine.curve)
 $('bars').innerHTML=result.curve.map((v,i)=>'<div>'+v+'<i style="height:'+Math.round(v*98/peak)+'px;background:'+(i===8?'#e8ab22':'#238876')+'"></i>'+(i+10)+'시</div>').join('')
 const diff=baseLine.left-result.left
 $('delta').textContent='기본 4명 대비 미처리 '+(diff===0?'동일':Math.abs(diff)+'건 '+(diff>0?'감소':'증가'))+' · '+(action==='auto'?(result.score<previous.score?'재배치 전후 18시 미처리 '+previous.left+' → '+result.left+'건':'현재 인원에서 이미 최적 배치입니다.'):Math.max(...result.curve)===0?'시간대별 잔여 대기 없음':'대기 최다 '+(10+result.curve.indexOf(Math.max(...result.curve)))+'시 '+Math.max(...result.curve)+'건')
}
area.onchange=()=>{$('focus81').value=area.value;$('focus81').onchange()}
demand.onchange=()=>update()
$('allocation').onclick=e=>{
 const btn=e.target.closest('button[data-step]')
 if(!btn)return
 update(Number(btn.dataset.step))
 const next=$('allocation').querySelector('[data-step="'+btn.dataset.step+'"]')
 if(next&&!next.disabled)next.focus({preventScroll:true})
}
$('recommend').onclick=()=>update('auto')
$('restore').onclick=()=>update('reset')
$('clearTeams').onclick=()=>{rosters.clear();update('reset')}
window.refreshDesk=()=>update()
window.townVisits=visits
window.resetRosters=()=>{rosters.clear();demand.value='1';residentIndex=0}

if(initial&&towns.includes(initial)){area.value=initial;area.onchange()}
else update()
}
