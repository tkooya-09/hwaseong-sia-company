import {regions,sectors,simulate} from './sectors.js'
import {districtIndex,towns} from './civic-towns.js'
import {isCaseRequest} from './civic-guide.js'
import {series} from './series.js'
export const fmt=n=>n.toLocaleString('ko-KR')
export function parsePlan(search){
 const p=new URLSearchParams(search)
 const bounded=(k,min,max,def)=>{const v=p.get(k);return /^\d{1,3}$/.test(v)&&+v>=min&&+v<=max?+v:def}
 return {region:regions.some(([id])=>id===p.get('region'))?p.get('region'):'all',kind:bounded('kind',0,3,1),rate:bounded('rate',1,20,5),units:bounded('units',0,200,2)}
}
export const encoded=plan=>new URLSearchParams(parsePlan(new URLSearchParams(plan))).toString()
export function predict(values){
 const drift=a=>Math.max(0,Math.round(a.at(-1)+(a.at(-1)-a[0])/(a.length-1)))
 const errors=[0,0]
 for(let i=3;i<values.length;i++){
  errors[0]+=Math.abs(values[i]-values[i-1])
  errors[1]+=Math.abs(values[i]-drift(values.slice(0,i)))
 }
 const trend=errors[1]<errors[0]
 return {trend,estimate:trend?drift(values):values.at(-1),mae:errors.map(n=>n/(values.length-3))}
}
export function outlook(input){
 const plan=parsePlan(new URLSearchParams(input)),{region,kind,rate,units}=plan
 const [sector,title,group,unit,cap,cost,how]=sectors[kind]
 const area=regions.find(([k])=>k===region)[1]
 const list=towns.filter(t=>region==='all'||t===region||String(districtIndex(t))===region)
 const values=kind===3?[]:Array.from({length:6},(_,m)=>list.reduce((v,t)=>v+series[t][m][kind],0))
 const projected=values.length?predict(values):{estimate:simulate(region,rate,[0,0,0,0])[3].target,trend:false,mae:[]}
 const need=Math.round(projected.estimate*rate/100),after=Math.min(need,cap*(units+1)),before=Math.min(need,cap)
 const left=need-after,more=Math.ceil(left/cap),expense=units*cost
 const method=kind===3?'2024년 종사자 수 고정':projected.trend?'월평균 증감 반영':'전월 유지'
 const basis=kind===3?'2024년 관측 '+fmt(projected.estimate)+'명 고정':
  '11월 관측 '+fmt(values.at(-1))+'명 · 12월 전망 '+fmt(projected.estimate)+'명'
 const options=[
  area+' '+title+' 모의실험입니다. '+rate+'%가 참여하면 '+fmt(need)+'명 중 '+fmt(after)+'명을 지원하고 '+fmt(left)+'명이 남습니다.',
  '기본 1'+unit+'에 '+units+unit+(unit==='대'?'를':'을')+' 추가하면 월 '+fmt(expense)+'만 원이 더 듭니다. 추가 1'+unit+'당 '+fmt(cost)+'만 원으로 가정했어요.',
  left?'남은 '+fmt(left)+'명까지 지원하려면 '+fmt(more)+unit+(unit==='대'?'를':'을')+' 더 편성해야 합니다. 월 '+fmt(more*cost)+'만 원이 더 필요합니다.':'가정한 수요를 모두 지원할 수 있어요. 추가 편성은 필요하지 않습니다.',
  group+' · '+basis+'. 희망률 '+rate+'%를 가정했습니다. '+how,
  kind===3?'2024년 화성시 사업체 종사자 자료를 사용합니다. 월별 인구 추세를 적용하지 않습니다.':'화성시 2026년 6~11월 연령별 내국인 인구로 12월을 추정했습니다. 선택 방식은 ‘'+method+'’입니다.',
  kind===3?'연도별 비교 자료가 없어 오차를 산출하지 않았습니다.':'9~11월 인구를 한 달씩 예측했을 때 평균 절대오차는 전월 유지 '+projected.mae[0].toFixed(1)+'명, 월평균 증감 반영 '+projected.mae[1].toFixed(1)+'명입니다. 방식 선택에 쓴 3개월의 오차이며 12월 오차와 실제 신청 오차는 아직 알 수 없습니다.',
  '이 화면은 정책 실험입니다. 지원 자격, 사업 시행 여부, 신청 결과를 확인하거나 접수할 수 없습니다.'
 ]
 return {...plan,...projected,basis,method,area,sector,title,group,unit,cap,cost,how,values,need,after,before,left,more,expense,options}
}
const topics=[/출근|셔틀|버스|교통|통근/,/방문상담|어르신|노인상담|복지정책/,/방과후|교실|교육정책|돌봄교실/,/상권|이용권|지역경제/]
export function topic(q){
 return topics.findIndex(r=>r.test(q.replace(/\s/g,'')))
}
// Do not answer hypothetical inputs with the current slider values.
export function planWarning(raw){
 const q=raw.normalize('NFKC').replace(/\s/g,'')
 if(topics.filter(r=>r.test(q)).length>1)return '두 가지 이상 사업이 포함되어 있습니다. 한 번에 한 사업만 선택해 주세요.'
 if(/%|퍼센트|[0-9]프로|(?:희망률|참여율|추가편성|예산)(?:을|를|이|은|는)?[0-9]|(?:[0-9]|다섯|여섯|일곱|여덟|아홉|[한두세네열])(?:팀|반|대(?!상)|묶음|만원|억원|단위)|[0-9]명/.test(q))
  return '질문으로 계산 조건이 바뀌지 않습니다. 정책 실험에서 희망률과 추가 편성 수를 직접 설정한 뒤 결과를 확인해 주세요.'
 return ''
}
// Explicit city scope must supersede a previously selected district or town.
export function questionRegion(q,fallback){
 const compact=q.replace(/\s/g,'')
 const local=towns.filter(t=>compact.includes(t))
 const groups=regions.slice(1,5).filter(([,name])=>compact.includes(name))
 const city=/화성시전체|화성특례시전체|시전체|화성전역|화성시전역|전체지역/.test(compact)
 if(local.length>1||groups.length>1||city&&(local.length||groups.length))return null
 if(local.length&&groups.length&&String(districtIndex(local[0]))!==groups[0][0])return null
 return city?'all':local[0]??groups[0]?.[0]??fallback
}
export const singleArea='한 번에 한 지역만 선택해 주세요. 현재 실험 조건은 유지됩니다.'
export function intent(q){
 q=q.replace(/\s/g,'')
 if(isCaseRequest(q)||/지급일|실제시행|언제시작|시행일|신청기간|개인별|대상여부/.test(q))return 6
 if(/접수|신청|자격|승인|제출|대상자|연락처|등록해/.test(q))return 6
 if(/오차|정확|신뢰|믿어/.test(q))return 5
 if(/근거|출처|자료|데이터|기준일/.test(q))return 4
 if(/더필요|더늘|다도우|전부도우|모두도우|전원|전부지원|모두받|전부받|더있어야|추가로|해소|더배치|다지원|모두지원/.test(q))return 2
 if(/예산|비용|돈|얼마|원인가/.test(q))return 1
 if(/계산|산출|산정|가정|비율/.test(q))return 3
 if(/몇명|대기|수요|남아|부족|요약|예상|지원규모/.test(q))return 0
 return -1
}
