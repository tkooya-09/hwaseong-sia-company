import {towns,districtNames,districtIndex} from './civic-towns.js'
import {generative} from './civic-chat.js'
const $=id=>document.getElementById(id), key='sia.permit.1'
const fields=['town','place','kind','a','b']
const ai=generative($('qa'))
for(const town of towns)$('town').add(new Option(districtNames[districtIndex(town)]+' · '+town,town))
function configure(){
 const i=$('kind').selectedIndex
 const pairs=i<3?['영업 상황|아직 모름|신규|기존 가게 인수|영업 내용 변경','음용·조리·세척용 물|미확인|수돗물만|지하수 등 사용']:
 i===3?['설치 장소|미확인|건물 지붕|농지|산지|그 밖의 토지','발전 목적|미정|전기 판매|자가 소비']:
 i===7?['상담 분야|기타|생활 불편|복지|교통|환경','진행 단계|처음 문의|보완 요청을 받음']:
 ['현재 상태|미확인|빈 땅|기존 건물|농지·산지','계획 단계|계약 전|설계 중|공사 중']
 pairs.forEach((s,j)=>{
  const [label,...values]=s.split('|'),id=j?'b':'a'
  $('l'+id).firstElementChild.textContent=label
  $(id).replaceChildren(...values.map(v=>new Option(v,v)))
 })
}
configure()
$('kind').onchange=configure
function clear(){try{sessionStorage.removeItem(key);sessionStorage.removeItem('sia.permit.stop')}catch{}}
$('reset').onclick=()=>{clear();$('case').reset();configure();$('result').hidden=true;$('notice').textContent='입력 내용을 지웠습니다.';$('q').value='';scrollTo(0,0)}
$('case').oninput=()=>{clear();$('result').hidden=true;$('notice').textContent=''}
$('print').onclick=()=>window.print()
$('close').onclick=()=>$('qa').close()
$('chat').onclick=()=>$('qa').showModal()
function report(){
 const [town,place,kind,a,b]=fields.map(id=>$(id).value.trim())
 const i=$('kind').selectedIndex, district=districtNames[districtIndex(town)]
 const area=district+' '+town+(place?' · '+place:'')
 const hygiene='https://hygiene-onestop.vercel.app/'
 const links=[],law=(name,num)=>links.push([name+' 제'+num+'조','https://www.law.go.kr/법령/'+name.replaceAll(' ','')+'/제'+num+'조'])
 let first,site,condition,docs,ask
 if(i<3){
  first=['식사와 주류 제공 방식','음료 외에 식사나 주류를 제공할지','빵을 직접 만들어 판매하는지, 다른 매장에도 납품하는지'][i]+'를 정리해 실제 영업 종류부터 확인하세요.'
  site='건축물대장상 용도와 실제 영업 공간, 조리장·급배수 시설을 대조하고 같은 주소의 기존 영업신고 상태를 확인하세요.'
  docs=({'신규':'시설을 갖춘 뒤 영업신고서(별지 제37호)와 해당 첨부서류를 확인하세요.','기존 가게 인수':'기존 신고증과 양도·양수 계약 자료를 바탕으로 영업자 지위승계 대상인지 먼저 문의하세요.','영업 내용 변경':'기존 신고증과 바뀌는 항목을 비교해 변경신고 또는 새 신고 대상인지 문의하세요.'})[a]||'신규·지위승계·변경 중 어느 절차인지 기존 영업자와 계약 관계를 정리해 문의하세요.'
  condition=b==='지하수 등 사용'?'신규 영업신고 시 해당 용도의 지하수 등은 수질검사기관의 수질검사성적서를 챙기세요. 승계·변경 시 제출 여부는 별도 확인하세요.':b==='수돗물만'?'수돗물만 사용하는지 조리장과 세척 공간까지 확인하세요.':'수원을 먼저 확인하세요. 음용·조리·세척 등에 지하수 등을 쓰면 신규 신고 시 수질검사성적서를 확인하세요.'
  ask='이 장소에서 계획한 메뉴로 어떤 영업 절차를 밟아야 하나요? 기존 신고 처리와 시설 보완, 교육·건강진단 대상도 확인해 주세요.'
  links.push(['위-원 · 주소와 업종 확인 → 신고서 작성',hygiene+'applicant'],['위생교육·건강진단 안내',hygiene+'operator/education-health'],['통합신청 대상 확인',hygiene+'applicant/business-registration'])
  law('식품위생법 시행령',25);law('식품위생법 시행규칙',42);law('식품위생법',39)
 }else if(i===3){
  first='지번과 계획 용량(kW)을 정하고 LX에서 입지와 주변 도로·주택과의 거리를 살펴보세요. 화성시 조례의 적용 조항과 예외를 별도 확인하세요.'
  site=({'건물 지붕':'건축물대장, 지붕 구조와 하중 검토 자료를 준비해 구조 안전과 공작물 신고 여부를 문의하세요.','농지':'실제 농지 이용 상태와 농업진흥지역 여부를 확인하고 농지전용·일시사용 절차를 문의하세요.','산지':'산지 구분과 경사도, 진입로를 확인하고 산지일시사용 등 적용 절차를 문의하세요.'})[a]||'지목과 실제 이용 상태, 용도지역, 진입로, 주변 주택을 확인하세요. 농지·산지는 추가 협의를 문의하세요.'
  condition=b==='전기 판매'?'전기사업법 제7조에 따른 발전사업 허가 절차와 계통연계 가능 여부를 확인하세요.':b==='자가 소비'?'자가 소비 설비의 전기안전 절차와 잉여 전력 판매 시 달라지는 요건을 문의하세요.':'자가 소비와 전기 판매 중 목적을 정하고 발전사업 허가 대상인지 확인하세요.'
  docs='설비 배치도, 부지 사용 권원, 예상 높이와 토공 범위를 정리해 개발행위허가 대상 및 예외를 확인하세요.'
  ask='이 부지와 용량에 적용되는 이격거리·예외 기준은 무엇인가요? 개발행위와 전기 관련 절차 중 무엇부터 진행할까요?'
  links.push(['LX 쨍하고 해뜰날 · 입지 분석','https://land.lx.or.kr/solar/'],['화성시 도시계획 조례','https://www.law.go.kr/자치법규/화성시도시계획조례'])
  law('전기사업법',7)
 }else if(i<7){
  first=['신축·증축 면적과 층수, 대지의 도로 접면을 정리해 건축허가 또는 신고 대상을 확인하세요.','건축물대장의 층별 용도와 계획 용도를 대조하고 허가·신고·대장 변경 여부를 문의하세요.','절토·성토 높이와 면적, 공작물 크기를 정리해 개발행위허가 대상과 예외를 확인하세요.'][i-4]
  site=a==='농지·산지'?'농지전용 또는 산지 관련 협의가 필요한지 확인하세요.':'지번별 용도지역·지구와 실제 사용 현황을 대조하세요.'
  condition=b==='공사 중'?'추가 작업 전에 기존 허가·신고 내역과 현장 차이를 담당 부서에 알리고 조치 순서를 문의하세요.':'계약·착공 전 적용 기준과 선행 협의가 있는지 확인하세요.'
  docs=['배치도, 면적표, 기존 건물의 경우 건축물대장을 준비하세요.','변경 전후 평면도와 주차·소방시설 현황을 준비하세요.','현황 사진과 전후 단면도, 배수·진입 계획을 준비하세요.'][i-4]
  ask=kind+' 계획에 필요한 절차와 도면은 무엇인가요? 다른 부서와 먼저 협의할 내용이 있나요?'
  law('건축법',i===5?19:11);if(i===4)law('건축법',14)
 }else{
  first=a+' 문의의 발생 시기, 장소, 원하는 해결 내용을 정리하세요.'
  site='현장 사진을 준비한다면 얼굴과 차량번호 등 개인정보를 가리세요.'
  condition=b==='처음 문의'?'담당 부서와 온라인 처리 가능 여부를 확인하세요.':'보완 통지서의 기한과 요구 항목을 비교하세요.'
  docs='관련 안내문과 기존 신청 내역을 정리하세요.'
  ask='이 문의를 맡는 부서와 방문 없이 처리할 방법, 필요한 자료를 알려주세요.'
  links.push(['가상 행정복지센터','./center.html?area='+encodeURIComponent(town)])
 }
 if(i>=3&&i<7){links.push(['토지이음 · 토지이용계획','https://www.eum.go.kr/']);law('국토의 계획 및 이용에 관한 법률',56)}
 links.push(['화성시 민원편람 및 서식','https://www.hscity.go.kr/www/user/bbs/BD_selectBbsList.do?q_bbsCode=1018'],['화성시 부서 전화 안내 · 위-원',hygiene+'applicant/departments'])
 $('area').textContent=area+' · '+a+' · '+b
 $('title').textContent=kind+' 점검표'
 $('focus').textContent=first
 $('askText').textContent=area+'에서 '+kind+' 관련 문의드립니다. ('+a+' / '+b+')\n'+ask
 const items=[site,condition,docs,i<3?'위-원에서 위생교육과 건강진단 대상·시기, 추가 제출 자료를 확인하세요.':'관할 부서에 자료 목록과 방문 필요 여부를 확인하세요.']
 const count=()=>$('progress').textContent='내가 확인한 항목 '+$('checks').querySelectorAll(':checked').length+' / '+items.length+' · 허가 판정과 무관'
 $('checks').replaceChildren(...items.map(s=>{const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.onchange=count;l.append(c,s);return l}))
 count()
 $('links').replaceChildren(...links.map(([name,url])=>{const l=document.createElement('a');l.href=url;l.target='_blank';l.rel='noopener noreferrer';l.textContent=name+' ↗';return l}))
 const options=[first,site,condition,docs,first+' → '+docs+' → 관할 부서 상담',links.map(l=>l[0]).join(' · '),ask]
 $('answer').textContent='준비물, 순서, 입지, 관련 사이트 등을 물어보세요.'
 $('q').value=''
 $('question').onsubmit=e=>{
  e.preventDefault()
  const q=$('q').value.trim()
  if(!q)return
  ai.interrupt()
  const j=[/먼저|시작|처음/,/용도|건물|위치|입지|농지|산지|지붕|시설/,/수질|지하수|수돗물|전기|판매|자가|공사/,/신고서|준비|서류|챙겨|구비|도면|승계/,/순서|절차/,/어디|사이트|연락|전화|교육|건강/,/질문|문의|상담/].findIndex(r=>r.test(q))
  $('answer').textContent=j<0?'점검표에서 바로 찾기 어렵습니다. 담당자에게 물어볼 내용입니다.\n'+ask:options[j]
  ai.ask(q,{title:kind+' '+a+' '+b,options,current:0},s=>$('answer').textContent=s)
 }
 $('result').hidden=false;$('title').focus();$('result').scrollIntoView()
}
$('case').onsubmit=e=>{
 e.preventDefault()
 if(e.submitter===$('drive')){
  const n=districtIndex($('town').value)
  try{sessionStorage.setItem(key,JSON.stringify(fields.map(id=>$(id).value)))}
  catch{$('notice').textContent='임시 저장을 사용할 수 없어 점검표만 표시합니다.';report();return}
  location.href='./dongtan.html?permit=1&drive=1&models=on&hero=koriyo&'+['office=manse','office=hyohaeng','district=byeongjeom&office=1','travel=1'][n]
 }else report()
}
if(location.search==='?return'){
 try{
  const data=JSON.parse(sessionStorage.getItem(key))
  if(!Array.isArray(data)||!towns.includes(data[0]))throw Error()
  fields.forEach((id,i)=>{$(id).value=data[i];if(i===2)configure();if(id!=='place'&&!$(id).value)throw Error()})
  report()
  const stop=sessionStorage.getItem('sia.permit.stop')
  if(stop)$('area').textContent+=' · 가상 주행 결과 — '+stop+' 실제 예정지와 같은지 확인하세요.'
 }catch{$('notice').textContent='이전 조건이 없습니다. 다시 선택해 주세요.'}
 clear()
}
