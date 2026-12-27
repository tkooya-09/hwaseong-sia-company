import {showBook} from './handbook.js?v=offices3'
import {showSite} from './permit-site.js?v=book2'
import {towns,districtNames,districtIndex} from './civic-towns.js'
import {generative} from './civic-chat.js'
const $=id=>document.getElementById(id), key='sia.permit.1'
const fields=['town','place','kind','a','b','topic']
const offices={center:'복지센터 업무',district:'구청 업무',city:'시청 업무'}
const params=new URLSearchParams(location.search)
const office=Object.hasOwn(offices,params.get('office'))?params.get('office'):(params.has('return')?'district':'')
const center=office==='center'
if(Object.hasOwn(offices,office)){
 $('entry').hidden=$('reset').hidden=$('terms').hidden=false
 $('offices').hidden=true
 $('officeTitle').textContent=offices[office]
 $('intro').textContent=center?'주민등록과 복지 신청에 필요한 서류를 확인하세요.':'방문 전에 담당 부서와 구비서류를 확인하세요.'
 $('centerLink').hidden=!center
 if(!center){
  for(const i of (office==='district'?[3]:[0,1,2,6]))$('kind').options[i].hidden=true
 }
 for(const id of ['locationFields','kindLabel','drive','driveNote'])$(id).hidden=center
 if(center)$('topic').placeholder='예시  전입신고'
 if(office==='city')$('topic').placeholder='예시  자동차 이전등록'
}
const ai=generative($('qa'))
for(const town of towns)$('town').add(new Option(districtNames[districtIndex(town)]+' · '+town,town))
// Search suggestions are starting points for consultation, never eligibility rules.
const topics=[
 ['미용업 영업신고',/(?<!동물)(?<!애견)미용|네일|이발|피부관리|헤어숍/,'시술 종류, 작업 공간 구획, 면허와 위생교육 확인 자료'],
 ['옥외광고물 허가·신고',/간판|현수막|옥외광고|전광판/,'설치 위치 사진, 표시 면적과 높이, 조명 방식, 건물주 동의 여부'],
 ['도로점용 허가',/도로점용|인도점용|차량진출입|도로굴착/,'도로 경계, 점용 면적과 기간, 보행 통로 확보 계획'],
 ['통신판매업 신고',/온라인쇼핑|쇼핑몰|통신판매|스마트스토어|인터넷판매/,'판매 방식, 사업자등록 상태, 결제 수단과 구매안전서비스 이용 여부'],
 ['공장설립 승인·등록',/공장|제조시설/,'업종과 생산 공정, 공장 면적, 배출시설과 산업단지 입주 여부'],
 ['숙박업·농어촌민박',/숙박|펜션|민박|게스트하우스/,'운영 방식, 객실 수, 거주 여부와 소방시설 현황'],
 ['체육시설업 신고',/체육시설|헬스장|수영장|골프연습/,'운동 종목, 면적, 시설 배치와 안전관리 계획'],
 ['학원·교습소',/학원|교습소|과외/,'교습 과목, 정원, 강의실 면적과 관할 교육지원청'],
 ['동물 관련 영업',/반려동물|애견|동물미용|동물위탁/,'동물 종류, 미용·위탁·판매 등 서비스별 공간과 인력'],
 ['농지전용',/농지|논밭|농막/,'실제 경작 상태, 사용 목적과 면적, 농업진흥지역 여부'],
 ['산지전용·일시사용',/산지|임야|벌채/,'산지 구분, 경사, 사용 기간과 복구 계획'],
 ['환경·배출시설',/폐수|대기배출|폐기물|소음|진동/,'배출 물질, 하루 처리량, 방지시설과 가동 시간'],
 ['의료기관·약국 개설',/의원|병원|약국|치과/,'개설 주체, 자격, 진료 분야와 시설 배치'],
 ['자동차관리사업',/정비소|카센터|자동차매매/,'사업 종류, 작업장 면적, 기술 인력과 장비'],
 ['부동산중개사무소',/중개사|부동산중개/,'개설 자격, 사무실 사용 권원과 교육 이력'],
 ['관광사업',/야영장|캠핑장|여행사/,'사업 종류, 운영 장소, 시설 규모와 안전 계획'],
 ['식품 영업',/식당|카페|음식점|제과|빵집|식품|커피/,'메뉴, 조리 방식, 용수와 기존 영업 상태'], 
 ['태양광 발전',/태양광/,'설치 위치, 용량, 전기 판매 여부와 주변 도로·주택 거리'],
 ['건축·개발행위',/건축|증축|용도변경|개발행위|공작물|성토|절토/,'변경 전후 용도, 면적, 배치와 공사 범위'],
 ['지하수 개발·이용',/지하수|관정/,'굴착 위치, 깊이, 예상 취수량과 사용 목적'],
 ['어업·수산업',/어업|양식장|어선/,'조업 구역, 어종, 장비 및 선박 정보'],
 ['화물·여객 운송',/화물|운송사업|택시/,'운송 형태, 차량 대수와 차고지 현황'],
 ['식품 제조·가공',/반찬가게|식품제조|즉석판매/,'생산 품목, 공정과 소비자 직접 판매·납품 여부']
]
const matches=()=>topics.filter(([,pattern])=>pattern.test($('topic').value.replace(/\s/g,'')))
function suggest(){
 const names=matches().map(m=>m[0])
 if(center){$('suggest').textContent='';return}
 $('suggest').textContent=!$('topic').value?'':names.length?'관련 검색어 후보 · '+names.join(' / '):'직접 입력한 내용으로 공통 상담표를 만들 수 있습니다.'
}
$('topic').oninput=suggest
const shortcuts={center:['전입신고','등초본','인감증명','기초연금','주민등록증 재발급'],district:['음식점 영업신고','미용업 영업신고','건축허가','공장설립','개발행위허가'],city:['전기사업허가','자동차 이전등록','식품제조가공업','여객자동차','건축허가']}
for(const name of Object.hasOwn(shortcuts,office)?shortcuts[office]:[]){
 const button=document.createElement('button')
 button.type='button';button.textContent=name
 button.onclick=()=>{
  if(name==='음식점 영업신고'){$('kind').selectedIndex=0;configure();$('kind').dispatchEvent(new Event('input',{bubbles:true}));return}
  $('topic').value=name;$('topic').dispatchEvent(new Event('input',{bubbles:true}))}
 $('examples').append(button)
}
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('prompt').value);$('copied').textContent='복사했습니다. 아래 서비스에 붙여넣으세요.'}
 catch{$('prompt').focus();$('prompt').select();$('copied').textContent='선택된 질문을 길게 눌러 복사하세요.'}
}
function configure(){
 const i=$('kind').selectedIndex
 $('general').hidden=i!==7
 $('topic').required=i===7
 if(i!==7)$('topic').value=''
 suggest()
 const pairs=center?['신청인|본인|대리인|기타','진행 단계|처음 문의|신청 준비 중|보완 요청을 받음']:i<3?['영업 상황|아직 모름|신규|기존 가게 인수|영업 내용 변경','음용·조리·세척용 물|미확인|수돗물만|지하수 등 사용']:
 i===3?['설치 장소|미확인|건물 지붕|농지|산지|그 밖의 토지','발전 목적|미정|전기 판매|자가 소비']:
 i===7?['신청 유형|아직 모름|신규|변경|지위승계|갱신|휴업·폐업|재개업','진행 단계|계약·착수 전|신청 준비 중|보완 요청을 받음|이미 운영 중']:
 ['현재 상태|미확인|빈 땅|기존 건물|농지·산지','계획 단계|계약 전|설계 중|공사 중']
 pairs.forEach((s,j)=>{
  const [label,...values]=s.split('|'),id=j?'b':'a'
  $('l'+id).firstElementChild.textContent=label
  $(id).replaceChildren(...values.map(v=>new Option(v,v)))
 })
}
configure()
$('kind').onchange=configure
$('town').onchange=()=>{$('centerLink').href='./center.html?area='+encodeURIComponent($('town').value)}
function clear(){try{sessionStorage.removeItem(key);sessionStorage.removeItem('sia.permit.stop')}catch{}}
$('reset').onclick=()=>{clear();location.replace('./permit.html');$('book').replaceChildren();$('site').replaceChildren();$('case').reset();configure();$('result').hidden=true;$('notice').textContent='입력 내용을 지웠습니다.';$('q').value='';$('prompt').value='';$('askText').textContent='';$('area').textContent='';$('title').textContent='';scrollTo(0,0)}
$('case').oninput=()=>{clear();$('result').hidden=true;$('notice').textContent=''}
$('print').onclick=()=>window.print()
$('close').onclick=()=>$('qa').close()
$('chat').onclick=()=>$('qa').showModal()
function report(){
 const [town,place,kind,a,b,topic]=fields.map(id=>$(id).value.trim())
 const i=$('kind').selectedIndex, district=districtNames[districtIndex(town)]
 const area=offices[office]+' · '+district+' '+town+(place?' · '+place:'')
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
  const candidates=matches()
  first=(candidates.length?'관련 검색어 후보 · '+candidates.map(m=>m[0]).join(' / '):'공통 상담표 · 개별 기준 미확인')+' — 정부24 민원 찾기와 화성시 민원편람에서 정식 민원명과 관할 기관을 확인하세요.'
  site=candidates.length?candidates.map(([name,,notes])=>name+' — '+notes).join(' / ')+' 등을 상담용으로 정리하세요.':'하려는 일, 대상 장소, 규모와 시작 예정일을 정리하세요. 관할이 시청·구청 외 기관일 수 있습니다.'
  condition=({'보완 요청을 받음':'보완 통지서의 기한·누락 서류·제출 경로를 담당자와 대조하세요.','이미 운영 중':'현재 등록 상태와 실제 운영 내용의 차이를 알리고 필요한 조치를 문의하세요.'})[b]||'계약 또는 착수 전 선행 절차·현장 확인·예외 기준을 문의하세요.'
  docs=({'변경':'기존 증서와 변경 전후 비교 자료','지위승계':'기존 영업 내역과 권리 이전 자료','갱신':'기존 증서와 유효기간','휴업·폐업':'기존 증서와 영업 종료 예정일','재개업':'휴업 내역과 재개 예정일'})[a]||'활동 계획과 시설·자격 관련 자료'
  docs+='를 토대로 신청서, 첨부서류, 대리 신청 요건을 확인하세요.'
  ask=topic+' 관련 '+a+' 상담입니다. 허가·인가·등록·신고 중 적용 절차와 면제 기준, 담당 기관, 처리기간, 비용과 온라인 신청 방법을 알려주세요.'
  if(candidates.some(m=>/식품|숙박|미용/.test(m[0])))links.push(['위-원 · 대상 업종 확인',hygiene+'applicant'])
  if(candidates.some(m=>m[0].includes('태양광')))links.push(['LX 입지 분석','https://land.lx.or.kr/solar/'])
  if(center)links.push(['가상 행정복지센터','./center.html?area='+encodeURIComponent(town)])
 }
 if(center){
  first='아래 편람에서 '+town+' 행정복지센터에 문의할 업무와 준비서류를 확인하세요.'
  site='주소지 관할 센터에서만 처리하는지, 다른 센터나 온라인에서도 신청할 수 있는지 확인하세요.'
  condition=b==='보완 요청을 받음'?'보완 기한과 요청받은 자료를 확인하세요.':'신청 대상과 신청 기간, 발급할 서류의 용도를 확인하세요.'
  docs=a==='대리인'?'대리 신청이 가능한지, 위임장과 어떤 신분증이 필요한지 확인하세요.':'본인 확인 방법과 추가 증빙자료를 확인하세요.'
  ask=topic+' 업무를 '+town+' 행정복지센터에서 처리할 수 있나요? '+a+' 신청 시 필요한 서류와 온라인 처리 방법을 알려주세요.'
 }
 if(i>=3&&i<7){links.push(['토지이음 · 토지이용계획','https://www.eum.go.kr/']);law('국토의 계획 및 이용에 관한 법률',56)}
 links.push(['정부24 · 민원 찾기','https://plus.gov.kr/minwon/'],['정부24 · 주제별 보기','https://plus.gov.kr/topic/'],['화성시 민원편람 및 서식','https://www.hscity.go.kr/www/user/bbs/BD_selectBbsList.do?q_bbsCode=1018'],['화성시 부서 전화 안내 · 위-원',hygiene+'applicant/departments'])
 $('area').textContent=area+' · '+a+' · '+b
 $('title').textContent=(i===7?topic:kind)+' 점검표'
 $('focus').textContent=first
 $('askText').textContent=area+'에서 '+(i===7?topic:kind)+' 관련 문의드립니다. ('+a+' / '+b+')\n'+ask
 const items=[site,condition,docs,i<3?'위-원에서 위생교육과 건강진단 대상·시기, 추가 제출 자료를 확인하세요.':'관할 부서에 자료 목록과 방문 필요 여부를 확인하세요.']
 const count=()=>$('progress').textContent='내가 확인한 항목 '+$('checks').querySelectorAll(':checked').length+' / '+items.length+' · 허가 판정과 무관'
 $('checks').replaceChildren(...items.map(s=>{const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.onchange=count;l.append(c,s);return l}))
 count()
 $('links').replaceChildren(...links.map(([name,url])=>{const l=document.createElement('a');l.href=url;l.target='_blank';l.rel='noopener noreferrer';l.textContent=name+' ↗';return l}))
 $('prompt').value='경기도 화성시 '+district+' '+town+'에서 '+(i===7?topic:kind)+' 관련 상담을 준비합니다. '+a+' / '+b+'. '+(i===7?'':ask)+' '+offices[office]+' 기준으로 신청 대상, 예외, 구비서류, 처리기간·수수료, 관할 창구를 순서대로 정리해 주세요. 최신 법령·조례 조문과 정부24·화성시 원문 링크, 기준일을 표시하고 확인이 어려운 내용은 미확인으로 구분하세요. 신청이나 예약은 하지 마세요.'
 $('copied').textContent=''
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
 const snapshot=[town,place,kind,a,b,topic]
 showBook($('book'),snapshot,office)
 $('site').hidden=center
 if(!center)showSite($('site'),snapshot)
 $('result').hidden=false;$('title').focus();$('result').scrollIntoView()
}
$('case').onsubmit=e=>{
 e.preventDefault()
 if(e.submitter===$('drive')){
  const n=districtIndex($('town').value)
  clear()
  try{sessionStorage.setItem(key,JSON.stringify(fields.map(id=>$(id).value)))}
  catch{$('notice').textContent='임시 저장을 사용할 수 없어 점검표만 표시합니다.';report();return}
  location.href='./dongtan.html?permit=1&deskType='+office+'&drive=1&models=on&hero=koriyo&'+['office=manse','office=hyohaeng','district=byeongjeom&office=1','travel=1'][n]
 }else report()
}
if(params.has('return')){
 try{
  const data=JSON.parse(sessionStorage.getItem(key))
  if(!Array.isArray(data)||data.length!==fields.length||!towns.includes(data[0]))throw Error()
  fields.forEach((id,i)=>{$(id).value=data[i];if(i===2)configure();if(id!=='place'&&(id!=='topic'||$('kind').selectedIndex===7)&&!$(id).value)throw Error()})
  if($('kind').selectedOptions[0]?.hidden)throw Error()
  suggest();report()
  const stop=sessionStorage.getItem('sia.permit.stop')
  if(stop)$('area').textContent+=' · 가상 주행 결과 — '+stop+' 실제 예정지와 같은지 확인하세요.'
 }catch{$('notice').textContent='이전 조건이 없습니다. 다시 선택해 주세요.'}
 clear()
 history.replaceState(null,'','?office='+office)
}
