import {readMappedNames} from './mapped-names.js';
const byId=id=>document.getElementById(id);
const region=byId('region'),search=byId('search'),list=byId('list'),status=byId('status');
region.value=new URLSearchParams(location.search).get('region')==='byeongjeom'?'byeongjeom':'dongtan';
let mode="names",checked=false,limit=40,revision=0,rows=[];
const cache=new Map();
async function read(key){
 if(key.startsWith('names:'))return readMappedNames(key.slice(6),'../');
 const path=key==='verified'?'frontages':key+'-streets';
 const r=await fetch('../data/retail/'+path+'.json');
 if(!r.ok)throw Error('점포 자료를 열 수 없습니다.');
 return r.json();
}
function link(label,href,external=false){
 const a=document.createElement('a');a.textContent=label;a.href=href;
 if(external){a.target='_blank';a.rel='noopener noreferrer';}
 return a;
}
function render(){
 const norm=s=>s.toLowerCase().replace(/\s+/g,'');
 const term=norm(search.value),district=region.value;
 const matched=rows.filter(row=>norm(row.name+' '+row.address).includes(term));
 status.textContent=matched.length.toLocaleString('ko-KR')+'건';list.replaceChildren();
 const game=new URL('../dongtan.html',location.href);game.searchParams.set('district',district);
 byId('back').href=game;
 for(const row of matched.slice(0,limit)){
  const card=document.createElement('article'),name=document.createElement('h2'),address=document.createElement('p');
  name.textContent=row.name;const detail={indoor:'실내 매장 사진 확인',unmatched:'외관 확인 · 건물 위치 대조 중'};
  address.textContent=row.address+(checked?' · '+(detail[row.status]||'3D 간판 반영'):'');
  if(!checked){
   address.textContent=row.address;card.append(name,address);
   if(row.building>=0){
    const target=new URL(game);target.searchParams.set('businessBuilding',row.building);
    card.append(link('건물 앞에서 보기',target),link('상점 산책','../shop.html?district='+district+'&row='+row.row));
   }
   list.append(card);continue;
  }
  const [lon,lat]=row.position,target=new URL(game);
  target.searchParams.set('store',row.name);
  card.append(name,address,link('게임 길안내',target),link('카카오 거리뷰','https://map.kakao.com/link/roadview/'+lat+','+lon,true));
  if(row.photoSource)card.append(link('사진 확인 자료',row.photoSource,true));
  if(row.addressSource)card.append(link('주소 출처',row.addressSource,true));
  list.append(card);
 }
 byId('more').hidden=limit>=matched.length;
}
async function load(){
 const ticket=++revision;rows=[];limit=40;render();status.textContent='점포를 불러오는 중…';
 checked=mode==='verified';
 const key=mode==='names'?'names:'+region.value:checked?'verified':region.value;
 byId('note').textContent=mode==='names'?'2025년 6월 상가정보입니다. 건물이 확인된 상호는 외벽 안내판에 표시하며 안내판 위치와 디자인은 재구성했습니다.':checked?'사진과 주소를 대조한 점포입니다. 각 점포에 3D 간판 반영 여부를 표시합니다.':'2025년 6월 주소 자료를 도로명별로 집계했습니다. 도로명을 입력해 점포 기록 수를 확인하세요.';
 byId('checked').setAttribute('aria-pressed',checked);byId('addresses').setAttribute('aria-pressed',mode==='streets');byId('names').setAttribute('aria-pressed',mode==='names');
 try{
  if(!cache.has(key))cache.set(key,read(key));
  const data=await cache.get(key);if(ticket!==revision)return;
  rows=mode==='names'?data.stores.map(([name,address,building],row)=>({name,address,building,row})):checked?data.filter(s=>s.region===region.value):data.map(([name,count])=>({name,address:count.toLocaleString('ko-KR')+'개 점포 기록'}));render();
 }catch(e){cache.delete(key);if(ticket===revision)status.textContent='점포 자료를 불러오지 못했습니다. 새로고침해 주세요.';}
}
byId('checked').onclick=()=>{mode='verified';load();};byId('addresses').onclick=()=>{mode='streets';load();};
region.onchange=load;search.oninput=()=>{limit=40;render();};byId('more').onclick=()=>{limit+=40;render();};load();

byId('names').onclick=()=>{mode='names';load();};
