import {MAP} from './layout.js';
import * as T from './three.module.js';
export const REGIONAL_PLACES={wetlands:{name:'비봉습지공원',description:'시화호 수질 개선과 생태 보전을 위해 조성된 인공습지를 테마로 했어요. 갈대 군락과 물새 서식지, 관찰 데크 사이를 걸어보세요. 실제 위치와 축척을 단순화한 게임 공간입니다.'},vineyard:{name:'송산포도밭',description:'화성 송산의 포도 재배 풍경을 테마로 한 포도밭이에요. 지지대에 뻗은 덩굴과 포도송이, 밭 사이의 작업길을 표현했어요.'},agcenter:{name:'장안면 농업기술센터',description:'장안면 풍무길80번길 53-20에 있는 화성시 농업기술센터를 테마로 했어요. 농업 기술 보급과 농업인 교육을 상징하는 본관·온실·시험 재배 구역입니다. 건물은 게임용 모형이에요.'}};
export function buildRegionalPlace(o,p,{architecture,box,orb,block,label}){
 const info=REGIONAL_PLACES[o.type];if(!info)return false;p.name=o.type+'-landmark';
 if(o.type==='wetlands'){
  box(p,'#b6c796',0,.06,0,17,.12,13);
  for(const x of [-4.3,4.3]){orb(p,'#719f95',x,.08,-.5,3.5,.1,4.8);block(o.x+x/MAP.scale,o.y-.5/MAP.scale,6.2,8.5,.2)}
  for(let i=0;i<72;i++){const side=i%2?-1:1,x=side*(2.5+(i%5)*.9),z=-4.9+(i%12)*.83;box(p,'#8e9b57',x,.55,z,.035,1.1,.035);orb(p,'#a89264',x,1.1,z,.06,.22,.06)}
  for(let i=0;i<38;i++)box(p,'#b9a681',0,.28,-6+i*.32,2,.18,.29);
  for(let i=0;i<44;i++)box(p,'#b9a681',-7+i*.32,.28,1.5,.29,.18,2);
  for(const z of [-5,4.7]){box(p,'#c8b38b',0,.26,z,3.4,.2,2);for(const x of [-1.5,1.5])box(p,'#796f56',x,.83,z,.07,1.1,.07)}
  for(const x of [-5,5]){orb(p,'#f2ecdc',x,.27,-2,.16,.12,.26);orb(p,'#f2ecdc',x,.48,-1.8,.07,.18,.07)}
 }else if(o.type==='vineyard'){
  box(p,'#b8bc8a',0,.05,0,16,.1,12);box(p,'#d2c1a2',0,.1,0,2.6,.05,12);
  for(const x of [-5.6,-3.1,3.1,5.6]){box(p,'#8d7857',x,.12,0,.8,.13,10);block(o.x+x/MAP.scale,o.y,.65,10,1.7);for(const z of [-4.5,-1.5,1.5,4.5]){box(p,'#8a806a',x,.85,z,.08,1.7,.08);orb(p,'#709051',x,1.65,z,.67,.24,1.2);for(let i=0;i<5;i++)orb(p,i%2?'#745c8d':'#516e39',x+.25*(i%2?1:-1),1.23-(i%3)*.1,z+i*.13,.09,.15,.09)}box(p,'#7a765a',x,1.6,0,.05,.05,10)}
  box(p,'#b79865',-6,.5,5.1,1.2,.7,.85);box(p,'#6c844e',-6,.9,5.1,1,.15,.65);
 }else{
  architecture.building(p,{w:8.5,d:5.3,h:5.8,style:'civic'});architecture.canopy(p,3,2,3,2.8);block(o.x,o.y,8.5,5.3,6);
  const glass=new T.MeshStandardMaterial({color:'#a1caca',transparent:true,opacity:.65,roughness:.22,side:T.DoubleSide});
  const gh=new T.Mesh(new T.CylinderGeometry(2.2,2.2,7,14,1,true,-Math.PI/2,Math.PI),glass);gh.rotation.x=-Math.PI/2;gh.position.set(7.1,.15,-.7);p.add(gh);
  for(const z of [-4,-2,0,2.6]){const arch=new T.Mesh(new T.TorusGeometry(2.2,.045,5,18,Math.PI),new T.MeshStandardMaterial({color:'#dce3d7'}));arch.position.set(7.1,.15,z);p.add(arch)}block(o.x+7.1/MAP.scale,o.y-.7/MAP.scale,4.4,7,2.5);
  for(const z of [4.8,6.4])for(const x of [-6,-4,-2,2,4,6]){box(p,'#9c8261',x,.12,z,1.5,.15,.9);for(let i=0;i<3;i++)orb(p,'#799550',x-.4+i*.4,.33,z,.18,.25,.2)}
 }
 label(p,info.name,0,o.type==='agcenter'?6.7:2.8,0,9,'#456c54');return true;
}
