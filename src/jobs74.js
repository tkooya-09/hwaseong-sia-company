import {citizens,bandFor} from './people73.js'
import {style} from './styles72.js'
export const jobs=[
 ['농부','농장','작물 돌보기','수확물 정리',390,960,'#598351',2],
 ['경찰관','지구대','지역 순찰','주민 상담',440,1040,'#264a78',1],
 ['교사','학교','수업','수업 준비',445,980,'#914d67',5],
 ['공무원','행정복지센터','민원 상담','행정 업무',460,1080,'#376075',6],
 ['회사원','사무실','팀 회의','자료 작성',450,1060,'#525679',6],
 ['우편집배원','우체국','우편물 분류','우편 배달',410,990,'#ba3739',7],
 ['의사','병원','오전 진료','오후 진료',450,1060,'#e1f3f6',6],
 ['요리사','식당','식재료 손질','조리',550,1170,'#f2e8d7',2],
 ['소방관','소방서','안전 훈련','시설 점검',430,1030,'#d85523',7],
 ['건설작업자','공사 현장','현장 작업','마감 점검',375,990,'#d89229',7]
].map(([name,site,am,pm,start,end,color,suit],id)=>({id,name,site,am,pm,start,end,color,suit}))
export function ageOf(i){
 const a=Math.floor(i/10)
 return [6+a%6,12+a%7,40+a%9,67+a%19,41+a%10,32+a%13,30+a%11,31+a%25,21+a%37,33+a%24][i%10]
}
export function occupation(i){
 const j=i%10,a=Math.floor(i/10)
 return jobs[j===2?a%3:j===4?3+a%3:j>=5&&j<=8?j+1:-1]
}
export function workerType(i){
 const job=occupation(i)
 if(!job)return null
 const a=Math.floor(i/10)
 return 100+job.id*10+(job.id<6?Math.floor(a/3):a)%10
}
const names=[
 '성재 미숙 진호 현정 석진 수미 인호 정은 재민 선미',
 '현수 유정 상현 지선 민규 하경 경수 다정 민호 윤정',
 '태경 예진 주원 세은 준석 정민 호준 소연 종현 예원',
 '영민 혜림 준수 하영 성우 연진 승우 은영 대현 미정',
 '영준 수빈 재현 보람 준혁 서희 태윤 민아 이준 효진',
 '원석 다현 동민 희진 선호 은지 시윤 정아 민건 세진',
 '현민 소라 주혁 설아 태훈 아영 진수 유리 석현 유경',
 '유준 아진 지훈 연아 민우 진아 승현 효주 재훈 채린',
 '준성 지은 윤호 애리 민성 연주 재욱 슬기 강준 소영',
 '준우 한솔 시훈 민정 성훈 소정 진성 나영 지석 주연'
].join(' ').split(' ')
export const workers=Array.from({length:100},(_,n)=>{
 const job=jobs[Math.floor(n/10)],k=n%10
 const personId=job.id<6?(k*3+job.id%3)*10+(job.id<3?2:4):k*10+job.id-1
 const band=bandFor(ageOf(personId))
 const look=style((k+job.id*6)%20,(k*7+job.id*11)%30,job.suit+(k%3===1?10:0))
 Object.assign(look,{band,coat:job.color,pack:job.id===5,badge:[2,3,4].includes(job.id),glasses:k===2||k===7,hair:['#322330','#5d3930','#232739','#302224','#734b39'][k%5]})
 return {id:n+100,personId,job,look,band,name:names[n],age:ageOf(personId),size:.97+.014*(k%5),build:(Math.floor(personId/10)*7+personId%10*3+Math.floor(personId/100))%5}
})
export const models=[...citizens,...workers]
export const aids=['','유모차','휠체어','지팡이','자전거']
export function aidFor(seed,band){
 const u=(Math.imul(seed,2654435761)>>>0)%40
 if(band>=7&&u<10)return 3
 if(band>=2&&u===12)return 2
 if(band>=3&&band<=5&&u<4)return 1
 if(band>=2&&band<=6&&u>=36)return 4
 return 0
}
