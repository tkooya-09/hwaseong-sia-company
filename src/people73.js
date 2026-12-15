import {style} from './styles72.js'

// Match the nine age bins in life-data. Counts are art variants, not population weights.
export const bands=['유아','어린이·학생','청소년','20대','30대','40대','50대','60~64세','65세 이상']
const starts=[0,4,12,20,34,48,62,74,80,100]
const ages=[3,6,15,20,30,40,50,60,65,90]
const names=[
 '우주 하늘 로운 별이',
 '지안 소율 도현 유진 은우 채아 태민 나은',
 '선우 가온 정우 예린 은호 다은 지환 해솔',
 '현준 지민 찬우 예지 윤재 다영 동현 소희 건희 은채 진우 민지 성민 유빈',
 '재원 세영 준영 지혜 정훈 다혜 태현 서연 기훈 혜원 성준 현지 수현 수진',
 '민석 미경 동욱 지영 영진 선영 준호 은정 진혁 수경 성호 미연 경민 주희',
 '상훈 정희 영수 연희 경호 경희 재호 은주 동식 명희 태수 혜진',
 '영호 정숙 대식 영미 철수 현숙',
 '종수 순자 병철 옥자 상철 명자 정식 영자 덕수 복희 만호 경자 광수 순희 성일 정순 영길 숙자 태식 금자'
].join(' ').split(' ')
const palette='186b69 c25b48 366595 923e53 748043 824f87 d7832c 2c485b 427e9c af795e 295a52 755e49 556093 78404e 239693 855747 3c6090 81578c 4a6548 9f5a33'.split(' ')
const dark='251f27 553730 35303b 614038 332226 372b33 624631 292538'.split(' ')
const grey='8a8180 e2dfda 49454b a2a1a5 6d6564 c0b5a5 574e49 e9ddd2 8e898b 504449'.split(' ')
const outfits=[[0,2,4,9],[2,0,4,1,3,9,7,5],[3,4,1,0,9,7,6,8],[1,0,6,4,7,5,9,2,3,8],[6,7,9,5,0,4,8,1,2],[7,6,5,9,1,4,8,0],[6,5,7,1,9,8,4],[5,6,7,9,1],[5,6,7,9,1,8,4,0]]
export const citizens=names.map((name,id)=>{
 const band=starts.findLastIndex(n=>id>=n),j=id-starts[band],n=starts[band+1]-starts[band]
 const age=ages[band]+Math.floor((ages[band+1]-ages[band])*j/n)
 const i=(id*7+2*band)%20,options=outfits[band]
 const look=style(i,(id*7+3*band)%30,options[j%options.length]+10*((band+Math.floor(j/3))%3))
 look.band=band
 look.hair='#'+(band===8?grey[j%10]:band>=6&&j%3===0?grey[(j+2)%10]:dark[(id+band*3)%8])
 look.coat='#'+palette[(id*3+band*7)%20]
 look.glasses=(id*7%10)<[0,2,3,3,3,3,4,4,5][band]
 look.pack=band<3||look.o%10===7||id%11===0
 look.moustache=!look.girl&&band>=5&&j%6===2
 look.badge=band>=3&&band<8&&[1,6,9].includes(look.o%10)
 return {id,name,age,band,look,build:(id*3+band)%5,size:[.56,.79,.96,1,1,.99,.98,.97,.94][band]*(.975+(j*7%6)*.01)}
})
export function bandFor(age){return Math.max(0,ages.slice(0,-1).findLastIndex(a=>age>=a))}
export function variant(seed,band){
 // Mix IDs so the repeating household roles do not fix gender or styling.
 let x=(seed|0)^0x7639b1
 x=Math.imul(x^(x>>>16),0x7feb352d)
 x=Math.imul(x^(x>>>15),0x846ca68b)
 x=(x^(x>>>16))>>>0
 if(!Number.isInteger(band)||band<0||band>8)band=3+(x>>>16)%4
 return starts[band]+x%(starts[band+1]-starts[band])
}
