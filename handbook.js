import {districtIndex,districtNames} from './civic-towns.js'
const districts=['','','효행구','병점구','동탄구','만세구','만세구','시청','시청','시청','시청']
const norm=s=>s.replace(/[^가-힣a-z0-9]/gi,'').toLowerCase()
let pending
export function loadBook(){
 return pending??=fetch('./handbook.json.gz?v=1217').then(async r=>{
  if(!r.ok)throw Error()
  const bytes=await r.arrayBuffer()
  const raw=new Uint8Array(bytes)[0]===31?await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text():new TextDecoder().decode(bytes)
  const rows=JSON.parse(raw)
  if(!rows.length)throw Error()
  return rows
 }).catch(e=>{pending=null;throw e})
}
export function searchKey([town,place,kind,a,b,topic]){
 const q=norm(topic||kind)
 const food=/식당|음식점|휴게음식|카페|커피|제과|빵집/.test(q)
 const publicHealth=/미용|네일|이발|세탁소|목욕장|헤어숍/.test(q)&&!/동물|애견/.test(q)
 if(food||publicHealth){
  const name=publicHealth?'공중위생':'식품위생'
  if(/인수|승계/.test(a+q))return name+' 지위승계'
  if(/변경/.test(a+q))return name+' 변경'
  if(/폐업/.test(a+q))return name+' 폐업'
  return publicHealth?'공중위생 영업신고':/유흥|단란/.test(q)?'식품접객업 영업허가':'식품접객업 영업신고'
 }
 if(/태양광/.test(q))return b==='자가 소비'?'개발행위허가':'전기사업허가'
 const aliases=[['도로점용','도로점용'],['간판|현수막|옥외광고','옥외광고물'],['통신판매|쇼핑몰|스마트스토어','통신판매'],['공장설립','공장설립'],['용도변경','용도변경'],['건축증축|건축허가|신축','건축허가'],['형질변경|개발행위','개발행위허가'],['체육시설|헬스장','체육시설업'],['개인하수','개인하수'],['농지전용','농지전용'],['산지전용','산지전용']]
 return aliases.find(([pat])=>new RegExp(pat).test(q))?.[1]||topic||kind
}
const make=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n}
function source(i){
 const quarter=i===5||i===6?'4':'3'
 const volume=i>=7?' · '+[4,1,2,3][i-7]+'권':i===5?' · 1권':i===6?' · 2권':''
 const a=make('a',districts[i]+' 2026년 '+quarter+'분기'+volume+' 원문 ↗')
 a.href='https://www.hscity.go.kr/www/user/bbs/BD_selectBbs.do?q_bbsCode=1018&q_bbscttSn='+(quarter==='4'?'20261210110242184':'20261110092145354')
 a.target='_blank';a.rel='noopener noreferrer';return a
}
// Reception fields from the same 2026 city and district handbook editions.
const atCenter=new Set(["10|급수공사 시행신청|맑은물시설과", "2|민방위대 편성 제외 신청|효행구 안전건설과", "2|민방위대 편입(신고, 지원)신청|효행구 안전건설과", "2|행정정보공개청구|자치행정과", "3|복지대상자 해산·장제급여 지원 신청서|돌봄복지과", "3|사회보장급여 (변경)신청|돌봄복지과", "3|장수수당|돌봄복지과", "3|장애인연금(장애수당) 지급|돌봄복지과", "3|행정정보공개청구|자치행정과", "3|효도수당|돌봄복지과", "4|아동수당 지원 신청(변경)|가정보육과", "4|첫만남이용권 신청|가정보육과", "4|출산지원금 신청|가정보육과", "4|한부모급여 지급|가정보육과", "4|행정정보공개청구|자치행정과", "5|복지대상자 해산·장제급여 지원 신청서|돌봄복지과", "5|사회보장급여 (변경)신청|돌봄복지과", "5|장수수당|돌봄복지과", "5|장애인연금(장애수당) 지급|돌봄복지과", "5|행정정보공개청구|자치행정과", "5|효도수당|돌봄복지과", "7|가족관계등록사항별 증명서·제적등(초)본 발급|읍·면·동", "7|국민기초생활보장수급 및 개별급여 신청|읍·면·동", "7|기초연금 지급 신청|읍·면·동", "7|긴급지원사업 신청|읍·면·동", "7|본인서명사실확인서 발급|읍․면․동", "7|사망신고|읍·면·동", "7|쓰레기 규격봉투 판매소 지정신청|읍·면·동", "7|야생동물 피해보상사업|물환경생태과 생태환경팀", "7|야생동물 피해예방사업|물환경생태과 생태환경팀", "7|어디서나(FAX) 민원|읍·면·동", "7|에너지바우처 신청|읍·면·동", "7|이륜자동차사용신고|읍·면·동", "7|인감보호(해제)신청|읍·면·동", "7|인감사망,실종선고,신고사항의 변경,말소,부활 신고(신청)서|읍·면·동", "7|인감서면(변경)신고서|읍·면·동", "7|인감증명발급 위임장|읍․면․동", "7|인감증명발급|읍․면․동", "7|인감증명서 대리발급 사실 통보 서비스 신규/변경/해지 신청서|읍․면․동", "7|장묘(개·매장 신고, 개장허가)|", "7|장애인 등록 및 서비스 신청서|읍·면·동", "7|장애인연금(장애수당) 지급 신청|읍·면·동", "7|전입세대 확인|읍·면·동", "7|전입신고|읍·면·동", "7|주민등록 등․초본 위임장|읍·면·동", "7|주민등록증 재발급|읍·면·동", "7|주민등록표 등․초본 열람 및 교부|읍·면·동", "7|지역사회서비스투자사업 신청|읍·면·동", "7|청소년증 발급 신청|읍·면·동", "7|출생신고|읍·면·동", "7|통합민원|읍·면·동", "7|행정정보공개청구|해당 정보 보유/관리 부서", "7|확정일자 부여|읍·면·동", "7|희망내일사업(구 공공근로사업)|읍·면·동", "7|희망내일사업(구,공공근로)|읍·면·동", "8|경력증명서 신청|인사과", "8|민방위대 편성 제외 신청|안전정책과", "8|민방위대 편입(신고, 지원)신청|안전정책과", "8|자연재난피해신고서|안전정책과", "8|행정정보공개청구|행정지원과", "9|노인 목욕비 및 이미용비 지원|중장년노인복지과", "9|노인맞춤돌봄서비스 신청|중장년노인복지과", "9|복지대상자 해산 ․ 장제급여 지원 신청|복지정책과", "9|사회보장급여 (변경)신청|복지정책과", "9|사회보장급여(변경)신청|중장년노인복지과", "9|의료급여일수 연장승인 신청|복지정책과", "9|입양아동 의료급여 적용신청|복지정책과", "9|장수수당|중장년노인복지과", "9|장애인보조기구 교부 신청|장애인복지과", "9|장애인연금(장애수당) 지급신청|장애인복지과", "9|장애인일자리사업 참여 신청|장애인복지과", "9|장애인증명서 발급|장애인복지과", "9|장애인출산지원금 신청|장애인복지과", "9|장애인활동지원서비스 신청|장애인복지과", "9|청소년증 발급 신청|청년청소년정책과", "9|통합문화이용권(문화누리카드) 신청|문화예술과", "9|효도수당|중장년노인복지과"])
const ruralOnly=new Set(["3|담배소매인지정 신청|병점구청 경제환경과", "8|담배소매업 휴업(폐업)신고|지역경제과", "8|담배소매인 위치변경승인신청|지역경제과", "8|담배소매인지정 신청|지역경제과", "8|담배소매인지정서 재교부|지역경제과"])
export function officeRows(rows,town,office){
 const district=districtNames[districtIndex(town)],seen=new Set()
 return rows.filter(row=>{
  const [i,name,dept]=row,local=districts[i]===district,city=i>=7
  if(!local&&!city)return false
  const d=norm(dept),key=row.slice(0,3).join('|')
  const centerDept=d.includes('읍면')||d.includes('행정복지센터')
  if(office==='center'){
   if(!(centerDept||atCenter.has(key)||ruralOnly.has(key)))return false
   if(town.endsWith('동')&&((centerDept&&d.includes('읍면')&&!d.includes('읍면동'))||ruralOnly.has(key)))return false
  }else if(office==='city'?(!city||centerDept):(!local||centerDept&&!d.includes('구청')))return false
  const id=row.join('|')
  if(seen.has(id))return false
  seen.add(id);return true
 })
}
export async function showBook(host,data,office='district'){
 const district=districtNames[districtIndex(data[0])]
 const scope=office==='center'?data[0]+' 행정복지센터':office==='city'?'화성시청':district+'청'
 const root=document.createElement('div')
 host.replaceChildren(root)
 root.append(make('h2','화성시 민원편람'),make('small',scope+' 창구 후보 · 2026년 3분기, 만세구 4분기 반영. 관할과 신청 유형을 대조하세요.'))
 const query=make('input',''),summary=make('small','자료 읽는 중…'),list=make('select',''),info=make('div','')
 query.type='search';query.placeholder='검색어를 지우면 기관별 전체 목록';query.setAttribute('aria-label','편람 검색어')
 query.value=office==='center'?(/등본|초본|등초본/.test(data[5])?'주민등록표':/인감증명서?발급$/.test(norm(data[5]))?'인감증명':/이사|전입신고/.test(data[5])?'전입신고':data[5]):searchKey(data);list.setAttribute('aria-label','민원과 담당 창구 선택')
 summary.setAttribute('role','status');list.hidden=true
 root.append(query,summary,list,info)
 let rows
 try{rows=await loadBook()}catch{summary.textContent='자료를 열지 못했습니다. 편람 원문에서 확인하세요.';root.append(source(office==='district'&&district==='만세구'?5:4));return}
 const local=officeRows(rows,data[0],office)
 let hits
 function fill(){
  info.replaceChildren()
  const row=hits[list.selectedIndex]
  if(!row){
   const other=['center','district','city'].filter(o=>o!==office&&officeRows(rows,data[0],o).some(([,n])=>norm(n).includes(norm(query.value))))
   if(other.length)info.append(make('p','다른 기관에 관련 항목이 있어요. 업무 다시 선택 → '+other.map(k=>({center:'복지센터 업무',district:'구청 업무',city:'시청 업무'})[k]).join(' 또는 ')))
   info.append(source(office==='district'&&district==='만세구'?5:4));return}
  const [i,name,dept,time,docs,law]=row
  info.append(make('h3',name),make('p',scope+' · '+(dept||'담당 부서 원문 확인')),make('strong','처리기간  '+(time||'원문 확인')))
  const doc=make('p',(docs||'구비서류 원문 확인').replace(/\s+(?=○|●|▶|▪|□|\d{1,2}\.\s)/g,'\n'))
  doc.style.whiteSpace='pre-line'
  info.append(make('h4','구비서류 · 해당 조건별 확인'),doc,make('h4','편람 기재 근거'),make('p',law||'원문 확인'),source(i))
  if(/태양광/.test(data[2]+data[5]))info.append(make('small','발전사업과 개발행위는 별도 검토합니다. 자가 소비 여부와 부지를 확인하세요.'))
 }
 function search(){
  const q=norm(query.value),parts=query.value.split(/\s+/).map(norm).filter(Boolean)
  hits=local.filter(([,n,d])=>{const name=norm(n);return !q||name.includes(q)||parts.every(v=>name.includes(v))||norm(d).includes(q)})
  function score([i,n]){
   const v=norm(n)
   return (q&&v===q?1000:0)+(districts[i]===district?100:0)+(q&&v.startsWith(q)?40:0)-v.length-(/변경|승계|폐업|재교부/.test(v)&&!/변경|승계|폐업|재교부/.test(q)?200:0)
  }
  if(q)hits.sort((a,b)=>score(b)-score(a))
  summary.textContent=hits.length?scope+' '+local.length.toLocaleString('ko-KR')+'건 중 후보 '+hits.length+'건 · 아래에서 민원과 창구를 선택하세요.':'일치하는 창구가 없습니다. 짧은 민원명으로 다시 검색하세요.'
  list.replaceChildren(...hits.map(([i,n,d],j)=>new Option(scope+' · '+n+' / '+d,j)))
  list.hidden=!hits.length
  if(!q&&hits.length){list.selectedIndex=-1;info.replaceChildren();return}
  fill()
 }
 list.onchange=fill;query.oninput=search;search()
}
