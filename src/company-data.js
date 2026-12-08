import {ROOMS_PER_ZONE,roomLocal,layoutFor} from './interior-layout.js';
export const BUILDINGS=[
 {id:'cityhall',key:'birth',name:'화성시청',short:'시청',icon:'🏛',color:'#437b72',subtitle:'본관 · 민원동 · 의회동 · 별관',levels:['1F','2F','3F','4F','5F'],entryFloor:1},
 {id:'ai-center',key:'ai-center',name:'AI혁신센터',short:'AI센터',icon:'✳',color:'#497e9d',subtitle:'사진을 반영한 4층 AI혁신센터',levels:['1F','2F','3F','4F'],entryFloor:3},
 {id:'gibae',key:'gibae',name:'기배동 주민센터',short:'기배동',icon:'🌿',color:'#8a9655',subtitle:'이웃과 연결되는 생활 공간',levels:['1F','2F','3F'],entryFloor:0},
 {id:'stadium',key:'youth',name:'향남 종합경기타운',short:'경기타운',icon:'🏟',color:'#b18a59',subtitle:'함께 도전하는 활기찬 공간',levels:['1F','2F','3F'],entryFloor:0}
];
export const BASE_ROOMS=[
 {id:'meeting',name:'회의실',floor:0,side:0,color:'#899b98',icon:'▤',desc:'ㄷ자형 책상과 프로젝터가 있는 회의 공간',docs:[['회의 안건서','다음 회의에서 다룰 주제를 모은 문서예요.','회의 목적 정리|논의할 안건 확인|참석자 역할 나누기'],['회의 결과 기록','회의가 끝난 뒤 결정한 일을 정리했어요.','주요 논의 요약|결정 사항 기록|다음 일정 확인']]},
 {id:'press',name:'홍보언론방',floor:0,side:1,color:'#d4a584',icon:'◉',desc:'보도자료와 홍보 콘텐츠를 준비하는 방',docs:[['홍보 콘텐츠 기획안','화성 SIA 컴퍼니를 소개하는 콘텐츠 계획이에요.','누구에게 전할지 정하기|핵심 메시지 한 줄 쓰기|사진과 문구 구성하기'],['보도자료 초안','알리고 싶은 소식을 읽기 쉽게 정리해요.','제목과 첫 문장 다듬기|일시와 장소 확인|사실과 의견 구분하기']]},
 {id:'haida',name:'하이다방',floor:1,side:0,color:'#93acbb',icon:'✳',desc:'H-AIDA의 협력 아이디어가 모이는 방',docs:[['H-AIDA 협력 메모','함께할 일을 찾는 게임용 협력 메모예요.','참여자의 생각 듣기|협력할 주제 찾기|역할과 일정을 정리하기'],['H-AIDA 정례회의 자료','정례회의 준비 순서를 모아두었어요.','안건 취합|자료 검토|후속 과제 기록']]},
 {id:'challenge',name:'AI화성챌린지방',floor:1,side:1,color:'#a8b783',icon:'⚑',desc:'문제를 발견하고 해결책을 실험하는 방',docs:[['AI화성챌린지 제안서','작은 문제를 해결하는 아이디어를 제안해요.','일상의 불편 찾기|해결 아이디어 만들기|작게 실험하고 돌아보기'],['챌린지 발표 노트','도전의 과정을 이야기로 정리했어요.','문제와 목표 설명|실험 결과 소개|다음 개선점 제시']]},
 {id:'council',name:'의회방',floor:2,side:0,color:'#ad9cbb',icon:'⚖',desc:'질문과 답변, 보고 자료를 정리하는 방',docs:[['의회 설명 자료','설명을 간결하게 정리하는 연습 문서예요.','핵심 내용을 먼저 말하기|근거와 수치 확인|질문에 맞춰 설명하기'],['예상 질의 메모','여러 관점의 질문을 생각해 보는 메모예요.','예상 질문 모으기|확인할 자료 표시|답변의 근거 정리']]},
 // Keep the original room ID so previously collected documents remain collected.
 {id:'personal',name:'개선방',floor:2,side:1,color:'#c1b08d',icon:'✦',desc:'업무의 불편을 발견하고 개선안을 실험하는 방',docs:[['업무 개선 계획서','반복되는 불편을 찾아 더 나은 방법을 설계해요.','불편한 업무 과정 기록|개선 목표와 방법 정하기|작게 시험할 일정 세우기'],['개선 결과 기록','바꾸기 전과 후를 비교하며 다음 개선점을 찾아요.','개선 전후 결과 비교|사용자 의견 확인|다음에 바꿀 점 정리']]}
];

