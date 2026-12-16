import {world,agenda,stamp} from './community78.js?v=life82'
const $=id=>document.getElementById(id),params=new URLSearchParams(location.search)
let id=Number.parseInt(params.get('id'),10),year=0,weekend=false,t=750,data,roster,day,show,selected,playing,previous
if(!Number.isInteger(id)||id<0||id>=10000)id=2
const add=(container,label,fn)=>{
 const button=document.createElement('button')
 button.textContent=label;button.onclick=fn;$(container).append(button)
 return button
}
function press(b,v){b.setAttribute('aria-pressed',String(v))}
function pause(){clearInterval(playing);playing=null;$('play').textContent='재생'}
function clock(){
 const e=day.findLast(item=>item.m<=t)
 $('time').value=t
 $('now').textContent=stamp(t)+'　'+e.label
 if(e===previous)return
 previous=e
 const people=[selected,...e.who.map(n=>data.byId.get(n))]
 $('place').textContent=e.place+(e.who.length?' · '+people.length+'명':'')
 const conversation=e.kind==='park'?'같이 한 바퀴 걸을까요?':e.kind==='work'?'오늘 오전은 어땠어요?':'오늘은 어떤 일이 있었어?'
 $('speech').textContent=e.who.length?people[0].name+'　“'+conversation+'”　'+people[1].name+'　“'+(e.kind==='park'?'좋아요, 같이 가요!':e.kind==='work'?'오후에도 같이 힘내요!':'오늘은 '+people[1].hobby+' 얘기를 해 볼까요?')+'”':e.label==='취미 시간'?selected.hobby+' 즐기기':e.label+' · '+stamp(e.m)+' 시작'
 for(const [i,b] of [...$('list').children].entries())press(b,day[i]===e)
 show?.(people,e)
}
function select(n){
 pause();id=n;selected=data.byId.get(id)
 const p=selected
 $('area').value=p.group
 $('person').replaceChildren(...data.towns.get(p.group).map(q=>new Option((q.id+1)+' '+q.name+' · '+q.age+'세',q.id)))
 $('person').value=id
 $('identity').textContent=p.name+' · '+p.age+'세 · '+p.role
 $('home').textContent=p.home+' '+p.housing+' · '+p.family.length+'인 가구 / 취미 '+p.hobby
 $('contacts').replaceChildren()
 for(const k of [...p.family,...p.links,...p.peers]){
  if(k===id)continue
  const q=data.byId.get(k)
  const role=p.spouse===k?'배우자':p.parents.includes(k)?'부모':q.parents.includes(id)?'자녀':p.family.includes(k)?(q.relation==='자녀'&&p.age<19?'가족':q.relation):p.links.includes(k)?'이웃':p.job?'동료':p.age<19?'친구':'모임'
  add('contacts',role+' · '+q.name+' '+q.age+'세',()=>select(k))
 }
 $('changes').textContent=(year?'+'+year+'년 · ':'현재 · ')+p.stage+' · '+p.work+' '+p.site+'\n'+p.events.map(([a,b])=>'+'+a+'년  '+b).join('\n')
 $('changes').style.whiteSpace='pre-line'
 $('years82').replaceChildren()
 for(const y of new Set([0,...p.events.map(e=>e[0])])){
  if(p.parents.length&&y<p.events[0][0])continue
  press(add('years82',y?'+'+y+'년':'현재',()=>rebuild(y)),year===y)
 }
 $('drive').hidden=id>=10000
 $('drive').style.display=id>=10000?'none':'block'
 $('drive').href='./dongtan.html?travel=1&models=on&neighbor='+id+'&v=life78'
 day=agenda(p,weekend)
 $('list').replaceChildren()
 for(const event of day){
  const button=add('list',event.label,()=>{pause();t=event.m;clock();$('scene').scrollIntoView({block:'center'})})
  const time=document.createElement('time');time.textContent=stamp(event.m);button.prepend(time)
 }
 press($('weekday'),!weekend);press($('weekend'),weekend)
 clock()
}
function rebuild(y,n=id){
 pause()
 const old=selected
 year=y;$('year').value=y
 data=world(roster,year)
 $('stats').textContent=data.people.length.toLocaleString('ko-KR')+'명 · '+data.households.toLocaleString('ko-KR')+'세대 · '+data.towns.size+'개 생활권'+(year?' / 가상 결혼 '+data.marriages+'건 · 출생 '+data.births+'명 · 취업 '+data.hires+'명 · 이직 '+data.switches+'명 · 은퇴 '+data.retirements+'명 · 이사 '+data.moves+'가구':'')
 if(n==='couple')n=data.people.find(p=>p.spouse!=null&&p.family.length===3).id
 if(n==='graduate')n=data.people.find(p=>p.events.some(e=>e[1].includes('취업'))).id
 if(n==='switch82')n=data.people.find(p=>p.switched&&p.job)?.id??2
 if(n==='move82')n=data.people.find(p=>p.moved&&p.family.length>1)?.id??2
 if(n==='retire')n=data.people.find(p=>p.events.some(e=>e[1].startsWith('은퇴'))).id
 select(data.byId.has(n)?n:old?.parents[0]??2)
}
async function init(){
 const {simulation}=await import('./citizens-10000.js?v=town80')
 roster=simulation().roster
 try{show=(await import('./scene78.js')).theater(document.querySelector('canvas'))}
 catch(error){console.warn(error);$('scene').classList.add('fallback82');$('scene').append('3D를 사용할 수 없어 일정과 생활 장소를 표시합니다.')}
 for(let i=0;i<=20;i++)$('year').add(new Option(i?i+'년 후':'현재',i))
 for(const [key,place] of new Map(roster.map(p=>[p.group,p.home])))$('area').add(new Option(place,key))
 $('time').oninput=e=>{pause();t=+e.target.value;clock()}
 $('area').onchange=e=>select(data.towns.get(+e.target.value)[0].id)
 $('person').onchange=e=>select(+e.target.value)
 $('year').onchange=e=>rebuild(+e.target.value)
 $('other').onclick=()=>{const list=data.towns.get(selected.group);select(list[(list.indexOf(selected)+1)%list.length].id)}
 $('weekday').onclick=()=>{weekend=false;t=750;select(id)}
 $('weekend').onclick=()=>{weekend=true;t=600;select(id)}
 $('play').onclick=()=>{
  if(playing)return pause()
  $('play').textContent='정지'
  playing=setInterval(()=>{t=(t+1)%1440;clock()},95)
 }
 for(const key of ['couple','graduate','retire','switch82','move82'])$(key).onclick=()=>{
  weekend=key==='couple';t=weekend?840:600;rebuild(key==='move82'?15:10,key);$('scene').scrollIntoView({block:'center'})
 }
 rebuild(Math.min(20,Math.max(0,parseInt(params.get('year'),10)||0)))
 $('load').hidden=true;document.querySelector('main').hidden=false
}
init().catch(error=>{console.error(error);$('load').textContent='시민 일정을 불러오지 못했습니다. 새로고침해 주세요.'})
