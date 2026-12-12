export const cars=[
 {name:'SIA GT',color:'#cb1128',price:0,top:65,acc:11,grip:1,style:'기본형'},
 {name:'웨이브 RS',color:'#09bdd4',price:3600,top:67,acc:12.5,grip:1.32,style:'코너링 특화'},
 {name:'솔라 V8',color:'#ffae18',price:7600,top:73,acc:14,grip:1.12,style:'가속 특화'},
 {name:'오로라 X',color:'#9764ff',price:14500,top:78,acc:15,grip:1.4,style:'그랜드 투어러'}
];
const key='sia.race.career.1';
export function read(){
 const s={cash:0,owned:[0],car:0,ranks:Array(40).fill(0),final:0,time:0};
 try{
  const v=JSON.parse(localStorage.getItem(key));
  if(v&&Array.isArray(v.ranks)&&v.ranks.length===40&&v.owned?.includes(v.car)&&cars[v.car])return v;
 }catch{}
 return s;
}
const points=[0,15,12,10,8,7,6,5,4,3,2,1];
export function cup(s,k){
 const ranks=s.ranks.slice(k*10,k*10+10),score=ranks.reduce((sum,r)=>sum+points[r],0);
 const count=ranks.filter(Boolean).length;
 return {count,score,won:count===10&&score>=100};
}
export const trophies=s=>[0,1,2,3].filter(k=>cup(s,k).won).length;
export function choose(i,buy=false){
 const s=read(),car=cars[i];
 if(!car)return false;
 if(!s.owned.includes(i)){
  if(!buy||s.cash<car.price)return false;
  s.cash-=car.price;s.owned.push(i);
 }
 s.car=i;
 try{localStorage.setItem(key,JSON.stringify(s));return true}catch{return false}
}
export function settle(id,rank,seconds,final){
 const s=read(),k=Math.floor(id/10);
 if(rank<1||rank>11||!Number.isInteger(rank)||!(seconds>0)||final&&(id!==29||trophies(s)!==4))throw Error('경주 결과 오류');
 const before=cup(s,k).won;
 let bonus=0;
 if(final){
  if(rank===1&&s.final!==1)bonus=10000;
  s.final=Math.min(s.final||12,rank);
  s.time=Math.min(s.time||Infinity,seconds);
 }else{
  s.ranks[id]=Math.min(s.ranks[id]||12,rank);
  if(!before&&cup(s,k).won)bonus=3000;
 }
 const prize=[0,1800,1200,900,700,600,500,450,400,350,300,250][rank]*(final?2:1);
 s.cash+=prize+bonus;
 let saved=true;
 try{localStorage.setItem(key,JSON.stringify(s))}catch{saved=false}
 return {s,prize,bonus,saved};
}

// Upgrades belong to each car. Old saves without a tuning table start at level zero.
export const parts=['엔진','타이어','부스터'];
export const costs=[500,900,1400,2000,2800];
export function levels(s,i=s.car){
 return parts.map((_,j)=>{
  const n=s.tuning?.[i]?.[j];
  return Number.isInteger(n)&&n>=0&&n<=costs.length?n:0;
 });
}
export function performanceSpec(i,up=[0,0,0]){
 const c=cars[i],[engine,tire,boost]=up;
 return {...c,top:c.top+engine*1.8,acc:c.acc+engine*.65,
  grip:c.grip*(1+tire*.09),braking:1+tire*.055,
  duration:3.125+boost*.45,charge:1+boost*.085,extra:24+boost*1.6};
}
export function upgrade(car,part,expected){
 const s=read(),up=levels(s,car),cost=costs[expected];
 if(s.car!==car||!s.owned.includes(car)||!Number.isInteger(part)||!cost||up[part]!==expected||s.cash<cost)return false;
 up[part]++;s.cash-=cost;
 s.tuning={...s.tuning,[car]:up};
 try{localStorage.setItem(key,JSON.stringify(s));return true}catch{return false}
}