export const SOURCES={organization:'https://www.hscity.go.kr/www/intro/ctyhllInfo/orgnztInfo/orgnztInfo01.jsp',floors:'https://www.hscity.go.kr/www/intro/ctyhllInfo/ctyhllGdcc/ctyhllGdcc01.jsp',checked:'2026-12-08'};
// Official names, with game rooms for departments in other buildings. No staff or private records.
const GROUPS=[
 ['공보·감사·전략','#689c9d','소식을 전하고 시정의 방향을 점검', ['언론담당관','홍보담당관','감사관','트램건설추진단','기본사회담당관']],
 ['기획조정실','#7696ba','계획과 제도, 정보 기반을 정비',['정책기획관','균형발전과','의회법무과','군공항대응과','정보통신과']],
 ['안전건설실','#c48d69','안전한 도시와 생활 기반을 조성',['안전정책과','재난대응과','건설과','도로과']],
 ['자치행정국','#7fa68c','시민과 행정을 연결',['행정지원과','자치분권과','시민협력과','인사과','민원여권과','행정종합관찰관']],
 ['재정국','#b6a16e','도시 살림과 공공재산을 관리',['예산재정과','세정과','징수과','회계과','재산관리과']],
 ['돌봄복지국','#ba8caa','돌봄과 일상 지원을 함께 설계',['복지정책과','통합돌봄과','장애인복지과','중장년노인과','위생정책과']],
 ['성평등가족국','#bca1c0','가족과 세대의 성장을 지원',['저출생대응과','영유아보육과','아동친화과','청년청소년과','이주민지원과']],
 ['농정해양국','#9baa71','농업과 바다, 생명 자원을 연결',['농업정책과','농식품유통과','축산정책과','동물보호과','해양수산과']],
 ['교통국','#719eb8','편리한 이동을 설계',['철도전략과','주차물류과','차량등록과']],
 ['도시정책실','#8d9daa','도시 공간의 미래를 계획',['도시정책과','도시계획상임기획단','도시개발과','신도시조성과','토지정보과']],
 ['기업투자실','#bd996f','기업과 지역경제의 성장을 지원',['기업지원과','투자유치과','지역경제과','노사협력과']],
 ['문화관광국','#c19382','문화와 역사를 발견',['문화예술과','문화유산과','독립기념관','관광진흥과']],
 ['교육체육국','#82abac','배움과 건강한 도전을 지원',['교육지원과','평생학습과','도서관정책과','체육진흥과','전국체전추진단']],
 ['주택국','#aa9b85','살기 좋은 주거 환경을 조성',['주택정책과','공동주택과','건축과','공공건축과']],
 ['기후에너지환경국','#83a98a','지속 가능한 도시 환경을 설계',['기후환경정책과','신재생에너지과','물환경생태과','자원순환과','환경지도과']]
];
const OFFICIAL_FLOORS={
 0:['도시개발과','신도시조성과'],
 1:['감사관','징수과','세정과','도시계획상임기획단','장애인복지과','중장년노인과','위생정책과','공동주택과','이주민지원과','토지정보과','민원여권과'],
 2:['정책기획관','행정지원과','도로과','건설과','환경지도과','재산관리과'],
 3:['정보통신과','행정종합관찰관','청년청소년과','저출생대응과','홍보담당관','언론담당관','통합돌봄과','주차물류과','균형발전과','의회법무과','아동친화과','영유아보육과','군공항대응과','시민협력과'],
 4:['기후환경정책과','자치분권과','자원순환과','건축과','기본사회담당관','인사과','주택정책과','회계과','예산재정과'],
 5:['안전정책과','복지정책과','재난대응과','도시정책과']
};
const ANNEX=['의회법무과','아동친화과','영유아보육과','군공항대응과','시민협력과','도로과','건설과','환경지도과','재산관리과'];
const CIVIL=['공동주택과','이주민지원과','토지정보과','민원여권과'];
function office(id,name,floor,group,color,theme,location='게임용 교류 공간'){
 return {id,name,floor,group,color,icon:'▣',location,desc:group+' · '+theme+'하는 탐험방',docs:[
 [name+' 업무 노트',theme+'하는 과정의 핵심을 찾는 게임용 문서예요.','시민의 불편과 요구 정리|확인할 자료와 협력 과제 찾기|실행할 작은 과제 제안'],
 [name+' 협업 기록','부서 사이의 협력을 정리하는 게임용 기록이에요.','함께 해결할 문제 정리|역할과 진행 일정 확인|결과와 다음 개선점 기록']
 ]};
}
const cityOffices=GROUPS.flatMap(([group,color,theme,names],gi)=>names.map((name,i)=>{
 const known=Object.entries(OFFICIAL_FLOORS).find(([,names])=>names.includes(name));
 const floor=known?Number(known[0]):1+(gi%5);
 return {...office('dept-'+name,name,Math.max(0,floor-1),group,color,theme,known?(ANNEX.includes(name)?'별관':CIVIL.includes(name)?'민원동':'본관'):'외부 부서 · 게임용 교류 공간'),sourceFloor:known?(floor===0?'B1':floor+'F'):null};
}));
const cityBase=BASE_ROOMS.map(r=>({...r,floor:({meeting:1,press:2,haida:2,challenge:3,council:1,personal:3})[r.id],group:'SIA 업무방',location:'게임용 업무 공간'}));
const aiBase=BASE_ROOMS.map(r=>({...r,floor:({meeting:3,press:0,haida:2,challenge:3,council:1,personal:2})[r.id],group:'SIA 업무방',location:'게임용 업무 공간'}));
const aiOffices=[
 office('server','서버실',0,'기반시설','#7995a6','도시 데이터를 안전하게 연결','공식 안내 1층 · 가상 체험'),
 office('control','관제센터',1,'도시관제','#6b9da1','도시 상황을 살피고 대응','공식 안내 2층 · 가상 체험'),
 office('ai-strategy','AI스마트전략실',2,'AI 전략','#7b9fae','AI로 도시 문제를 해결','공식 안내 3층'),
 office('ai-hub','AI허브',2,'AI 협력','#9eacc1','아이디어와 협력 과제를 공유','3층 · 게임용 배치'),
 office('mobility','대중교통과',3,'교통국','#7eacc0','편리한 대중교통을 설계','공식 안내 4층'),
 office('industry','첨단산업과',3,'기업투자실','#ad9cc0','미래 산업과 혁신을 지원','공식 안내 4층'),
 office('transport','교통정책과',3,'교통국','#7dabb9','이동 정책과 교통 체계를 설계','공식 안내 4층'),
 office('ai-lab','AI랩',3,'AI 교육','#99b57f','실습으로 AI 활용 방법을 학습','4층 · 게임용 배치')
];
function assignZones(rooms,buildingId){const counts={};return rooms.map(r=>{const slot=counts[r.floor]||0;counts[r.floor]=slot+1;return {...r,buildingId,zone:Math.floor(slot/ROOMS_PER_ZONE),slot:slot%ROOMS_PER_ZONE,row:Math.floor((slot%ROOMS_PER_ZONE)/2),side:slot%2}})}
export const BUILDING_ROOMS=Object.fromEntries(BUILDINGS.map(b=>[b.id,assignZones(b.id==='cityhall'?[...cityBase,...cityOffices]:b.id==='ai-center'?[...aiBase,...aiOffices]:BASE_ROOMS.map(r=>({...r,group:'SIA 업무방',location:'게임용 업무 공간'})),b.id)]));
export const ROOMS=BASE_ROOMS; // Backwards compatible catalogue; use roomsFor for a building.
export const roomsFor=id=>BUILDING_ROOMS[id]||[];
export const buildingFor=id=>BUILDINGS.find(b=>b.id===id);
export const floorLabel=(id,f)=>buildingFor(id)?.levels[f]||'';
export const zonesFor=(id,f)=>{const zones=[...new Set(roomsFor(id).filter(r=>r.floor===f).map(r=>r.zone))];return zones.length?zones:[0]};
export const zoneRooms=(id,f,z)=>roomsFor(id).filter(r=>r.floor===f&&r.zone===z);
export const SAVE_KEY='hwaseong:sia-company:v1';
export function documentId(building,room,index){return `${building}:${room}:${index}`}
export const ALL_DOCUMENTS=BUILDINGS.flatMap(b=>roomsFor(b.id).flatMap(r=>r.docs.map((d,i)=>({id:documentId(b.id,r.id,i),title:d[0],intro:d[1],steps:d[2].split('|'),building:b.id,buildingName:b.name,room:r.id,roomName:r.name,floor:r.floor,zone:r.zone,icon:r.icon,index:i}))));
export const TOTAL_ROOMS=Object.values(BUILDING_ROOMS).reduce((n,rooms)=>n+rooms.length,0);
export const OFFICIAL_DEPARTMENT_COUNT=cityOffices.length+4;
export function loadProgress(storage){try{
 const raw=JSON.parse(storage.getItem(SAVE_KEY)||'{}'),b=buildingFor(raw.building);
 let floor=Number.isInteger(raw.floor)&&raw.floor>=0?raw.floor:0;
 if(b?.id==='cityhall'&&(raw.layoutVersion??1)<3)floor=Math.max(0,floor-1);
 if(!b||floor>=b.levels.length)floor=0;
 let zone=Number.isInteger(raw.zone)&&raw.zone>=0?(raw.layoutVersion>=2?raw.zone:Math.floor(raw.zone/3)):0;
 if(!zonesFor(b?.id,floor).includes(zone))zone=0;
 return {found:[...new Set((Array.isArray(raw.found)?raw.found:[]).filter(id=>ALL_DOCUMENTS.some(d=>d.id===id)))],building:b?.id||null,floor,zone};
 }catch{return {found:[],building:null,floor:0,zone:0}}}
export function collect(progress,id){if(!ALL_DOCUMENTS.some(d=>d.id===id)||progress.found.includes(id))return false;progress.found.push(id);return true}
export function floorRoom(x,z,floor,building='gibae',zone=0){return zoneRooms(building,floor,zone).find(r=>{const p=roomLocal(r,x,z);const l=layoutFor(building);return Math.abs(p.x)<l.halfWidth&&p.z>l.back&&p.z<l.front})||null}
