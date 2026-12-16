import {stats,towns,districtNames,districtIndex} from './civic-towns.js'
export const regions=[['all','화성시 전체'],...districtNames.map((n,i)=>[String(i),n]),...towns.map(n=>[n,n])]
export const sectors=[
 ['교통','출근 셔틀','20~64세 내국인','대',40,700,'평일 아침 한 번에 40명씩 운행합니다.'],
 ['복지','방문 상담','65세 이상 내국인','팀',160,500,'하루 8명씩 월 20일 방문합니다.'],
 ['교육','방과 후 교실','6~14세 내국인','반',20,300,'한 달 과정 한 반에 20명이 참여합니다.'],
 ['지역경제','상권 이용권','사업체 종사자','묶음',100,200,'100명에게 월 2만 원씩 지급합니다.']
]
export function simulate(code,rate,units){
 if(!regions.some(([id])=>id===code)||!Number.isInteger(rate)||rate<1||rate>20||!Array.isArray(units)||units.length!==4||!units.every(n=>Number.isInteger(n)&&n>=0&&n<=20))throw new RangeError('입력 범위를 확인하세요.')
 const people=towns.filter(t=>code==='all'||t===code||String(districtIndex(t))===code).map(t=>stats[t])
 const sum=(a,b)=>people.reduce((total,row)=>total+row.slice(a,b).reduce((x,y)=>x+y,0),0)
 const bases=[sum(4,9),sum(9,10),sum(2,3),sum(0,1)]
 return sectors.map(([sector,title,group,unit,capacity,cost,how],i)=>{
  const target=bases[i],need=Math.round(target*rate/100),before=Math.min(need,capacity),after=Math.min(need,(1+units[i])*capacity)
  return {sector,title,group,unit,how,target,need,before,after,left:need-after,delta:after-before,expense:units[i]*cost,capacity,cost,extra:units[i]}
 })
}
