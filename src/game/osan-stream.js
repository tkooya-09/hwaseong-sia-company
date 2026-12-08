import * as T from './three.module.js';
import {MAIN_ROAD} from './hwaseong-map.js';
import {MAP,toWorld} from './layout.js';
import {DONGTAN_STREETS,distanceToSegments} from './dongtan-streets.js';
// Schematic game watercourse: increasing map Y is south / down the map.
export const OSAN_POINTS=[[1040,230],[1042,370],[1042,430],[990,500],[995,600],[1020,710]];
export const STREAM_WIDTH=18;
// Exactly three distinct crossings; no overlapping diagonal bridge slabs.
const crossings=[
 {name:'북쪽 돌다리',x:1040+2*42/140,y:272,ux:1,uy:0,halfLength:23,halfWidth:11.5},
 {name:'중앙 돌다리',x:1042,y:390,ux:1,uy:0,halfLength:23,halfWidth:23},
 {name:'남쪽 돌다리',x:994.75,y:595,ux:1,uy:0,halfLength:23,halfWidth:11.5}
];
export const STREAM_BRIDGES=crossings;
export const nearStream=(x,y,pad=0)=>distanceToSegments(x,y,OSAN_POINTS)<STREAM_WIDTH/2+pad;
export function onStreamBridge(x,y){return crossings.some(c=>{const dx=x-c.x,dy=y-c.y;return Math.abs(dx*c.ux+dy*c.uy)<=c.halfLength+2&&Math.abs(-dx*c.uy+dy*c.ux)<=c.halfWidth})}
export const inStreamWater=(x,y)=>nearStream(x,y,2)&&!onStreamBridge(x,y);
export function paintStream(g){g.save();g.lineCap='round';g.lineJoin='round';for(const [width,color] of [[40,'#b3c49a'],[28,'#d7ceb0'],[22,'#8bb4a9'],[18,'#67b5bd']]){g.beginPath();OSAN_POINTS.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.strokeStyle=color;g.lineWidth=width;g.stroke()}g.restore()}
export function createStream({town,group,box,label,landmarks}){
 const p=group(0,0);p.name='osan-stream-bridges';
 for(const c of crossings){
  const b=group(c.x,c.y);b.name='stone-bridge-'+crossings.indexOf(c);b.userData.crossing=c.name;
  const length=c.halfLength*2*MAP.scale,width=c.halfWidth*2*MAP.scale;
  box(b,'#999b91',0,.09,0,length,.18,width);
  // Flush approaches and staggered granite paving keep walking continuous.
  for(let x=-length/2+.38,row=0;x<length/2;x+=.78,row++)for(let z=-width/2+.3;z<width/2;z+=.62){const slab=box(b,(row+Math.round(z*10))%3?'#c5c4b7':'#b3b5ad',x,.195,z,.75,.035,.59);slab.userData.stonePaving=true}
  for(const side of [-1,1]){const z=side*(width/2+.14);box(b,'#b0b2a6',0,.52,z,length,.65,.24);box(b,'#dddbcd',0,.88,z,length+.18,.13,.34);for(let x=-length/2+.2;x<length/2;x+=1.05){box(b,'#989d93',x,.45,z,.035,.5,.26);box(b,'#d3d1c3',x,.98,z,.35,.3,.38)}}
  for(const side of [-1,1])box(b,'#9da394',side*length*.32,-.26,0,.5,.55,width*.9);
  const sign=group(c.x+30,c.y-16);label(sign,c.name,0,1.5,0,6,'#656b61');
 }
 const flow=new T.Group();flow.name='osan-water-flow';town.add(flow);const foam=[];for(let i=0;i<20;i++){const m=new T.Mesh(new T.PlaneGeometry(.04,.6),new T.MeshBasicMaterial({color:'#ddf6e5',transparent:true,opacity:.48,depthWrite:false}));m.rotation.x=-Math.PI/2;flow.add(m);foam.push(m)}
 const lengths=OSAN_POINTS.slice(1).map((b,i)=>Math.hypot(b[0]-OSAN_POINTS[i][0],b[1]-OSAN_POINTS[i][1])),total=lengths.reduce((a,b)=>a+b,0);
 const marker=group(1061,405);label(marker,'오산천',0,1.4,0,7,'#367c86');const v=toWorld(1061,405);landmarks.push({key:'stream-osan',label:'오산천',kind:'landmark',x:v.x,z:v.z,mapX:1061,mapY:405,description:'동탄여울공원 서쪽의 하천을 테마로 한 오산천입니다. 물살은 지도 위쪽에서 아래쪽으로 흐르고, 도로와 만나는 곳의 다리로 건널 수 있어요. 실제 하천 경로를 단순화한 게임 지도입니다.'});
 return {animate(t,reduced){foam.forEach((m,i)=>{let d=(i/foam.length*total+(reduced?0:t*8))%total,j=0;while(j<lengths.length-1&&d>lengths[j])d-=lengths[j++];const a=OSAN_POINTS[j],b=OSAN_POINTS[j+1],f=d/lengths[j],x=a[0]+(b[0]-a[0])*f+Math.sin(i*3)*4,y=a[1]+(b[1]-a[1])*f,v=toWorld(x,y);m.position.set(v.x,.12,v.z);m.rotation.z=-Math.atan2(b[0]-a[0],b[1]-a[1]);m.visible=!onStreamBridge(x,y)})}};
}
