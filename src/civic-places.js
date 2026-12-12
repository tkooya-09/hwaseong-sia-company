import {facilities} from './facilities.js?v=school196';
import {GEO_LOCATIONS} from './game/geo-locations.js';
const address=id=>[GEO_LOCATIONS[id].lon,GEO_LOCATIONS[id].lat];
const point=(x,z)=>[127.097+x/88600,37.2-z/111195];
// OSM building outlines in dongtan-game.gz, matched with dongtan-buildings.json.
// Dongtan 4 shares the community complex, https://www.hscity.go.kr/dongtan/dtTown/dongtan04/dongtan04Guide.jsp
const centers=[
 [226,-2212.6,-714.4],[1166,-2186,345.4],[7329,-3401.8,-1115.9],
 [853,1351.5,22.3],[8312,619.7,-1137],[9080,-629.05,958.5],
 [8840,1158.9,3283],[1201,734.67,4187],[5811,3678.4,2127.5]
];
// District membership: https://www.hscity.go.kr/www/intro/ctyhllInfo/hsFax/department.jsp
// Approximate OSM centres (© OpenStreetMap contributors, ODbL). Namyang uses
// the new Hwaseong City Hall Station-ro site, not the old office to its north.
const additional=[
 ['만세구',[
  ['manse','만세구청',126.924772,37.136217],
  ['ujeong','우정읍',126.815434,37.089842],
  ['hyangnam','향남읍',126.920319,37.132457],
  ['namyang','남양읍',126.821389,37.193601],
  ['mado','마도면',126.769654,37.205532],
  ['songsan','송산면',126.739155,37.217875],
  ['seosin','서신면',126.708783,37.166559],
  ['paltan','팔탄면',126.904765,37.162111],
  ['jangan','장안면',126.831344,37.079776],
  ['yanggam','양감면',126.945585,37.081571],
  ['saesol','새솔동',126.818735,37.28132]
 ]],
 ['효행구',[
  ['hyohaeng','효행구청',126.959338,37.209216],
  ['maesong','매송면',126.909163,37.252327],
  ['bongdam','봉담읍',126.950013,37.219972],
  ['bibong','비봉면',126.873567,37.235316],
  ['jeongnam','정남면',126.970953,37.159974]
 ]],
 ['병점구',[
  ['byeongjeom','병점구청',127.035982,37.208779],
  ['jinan','진안동',127.034986,37.213367],
  ['byeongjeom1','병점1동',127.037258,37.206837],
  ['byeongjeom2','병점2동',127.043002,37.211498],
  ['banwol','반월동',127.060607,37.233095],
  ['hwasan','화산동',127.014845,37.206153]
 ]]
];
export const newOffices=additional.flatMap(([gu,list])=>list.map(([key,label,lon,lat])=>({
 id:key+'-office',gu,name:label.endsWith('구청')?label:label+' 행정복지센터',point:[lon,lat],
 ...(key==='jangan'?{dropoff:[126.83067811,37.07871367]}:{})
})));
export const civic=[
 {id:'cityhall',name:'화성시청',point:address('cityhall'),floors:5},
 {id:'ai-center',name:'AI혁신센터',point:address('ai-center'),floors:4},
 {id:'dongtan-office',gu:'동탄구',name:'동탄구청',point:point(-25,308)},
 ...centers.map(([building,x,z],i)=>({id:'dongtan'+(i+1),building,gu:'동탄구',name:'동탄'+(i+1)+'동 행정복지센터',point:point(x,z)})),
 {id:'gibae',gu:'효행구',name:'기배동 행정복지센터',point:address('gibae')},
 {id:'stadium',name:'화성종합경기타운',point:address('stadium')},
 ...newOffices
];
export const civicLabel=s=>s.name.replace(' 행정복지센터','');
const anchors=[...civic,...facilities].map(s=>[s,(s.point[0]-127.097)*88600,(37.2-s.point[1])*111195]);
const buckets=new Map(),cell=(x,z)=>Math.floor(x/320)*10000+Math.floor(z/320);
for(const anchor of anchors){
 const [,x,z]=anchor;
 for(const a of [-160,160])for(const b of [-160,160]){
  const key=cell(x+a,z+b);
  if(!buckets.has(key))buckets.set(key,[]);
  buckets.get(key).push(anchor);
 }
}
export function civicBuilding(ring){
 for(const [s,x,z] of buckets.get(cell(...ring[0]))||[]){
  if(Math.abs(x-ring[0][0])>160||Math.abs(z-ring[0][1])>160)continue;
  let inside=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
   const [a,b]=ring[i],[u,v]=ring[j];
   if((b>z)!==(v>z)&&x<(u-a)*(z-b)/(v-b)+a)inside=!inside;
  }
  if(inside)return s;
 }
}
