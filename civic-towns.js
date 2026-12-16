// 화성시 2024년 기준 사업체조사 표 3 전체산업 종사자, 2026.11 만 1세 단위 내국인 인구 합산
// https://www.hscity.go.kr/www/user/bbs/BD_selectBbs.do?q_bbsCode=1023&q_bbscttSn=20260220101224906
// https://www.hscity.go.kr/www/user/bbs/BD_selectBbs.do?q_bbsCode=1019&q_bbscttSn=20261202114732850
// Workers, then residents aged 0–5, 6–14, 15–19, 20–29, 30–39, 40–49, 50–59, 60–64, 65+
export const stats={
 우정읍:[29454, 189, 681, 677, 1464, 1291, 2085, 3362, 1767, 4884],
 향남읍:[51697, 2764, 8177, 5490, 9744, 12156, 16480, 14303, 4711, 10607],
 남양읍:[47968, 2764, 4658, 2448, 6637, 10441, 9647, 9655, 4456, 9925],
 마도면:[19744, 43, 180, 141, 465, 595, 754, 1245, 816, 2119],
 송산면:[9971, 141, 368, 309, 680, 789, 1040, 1843, 1162, 3785],
 서신면:[10287, 52, 164, 129, 333, 522, 623, 1127, 1014, 2965],
 팔탄면:[39445, 78, 230, 182, 633, 790, 966, 1839, 1297, 3101],
 장안면:[24475, 85, 320, 277, 645, 702, 982, 1738, 1102, 3336],
 양감면:[18829, 29, 68, 74, 236, 309, 359, 661, 484, 1419],
 새솔동:[4095, 1751, 4192, 1656, 2025, 3972, 6215, 3952, 1436, 1972],
 봉담읍:[36995, 6378, 10456, 6288, 11843, 18632, 20091, 17643, 6735, 15043],
 매송면:[3540, 60, 156, 154, 542, 572, 556, 1161, 739, 2177],
 비봉면:[8508, 1172, 853, 365, 1269, 3966, 2389, 2146, 1310, 3267],
 정남면:[31829, 106, 282, 287, 840, 942, 1095, 2022, 1165, 3277],
 기배동:[6164, 519, 1137, 929, 1836, 1839, 2346, 3053, 1180, 2614],
 진안동:[17615, 2507, 4381, 2085, 6268, 9737, 9476, 7560, 2645, 5729],
 병점1동:[8754, 1494, 2838, 1802, 5737, 6526, 5833, 5738, 2087, 4676],
 병점2동:[4747, 529, 1856, 1837, 2952, 2290, 3649, 4363, 1304, 3164],
 반월동:[67985, 2226, 4308, 2338, 3438, 6718, 7338, 5263, 1975, 3542],
 화산동:[14955, 1276, 1799, 1234, 3428, 4500, 4514, 5087, 2281, 5275],
 동탄1동:[35378, 2376, 4880, 3259, 7106, 9254, 9032, 8224, 2313, 3524],
 동탄2동:[6647, 900, 4273, 3241, 3834, 3174, 6878, 6469, 1658, 3336],
 동탄3동:[7711, 1911, 3895, 2657, 5561, 7562, 7365, 5904, 1505, 3466],
 동탄4동:[6232, 2880, 7994, 4882, 4586, 7055, 12443, 8189, 1898, 2591],
 동탄5동:[45638, 3024, 4866, 2559, 4879, 10763, 9460, 6087, 1920, 4323],
 동탄6동:[31868, 2451, 5047, 2887, 6667, 9435, 9040, 6908, 1776, 2888],
 동탄7동:[12896, 3489, 7261, 3804, 5129, 10635, 12733, 7685, 2476, 4397],
 동탄8동:[6090, 3462, 5990, 2165, 2759, 8003, 9837, 4368, 1370, 2655],
 동탄9동:[8893, 4732, 7838, 3395, 5565, 13120, 13053, 7793, 2518, 4048],
}

export const towns=Object.keys(stats)
export const districtNames=['만세구','효행구','병점구','동탄구']
export function districtIndex(town){
 const i=towns.indexOf(town)
 return i<0?-1:i<10?0:i<15?1:i<20?2:3
}
export function parseVisit(params){
 const town=towns.includes(params.get('area'))?params.get('area'):'동탄4동'
 const raw=params.get('team')||''
 const team=/^[1-9]\d?,[1-9]\d?,[1-9]\d?$/.test(raw)?raw.split(',').map(Number):[]
 const month=Number(params.get('month'))
 const load=Number(params.get('load'))
 return {town,team:team.length===3&&team.reduce((a,b)=>a+b,0)<=12?team:[2,1,1],load:[1,1.5,2].includes(load)?load:1,month:Number.isInteger(month)&&month>=1&&month<=12?month:1}
}

// Preserve the existing synthetic families and IDs across city, room and situation board.
export function population(){
 const gu=districtIndex,sum=a=>a.reduce((x,y)=>x+y,0)
let seed=3026
function rand(){seed=Math.imul(seed,1664525)+1013904223>>>0;return seed/4294967296}
function pick(a){let k=rand()*sum(a);return a.findIndex(x=>(k-=x)<0)}
let citizens=[],acc=0,total=sum(Object.values(stats).flatMap(r=>r.slice(1)))
for(let t of towns){
 let [jobs,...ages]=stats[t],d=gu(t),family=0,end=0
 acc+=sum(ages)
 while(citizens.length<Math.round(acc*10000/total)){
 let i=citizens.length
 if(i>=end){family=i+1;end=i+1+Math.floor(rand()*4)}
 let age=pick(ages),job=age<3?0:age===8?1:2+pick([jobs/sum(ages)*3,2,1,.7]),work=job<2?t:towns[pick(towns.map(x=>stats[x][0]*(gu(x)===d?5:1)))],pay=Math.round([0,135,370,330,295,310][job]*(.8+rand()*.4))
 citizens.push({i,d,t,family,age,job,work,pay,mode:pick(d<2?[66,17,1,16]:[51,29,4,16]),taste:rand()})
 }}

 return citizens
}
export const groupByTown=people=>{
 const byTown=new Map(towns.map(t=>[t,[]]))
 for(const p of people)byTown.get(p.t).push(p)
 return byTown
}

export function packedTeams(records){
 return towns.map(t=>(records.get(t)||[2,1,1]).map(n=>n.toString(36)).join('')).join('')
}
export function readTeams(raw){
 const result=new Map()
 if(typeof raw!=='string'||raw.length!==towns.length*3||!/^[1-9a]+$/.test(raw))return result
 for(let i=0;i<towns.length;i++){
  const team=[...raw.slice(i*3,i*3+3)].map(x=>parseInt(x,36))
  if(team.reduce((a,b)=>a+b)>12)return new Map()
  result.set(towns[i],team)
 }
 return result
}
