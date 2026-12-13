import {current} from './revision.js'
const {finish,chamfer}=await import(current('./finish.js'))
const {extra,collection}=await import(current('./collection.js'))
// Each series has ten sizes and five construction variants. Units are metres.
export const streetGroups={
 지하시설:'맨홀 통신맨홀 상수도맨홀 가스밸브함 사각점검구 빗물받이 측구덮개 배수로 집수정 환기구'.split(' '),
 전력통신:'전봇대 변압기 철탑 배전함 통신함 기지국 공중전화부스 전선릴 지중선표지주 태양광패널'.split(' '),
 도로안전:'가드레일 중앙분리대 방음벽 충격흡수대 과속방지턱 시선유도봉 반사경 안전콘 차선규제봉 방호블록'.split(' '),
 보행시설:'볼라드 보행난간 횡단보도그늘막 음향신호기 보행버튼 바닥신호등 안전펜스 경사로 보행육교 징검다리'.split(' '),
 교통안내:'정지표지 진입금지표지 일방통행표지 주차표지 횡단보도표지 공사표지 이정표 도로명판 전광판 교통섬'.split(' '),
 정류주차:'택시승강장 정류소표주 도착정보판 주차정산기 주차스토퍼 전기차충전기 자전거보관소 킥보드거치대 버스승차대 주차유도등'.split(' '),
 공공편의:'우체통 휴지통 분리수거함 의류수거함 무인택배함 공공화장실 음수대 공중시계 게시판 관광지도'.split(' '),
 소방관리:'소화전 소화기함 비상벨 제설함 모래주머니 공사바리케이드 이동식조명 작업발판 공사안전벽 도로청소함'.split(' '),
 공원조경:'가로수보호판 수목지주대 원형화분 목재플랜터 돌담 파고라 피크닉탁자 분수대 연못 데크길'.split(' '),
 거리조명:'보행등 쌍등가로등 정원등 매립등 투광등 태양광등 경관조명 장식등 전통등 터널등'.split(' '),
}
export const shopGroups={
 생활소매:'편의점 슈퍼마켓 과일가게 정육점 수산시장 채소가게 반찬가게 쌀가게 건강식품점 유기농매장'.split(' '),
 카페제과:'카페 베이커리 디저트카페 아이스크림가게 도넛가게 떡집 전통찻집 주스전문점 초콜릿가게 로스터리'.split(' '),
 한식분식:'음식점 한식당 분식집 국밥집 김밥집 칼국수집 순두부집 냉면집 고깃집 죽전문점'.split(' '),
 세계음식:'중식당 일식당 초밥집 피자가게 햄버거집 파스타집 치킨집 쌀국수집 카레집 샌드위치가게'.split(' '),
 차량서비스:'주유소 세차장 정비소 타이어점 차량전시장 렌터카센터 오토바이매장 자전거매장 경정비소 수소충전소'.split(' '),
 생활서비스:'세탁소 미용실 이발소 안경점 사진관 부동산 여행사 열쇠집 수선집 꽃집'.split(' '),
 쇼핑문화:'서점 문구점 완구점 의류매장 신발가게 잡화점 가구매장 전자제품점 악기점 화장품가게'.split(' '),
 의료건강:'약국 치과 한의원 동물병원 내과의원 소아과의원 안과의원 재활센터 건강검진센터 의료기기점'.split(' '),
 운동여가:'헬스장 요가원 태권도장 당구장 볼링장 탁구장 실내골프장 키즈카페 만화카페 노래연습장'.split(' '),
 업무교육:'은행 우편취급국 공유오피스 스터디카페 미술학원 음악학원 영어학원 독서실 인쇄소 공방'.split(' '),
}
export const types='시청 구청 혁신센터 학교 아파트 도서관 병원 상가 호텔 사무실 버스정류장 가로등 신호등 벤치 울타리 안내판 자전거거치대 화단 정자 주차차단기'.split(' ').concat(extra.flat(),'흙 잔디 나뭇잎 보도블록 점자블록 경계석 아스팔트 차선 횡단보도 배수구'.split(' '),Object.values(streetGroups).flat(),Object.values(shopGroups).flat(),'어린이 학생 시민 어르신 회사원 의사 요리사 소방관 건설작업자 등산객'.split(' '))
export const paints={파랑:'2761bc',빨강:'ce4035',초록:'268562',노랑:'edb832',주황:'eb7538',보라:'8663bf',흰색:'fffaf2',검정:'242e3e',분홍:'e98899',회색:'8794a4'}
export function read(s){
 const t=s.replace(/사람|인물/,"시민").replace(/커피숍|커피전문점/g,'카페').replace(/빵집/g,'베이커리').replace(/자동차정비소/g,'정비소').replace(/자동차전시장/g,'차량전시장').replace(/전신주/g,'전봇대').replace(/맨홀뚜껑/g,'맨홀').replace(/라바콘/g,'안전콘').replace(/블럭/g,'블록').replace(/나무잎|낙엽/g,'나뭇잎').replace(/^(도로|차도)(?=\s*([0-9]|$))/,'아스팔트').replace(/\s/g,'').replace(/버스승강장|버스정류소|정류장(?!버스)/,m=>m==='정류장'?m:'버스정류장').replace(/자동차|승용차/,'스포츠카').replace(/빌딩|(?<!공유)오피스/,'사무실').replace(/아파트단지/,'아파트')
 const k=types.reduce((best,x,i)=>t.toUpperCase().includes(x)&&x.length>(types[best]?.length||0)?i:best,t.includes('정류장')?10:-1)
 if(k<0)throw Error('아래 목록의 종류를 한 가지 입력하세요. 예) 파란색 8층 아파트')
 const c=t.replace(/파란색?|청색/,'파랑').replace(/빨간색?|붉은/,'빨강').replace(/하얀|화이트/,'흰색').replace(/노란색?/,'노랑').replace(/검은색?|검정색/,'검정').replace(/녹색/,'초록')
 const n=Number(t.match(/(\d+)번/)?.[1]||1),f=Number(t.match(/(\d+)층/)?.[1]||0)
 if(n<1||n>(k<20?50:100)||f>40||/\b0층/.test(t)||f&&k>=10)throw Error('도시 모형은 1~50번, 나머지는 1~100번, 층수는 건물만 1~40층이에요.')
 return {k,n,f,color:Object.keys(paints).find(x=>c.includes(x)),solar:t.includes('태양광'),balcony:t.includes('발코니')||t.includes('베란다')}
}
export function design({k,n=1,f,color,solar,balcony,hd=true},emit){
 if(k>=20)return collection(k-20,n,paints[color],emit,hd)
 const i=(n-1)%10,j=Math.floor((n-1)/10),a=paints[color]||['147e87','cb623e','345db1','6e549e','54804c'][j],m='233849',g='427588',w='eaeae3',b='a8bec5',wood='c48a54',y='ffbe48',p=[]
 function B(c,x,h,z,X,H,Z,shape){
 if(emit){emit(c,x,h,z,X,H,Z,shape);return}
 const num=v=>Number(v.toFixed(5))
 p.push('p'+p.length+' = '+(shape||'box('+[X,Z,H].map(num)+')'+(hd?chamfer(X,H,Z,k):''))+' | move('+[x,-z,h].map(num)+')' +finish(c,k))
 }
 const sides=[-1,1],L=1+i*.12,U=1+j*.15
 if(k<10){
 const F=f||[5,3,4,4,12,3,6,2,9,7][k]+i,C=[7,5,6,9,4,5,7,4,5,6][k]+j,W=C*3.4,D=8+k*.56+i*.36,H=F*3.2,Z=D/2
 B(w,0,H/2,0,W,H,D);B(m,0,.18,0,W+.42,.36,D+.42)
 B(a,0,H+.22,0,W+.7,.44,D+.7);B(b,0,H+.49,0,W-.45,.12,D-.45)
 B(w,-W*.25,H+1.35,-1,3.7,1.7,3);B(m,-W*.25,H+2.25,-1,4,.16,3.3)
 for(let r=0;r<F;r++){
 const h=r*3.2+1.77
 for(const d of sides){
 B(g,0,h,d*(Z+.04),W-.6,1.85,.13)
 B('76a7b8',0,h+.58,d*(Z+.12),W-.65,.43,.06)
 B(k===4?w:b,0,h-1,d*(Z+.15),W+.12,.18,.42)
 if(k===4||balcony){B(w,0,h-.98,d*(Z+.57),W+.18,.19,1.35);B(a,0,h-.51,d*(Z+1.18),W,.72,.09)}
 B(g,d*(W/2+.02),h,0,.1,1.87,D-.86)
 }
 }
 for(const d of sides){
 for(let l=0;l<=C;l++)B(l%3===0?a:w,l*3.4-W/2,H/2,d*(Z+.19),k===8?.55:.28,H,.36)
 for(let l=-1;l<=1;l++)B(a,d*(W/2+.1),H/2,l*D*.32,.32,H,.36+j*.12)
 }
 const E=Z+1.43
 B(m,0,1.5,E,3.85,3,.5)
 for(const d of sides){B('86bdca',d*.8,1.38,E+.26,1.51,2.76,.08);B(w,d*2.25,1.56,E+1,.23,3.12,.23)}
 B(a,0,3.13,E,5.6,.28,3.65);B(b,0,.1,E+.78,5.9,.2,2.48)
 if(k<3||k===5){B(g,0,H*.5+.95,Z+.7,4.4,H-1.9,1.03);for(let l=-2;l<=2;l++)B(w,l,H*.5+1.6,Z+1.24,.1,H-3.2,.16)}
 if(k===3){B(w,0,H+1.7,Z-.2,4.5,3.5,1);B(m,0,H+1.8,Z+.4,0,0,0,'cyl(1.3,0.24) | rot(90,0,0)');B(y,0,H+2.16,Z+.6,.14,.82,.12);B(y,.35,H+1.8,Z+.6,.8,.15,.12)}
 if(k===6){B('dc4040',0,H+1.74,Z,.8,3,.5);B('dc4040',0,H+1.74,Z,3,.8,.5)}
 if(k===7)for(let l=0;l<C*2;l++)B(l%2?w:a,1.7*l-W/2+.85,2.8,Z+.68,1.7,.32,1.43)
 if(solar||k===2||j===3)for(let l=0;l<4;l++)B('254875',W*.23,H+.72,-3+l*1.84,W*.4,.18,1.68)
 if(hd){
  for(const side of sides){
   B('c6d8da',side*.13,1.43,E+.36,.058,.68,.071)
   for(let u=0;u<3;u++)B('a8bec5',side*(W*.29+u*.42),H+.84,1.82,.29,.62,.85)
   B('233849',side*(W/2-.21),H+.71,0,.102,.43,D)
   for(let r=0;r<F;r++)B('a8bec5',side*(W/2+.18),r*3.2+.73,0,.38,.105,D-.27)
  }
  for(let q=-2;q<=2;q++)B('f6da97',q*.93,3.016,E+1.53,.56,.095,.122)
 }
 if(k===9||k===8)B(a,W*.28,H*.52,0,W*.16,H*1.1,D+.85)
 }else if(k===10||k===18){
 const X=3.1*L,Z=k===18?X:1.65,h=2.44*U
 B(b,0,.09,0,X+.45,.18,Z+.4)
 for(const d of sides)for(const e of sides)B(m,d*(X/2-.14),h/2,e*(Z/2-.13),.14,h,.14)
 B(a,0,h,0,X+.55,.2,Z+.55)
 if(k===10){B(g,0,h*.51,-.78,X-.3,h-.45,.09);B(y,-X*.32,h-.28,.84,.78,.23,.12)}
 else for(let r=1;r<=4;r++)B(a,0,h+.19*r,0,X*(1-.19*r),.2,Z*(1-.19*r))
 B(wood,0,.65,-Z*.22,X-.52,.16,.49)
 for(const d of sides)B(m,d*X*.28,.39,-Z*.22,.12,.52,.37)
 }else if(k===11||k===12){
 const h=3.6*U
 B(m,0,h/2,0,.16,h,.16);B(a,0,.37,0,.34,.74,.34);B(m,L/2,h,0,L+.15,.14,.14)
 if(k===11){B(a,L,h,0,.84,.22,.38);B('fff1ba',L,h-.14,0,.73,.09,.32)}
 else {B(m,L,h-.36,0,1.32,.56,.42);['ef453c','ffc836','27b684'].forEach((c,l)=>B(c,L+(l-1)*.42,h-.36,.23,0,0,0,'cyl(0.16,0.12) | rot(90,0,0)'))}
 }else if(k===13){
 for(const d of sides){B(m,d*L*.59,.24,0,.12,.48,.56);B(a,d*L*.59,.57,-.24,.1,.89*U,.09)}
 for(let r=0;r<4;r++)B(wood,0,.51,r*.15-.22,L*1.68,.09,.135)
 for(let r=0;r<3+j;r++)B(a,0,.67+.13*r,-.24,L*1.68,.11,.09)
 }else if(k===14||k===15){
 for(const d of sides)B(m,d*L,.85*U,0,.11,1.7*U,.12)
 if(k===14){for(let r=0;r<2;r++)B(a,0,(.36+r*1.2)*U,0,L*2,.13,.11);for(let r=1;r<9+i;r++)B(b,L*(2*r/(9+i)-1),.96*U,0,.055,1.2*U,.06)}
 else {B(a,0,1.49*U,0,2.26*L,1.1*U,.16);for(let r=0;r<3;r++)B(w,-.18*L,(1.24+.24*r)*U,.1,L*(1+r*.22),.072,.05)}
 }else if(k===16){
 B(m,0,.05,0,2*L,.1,.54)
 for(let r=0;r<=i+3;r++){const x=L*(2*r/(i+3)-1);for(const d of sides)B(a,x,.35*U,d*.19,.06,.7*U,.06);B(a,x,.7*U,0,.06,.07,.44)}
 }else if(k===17){
 B(a,0,.3*U,0,L*2,.6*U,.93);B(wood,0,.61*U,0,L*2+.1,.1,1.03)
 for(let r=0;r<5+i;r++)B(r%2?'398056':'6b9a43',L*(2*r/(5+i)-.82),.74*U,0,.36,(r%3+1)*.21,.63)
 }else if(k===19){
 B(a,0,.62*U,0,.48,1.24*U,.48);B(m,0,1.18*U,0,.54,.24,.54);B(w,L*1.5,U,.3,3*L,.14,.1)
 for(let r=0;r<6;r++)B('de4235',L*(.28+r*.5),U,.3,.22,.15,.12)
 }
 if(hd){
  if(k===10||k===18){
   const X=3.1*L,Z=k===18?X:1.65,h=2.44*U
   for(const d of sides)for(const e of sides)B(b,d*(X/2-.14),.267,e*(Z/2-.13),.237,.196,.235)
   for(let r=-4;r<=4;r++)B(k===10?'fff1ba':wood,r*X*.097,h-.135,0,.083,.072,Z-.26)
   if(k===10)for(let r=-1;r<=1;r++)B(m,r*X*.235,h*.51,-.711,.038,h-.41,.053)
  }
  if(k===11||k===12){
   for(let r=0;r<3;r++)B(b,0,.83+r*.107,0,.19,.043,.19)
   B(b,0,.058,0,.48,.116,.48)
   if(k===12)B(m,L,3.6*U-.061,.226,1.39,.041,.37)
  }
  if(k===13)for(const d of sides)for(let r=0;r<4;r++)B(b,d*L*.59,.557,r*.15-.22,.029,.012,.029)
  if(k===14||k===15)for(const d of sides)B(b,d*L,1.71*U,0,.158,.056,.168)
  if(k===16)for(const d of sides)B(y,0,.102,d*.232,2*L,.012,.034)
  if(k===17)for(let r=1;r<5;r++)B(wood,0,r*U*.114,.471,2*L,.028,.025)
  if(k===19)for(let r=0;r<4;r++)B(m,0,.31+r*.062,.244,.329,.022,.018)
 }
 return p.join('\n')
}

