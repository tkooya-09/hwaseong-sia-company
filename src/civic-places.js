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
export const civic=[
 {id:'cityhall',name:'화성시청',point:address('cityhall'),floors:5},
 {id:'ai-center',name:'AI혁신센터',point:address('ai-center'),floors:4},
 {id:'dongtan-office',name:'동탄구청',point:point(-25,308)},
 ...centers.map(([building,x,z],i)=>({id:'dongtan'+(i+1),building,name:'동탄'+(i+1)+'동 행정복지센터',point:point(x,z)})),
 {id:'gibae',name:'기배동 행정복지센터',point:address('gibae')},
 {id:'stadium',name:'화성종합경기타운',point:address('stadium')}
];
export const civicLabel=s=>s.name.replace(' 행정복지센터','');
const anchors=civic.map(s=>[s,(s.point[0]-127.097)*88600,(37.2-s.point[1])*111195]);
export function civicBuilding(ring){
 for(const [s,x,z] of anchors){
  if(Math.abs(x-ring[0][0])>160||Math.abs(z-ring[0][1])>160)continue;
  let inside=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
   const [a,b]=ring[i],[u,v]=ring[j];
   if((b>z)!==(v>z)&&x<(u-a)*(z-b)/(v-b)+a)inside=!inside;
  }
  if(inside)return s;
 }
}
