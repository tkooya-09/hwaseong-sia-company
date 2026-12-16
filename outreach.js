import {stats,towns,districtNames,districtIndex} from './civic-towns.js'
export function calculate(code,r,n){
 if(!['all','0','1','2','3',...towns].includes(code)||!Number.isInteger(r)||r<1||r>20||!Number.isInteger(n)||n<0||n>12)return null
 const region=towns.filter(t=>code==='all'||code===t||String(districtIndex(t))===code)
 const name=code==='all'?'화성시 전체':towns.includes(code)?code:districtNames[Number(code)]
 const count=region.reduce((sum,t)=>sum+stats[t].slice(1).reduce((a,b)=>a+b,0),0)
 const older=region.reduce((sum,t)=>sum+stats[t][9],0)
 const wanted=Math.round(older*r/100),met=Math.min(wanted,(1+n)*160)
 return {name,count,older,wanted,met,rate:r,teams:n+1,more:Math.ceil((wanted-met)/160)}
}
