// Approximate destination anchors. Travel ends on the nearest reachable road.
// Visitor guide: https://www.hscity.go.kr/www/intro/trstMap.jsp
export const sights=[
 ['lake','동탄호수공원','공원','호숫가 산책로와 루나쇼',127.10658,37.16938,'dongtan'],
 ['yeoul','동탄여울공원','공원','동탄역 서쪽의 넓은 잔디밭',127.088,37.205,'dongtan'],
 ['central','동탄센트럴파크','공원','반송동 도심 속 산책 코스',127.06,37.205,'dongtan'],
 ['jebu','제부도','바다','바닷길을 건너 만나는 섬과 해변',126.61813,37.16437],
 ['gung','궁평항','바다','해송과 서해 낙조를 만나는 항구',126.68127,37.11603],
 ['marina','전곡항','바다','요트가 모이는 마리나와 뱃놀이 축제',126.65028,37.18653],
 ['fossil','고정리 공룡알화석산지','자연','백악기 공룡의 흔적을 찾아가는 길',126.79411,37.24735],
 ['wetland','비봉습지공원','자연','갈대와 물새가 어우러진 생태 산책로',126.84624,37.25903],
 ['garden','우리꽃식물원','자연','한옥 모양 온실에서 만나는 우리 꽃',126.882,37.11303],
 ['royal','융건릉','역사','사도세자와 정조의 왕릉을 잇는 숲길',126.99056,37.21222,'byeongjeom'],
 ['temple','용주사','역사','정조가 아버지를 기리며 세운 사찰',127.00495,37.2123,'byeongjeom'],
 ['jeam','제암리 3·1운동 순국 유적','역사','독립운동의 역사를 기억하는 곳',126.89361,37.12611]
].map(([id,name,type,description,x,y,district])=>({id,name,type,description,point:[x,y],district}));
// Additional landscape exhibits with a drive destination. Keep the gallery catalogue unique.
export const driveSights=[...sights,
 {id:'dangseong',name:'화성 당성',type:'역사',description:'성곽과 구봉산 산길',point:[126.713293,37.196209]},
 {id:'botong',name:'보통리저수지',type:'자연',description:'저수지와 수변 정자',point:[126.974798,37.192433]},
 {id:'pinebeach',name:'궁평리 해수욕장',type:'바다',description:'해송 숲과 전망 데크',point:[126.683242,37.125246]}
];
export function visit(sight){
 try{localStorage.setItem('sia-sight:'+sight.id,'1');return true;}catch{return false;}
}
export function visited(sight){
 try{return localStorage.getItem('sia-sight:'+sight.id)==='1';}catch{return false;}
}
