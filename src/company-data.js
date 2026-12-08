export const BUILDINGS=[
 {id:'cityhall',key:'birth',name:'화성시청',short:'시청',icon:'🏛',color:'#437b72',subtitle:'도시의 업무가 시작되는 곳'},
 {id:'ai-center',key:'ai-center',name:'AI혁신센터',short:'AI센터',icon:'✳',color:'#497e9d',subtitle:'아이디어를 발견하는 연구 공간'},
 {id:'gibae',key:'gibae',name:'기배동 주민센터',short:'기배동',icon:'🌿',color:'#8a9655',subtitle:'이웃과 연결되는 생활 공간'},
 {id:'stadium',key:'youth',name:'향남 종합경기타운',short:'경기타운',icon:'🏟',color:'#b18a59',subtitle:'함께 도전하는 활기찬 공간'}
];
export const ROOMS=[
 {id:'meeting',name:'회의실',floor:0,side:0,color:'#899b98',icon:'▤',desc:'ㄷ자형 책상과 프로젝터가 있는 회의 공간',docs:[['회의 안건서','다음 회의에서 다룰 주제를 모은 문서예요.','회의 목적 정리|논의할 안건 확인|참석자 역할 나누기'],['회의 결과 기록','회의가 끝난 뒤 결정한 일을 정리했어요.','주요 논의 요약|결정 사항 기록|다음 일정 확인']]},
 {id:'press',name:'홍보언론방',floor:0,side:1,color:'#d4a584',icon:'◉',desc:'보도자료와 홍보 콘텐츠를 준비하는 방',docs:[['홍보 콘텐츠 기획안','화성 SIA 컴퍼니를 소개하는 콘텐츠 계획이에요.','누구에게 전할지 정하기|핵심 메시지 한 줄 쓰기|사진과 문구 구성하기'],['보도자료 초안','알리고 싶은 소식을 읽기 쉽게 정리해요.','제목과 첫 문장 다듬기|일시와 장소 확인|사실과 의견 구분하기']]},
 {id:'haida',name:'하이다방',floor:1,side:0,color:'#93acbb',icon:'✳',desc:'H-AIDA의 협력 아이디어가 모이는 방',docs:[['H-AIDA 협력 메모','함께할 일을 찾는 게임용 협력 메모예요.','참여자의 생각 듣기|협력할 주제 찾기|역할과 일정을 정리하기'],['H-AIDA 정례회의 자료','정례회의 준비 순서를 모아두었어요.','안건 취합|자료 검토|후속 과제 기록']]},
 {id:'challenge',name:'AI화성챌린지방',floor:1,side:1,color:'#a8b783',icon:'⚑',desc:'문제를 발견하고 해결책을 실험하는 방',docs:[['AI화성챌린지 제안서','작은 문제를 해결하는 아이디어를 제안해요.','일상의 불편 찾기|해결 아이디어 만들기|작게 실험하고 돌아보기'],['챌린지 발표 노트','도전의 과정을 이야기로 정리했어요.','문제와 목표 설명|실험 결과 소개|다음 개선점 제시']]},
 {id:'council',name:'의회방',floor:2,side:0,color:'#ad9cbb',icon:'⚖',desc:'질문과 답변, 보고 자료를 정리하는 방',docs:[['의회 설명 자료','설명을 간결하게 정리하는 연습 문서예요.','핵심 내용을 먼저 말하기|근거와 수치 확인|질문에 맞춰 설명하기'],['예상 질의 메모','여러 관점의 질문을 생각해 보는 메모예요.','예상 질문 모으기|확인할 자료 표시|답변의 근거 정리']]},
 // Keep the original room ID so previously collected documents remain collected.
 {id:'personal',name:'개선방',floor:2,side:1,color:'#c1b08d',icon:'✦',desc:'업무의 불편을 발견하고 개선안을 실험하는 방',docs:[['업무 개선 계획서','반복되는 불편을 찾아 더 나은 방법을 설계해요.','불편한 업무 과정 기록|개선 목표와 방법 정하기|작게 시험할 일정 세우기'],['개선 결과 기록','바꾸기 전과 후를 비교하며 다음 개선점을 찾아요.','개선 전후 결과 비교|사용자 의견 확인|다음에 바꿀 점 정리']]}
];
export const SAVE_KEY='hwaseong:sia-company:v1';
export function documentId(building,room,index){return `${building}:${room}:${index}`}
export const ALL_DOCUMENTS=BUILDINGS.flatMap(b=>ROOMS.flatMap(r=>r.docs.map((d,i)=>({id:documentId(b.id,r.id,i),title:d[0],intro:d[1],steps:d[2].split('|'),building:b.id,buildingName:b.name,room:r.id,roomName:r.name,floor:r.floor,icon:r.icon,index:i}))));
export function loadProgress(storage){try{const raw=JSON.parse(storage.getItem(SAVE_KEY)||'{}');return {found:[...new Set((Array.isArray(raw.found)?raw.found:[]).filter(id=>ALL_DOCUMENTS.some(d=>d.id===id)))],building:BUILDINGS.some(b=>b.id===raw.building)?raw.building:null,floor:Number.isInteger(raw.floor)&&raw.floor>=0&&raw.floor<3?raw.floor:0}}catch{return {found:[],building:null,floor:0}}}
export function collect(progress,id){if(!ALL_DOCUMENTS.some(d=>d.id===id)||progress.found.includes(id))return false;progress.found.push(id);return true}
export function floorRoom(x,z,floor){if(z>7)return null;return ROOMS.find(r=>r.floor===floor&&r.side===(x<0?0:1))||null}
