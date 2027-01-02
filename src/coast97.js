// Approximate visual anchors in WGS84. Includes project sights, town-guide,
// civic-places and OSM-derived points (© OpenStreetMap contributors, ODbL).
// A route always targets a reachable road, never a surveyed parking entrance.
export const places=`매향리_평화생태공원 126.751567 37.044631 meadow 평화의 들판과 바닷바람
화성방조제 126.714743 37.088421 causeway 화성호와 바다가 갈라지는 길
궁평항 126.68127 37.11603 port 서해 낙조와 방파제
제부도_바닷길 126.63672912 37.17636584 causeway 섬으로 이어지는 물길
제부해수욕장 126.61813 37.16437 beach 긴 백사장과 파도
전곡항 126.65028 37.18653 marina 하얀 요트가 모이는 마리나
매바위 126.6194 37.159 rock 물가에 솟은 바위 기둥
제부항 126.6221 37.1795 light 빨간 등대와 선착장
동탄여울공원 127.088 37.205 meadow 도심의 잔디 광장
동탄호수공원 127.10658 37.16938 lake 호수와 수변 산책로
라크몽 127.1057 37.166 mall 호숫가 복합문화공간
사강시장 126.7392 37.217 market 골목을 따라 늘어선 가게
고정리_공룡알화석산지 126.79411 37.24735 egg 갈대 사이 백악기 공룡알
우음도 126.812 37.276 reed 시화호의 넓은 초지
용주사 127.00495 37.2123 temple 단청과 겹처마
융건릉 126.99056 37.21222 tomb 숲에 둘러싸인 왕릉
보통리저수지 126.97734 37.19467 lake 물가에 비치는 나무
비봉습지공원 126.84624 37.25903 reed 물새와 갈대 군락
누림아트홀 126.82857 37.198895 hall 남양의 공연문화 공간
화성호 126.7384 37.098 reed 철새가 머무는 호수
화성종합경기타운 126.9242565 37.1375437 arena 타원형 경기장과 관람석
우리꽃식물원 126.882 37.11303 glass 한옥 지붕을 닮은 온실
제암리_순국_유적 126.89361 37.12611 memorial 독립운동을 기억하는 공간
발안만세시장 126.903 37.132 market 발안의 전통시장
동탄센트럴파크 127.06 37.205 meadow 반송동의 넓은 산책로
메타폴리스 127.0716 37.204 tower 동탄의 고층 스카이라인
서해랑_전곡승강장 126.653 37.185 cable 바다를 건너는 케이블카
송산_포도밭_일대 126.726 37.212 vine 포도 덩굴과 과수원
당성 126.705 37.196 fort 산등성이를 두른 성벽
봉담호수공원 126.951361 37.219547 lake 호수와 도심 숲
기배역사공원 126.983631 37.214684 meadow 숲 사이의 역사 산책길
반월물빛공원 127.062528 37.237455 lake 산책로와 수변 녹지
홍사용문학관 127.075498 37.205338 hall 문학과 만나는 작은 전시관
솔빛공원 127.071471 37.196709 pine 솔숲과 오솔길
손바닥공원 127.056667 37.209432 meadow 주택가 속 녹지
도담공원 127.117781 37.202728 pine 도심의 나무 그늘
선납숲공원 127.107632 37.2114 pine 언덕을 따라 이어지는 숲
화성예술의전당 127.086337 37.192657 hall 도시와 공연이 만나는 곳
장지2호공원 127.114588 37.160474 meadow 동탄 남쪽 녹지
동탄다올공원 127.134547 37.17857 pine 산책길과 나무
다람산공원 127.03296 37.216026 pine 병점의 숲길
병점노을공원 127.032992 37.202438 meadow 저녁빛에 물드는 공원
병점근린공원 127.045684 37.211269 pine 주거지 사이 쉼터
어천저수지 126.917061 37.255011 lake 수면 위에 비치는 하늘
수노을중앙공원 126.817232 37.28197 meadow 새솔동의 녹지
마도근린공원 126.790109 37.181718 pine 마도면의 녹지
초록산 126.95616 37.08551 hill 양감면의 숲과 능선
대남산 126.841103 37.083863 hill 장안면의 산자락
궁평해송길 126.685 37.124 beach 바다 옆 소나무
정남도서관 126.982839 37.168403 hall 책과 함께 쉬어가는 곳
동탄역 127.097 37.2 station 철도 환승 거점
롯데백화점_동탄점 127.098 37.199 mall 역 앞 상업시설
병점역 127.033 37.207 station 철도역
동탄테크노밸리 127.095 37.212 tower 산업단지
삼성전자_화성사업장_일대 127.073 37.222 factory 외곽 도로
기아_화성공장_일대 126.782 37.085 factory 외곽 도로
화성시청 126.8314048 37.199565 hall 남양 행정 중심
만세구청 126.924772 37.136217 hall 향남
효행구청 126.959338 37.209216 hall 봉담
병점구청 127.035982 37.208779 hall 병점
동탄구청 127.0967 37.19723 hall 동탄
송산면_행정복지센터 126.739155 37.217875 hall 송산`.split('\n').map((line,i)=>{
 const [name,x,y,kind,...note]=line.split(' ')
 return {no:i+1,label:name.replaceAll('_',' '),coords:[+x,+y],kind,detail:note.join(' '),scenic:true}
})
// Whole metres on the directed game network, checked by scripts/journey97.mjs.
const metres=[
 26993,12003,9044,18113,8190,43196,9380,11082,10586,11913,35816,7450,42270,40542,56588,
 8922,3016,5923,17360,15639,6953,14866,13605,15854,45605
]
export const courses=[
 ['서해안 노을길',1,2,3,49,4,5],
 ['바다 위 드라이브',6,4,7,5,8],
 ['동탄 야경길',51,52,9,38,10,11],
 ['공룡탐험길',12,13,14,45],
 ['정조 효행길',53,15,16,17],
 ['자연힐링길',44,18,19,46,20],
 ['가족 나들이길',21,22,23,24],
 ['동탄 신도시길',51,54,37,33,25,26],
 ['서해안 요트길',62,6,27],
 ['송산 포도길',12,28,29,6],
 ['평화역사길',23,48,1,20],
 ['카페 감성길',30,17,16,31],
 ['미래산업길',54,55,32,56],
 ['행정기관 순례길',57,58,59,60,61],
 ['화성 동서 대종주',51,53,30,57,12,4,5],
 // Append only. Saved rally records use 40 + the array index as their key.
 ['동탄 가로수길',51,40,10],
 ['병점 숲길 스프린트',41,43,35],
 ['솔빛 스카이라인',34,26,32],
 ['비봉 물새길',45,18,30],
 ['초록산 꽃길',47,22,48],
 ['융건릉 역사숲길',31,16,41],
 ['제부도에서 궁평항까지',7,4,3],
 ['발안장터와 보통리 물길',24,50,17],
 ['우음도 갈대길',46,14,45],
 ['두 호수 대장정',10,50,22,20]
].map(([title,...ids],i)=>({title,id:i+1,metres:metres[i],stops:ids.map(n=>places[n-1])}))
export function itinerary(query){
 const route=courses.find(c=>String(c.id)===query.get('journey'))
 if(route)return route
 const spot=places.find(p=>String(p.no)===query.get('landmark'))
 return spot&&{title:spot.label,stops:[spot]}
}
// Share original edge references with the driver. Leave manual driving unchanged.
const safeViews=new WeakMap()
export function tourRoads(net){
 if(safeViews.has(net))return safeViews.get(net)
 const safe=e=>!net.tourExcluded?.has(e)&&(!net.tourArea||net.tourArea[e.a]&&net.tourArea[e.b])
 const view=Object.create(net)
 view.edges=net.edges.filter(safe)
 view.outgoing=net.outgoing.map(a=>a.every(o=>safe(o.edge))?a:a.filter(o=>safe(o.edge)))
 safeViews.set(net,view)
 return view
}
