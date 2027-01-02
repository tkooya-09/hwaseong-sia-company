import {mountPurposes,roadKey} from './drive-purpose93.js?v=100';
import {tourRoads} from './coast97.js?v=100'
import {approach,lengthOf,planCourse,byRoad} from './field-route94.js';
import {facilities} from './facilities.js?v=school196';
import {visits} from './town-guide.js?v=school196';
import {coast} from './jebu-outline.js';
import {shore,islands} from './dongtan-lake.js?v=walk3';
import {civic,civicLabel} from './civic-places.js?v=school196';
import {officeRoute,nearStart} from './office-start.js';
import {driveInset} from './drive-inset.js?v=route79';
import {sightPicker} from './sight-picker.js?v=return60';
import {addTripProgress} from './trip-progress.js';
import {landColors} from './district-survey.js';
import {buildPlaceIndex,searchPlaces,vworldSearch,normalize} from './place-search.js';
import {insideHwaseong as insideRing} from './hwaseong-limit.js';
import {imageryBounds} from './dongtan-imagery.js';
import {exits,stops} from './station-frontage.js';
import {RoadNetwork,turnAngle} from './road-network.js?v=reachable';

export function makeDriveNetwork(data,names,geo){
 // Adjacent OSM nodes can collapse to the same metre during export.
 // Join only pairs explicitly linked by a driveable road.
 const parent=data.points.map((_,i)=>i);
 function root(i){while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i];}return i;}
 const ways=[];
 for(const [,nodes,,open] of data.roads)if(open)for(let j=1;j<nodes.length;j++){
  const a=nodes[j-1],b=nodes[j];
  if(data.points[a][0]===data.points[b][0]&&data.points[a][1]===data.points[b][1])parent[root(b)]=root(a);
 }
 const labels=new Map(),widths=new Map(),bridges=new Map();
 data.roads.forEach(([direction,nodes,width,open],i)=>{
  if(!open)return;
  const ids=nodes.map(root);ways.push([direction,ids]);
  for(let j=1;j<ids.length;j++)widths.set(ids[j-1]+','+ids[j],width);
  for(const [step,bridge] of data.roads[i].bridgeSegments||[])bridges.set(ids[step]+','+ids[step+1],bridge);
  if(names[i])for(let j=1;j<ids.length;j++)labels.set(ids[j-1]+','+ids[j],names[i]);
 });
 const network=new RoadNetwork({points:data.points.map(geo),ways});
 for(const edge of network.edges){const id=edge.a+','+edge.b;edge.name=labels.get(id)||'';edge.width=widths.get(id);edge.bridge=bridges.get(id);}
 return network;
}

const dongtanDestinations=[
 ['동탄역',[127.097,37.2]],['동탄대로·동탄대로시범길 사거리',[127.09894,37.19693]],['동탄호수공원',[127.105,37.171]],['여울공원 인근',[127.0880271,37.2045]],['롯데백화점 동탄역로 쪽',[127.09620,37.19997]],
 ...exits.map(([number,x,z])=>[`동탄역 ${number}번 출구 인근`,[127.097+x/88600,37.2-z/111195]])
];
const fmt=m=>m<1000?Math.round(m)+' m':(m/1000).toFixed(1)+' km';

