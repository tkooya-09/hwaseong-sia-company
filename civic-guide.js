import {services,classify} from './services.js'
export const prep=[
 ['발급할 서류 종류 정하기','표시할 정보 범위 정하기','수령 방법 결정하기'],
 ['이사 날짜 확인하기','이사한 세대원 확인하기','세대주 확인 여부 살펴보기'],
 ['신청할 복지사업 이름 확인하기','사업별 대상과 신청 기간 확인하기','필요 서류와 온라인 신청 여부 확인하기']
]
export const samples=['등본이 필요해요','이사 왔어요','보육료 신청']
export const followups=['무엇을 준비해요?','신청 순서는요?','어디서 신청해요?','접수됐나요?']
export const localWarning='이름, 주소, 연락처, 주민등록번호는 입력하지 마세요. 필요한 민원 종류만 질문해 주세요.'
const topics=[
 ['등본','초본','주민등록표','주소이력','등초본','주민등록서류'],
 ['전입','이사','주소변경','주소이전','주소를옮','전입할','거주지변경','이사왔'],
 ['복지','보육','수당','연금','급여','유아학비','생계비','돌봄','기초생활','지원금','어린이집','양육비']
]
export function isCaseRequest(raw){
 const q=raw.replace(/[^가-힣]/g,'')
 return /취소해|처리해줘|발급해줘|신청해줘|대신해|(?:접수|처리|신청|지급|발급|등록)(?:이|가|은|는)?(?:됐|되었|된건|된거|완료|여부|내역|상태|결과|확인|조회)|진행중|처리중|언제지급|언제받|자격이?있|대상자?인[가지]|지원받을|완료됐|진행상황|결과조회|신청했|접수번호|선정|탈락|반려|승인|진행상태|수급가능|대상이야|받을수있/.test(q)
}
export function answerFor(raw,prior=-1){
 const source=String(raw).slice(0,100)
 const q=source.replace(/[^가-힣]/g,'')
 const hold=message=>({index:prior,message})
 if(/\d[\d\s().-]{4,}\d|@|주민번호|주민등록번호|전화번호|비밀번호|인증번호|내주소는/.test(source.replace(/\s/g,'')))return hold(localWarning)
 if(!q)return hold('등·초본, 전입신고, 복지 신청 가운데 원하는 업무를 선택해 주세요.')
 if(isCaseRequest(q)){
  const found=topics.map(a=>a.some(w=>q.includes(w))).map((hit,i)=>hit?i:-1).filter(i=>i>=0)
  const index=found.length===1?found[0]:prior
  return {index,message:'이곳에서는 실제 신청·취소·조회가 이루어지지 않습니다. 개인별 자격과 처리 결과도 확인할 수 없습니다. '+(services[index]?.site||'정부24 또는 복지로')+'에서 본인인증 후 직접 확인해 주세요.'}
 }
 const hits=topics.map((list,i)=>list.some(w=>q.includes(w))?i:-1).filter(i=>i>=0)
 if(hits.length>1)return {index:-1,message:'여러 업무가 함께 있어요. '+hits.map(i=>services[i].name).join(', ')+' 중 먼저 볼 업무를 눌러 주세요.'}
 if(/인감|여권|면허|혼인신고|출생신고|가족관계|자동차등록|전출신고|사업자등록|외국인등록|등기부|지방세|건축물|납세/.test(q))
  return {index:-1,message:'현재 안내하는 업무는 주민등록표 등·초본, 전입신고, 복지 신청 세 가지입니다.'}
 const match=hits[0]??classify(q)
 const isFollow=/준비|서류|방법|절차|순서|단계|어디|어떻게|신청|발급|기간|수수료|비용|자격|대상|얼마/.test(q)
 const index=match>=0?match:isFollow?prior:-1
 if(index<0)return {index:-1,message:'업무를 특정하기 어려워요. 아래 예시를 누르거나 창구를 직접 선택해 주세요.'}
 const service=services[index]
 let message
 if(/수수료|비용|자격|대상|얼마|기간|자격|가능한가|가능해/.test(q))
  message='개인별 자격, 금액, 처리기간은 판단하지 않아요. '+service.site+'에서 해당 업무의 최신 조건을 확인하세요.'
 else if(/준비|구비|가져가|필요한서류|필요서류/.test(q))
  message='미리 확인할 항목은 '+prep[index].join(', ')+'입니다. 정확한 제출 서류는 '+service.site+'에서 확인하세요.'
 else if(/어디|사이트|바로가기/.test(q))
  message=service.site+'에서 신청할 수 있는 업무를 확인하세요. 아래 ‘'+service.site+'에서 계속하기’를 누르면 새 창이 열립니다.'
 else if(/방법|절차|순서|단계|어떻게/.test(q))message=service.steps.join(' ')
 else message=(index+1)+'번 '+service.name+' 창구로 안내합니다. '+service.steps[0]
 return {index,message}
}