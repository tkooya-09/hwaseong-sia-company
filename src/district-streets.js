import {sidewalkSpace} from './road-runs91.js'
import {applyRegister} from './register84.js'
import {roadBends} from './road-curves.js?v=grade26'
import {extraSigns,attachSign} from './extra-signs.js';
import {streetJoins,verges} from './streetscape.js';
import {civicBuilding} from './civic-places.js?v=school196';
// OSM road and storefront records and projected residential geometry.
// See data/region/README.md for sources and reconstruction limits.
import * as T from './game/three.module.js';
import {roadClearance} from './drive-layout.js?v=auto12';
import {lanesFor} from './drive-layout.js?v=auto12';

const ranges=[[-49493, -34726], [-34725, -30591], [-30591, -27484], [-27484, -25637], [-25637, -24180], [-24179, -22474], [-22473, -21006], [-21006, -19274], [-19274, -17441], [-17441, -15447], [-15447, -13658], [-13658, -11998], [-11998, -10507], [-10507, -9269], [-9269, -5993], [-5993, 3582]];
async function dataset(id){
 const r=await fetch('./data/region/'+id+'.gz');
 if(!r.ok)throw Error(id);
 return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
}
const inSea=(x,z)=>x> -41400&&x< -39300&&z>1750&&z<3550;
export async function streetProfile(data){
 const result={crossings:new Set(),widths:new Map()};
 try{
  const [widths,cross]=await dataset('streets');
  result.crossings=new Set(cross);
  for(const [i,count,w,n] of widths)for(let j=i;j<i+count;j++){
   const [a,b]=data.ways[j][1];result.widths.set(a*1000000+b,[w,n]);
  }
 }catch(e){console.warn('차로 자료를 불러오지 못해 기본 폭을 적용합니다.',e);}
 return result;
}
export function applyProfile(roads,profile){
 roads.crossings=profile.crossings;
 for(const e of roads.edges){
  const [width,n]=profile.widths.get(e.a*1000000+e.b)||[8,2];
  e.width=width;e.lanes=n;
  const oneWay=!(e.forward&&e.backward);
  const lanes=lanesFor(oneWay,width,n);
  const shift=lanes>1&&lanes%2===0?width/lanes/2:0;
  e.driveLines=[shift,shift];
 }
}
const colors=[['#1b5253','#fff6df'],['#85342f','#fff3cf'],['#f4d26c','#382f29'],['#265286','#fff'],['#f5ead5','#582d20']];
const kind=['house','residential','industrial','apartments','commercial'];
function building([x,z,type,floors,front,shops,...delta]){
 const ring=[[x/4,z/4]];
 for(let i=0;i<delta.length;i+=2){
  x+=delta[i];z+=delta[i+1];ring.push([x/4,z/4]);
 }
 const office=civicBuilding(ring);
 // No height tags are present in this compact regional format.
 // Preserve supplied level counts. Use the same school defaults as the gallery only for missing counts.
 if(office){
  type=4;shops=null;
  floors=office.floors||floors||({초등학교:3,중학교:4,고등학교:5}[office.kind]||3);
 }
 const levels=Math.max(1,floors||1);
 const pitch=office?.school?3.6:office?3.8:type===4?3.65:type===2?4.5:3.12;
 const h=Math.max(type===2?6:3.6,levels*pitch+.52+(shops?Math.max(0,4.4-pitch):0));
 const row=[ring,h,0,[shops&&type!==3?'retail':office?'office':kind[type],office?.name||'']];
 applyRegister(row);
 const height=row[1],count=row.register?.floors||levels;
 // A mapped ground-floor shop occupies one storey, even on narrow lots.
 row.mappedLevels=count;
 if(type===3||type===4||shops){
  row[5]=type===3?'tower':'glass';
  const windows=row[6]=new Map();
  for(let i=0;i<ring.length;i++){
   const a=ring[i],b=ring[(i+1)%ring.length],w=Math.hypot(b[0]-a[0],b[1]-a[1]);
   if(w>4&&height>=6&&count>1)windows.set(i,[Math.max(1,Math.round(w/(type===3?2.8:2.5))),count-1]);
  }
 }
 if(shops){
  const a=ring[front],b=ring[(front+1)%ring.length];
  if(!a||!b)return row;
  const width=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const split=shops.length>1&&(width>=8||count===1||height<7.5);
  row.streetShops=shops.map(([text,use],i)=>{
   const [background,ink]=colors[(Math.abs(x+z)+i)%colors.length];
   return {text,edge:front,background,ink,trim:'#dae1db',floor:split?1:i+1,
    widthFraction:split?.46:.91,centerFraction:split?.25+.5*i:.5,
    style:use==='cafe'?'timber':use==='restaurant'?'awning':'marquee'};
  });

 }
 return row;
}
function free(group){
 group.traverse(m=>{if(m.material?.map?.userData.owned)m.material.map.dispose();m.geometry?.dispose();m.material?.dispose();m.dispose?.();});
 group.removeFromParent();
}
export function districtDetail(scene,roads,city,texture){
 const {tile,points,key,cells}=roads.streetIndex;
 const idAt=([x,z])=>key(Math.floor(x/tile),Math.floor(z/tile));
 const blocks=new Map(),loaded=new Map(),pending=new Set();
 const empty=()=>({buildings:[],land:[],version:0});
 function add(pt,field,item){
  const id=idAt(pt);
  if(!blocks.has(id))blocks.set(id,empty());
  const block=blocks.get(id);block[field].push(item);block.version++;
 }
 function ensure(x){
  for(let i=0;i<ranges.length;i++){
   const [l,r]=ranges[i];
   if(x<l-1700||x>r+1700||pending.has(i))continue;
   pending.add(i);
   Promise.all([dataset('block'+i),extraSigns()]).then(([rows,labels])=>{
    rows.forEach((row,k)=>{row.labelIndex=i*7000+k;row.labels=labels.west;add([row[0]/4,row[1]/4],'buildings',row);});
   })
    .catch(e=>console.warn('건물 자료',i,e));
  }
 }
 dataset('extra').then(rows=>{
  for(const row of rows)add([row[0]/4,row[1]/4],'buildings',row);
 }).catch(e=>console.warn('추가 건물',e));
 dataset('land').then(rows=>{
  for(const [type,...xy] of rows){
   const ring=[];
   for(let i=0;i<xy.length;i+=2)ring.push([xy[i],xy[i+1]]);
   if(ring.length>=3)add(ring[0],'land',[type,ring]);
  }
 }).catch(e=>console.warn('녹지 자료',e));
 function drawBlock(i,j){
  const id=key(i,j),block=blocks.get(id)||empty(),edges=new Set(),near=[],ways=[];
  for(let u=i-1;u<=i+1;u++)for(let v=j-1;v<=j+1;v++)for(const e of cells.get(key(u,v))||[])edges.add(e);
  const crossings=new Set(),junctions=new Map(),counts=new Map();
  for(const e of edges){
   const {a,b,width:w,lanes}=e,dir=e.forward&&e.backward?0:e.forward?1:-1;
   near.push([dir,[a,b],w]);
   for(const node of [a,b]){
    if(roads.crossings.has(node))crossings.add(points[node].join(','));
    counts.set(node,(counts.get(node)||0)+1);
    junctions.set(node,Math.max(junctions.get(node)||0,w*.52));
   }
   if(idAt(points[a])!==id)continue;
   const bridge=inSea(...points[a]);
   ways.push([dir,[a,b],w,lanes,w>=10?'arterial':w>=7?'local':'access',e.paintPhase??0,false,bridge]);
  }
  for(const [node,n] of counts)if(n<3)junctions.delete(node);
  const clear=roadClearance({points,roads:near});
  const bends=roadBends({points,roads:near,crossings},texture.levels)
  for(const [id] of bends)if(inSea(...points[id]))bends.delete(id)
  const data={points,clear,bends,join:streetJoins(points,near),junctions,crossings,roads:ways,buildings:block.buildings.map(r=>{const row=building(r);attachSign(row,r.labelIndex,r.labels);return row;}),
   boarding:[],paths:[],lamps:[],parks:[],water:[],streamQuads:[],canopy:[],shrubs:[],grass:[],district:true};
  for(const [type,ring] of block.land){
   if(type==='water')data.water.push(ring);
   else if(type!=='farmland')data.parks.push(ring);
   else (data.fields??=[]).push(ring);
  }
  if(ways.length){
   const neighbors=[...data.buildings];
   for(let u=i-1;u<=i+1;u++)for(let v=j-1;v<=j+1;v++){
    if(u===i&&v===j)continue;
    for(const row of blocks.get(key(u,v))?.buildings||[]){
     if(Math.abs(row[0]/4-(i+.5)*tile)<tile/2+80&&Math.abs(row[1]/4-(j+.5)*tile)<tile/2+80)neighbors.push(building(row));
    }
   }
   verges(data,neighbors);
   data.walkSpace=sidewalkSpace(neighbors);
  }
  const group=new T.Group();
  if(ways.length||data.buildings.length||block.land.length)city(group,data,texture);
  if(loaded.has(id))free(loaded.get(id).group);
  scene.add(group);loaded.set(id,{group,version:block.version});
 }
 const offsets=[];
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)offsets.push([i,j]);
 offsets.sort(([a,b],[c,d])=>a*a+b*b-c*c-d*d);
 let last=null;
 return (x,z)=>{
  ensure(x);
  const cx=Math.floor(x/tile),cz=Math.floor(z/tile);
  if(last!==key(cx,cz)){
   last=key(cx,cz);
   const keep=new Set(offsets.map(([i,j])=>key(cx+i,cz+j)));
   for(const [id,item] of loaded)if(!keep.has(id)){free(item.group);loaded.delete(id);}
  }
  for(const [i,j] of offsets){
   const id=key(cx+i,cz+j);
   if(loaded.get(id)?.version===(blocks.get(id)?.version||0))continue;
   drawBlock(cx+i,cz+j);
   if(cells.has(id)||blocks.has(id))break;
  }
 };
}