export function initNavigation(data,names,network,driver,local,image,bounds=imageryBounds,places,tools={}){
 const destinations=[...(places||dongtanDestinations),...(data.streetShops||[]).map(s=>[s.name,s.position])];
 for(const bridge of data.bridges||[]){
  if(destinations.some(([name])=>name===bridge.name))continue;
  const [a,b]=bridge.lines[0];
  destinations.push([bridge.name,[127.097+(a[0]+b[0])/177200,37.2-(a[1]+b[1])/222390]]);
 }
 const source=document.getElementById('source-map');
 const query=new URLSearchParams(location.search);
 if(query.has('lng')&&query.has('lat')&&query.get('store')){
  const target=[Number(query.get('lng')),Number(query.get('lat'))],label=query.get('store').slice(0,120);
  if(target.every(Number.isFinite)&&target[0]>126.9&&target[0]<127.2&&target[1]>37.1&&target[1]<37.3)destinations.push([label,target]);
 }
 const canvas=document.getElementById('mini'),ctx=canvas.getContext('2d'),select=document.getElementById('destination');
 const info=document.getElementById('nav-info'),road=document.getElementById('road-name');
 const layer=document.getElementById('nav-layer');let satellite=false;
 layer.disabled=!image;layer.setAttribute('aria-pressed',String(satellite));
 layer.onclick=()=>{satellite=!satellite;layer.setAttribute('aria-pressed',String(satellite));};
 const panel=canvas.closest('aside'),size=document.getElementById('map-size');
 const follow=document.getElementById('mini-follow');
 let center=null,drag=null;
 const mapScale=()=>panel.classList.contains('big')?.69:.56;
 function followCar(){center=null;drag=null;follow.hidden=true;}
 follow.onclick=followCar;
 canvas.ondblclick=followCar;
 canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  const [x,z]=center||local(driver.point);
  drag={id:e.pointerId,px:e.clientX,py:e.clientY,x,z,yaw:center?.[2]??driver.heading};
  canvas.setPointerCapture(e.pointerId);
 };
 canvas.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const u=(drag.px-e.clientX)/mapScale(),v=(drag.py-e.clientY)/mapScale();
  const c=Math.cos(drag.yaw),s=Math.sin(drag.yaw);
  center=[Math.max(bounds.west,Math.min(bounds.west+bounds.width,drag.x+c*u-s*v)),
   Math.max(bounds.north,Math.min(bounds.north+bounds.depth,drag.z+s*u+c*v)),drag.yaw];
  follow.hidden=false;
 };
 canvas.onlostpointercapture=()=>{drag=null;};
 size.onclick=()=>{const big=panel.classList.toggle('big');size.textContent=big?'축소':'확대';size.setAttribute('aria-expanded',String(big));};
 destinations.forEach(([label],i)=>select.add(new Option(label,i)));
 const trips=sightPicker({driver,select,destinations,district:places?'byeongjeom':'dongtan'});
 const inset=driveInset(followCar,local,data.officeOrigin);
 const tile=240, grid=new Map();
 function index(type,points,extra){
  let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity;
  for(const [x,z] of points){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z);}
  const item={type,points,...extra};
  for(let x=Math.floor(x0/tile);x<=Math.floor(x1/tile);x++)for(let z=Math.floor(z0/tile);z<=Math.floor(z1/tile);z++){
   const key=x+','+z;if(!grid.has(key))grid.set(key,[]);grid.get(key).push(item);
  }
 }
 for(const building of data.buildings){
  const [ring,,synthetic,detail]=building;if(synthetic)continue;
  if(detail?.[0]==='construction'){index(0,ring,{lawn:true});continue;}
  const name=detail?.[1];
  index(2,ring,{holes:building.holes,estate:building.apartmentSign?.[0],name:building.streetShops?.length?building.streetShops.map(s=>s.text).join(' · '):building.apartmentSign?building.apartmentSign.filter(Boolean).join(' '):building.stationShop?'미라클 프라자':name&&/롯데백화점|동탄역/.test(name)?name:''});
 }
 for(const [kind,ring] of data.surveyLand||[])index(-1,ring,{fill:landColors[kind]});
 for(const [point,name] of data.surveyPlaces||[])index(5,[point],{name});
 index(1,coast.sea);
 for(const ring of coast.beaches)index(1,ring,{fill:'#efd4a3'});
 for(const ring of data.parks)index(0,ring);
 for(const ring of data.water)index(1,ring,ring===shore?{holes:islands}:{});
 for(const [a,b,kind] of data.paths||[])index(2.5,[a,b],{cycle:kind==='cycleway'});
 data.roads.forEach(([,ids,w],i)=>index(3,ids.map(id=>data.points[id]),{w,name:names[i]}));
 for(const stream of data.streams||[])for(const line of stream.lines)index(1.5,line,{name:stream.name,w:stream.width});
 for(const bridge of data.bridges||[])for(const line of bridge.lines)index(3.5,line,{name:bridge.name});
 let indexedVisits=0;
 let pendingPurpose=null,activePurpose=null,purposes;
 let revisionTrip=0,regionPromise;
 async function regional(){
  if(driver.roads.regional)return driver.roads
  if(tools.cityNetwork)return tools.cityNetwork()
  return regionPromise??=import('./regional-drive.js?v=street91').then(m=>m.loadRegion(local)).catch(e=>{regionPromise=null;throw e})
 }
 function rejectTrip(request,message,alternative){
  stopTrip(message)
  if(request)purposes.failed(request,message,alternative)
  else trips.failed()
 }
 let goal=null,route=[],lastEdge=null,lastSign=0,lastTime=-Infinity,failed=false,selected='',lastFrame='';
 const status=document.getElementById('trip-status'),stop=document.getElementById('trip-stop');
 const progress=addTripProgress(document.getElementById('trip-controls'));
 function stopTrip(message=''){
  activePurpose=null;revisionTrip++;driver.loadingTrip=false;
  trips.clear();progress(null);
  if(driver.destinationDrive)driver.halt();
  driver.destinationDrive=false;goal=null;route=[];selected='';failed=false;select.value='';stop.hidden=true;status.textContent=message;lastFrame='';
 }
 function chooseApproach(roads,start,request){
  const limit=request.scenic?500:request.extended?250:200
  const stopAt=approach(request.journey?tourRoads(roads):roads,start,request.coords,limit)
  if(stopAt)return stopAt
  const alt=limit===200&&approach(roads,start,request.coords,250)
  rejectTrip(request,alt?'목적지 200m 안에 왕복 가능한 도로가 없습니다. 더 먼 도로까지 이동하거나 지도에서 진입로를 지정하세요.':'가까운 곳에 왕복 가능한 도로가 없습니다. 지도에서 진입로를 지정해 주세요.',alt&&Math.ceil(alt.distance))
  return null
 }
 select.onchange=async()=>{
  const choice=select.value;
  if(choice===''){stopTrip();return;}
  const request=pendingPurpose;pendingPurpose=null;
  const wide=request?'ride':trips.wide(Number(choice));
  if(wide===true)return;
  select.dispatchEvent(new Event('tripstart'));
  stopTrip();
  activePurpose=request;selected=choice;select.value=choice;
  const [label,coords]=destinations[Number(choice)];
  if(wide&&!driver.roads.regional){
   const token=revisionTrip;
   driver.halt();driver.loadingTrip=true;trips.loading();stop.hidden=false;
   try{
    const roads=await regional();
    if(token!==revisionTrip)return;
    const start=roads.nearest(driver.point,160);
    if(!start)throw Error('출발 도로 없음');
    // Check reachability while the original vehicle and local map are still intact.
    if(request){
     const end=chooseApproach(roads,start,request)
     if(!end)return
     if(!roads.route(start,end,Infinity)){rejectTrip(request,'현재 차량에서 연결된 도로가 없습니다. 다른 진입로를 지정해 주세요.');return}
    }else{
     const end=roads.nearest(coords,1500,roads.reachableFrom(start));
     if(!end||!roads.route(start,end,Infinity))throw Error('연결 도로 없음');
    }
    driver.roads=roads;
    driver.place(roads.point(start.edge,start.t));
    document.getElementById('tour').disabled=false;
    document.getElementById('next-block').disabled=true;
   }catch(e){regionPromise=null;if(token===revisionTrip)rejectTrip(request,'출발 도로나 광역 지도를 불러오지 못했습니다. 다시 시도해 주세요.');return;}finally{if(token===revisionTrip)driver.loadingTrip=false;}
  }
  network=driver.roads;
  // Some parking aisles are disconnected from the main road graph.
  if(request){
   goal=chooseApproach(network,driver.position,request)
   if(!goal)return
  }else goal=network.nearest(coords,network.regional?1500:trips.local.has(+choice)?650:400,network.reachableFrom(driver.position));
  const legs=goal&&officeRoute(request?.journey?tourRoads(network):network,driver,goal);
  if(!legs&&request){rejectTrip(request,'연결 경로를 찾지 못했습니다. 출발 도로나 목적지를 바꿔 주세요.');return}
  if(!legs){stop.hidden=true;select.value='';if(wide||trips.local.has(+choice))trips.failed();failed=true;status.textContent='현재 도로에서 이 목적지로 연결되는 차량 경로가 없습니다.';return;}
  const distance=lengthOf(driver.position,legs);
  if(distance<.1){stopTrip(label+' 인근에 도착했습니다.');if(request)purposes.arrive(request,driver.point);else trips.arrive(+choice);return;}
  driver.officeDeparture=nearStart(driver.point)&&Math.cos(driver.heading)>.94?driver.distance:null;
  driver.requestTurn(0);driver.reverse=false;
  if(legs[0].sign!==driver.sign&&legs[0].edge===driver.position.edge)driver.speed=0;
  driver.target=legs;driver.destinationDrive=true;driver.destinationEnd=driver.distance+distance;
  stop.hidden=false;status.textContent=label+' 방면 자율주행 중';
 };
 stop.onclick=()=>stopTrip('목적지 주행을 중지했습니다.');
 const shopName=new URLSearchParams(location.search).get('store');
 const preset=shopName?destinations.map(d=>d[0]).lastIndexOf(shopName):-1;
 if(preset>=0){select.value=String(preset);select.onchange();}
 function updateRoute(){
  if(driver.destinationDrive&&!driver.target){const index=Number(selected),arrived=driver.distance>=driver.destinationEnd-.2;
   const request=activePurpose;
   stopTrip(arrived?destinations[index][0]+' 인근에 도착했습니다.':'주행이 중지되었습니다.');
   if(arrived){if(request)purposes.arrive(request,driver.point);else trips.arrive(index)}return;}
  if(driver.destinationDrive){
   const remaining=Math.max(0,driver.destinationEnd-driver.distance);
   if(activePurpose)purposes.progress(activePurpose,remaining);
   else trips.progress(Number(selected),remaining);
  }
  route=driver.target||[];
 }
 const form=document.getElementById('address-search'),input=document.getElementById('drive-address'),results=document.getElementById('address-results');
 let placeIndex,revision=0,timer,composing=false;
 // Addresses, business names, building/apartment names and mapped places in one index, inside Hwaseong only.
 const region=places?'byeongjeom':'dongtan';
 const gz=url=>fetch(url).then(r=>{if(!r.ok)throw Error(url);return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();});
 function loadIndex(){
  return placeIndex??=Promise.all([gz('./data/retail/'+region+'-addresses.json.gz'),gz('./data/retail/'+region+'-names.json.gz').catch(()=>null)])
   .then(([addresses,catalog])=>buildPlaceIndex({...data,destinations:[...[...civic,...visits,...facilities].map(s=>[s.name,s.point]),...(data.destinations||[])]},addresses,catalog,data.hwaseongRing));
 }
 function use({label,detail,coords}){
  const name=detail&&!label.includes(detail)?label+' · '+detail:label;
  const office=!pendingPurpose&&[...civic,...visits,...facilities].find(s=>s.name.replaceAll(' ','')===label.replaceAll(' ',''));
  let i=office?destinations.findIndex(d=>d[1]===(office.dropoff??office.point)):destinations.findIndex(d=>d[0]===name&&d[1][0]===coords[0]&&d[1][1]===coords[1]);
  if(i<0){i=destinations.length;destinations.push([name,coords]);select.add(new Option(name,i));}
  select.value=String(i);select.dispatchEvent(new Event('change'));input.value=label;results.hidden=true;
 }
 function show(hits){
  for(const row of hits){const button=document.createElement('button');button.type='button';
   button.innerHTML='<small></small> <b></b> <span></span>';button.children[0].textContent=row.kind;button.children[1].textContent=row.label;button.children[2].textContent=[row.detail&&!row.label.includes(row.detail)?row.detail:'',row.meters!=null?(row.meters>=1000?(row.meters/1000).toFixed(1)+' km':row.meters+' m'):''].filter(Boolean).join(' · ');
   button.onclick=()=>purposes?purposes.field(row):use(row);results.append(button);}
 }
 async function searchAddress(submitted){
  const ticket=++revision,term=input.value.trim();
  results.replaceChildren();results.hidden=false;if(!term){results.textContent='주소·상호·건물·아파트 이름을 입력하세요.';return;}
  try{
   if(purposes){
    const hits=await purposes.addressHits(term)
    if(ticket!==revision)return
    const exact=hits.filter(r=>r.kind==='좌표'||(r.kind==='주소'?roadKey(term)&&roadKey(r.label)===roadKey(term):r.label===term))
    if(submitted&&exact.length===1){purposes.field(exact[0]);return}
    show(hits.slice(0,12))
    const pick=document.createElement('button')
    pick.type='button';pick.textContent='현장 지도 · 주소 검색 열기'
    pick.onclick=()=>{dismissSearch();purposes.choose('site',term)}
    results.append(pick);return
   }
   const rows=await loadIndex();if(ticket!==revision)return;
   let hits=searchPlaces(rows,term,12,driver.point);
   if(!hits.length){
    results.textContent='등록 자료에 없어 온라인 주소 검색 중…';
    const cfg=window.SIA_VWORLD_CONFIG,key=cfg&&location.hostname===cfg.hostname?cfg.apiKey:null;
    const online=(await vworldSearch(term,{key,bbox:bounds&&[127.02,37.11,127.17,37.27]})).filter(r=>!data.hwaseongRing||insideRing(r.coords,data.hwaseongRing));
    if(ticket!==revision)return;results.replaceChildren();
    if(!online.length){results.textContent='화성시 안에서 찾을 수 없습니다. 도로명과 건물번호(예: 동탄대로 181) 또는 상호를 입력해 보세요.';return;}
    hits=online;
   }
   // Start at once only on an exact name, or a single result that begins with what was typed; otherwise let the person pick.
   const want=normalize(term),first=normalize(hits[0].label);
   const sameName=hits.filter(h=>normalize(h.label)===first).length;
   if(submitted&&want&&((first===want&&sameName===1)||(hits.length===1&&first.startsWith(want)))){use(hits[0]);return;}
   show(hits);
  }catch{if(ticket!==revision)return;placeIndex=null;results.textContent='검색 자료를 불러오지 못했습니다. 다시 검색하세요.';}
 };
 function queueSearch(){
  clearTimeout(timer);revision++;results.hidden=true;
  if(!composing&&input.value.trim())timer=setTimeout(()=>searchAddress(false),900);
 }
 input.oncompositionstart=()=>{composing=true;queueSearch();};
 input.oncompositionend=()=>{composing=false;queueSearch();};
 input.oninput=queueSearch;
 function dismissSearch(){clearTimeout(timer);revision++;results.hidden=true;}
 select.addEventListener('change',dismissSearch);
 stop.addEventListener('click',dismissSearch);
 window.addEventListener('blur',dismissSearch);
 input.addEventListener('keydown',event=>{if(event.key==='Escape'&&!event.isComposing)dismissSearch()});
 form.onsubmit=event=>{event.preventDefault();clearTimeout(timer);if(!composing)searchAddress(true);};
 if(query.get('drive')==='1'&&!query.has('race')&&!query.has('permit')){
  purposes=mountPurposes({driver,query,civic,facilities,visits,local:trips.local,region,gz,ring:data.hwaseongRing,
   openPin:tools.openPin&&(pin=>tools.openPin({...pin,preview(roads,coords){
    const start=driver.roads===roads?driver.position:roads.nearest(driver.point,160)
    const point=start&&approach(roads,start,coords,250)
    return point&&{at:roads.point(point.edge,point.t),gap:Math.ceil(point.distance)}
   }})),
   async rank(spot,candidates,active){
    const net=await regional()
    const start=net===driver.roads?driver.position:net.nearest(driver.point,160)
    return start&&active()?byRoad(net,start,spot,candidates,active):[]
   },
   async preview(stops){
    const net=await regional()
    const start=net===driver.roads?driver.position:net.nearest(driver.point,160)
    return start&&planCourse(net,start,stops)
   },
   loadIndex:()=>loadIndex().catch(e=>{placeIndex=null;throw e}),
   depart(id,row){
    dismissSearch();
    if(id==='tour'&&row.index!=null&&!row.course){
     const map=document.getElementById('wide-map');if(map)map.checked=false;
     select.value=String(row.index);select.dispatchEvent(new Event('change'));return;
    }
    pendingPurpose={...row,id};
    use(row);
   }
  });
 }
 function draw(t){
  if(t-lastTime<120)return;lastTime=t;
  progress(driver.destinationDrive?driver.destinationEnd:null,driver.distance,driver.tripLimitKmh);
  const [carX,carZ]=local(driver.point);
  const [x,z,yaw]=center||[carX,carZ,driver.heading];
  const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(devicePixelRatio||1,2);
  const frame=[innerWidth,innerHeight,document.body.classList.contains('mapOn'),Math.round(x*2),Math.round(z*2),yaw,carX,carZ,driver.heading,w,h,dpr,driver.visits?.size,satellite,selected,driver.sign,driver.pendingTurn,driver.turnAt,panel.classList.contains('big')].join(',');
  if(lastFrame===frame&&!(driver.destinationDrive&&!driver.target))return;
  lastFrame=frame;updateRoute();
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#ecebe6';ctx.fillRect(0,0,w,h);
  const scale=mapScale(), ax=w*.5,ay=h*.67,rad=Math.ceil(Math.hypot(w,h)/scale/tile);
  while(indexedVisits<(driver.trace?.length||0)){
   const edge=driver.trace[indexedVisits++];
   if(!network.regional)index(4,[local(network.points[edge.a]),local(network.points[edge.b])],{edge});
  }
  const items=new Set(),cx=Math.floor(x/tile),cz=Math.floor(z/tile);
  for(let a=-rad;a<=rad;a++)for(let b=-rad;b<=rad;b++)for(const it of grid.get((cx+a)+','+(cz+b))||[])items.add(it);
  if(network.nearbyStreets&&!grid.get(cx+','+cz)?.some(it=>it.type===3))
   for(const it of network.nearbyStreets(cx,cz,rad))items.add(it);
  ctx.save();ctx.translate(ax,ay);ctx.scale(scale,scale);ctx.rotate(-yaw);ctx.translate(-x,-z);
  if(satellite){
   const {west,north,width,depth}=bounds;
   ctx.drawImage(image,west,north,width,depth);ctx.globalAlpha=.55;
  }
  const sorted=[...items].sort((a,b)=>a.type-b.type||(a.w||0)-(b.w||0));
  const path=pts=>{ctx.beginPath();pts.forEach(([u,v],i)=>i?ctx.lineTo(u,v):ctx.moveTo(u,v));};
  ctx.lineJoin=ctx.lineCap='round';
  for(const it of sorted){
   if(it.type===5)continue;
   if(it.type===4){
    if(driver.visits?.has(it.edge)){
     path(it.points);ctx.save();ctx.globalAlpha=.93;ctx.strokeStyle='#844d88';ctx.lineWidth=2.4/scale;
     ctx.setLineDash([4/scale,3/scale]);ctx.stroke();ctx.restore();
    }
    continue;
   }
   if(satellite&&it.type<2.5&&it.type!==1.5)continue;
   path(it.points);
   if(it.type===1.5){ctx.strokeStyle='#68aabc';ctx.lineWidth=Math.max(it.w,2/scale);ctx.stroke();}
   else if(it.type===3.5){ctx.strokeStyle='#397073';ctx.lineWidth=2/scale;ctx.setLineDash([4/scale,3/scale]);ctx.stroke();ctx.setLineDash([]);}
   else if(it.type===3){ctx.strokeStyle='#c0bab0';ctx.lineWidth=it.w+2;ctx.stroke();ctx.strokeStyle=it.w>=12?'#ffdb98':'#fff';ctx.lineWidth=it.w;ctx.stroke();}
   else if(it.type===2.5){ctx.strokeStyle=it.cycle?'#a77365':'#b8a885';ctx.lineWidth=it.cycle?2.6:1.7;ctx.stroke();}
   else{for(const hole of it.holes||[]){ctx.moveTo(...hole[0]);for(let i=1;i<hole.length;i++)ctx.lineTo(...hole[i]);ctx.closePath();}
    ctx.fillStyle=it.fill||(it.lawn?'#b5d991':['#bddeb2','#99d8ec','#d5d2ca'][it.type]);ctx.fill('evenodd');}
  }
  ctx.globalAlpha=1;
  let remaining=0,instruction='',turnDistance=0;
  let line=null;
  if(route.length){
   line=[[carX,carZ]];
   for(const [i,leg] of route.entries()){
    const start=i===0&&leg.edge===driver.position.edge?driver.position.t:leg.sign===1?0:1;
    const delta=Math.abs(leg.end-start)*leg.edge.length;
    if(!i&&leg.edge===driver.position.edge&&leg.sign!==driver.sign&&delta>2)instruction='유턴';
    if(i&&!instruction){
     const prev=route[i-1],ang=turnAngle(leg.edge.heading+(leg.sign<0?Math.PI:0),prev.edge.heading+(prev.sign<0?Math.PI:0));
     if(Math.abs(ang)>.63&&network.outgoing[leg.sign===1?leg.edge.a:leg.edge.b].length>1){instruction=Math.abs(ang)>2.6?'유턴':ang>0?'우회전':'좌회전';turnDistance=remaining;}
    }
    remaining+=delta;line.push(local(network.point(leg.edge,leg.end)));
   }
   path(line);ctx.lineWidth=10/scale;ctx.strokeStyle='#fff';ctx.stroke();ctx.lineWidth=6/scale;ctx.strokeStyle='#007768';ctx.stroke();
  }
  inset(sorted,line,carX,carZ,driver.heading,driver.speed,driver.position.edge.name);
  if(driver.pendingTurn && driver.turnPoint){
   const [tx,tz]=local(driver.turnPoint);
   ctx.beginPath();ctx.arc(tx,tz,8/scale,0,2*Math.PI);
   ctx.fillStyle='#df7900';ctx.fill();ctx.lineWidth=2/scale;ctx.strokeStyle='#fff';ctx.stroke();
  }
  ctx.restore();
  const labels=new Set(),boxes=[];
  let nearEstate='',shortest=140*140;
  for(const it of items){
   if(!it.estate)continue;
   for(let i=0;i<it.points.length;i++){
    const [a,b]=it.points[i],[c,d]=it.points[(i+1)%it.points.length],dx=c-a,dz=d-b;
    const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)));
    const distance=(x-a-t*dx)**2+(z-b-t*dz)**2;
    if(distance<shortest){shortest=distance;nearEstate=it.estate;}
   }
  }
  const nearby=document.getElementById('near-estate');
  nearby.hidden=!nearEstate;
  if(nearEstate)nearby.textContent=(center?'지도 중심 · ':'인근 · ')+nearEstate;

  for(const it of sorted.reverse()){
   const label=it.estate&&!panel.classList.contains('big')?it.estate:it.name;
   if(!label||labels.has(label))continue;
   const p=it.points[Math.floor(it.points.length/2)],dx=p[0]-x,dz=p[1]-z;
   const u=ax+scale*(Math.cos(yaw)*dx+Math.sin(yaw)*dz),v=ay+scale*(-Math.sin(yaw)*dx+Math.cos(yaw)*dz);
   if(u<8||u>w-8||v<12||v>h-9)continue;
   ctx.font='600 12px system-ui';
   const half=Math.min(ctx.measureText(label).width/2,(w-12)/2);
   const lx=Math.max(half+5,Math.min(w-half-5,u));
   if(boxes.some(([a,b,r])=>Math.abs(lx-a)<r+half+6&&Math.abs(v-b)<17))continue;
   labels.add(label);boxes.push([lx,v,half]);ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#fff';ctx.strokeText(label,lx,v,w-12);ctx.fillStyle='#474943';ctx.fillText(label,lx,v,w-12);
  }
  const lot=trips.parkingAt(+selected);
  for(const sight of [...trips.local.values(),...civic,...visits,...facilities,...(lot?[lot]:[])]){
   const [px,pz]=local(sight.point),dx=px-x,dz=pz-z;
   const u=ax+scale*(Math.cos(yaw)*dx+Math.sin(yaw)*dz),v=ay+scale*(-Math.sin(yaw)*dx+Math.cos(yaw)*dz);
   if(u<4||u>w-4||v<18||v>h-6)continue;
   ctx.fillStyle='#116655';ctx.beginPath();ctx.arc(u,v,6,0,Math.PI*2);ctx.fill();
   ctx.strokeStyle='white';ctx.lineWidth=3;ctx.stroke();ctx.font='bold 12px system-ui';ctx.textAlign='center';
   const tx=Math.min(w-55,Math.max(55,u));
   const text=sight.parking?"Ⓟ 주차장":civicLabel(sight);ctx.strokeText(text,tx,v-10);ctx.fillText(text,tx,v-10);
  }
  if(activePurpose&&goal){
   const screen=point=>{
    const [px,pz]=local(point),dx=px-x,dz=pz-z
    return [ax+scale*(Math.cos(yaw)*dx+Math.sin(yaw)*dz),ay+scale*(-Math.sin(yaw)*dx+Math.cos(yaw)*dz)]
   }
   const [u,v]=screen(activePurpose.coords),[a,b]=screen(network.point(goal.edge,goal.t))
   ctx.save();ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(u,v);ctx.setLineDash([4,4]);ctx.lineWidth=2;ctx.strokeStyle='#b93227';ctx.stroke();ctx.setLineDash([])
   ctx.beginPath();ctx.arc(u,v,6,0,7);ctx.fillStyle='#c33d28';ctx.fill();ctx.strokeStyle='white';ctx.stroke()
   ctx.font='bold 13px system-ui';ctx.textAlign='center';ctx.lineWidth=3
   ctx.strokeText('목적지',u,v-10);ctx.fillText('목적지',u,v-10);ctx.restore()
  }
  // Point symbols keep adjacent station exits distinct on the heading-up map.
  for(const [label,px,pz] of (places?[]:[...stops,...exits])){
   const dx=px-x,dz=pz-z;
   const u=ax+scale*(Math.cos(yaw)*dx+Math.sin(yaw)*dz),v=ay+scale*(-Math.sin(yaw)*dx+Math.cos(yaw)*dz);
   if(u<8||u>w-8||v<8||v>h-8)continue;
   const exit=typeof label==='number';
   ctx.fillStyle=exit?'#ffe178':'#155270';
   ctx.beginPath();ctx.arc(u,v,exit?8:4,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#3e4947';ctx.lineWidth=1;ctx.stroke();
   if(exit){ctx.fillStyle='#172d37';ctx.font='bold 11px system-ui';ctx.textAlign='center';ctx.fillText(label,u,v+4);}
  }
  ctx.save();
  ctx.translate(scale*(Math.cos(yaw)*(carX-x)+Math.sin(yaw)*(carZ-z)),scale*(-Math.sin(yaw)*(carX-x)+Math.cos(yaw)*(carZ-z)));
  ctx.translate(ax,ay);ctx.rotate(driver.heading-yaw);ctx.translate(-ax,-ay);
  ctx.beginPath();ctx.arc(ax,ay,19,0,Math.PI*2);ctx.fillStyle='#102c54cc';ctx.fill()
  ctx.strokeStyle='#ffffff';ctx.lineWidth=2;ctx.stroke()
  ctx.beginPath();ctx.moveTo(ax,ay-15);ctx.lineTo(ax+10,ay+9);ctx.lineTo(ax,ay+5);ctx.lineTo(ax-10,ay+9);ctx.closePath();ctx.fillStyle='#00aeff';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='white';ctx.stroke();
  ctx.restore();
  const bridge=driver.position.edge.bridge;
  source.href=bridge?'https://www.openstreetmap.org/way/'+bridge.osm:'https://www.openstreetmap.org/?mlat='+driver.point[1].toFixed(6)+'&mlon='+driver.point[0].toFixed(6)+'#map=18/'+driver.point[1].toFixed(6)+'/'+driver.point[0].toFixed(6);
  source.textContent=bridge?'교량 원본 지도 ↗':'현재 위치 지도 ↗';
  road.textContent=bridge?.name||driver.position.edge.name||(network.regional?'화성 광역':places?'병점구':'동탄')+' · 도로명 미등록 구간';
  info.textContent=selected===''?(driver.visits?.size?'보라 점선 · 이번 주행 진입 구간':'진행 방향 ↑'):failed?'연결 경로 없음':remaining<12?'목적지 인근 도착':(instruction?fmt(turnDistance)+' 앞 '+instruction:'경로 따라 주행')+' · 남은 '+fmt(remaining);
 }
 return draw;
}
