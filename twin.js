import {regions,sectors} from './sectors.js'
import {fmt,parsePlan,encoded,outlook,intent,topic,questionRegion,singleArea,planWarning} from './forecast.js'
const $=id=>document.getElementById(id)
const initial=parsePlan(location.search),labels=['지역','사업','희망률','추가 편성']
regions.forEach(([k,name])=>$('region').add(new Option(name,k)))
sectors.forEach(([s,t],i)=>$('kind').add(new Option(t,i)))
let staff=false,a,proposal
const root=location.protocol==='file:'?'https://tkooya-09.github.io/hwaseong-sia-company/':new URL('./',location.href).href
function link(){return root+'twin.html?'+encoded(a)}
function propose(){
 const v=$('limit').valueAsNumber
 const ok=$('limit').validity.valid&&Number.isInteger(v)
 $('apply').disabled=!ok
 proposal=ok?Math.min(200,Math.floor(v/a.cost),Math.max(0,Math.ceil(a.need/a.cap)-1)):0
 const remaining=Math.max(0,a.need-(proposal+1)*a.cap)
 $('recommend').textContent=ok?'추가 '+proposal+a.unit+' · 월 '+fmt(proposal*a.cost)+'만 원 · 미충족 '+fmt(remaining)+'명'+(a.expense>v?' / 현재 안은 한도 초과':''):'0~999,999 사이 정수를 입력하세요.'
}
function graph(){
 $('graph').replaceChildren()
 $('validation').hidden=a.kind===3
 if(a.values.length){
  const seq=[...a.values,a.estimate],min=Math.min(...seq),span=Math.max(...seq)-min||1
  const pts=seq.map((v,i)=>[35+74*i,101-(v-min)*69/span])
  $('graph').innerHTML='<svg viewBox="0 0 516 147" aria-hidden="true"><polyline fill="none" stroke="#19725e" stroke-width="3" points="'+pts.slice(0,6).join(' ')+'"/><polyline fill="none" stroke="#ad7604" stroke-width="3" stroke-dasharray="5 3" points="'+pts.slice(5).join(' ')+'"/>'+pts.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="'+(i===6?'#ad7604':'#19725e')+'"/><text text-anchor="middle" x="'+x+'" y="'+(y-11)+'" font-size="14">'+fmt(seq[i])+'</text><text text-anchor="middle" x="'+x+'" y="133" font-size="14">'+(i+6)+'월'+(i===6?' 추정':'')+'</text>').join('')+'</svg>'
  const desc=document.createElement('small')
  desc.textContent='관측값(명) · '+a.values.map((v,i)=>(i+6)+'월 '+fmt(v)).join(' / ')+' · 12월 추정 '+fmt(a.estimate)
  $('graph').append(desc)
 }
 $('facts').textContent=a.group+' · '+a.method+' · '+a.basis+'. '+a.options[5]
 const refs=['20260701110646842','20260803093917920','20260901102145018','20261002205244102','20261103132340529','20261202114732850']
 $('sources').innerHTML='화성시 원문 '+(a.kind===3?['20260220101224906']:refs).map((id,i)=>'<a rel="noopener noreferrer" target="_blank" href="https://www.hscity.go.kr/www/user/bbs/BD_selectBbs.do?q_bbsCode='+(a.kind===3?'1023':'1019')+'&amp;q_bbscttSn='+id+'">'+(a.kind===3?'사업체 조사':(6+i)+'월')+' ↗</a>').join('')
}
function update(){
 a=outlook(Object.fromEntries(Object.keys(initial).map(k=>[k,$(k).value])))
 $('manual').hidden=true;$('status').textContent='';$('answer').textContent=''
 $('lead').textContent=a.options[0]
 $('rVal').textContent=a.rate+'%';$('uVal').textContent=a.units+a.unit
 $('assume').textContent=a.options[3]+' 기본 1'+a.unit+'에서 시작합니다.'
 $('heading').textContent=a.area+' · '+a.title
 $('numbers').innerHTML=['예상 수요','지원 가능','미충족'].map((n,i)=>'<div><small>'+n+'</small><b>'+fmt([a.need,a.after,a.left][i])+'명</b></div>').join('')
 $('coverage').style.width=(a.need?100*a.after/a.need:0)+'%'
 $('change').textContent='기본안보다 '+fmt(a.after-a.before)+'명을 더 지원합니다. 월 추가 비용은 '+fmt(a.expense)+'만 원입니다.'
 $('consult').href=root+'center.html?desk=2&talk=1&plan=1&'+encoded(a)
 graph();propose()
}
for(const k of Object.keys(initial)){ $(k).value=initial[k];$(k).oninput=update }
function role(on){
 staff=on;$('office').hidden=!on;$('why').open=on
 $('resident').setAttribute('aria-pressed',String(!on));$('staff').setAttribute('aria-pressed',String(on))
}
$('resident').onclick=()=>role(false);$('staff').onclick=()=>role(true)
$('limit').oninput=propose;$('apply').onclick=()=>{$('units').value=proposal;update()}
$('copy').onclick=async()=>{
 const url=link()
 try{await navigator.clipboard.writeText(url);$('status').textContent='시민 설명 링크를 복사했습니다.'}
 catch{$('manual').hidden=false;$('manual').value=url;$('manual').select();$('status').textContent='링크를 길게 눌러 복사하세요.'}
}
$('csv').onclick=()=>{
 const lines=[['모의 기준','지역','사업','희망률(%)','추가 편성','산출 방식','관측 시점','관측 인원','12월 전망 인원','가정 수요','지원 가능','미충족','월 추가 비용(만원)','전월 유지 오차(명)','추세 오차(명)'],['2026-12',a.area,a.title,a.rate,a.units,a.method,a.kind===3?'2024':'2026-11',a.values.at(-1)??a.estimate,a.kind===3?'해당 없음':a.estimate,a.need,a.after,a.left,a.expense,...(a.mae.length?a.mae.map(x=>x.toFixed(1)):['해당 없음','해당 없음'])]]
 const b=document.createElement('a');b.href=URL.createObjectURL(new Blob(['\uFEFF'+lines.map(row=>row.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));b.download='화성_정책검토_모의실험.csv';b.click();setTimeout(()=>URL.revokeObjectURL(b.href),2500)
}
;['수요 요약','예산은?','얼마나 더 필요해요?','계산 방식','자료 출처','예측 오차'].forEach((x,i)=>{
 const b=document.createElement('button');b.textContent=x;b.onclick=()=>{$('answer').textContent=a.options[i]};$('questions').append(b)
})
$('lookup').onsubmit=e=>{
 e.preventDefault()
 const q=$('query').value.replace(/\s/g,'')
 $('query').value=''
 const index=intent(q),region=questionRegion(q,a.region),kind=topic(q)
 if(index===6){$('answer').textContent=a.options[6];return}
 const warning=planWarning(q)
 if(warning){$('answer').textContent=warning;return}
 if(region===null){$('answer').textContent=singleArea;return}
 if(region!==a.region||kind>=0&&kind!==a.kind){
  $('answer').textContent='현재 조건은 '+a.area+' · '+a.title+'입니다. 실험 조건에서 원하는 지역과 사업을 먼저 선택해 주세요.'
  return
 }
 $('answer').textContent=a.options[index]||'수요, 비용, 계산 방식이나 자료 출처에 관해 질문해 주세요.'
}
update();role(new URLSearchParams(location.search).get('view')==='staff')
