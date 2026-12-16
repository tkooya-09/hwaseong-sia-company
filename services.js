const gov='https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=1310000001'
export const services=[
 {id:'record',name:'등·초본',title:'주민등록표 등본·초본 발급',site:'정부24',url:gov+'5',steps:['발급 메뉴에서 등본 또는 초본을 선택하세요.','본인인증 후 표시할 정보와 수령 방법을 확인하세요.','신청 후 정부24에서 처리 결과를 확인하세요.'],examples:'등본 초본 주민등록등본 주민등록초본 주민등록표 주민등록서류 주소이력 등본발급 세대원확인'},
 {id:'move',name:'전입신고',title:'이사 후 전입신고',site:'정부24',url:gov+'6',steps:['신고하기를 선택하고 본인인증을 진행하세요.','이전 주소와 새 주소, 이사한 사람을 확인하세요.','제출 후 세대주 확인이 필요한지 정부24에서 확인하세요.'],examples:'이사 이사왔어요 전입신고 주소변경 전입 주소이전 이사했어요 주소를옮기고싶어요 거주지변경'},
 {id:'care',name:'복지 신청',title:'복지서비스 신청',site:'복지로',url:'https://www.bokjiro.go.kr/',steps:['복지로에 로그인한 뒤 서비스 신청을 선택하세요.','복지서비스 신청에서 복지급여 신청을 열고 원하는 사업을 찾으세요.','온라인 신청 가능 여부와 구비서류를 확인하고 복지로에서 제출하세요.'],examples:'복지 복지신청 복지등록 복지급여 기초연금 연금 보육료 유아학비 양육수당 아동수당 부모급여 생계급여 기초생활수급 장애인복지 돌봄 지원금'}
]
// Nearest examples, using Korean character bigrams. Abstain on ties or weak matches.
function grams(s){return new Set([...s.slice(1)].map((_,i)=>s.slice(i,i+2)))}
export function classify(text){
 const q=text.replace(/[^가-힣]/g,''),g=grams(q)
 const scores=services.map(({examples},i)=>({i,v:Math.max(...examples.split(' ').map(w=>{
  const a=grams(w),hits=[...a].filter(x=>g.has(x)).length
  return q.includes(w)?1:2*hits/(g.size+a.size)
 }))})).sort((a,b)=>b.v-a.v)
 return scores[0].v>=.62&&scores[0].v-scores[1].v>.15?scores[0].i:-1
}