import {calculate} from './outreach.js'
import {districtNames as names,towns,districtIndex as district,packedTeams} from './civic-towns.js'
import {key,plans} from './city-engine.js'
import {projection,dispatch,reportCsv} from './mayor-model.js'
import {desks} from './civic-tickets.js'
const $=s=>document.getElementById(s),fmt=x=>Math.round(x).toLocaleString('ko-KR')
const total=(a,key)=>a.reduce((n,x)=>n+x[key],0)
const val=id=>Number($(id).value)
const box=(k,v,n)=>'<div><span>'+k+'</span><b>'+v+'</b><small>'+n+'</small></div>'
const row=(label,value)=>'<div class="row"><span>'+label+'</span><b>'+value+'</b></div>'
let city,plan,shown=[],spot,draw,requested=new URLSearchParams(location.search).get('area')
const tabs=[...document.querySelectorAll('[data-page]')]
function page(){
 const id=tabs.some(b=>b.dataset.page===location.hash.slice(1))?location.hash.slice(1):'service'
 tabs.forEach(b=>{
  const on=b.dataset.page===id
  b.setAttribute('aria-pressed',String(on));$(b.dataset.page).hidden=!on
 })
}
tabs.forEach(b=>b.onclick=()=>{history.replaceState(null,'','#'+b.dataset.page);page()})
window.addEventListener('hashchange',page)
function loadSaved(){
 let saved,note='기본 도시'
 try{
  const raw=localStorage.getItem(key)
  if(raw){saved=JSON.parse(raw);note='브라우저에 저장된 도시'}
 }catch{note='저장 정보 읽기 실패 · 기본 도시'}
 city=projection(saved)
 $('source').textContent=note+' · '+(city.state.m?city.state.m+'월 결산':'1월 시작')+' · 민원 수요는 '+city.month+'월의 가상 하루입니다.'
 refresh();life();policy()
}
function refresh(){
 const load=val('load'),group=val('group'),extra=val('extra')
 plan=dispatch(city.month,load,extra,group)
 const same=extra?dispatch(city.month,load,0,group).left:plan.left
 $('nExtra').textContent=extra+'명'
 $('indicators').innerHTML=box('모의 방문',fmt(plan.total)+'건',plan.rows.length+'개 읍면동 합계')+
  box('기본 미처리',fmt(plan.before)+'건','민원실마다 4명')+
  box('내부 재배치 후',fmt(same)+'건','추가 지원 없이')+
  box('최종 미처리',fmt(plan.left)+'건',plan.used+'명 지원 · 총 '+fmt(plan.improved)+'건 감소')
 $('spotSelect').replaceChildren(...plan.rows.map(r=>new Option(names[r.gu]+' '+r.town,r.town)))
 if(requested&&plan.rows.some(r=>r.town===requested))spot=requested
 requested=null
 if(!plan.rows.some(r=>r.town===spot))spot=plan.rows.reduce((a,b)=>b.before.left>a.before.left?b:a).town
 const recipients=plan.rows.filter(r=>r.n).map(r=>r.town+' '+r.n+'명')
 $('support').textContent=recipients.length?'추가 지원 '+recipients.join(' · ')+(extra>plan.used?' · 남은 인원 '+(extra-plan.used)+'명':''):extra?'추가 지원으로 줄어드는 대기가 없습니다.':'지원 가능 인원을 늘려 배치 효과를 비교하세요.'
 renderSpot(spot);ranking()
}
function renderSpot(t){
 spot=t
 const r=plan.rows.find(r=>r.town===t)
 $('spotSelect').value=t
 $('spotInfo').innerHTML='<h2>'+r.before.left+'건 → '+r.after.left+'건</h2><small>18시 미처리 · '+r.before.total+'건 방문 · '+r.n+'명 추가</small>'+
  desks.map((name,i)=>row(name+' '+r.team[i]+'명',r.volume[i]+'건 중 '+r.after.rows[i].left+'건 남음')).join('')+
  '<p>'+(r.after.left?desks[r.desk]+' 창구에 미처리 '+r.after.rows[r.desk].left+'건이 남습니다.':'추천 배치에서 모든 방문 건을 처리합니다.')+'</p>'
 const staff=packedTeams(new Map(plan.rows.map(item=>[item.town,item.team])))
 const params=new URLSearchParams({area:t,team:r.team.join(','),month:city.month,load:val('load'),staff})
 $('tryPlan').href='./city.html?'+params+'#civic'
 $('tryPlan').textContent=(names[val('group')]||'시 전체')+' 추천 배치로 실험하기 →'
 $('config').href='./city.html?'+params+'#civic'
 $('enter').href='./center.html?'+params+'&desk='+r.desk+'#queue'
 draw?.(plan.rows,t,$('display').value,renderSpot)
 document.querySelectorAll('#ranking tr').forEach(tr=>tr.classList.toggle('selected',tr.dataset.area===t))
}
function ranking(){
 const order={initial:(a,b)=>b.before.left-a.before.left,remaining:(a,b)=>b.after.left-a.after.left,improve:(a,b)=>b.delta-a.delta,name:(a,b)=>a.town.localeCompare(b.town,'ko')}
 shown=plan.rows.filter(r=>!$('only').checked||r.n>0).sort(order[$('sort').value])
 $('ranking').innerHTML=shown.map(r=>'<tr data-area="'+r.town+'" class="'+(r.town===spot?'selected':'')+'"><td><button>'+r.town+'</button></td><td>'+r.before.total+'</td><td>'+r.before.left+'</td><td>'+r.after.left+'</td><td>'+r.n+'명</td></tr>').join('')||'<tr><td colspan="5">지원 배정 지역이 없습니다. 필터를 해제하세요.</td></tr>'
 $('csv').disabled=!shown.length
}
$('ranking').onclick=e=>{
 const tr=e.target.closest('tr[data-area]')
 if(tr){renderSpot(tr.dataset.area);$('spotSelect').focus({preventScroll:true});$('spotSelect').scrollIntoView({block:'center'})}
}
$('spotSelect').onchange=()=>renderSpot($('spotSelect').value)
$('display').onchange=()=>renderSpot(spot)
$('group').onchange=()=>{spot=null;refresh()}
$('load').onchange=refresh
$('extra').oninput=()=>{$('display').value='after';refresh()}
$('resetDesk').onclick=()=>{
 $('group').value='-1';$('load').value='1';$('extra').value=0;$('display').value='before';$('only').checked=false;$('sort').value='initial';spot=null;refresh()
}
$('sort').onchange=$('only').onchange=ranking
$('csv').onclick=()=>{
 const url=URL.createObjectURL(new Blob([reportCsv(shown,city.month,val('load'))],{type:'text/csv;charset=utf-8'}))
 const a=document.createElement('a');a.download='단무지_모의민원_'+city.month+'월_'+(names[val('group')]||'시전체')+'.csv'
 a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),10000)
}
function life(){
 const rows=city.current,field=$('measure').value
 const unit={traffic:'%',score:'점',sales:'만 원',deficit:'%',workers:'명'}[field]
 const values=rows.map(r=>field==='deficit'?100*r.deficit/r.households:r[field])
 const max=['traffic','score','deficit'].includes(field)?100:Math.max(1,...values)
 $('cityTotals').innerHTML=box('가상 시민',fmt(total(rows,'pop'))+'명','4개 구 합계')+box('가구',fmt(total(rows,'households'))+'가구','모의 가족 구성')+
  box('적자 가구',fmt(total(rows,'deficit'))+'가구','월 지출이 소득 초과')+box('가용 예산',fmt(city.state.cash)+'만 원','예약 사업비 차감 후')
 $('districtBars').innerHTML=values.map((v,i)=>'<div class="metricLine"><b>'+names[i]+'</b><div><i class="'+(['deficit','traffic'].includes(field)?'high':'')+'" style="width:'+100*v/max+'%"></i></div><strong>'+fmt(v)+unit+'</strong></div>').join('')
 $('measureNote').textContent=(city.state.m?city.state.m+'월 결산':'1월 전망')+' 기준 · '+(['traffic','deficit'].includes(field)?'값이 작을수록 양호합니다.':field==='score'?'게임의 목표 만족도는 구마다 73점입니다.':'가상 시민의 근무지와 소비 활동을 집계했습니다.')
 $('districtCards').innerHTML=rows.map((r,i)=>'<article><h3>'+names[i]+'</h3>'+row('가상 거주자',fmt(r.pop)+'명')+row('교통 혼잡',r.traffic+'%')+row('만족도',r.score+'점')+row('월 매출',fmt(r.sales)+'만 원')+row('적자 가구',fmt(r.deficit)+' / '+fmt(r.households))+'<a href="#policy" data-gu="'+i+'">이 구의 정책 실험 →</a></article>').join('')
}
$('measure').onchange=life
$('districtCards').onclick=e=>{
 const a=e.target.closest('[data-gu]')
 if(!a)return
 e.preventDefault();$('policyGu').value=a.dataset.gu;policy()
 tabs[2].click();tabs[2].focus();tabs[2].scrollIntoView({block:'center'})
}
function policy(){
 const d=val('policyGu'),j=val('project'),test=city.test(d,j)
 const town=towns.find(t=>district(t)===d)
 $('manage').href='./city.html?area='+encodeURIComponent(town)+'&focusPlan='+j+'#projects'
 if(test.reason){$('scenario').innerHTML='<p class="lead">'+test.reason+' · 다른 지역이나 사업을 선택하거나 도시경영에서 예약을 확인하세요.</p>';return}
 const a=city.base.rows[d],b=test.rows[d]
 const compare=(label,x,y,unit)=>row(label,fmt(x)+' → '+fmt(y)+unit+'<small>'+(x===y?'변화 없음':(y>x?'+':'−')+fmt(Math.abs(y-x))+unit)+'</small>')
 $('scenario').innerHTML='<p class="lead">'+city.month+'월 '+names[d]+' · '+plans[j][0]+' 사업비 '+fmt(plans[j][1])+'만 원</p>'+
 compare('만족도',a.score,b.score,'점')+compare('교통 혼잡도(%)',a.traffic,b.traffic,'')+compare('상권 매출',a.sales,b.sales,'만 원')+compare('적자 가구',a.deficit,b.deficit,'가구')+compare('공원 방문자',a.visits,b.visits,'명')+compare('결산 후 잔액',city.base.cash,test.cash,'만 원')+
 (test.cash<0?'<p>결산 후 잔액이 음수로 예상됩니다.</p>':'')
}
names.forEach((n,i)=>$('policyGu').add(new Option(n,i)))
plans.forEach(([n],i)=>$('project').add(new Option(n,i)))
$('policyGu').onchange=$('project').onchange=policy
$('loadSaved').onclick=loadSaved
window.addEventListener('pageshow',e=>{if(e.persisted)loadSaved()})
const areaChoice=$('scope')
areaChoice.add(new Option('화성시 전체','all'))
names.forEach((name,i)=>areaChoice.add(new Option(name,String(i))))
towns.forEach(t=>areaChoice.add(new Option(names[district(t)]+' · '+t,t)))
function outreach(){
 const code=areaChoice.value
 const r=val('interest'),n=val('units')
 const {count,older,wanted,met}=calculate(code,r,n)
 const field=(k,v)=>'<div>'+k+'<b>'+v+'</b></div>'
 $('observed').innerHTML=field('내국인',fmt(count)+'명')+field('65세 이상',fmt(older)+'명')+field('65세 이상 비율',(100*older/count).toFixed(1)+'%')

 $('rateOut').textContent=r+'%';$('unitOut').textContent=n+'팀'
 $('projected').innerHTML=field('예상 희망자',fmt(wanted)+'명')+field('상담 가능',fmt(met)+'명')+field('대기 인원 변화',fmt(Math.max(0,wanted-160))+' → '+fmt(wanted-met)+'명')
 const pct=wanted?100*met/wanted:100
 $('cover').style.width=pct+'%'
 $('explain').textContent='예상 상담률 '+pct.toFixed(1)+'% · '+(wanted>met?'남은 수요를 모두 상담하려면 '+Math.ceil((wanted-met)/160)+'팀이 더 필요합니다.':'가정한 수요를 모두 상담할 수 있습니다.')+' 도시 예산에 반영되지 않는 모의 계산입니다.'
}
for(const id of ['scope','interest','units'])$(id).oninput=outreach
$('outreachBtn').onclick=()=>{
 const a=areaChoice.value
 const link=document.createElement('a')
 link.href='./center.html?desk=2&talk=1&'+new URLSearchParams({scope:a,rate:val('interest'),units:val('units')})+(towns.includes(a)?'&area='+encodeURIComponent(a):'')
 document.body.append(link);link.click();link.remove()
}
outreach()

page();loadSaved()
import('./mayor-map.js').then(m=>{draw=m.drawMap;renderSpot(spot)}).catch(()=>{$('geo').textContent='지도를 불러오지 못했습니다. 아래 표에서 지역을 선택해 주세요.'})