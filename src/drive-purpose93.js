import {itinerary} from './coast97.js'
import {insideHwaseong} from './hwaseong-limit.js'
import {GEO_LOCATIONS} from './game/geo-locations.js'
import {buildPlaceIndex,normalize,searchPlaces,vworldSearch} from './place-search.js'

// Only the explicit VWorld button sends a query. Check marks are transient.
export const modes={
 work:['출장','시청 · 구청 · 행정복지센터','방문 기관과 담당 부서 확인','면담 자료와 이동 동선 확인','복귀 후 공유할 사항 정리'],
 permit:['인허가 현장 확인','주소 · 건물명으로 찾기','신청지와 도면 위치 대조','진입로와 주변 건물 확인','현장에서 추가로 확인할 사항 정리'],
 issue:['민원 대응','발생 위치 · 주변 시설 찾기','발생 위치와 주변 시설 확인','현장 위험 요소와 영향 범위 확인','담당 부서와 후속 조치 정리'],
 tour:['관광','공원 · 바다 · 역사 명소'],
 food:['맛집 탐방','음식점 · 카페 가까운 순','상호와 지점 확인','영업시간과 주차 가능 여부 확인']
}
const food=/식당|음식점|국밥|해장국|분식|김밥|갈비|삼겹|고깃집|한우|곱창|막창|횟집|초밥|스시|돈까스|돈가스|국수|냉면|짬뽕|짜장|중화요리|마라탕|샤브|칼국수|찌개|순대|설렁탕|비빔밥|족발|닭갈비|치킨|떡볶이|백반|버거|피자|파스타|레스토랑|쌀국수|카페|커피|베이커리|제과점|빵집|스타벅스|투썸|빽다방|이디야|cafe|coffee/i
const excluded=/부동산|중개사|학원|병원|세탁|스터디카페|키즈카페|피시방|공방|카페트|정육점|도매|용품|노래방|애견미용/
const distance=(a,b)=>Math.round(Math.hypot((a[0]-b[0])*88600,(a[1]-b[1])*111195))
const metres=m=>m<1000?m+' m':(m/1000).toFixed(1)+' km'
export function fieldPoint(q,ring){
 const m=q.trim().match(/^(\d{2,3}\.\d+)\s*[,， ]\s*(\d{2,3}\.\d+)$/)
 if(!m)return null
 const a=Number(m[1]),b=Number(m[2]),coords=a>90?[a,b]:[b,a]
 return ring?.length&&insideHwaseong(coords,ring)?coords:false
}
const cafe=/카페|커피|베이커리|제과|빵집|스타벅스|투썸|빽다방|이디야|cafe|coffee/i
const isFood=r=>r.kind==='상호'&&(r.category||food.test(r.label))&&!excluded.test(r.label)
const isCafe=r=>r.category?r.category==='카페·빵집':cafe.test(r.label)
export function pairings(rows,spot,group='전체'){
 const seen=new Set()
 return rows.filter(r=>isFood(r)&&(group==='전체'||(group==='카페')===isCafe(r)))
  .map(r=>({...r,meters:distance(spot.coords,r.coords)})).filter(r=>r.meters<=15000)
  .sort((a,b)=>a.meters-b.meters).filter(r=>{
   const key=normalize(r.label)
   if(seen.has(key))return false
   seen.add(key);return true
  }).slice(0,6)
}
// Do not infer a house number from a prefix. Accept both "동탄대로181" and
// "경기도 화성시 동탄구 동탄대로 181", with optional neighbourhood text.
export function roadKey(value){
 const valueOnly=String(value).trim().replace(/^경기(?:도\s*|\s+)/,'').replace(/^화성(?:특례)?시\s*/,'')
  .replace(/^(?:동탄구|병점구|만세구|효행구)\s*/,'')
  .replace(/^[가-힣]{2,4}?[읍면](?=[가-힣0-9.]+(?:로|길))/,'')
  .replace(/^(?:[가-힣0-9]+[읍면동리]\s+){1,2}/,'')
 const key=normalize(valueOnly.replace(/[‐‑–－]/g,'-'))
 return /^(?:[가-힣a-z0-9.]+)(?:로|길)\d+(?:-\d+)?$/.test(key)?key:''
}
export function exactAddress(rows,term){
 const key=roadKey(term)
 if(!key)return []
 const list=rows.filter(r=>r.kind==='주소'&&(r.roadKey??roadKey(r.label))===key)
 const seen=new Set()
 return list.filter(r=>{
  const id=r.coords.join(',')
  if(seen.has(id))return false
  seen.add(id);return true
 })
}
export function matches(rows,mode,term,origin){
 const pool=mode==='food'?rows.filter(isFood):rows
 // Prefix stripping in address search can turn both 화성시청 and 동탄구청 into 청.
 const addresses=mode==='food'?[]:exactAddress(pool,term)
 if(addresses.length)return addresses.map(r=>({...r,meters:distance(origin,r.coords)}))
 if(mode!=='food'&&roadKey(term))return []
 const exact=term.trim().replace(/^화성특례시청/,'화성시청').replace(/\s/g,'')
 const named=exact?pool.filter(r=>r.place&&r.label.replace(/\s/g,'').includes(exact)).map(r=>({...r,meters:distance(origin,r.coords)})).sort((a,b)=>Number(b.label.replace(/\s/g,'')===exact)-Number(a.label.replace(/\s/g,'')===exact)||a.meters-b.meters):[]
 const found=named.length?named:term.trim()?searchPlaces(pool,term,40,origin):pool.map(r=>({...r,meters:distance(origin,r.coords)})).sort((a,b)=>a.meters-b.meters)
 const seen=new Set()
 return found.filter(r=>{
  const id=normalize(r.label)+'|'+(r.detail||r.coords.map(c=>c.toFixed(4)).join())
  if(seen.has(id))return false
  seen.add(id);return true
 }).slice(0,20)
}
export function mountPurposes({driver,query,civic,facilities,visits,local,loadIndex,region,gz,ring,depart,openPin,preview,rank}){
 const dialog=document.createElement('dialog')
 dialog.id='drive-purpose';dialog.setAttribute('aria-labelledby','purpose-title')
 dialog.innerHTML=`<div class="purpose-top"><strong id="purpose-title">차량 드라이브</strong><button type="button" aria-label="닫기">닫기</button></div>
 <div class="purpose-body"></div>`
 document.body.append(dialog)
 const body=dialog.lastElementChild
 const element=(tag,text,cls)=>{const el=document.createElement(tag);el.textContent=text;if(cls)el.className=cls;return el}
 const button=(text,fn,cls)=>{const b=element('button',text,cls);b.type='button';b.onclick=fn;return b}
 const open=()=>{if(!dialog.open)dialog.showModal();body.scrollTop=0}
 const close=()=>dialog.close()
 dialog.querySelector('button').onclick=close
 dialog.onkeydown=e=>e.stopPropagation()
 dialog.onkeyup=e=>e.stopPropagation()
 let revision=0,book
 const purposeName=id=>id==='site'?'주소로 현장 이동':modes[id][0]
 dialog.addEventListener('close',()=>{if(!dialog.open){revision++;body.replaceChildren()}})
 const mapped=(places,kind)=>places.map(s=>({label:s.name,kind,name:normalize(s.name),key:normalize([s.name,s.gu,s.description,kind].filter(Boolean).join(' ')),detail:s.description||s.gu||'',coords:s.dropoff??s.point,place:s}))
 const offices=mapped(civic,'기관')
 const tour=[...local].map(([index,s])=>({...mapped([s],s.type||'관광')[0],index})).concat(mapped(visits,'명소'))
 async function directory(){
  const other=region==='dongtan'?'byeongjeom':'dongtan'
  const [here,west,away]=await Promise.allSettled([loadIndex(),fetch('./data/region/food94.json').then(r=>r.json()),Promise.all(['addresses','names'].map(f=>gz('./data/retail/'+other+'-'+f+'.json.gz')))])
  if(!here.value&&!away.value&&!west.value)throw Error('지역 자료')
  const entries=[...offices,...mapped(facilities,'시설'),...tour,...(here.value||[])]
  if(away.value)entries.push(...buildPlaceIndex({},...away.value,ring))
  const publicAddresses=Object.values(GEO_LOCATIONS).filter(r=>r.address).map(r=>[r.address,[r.lon,r.lat]])
  entries.push(...buildPlaceIndex({},publicAddresses,null,ring))
  for(const [label,coords,category] of west.value||[]){
   entries.push({kind:'상호',category,label,name:normalize(label),key:normalize(label+category),coords,detail:category+' · 지도 추정 위치'})
  }
  if(!here.value||!away.value||!west.value){book=null;entries.partial=true}
  for(const r of entries)if(r.kind==='주소')r.roadKey=roadKey(r.label)
  return entries
 }
 const loadBook=()=>book??=directory().catch(e=>{book=null;throw e})
 function start(id,row){
  close()
  if(document.body.classList.contains('mapOn'))document.getElementById('pocketMap')?.click()
  depart(id,{...row,origin:row.origin||[...driver.point]})
 }
 function pinAt(id,point=driver.point,entries=[]){
  if(!ring?.length||!openPin)return
  openPin({point,landmarks:[...offices,...tour],rows:entries.filter(r=>r.kind==='주소'),contains:coords=>insideHwaseong(coords,ring),
   select:coords=>start(id,{label:'지도 지정 현장',coords})})
 }
 function menu(){
  revision++;body.replaceChildren(element('p','어떤 목적으로 이동하시나요?'))
  body.append(button('화성 드라이브 · 추천 15코스와 명소 50곳',()=>location.assign('./journey.html'),'purpose-course'))
  body.append(button('주소 검색 · 지도에서 현장 지정',()=>choose('site'),'purpose-next'),
   button('관광지 + 맛집 추천 코스',()=>choose('course'),'purpose-course'))
  for(const [id,[title,hint]] of Object.entries(modes)){
   const b=button('',()=>choose(id),'purpose-row')
   b.append(element('b',title),element('span',hint));body.append(b)
  }
  body.append(button('전체 관광지 · 주차장 · 기관',()=>{close();document.getElementById('sight-open').click()},'purpose-other'),
   button('자유 주행',close,'purpose-other'))
  open()
 }
 function choose(id,initial=''){
  const token=++revision,course=id==='course',sights=course||id==='tour'
  const field=!sights&&id!=='food'
  const title=course?'① 관광지 선택':purposeName(id),term=element('input',''),status=element('p',''),list=element('div','')
  term.type='search';term.autocomplete='off';term.maxLength=80;term.value=initial
  term.placeholder=id==='food'?'음식 종류 또는 상호':sights?'명소·지역 검색':'도로명 주소 · 장소명 · 위도, 경도'
  term.setAttribute('aria-label',title+' 목적지 검색')
  status.setAttribute('role','status')
  body.replaceChildren(button('‹ 목적 변경',menu,'purpose-back'),element('h2',title),term)
  let entries=null,failed=false,rows=[],pin=null,waiting=false,lookup=0
  const send=button('현장 출발',submit,'purpose-next')
  const map=button('지도에서 지정',()=>pinAt(id,(qExact()?rows[0]?.coords:null)||driver.point,entries||[]),'purpose-course')
  if(field){
   const actions=element('div','','purpose-actions')
   actions.append(send);if(openPin&&ring?.length)actions.append(map)
   body.append(actions)
  }else if(!course)body.append(button('관광지 + 맛집 추천 코스',()=>choose('course'),'purpose-course'))
  body.append(status,list);open()
  function go(row){
   if(course){partners(row);return}
   start(id,pin?{...row,detail:''}:row)
  }
  function offer(row){
   const b=button('',()=>go(row),'purpose-row')
   b.append(element('b',row.label),element('span',[row.detail,metres(row.meters),course?'주변 맛집 보기':'모의 주행'].filter(Boolean).join(' · ')))
   list.append(b)
  }
  function qExact(){return pin||rows[0]?.label===term.value.trim()||Boolean(roadKey(term.value)&&rows[0]?.kind==='주소')}
  function submit(){
   if(!term.value.trim()){term.focus();return}
   if(!entries&&!failed&&pin===null){waiting=true;return}
   if(pin===false)return
   const exact=rows.filter(r=>r.kind==='주소'?roadKey(term.value)&&roadKey(term.value)===roadKey(r.label):r.label.replace(/\s/g,'')===term.value.replace(/\s/g,''))
   if(pin||exact.length===1){go(pin?rows[0]:exact[0]);return}
   if(rows.length)status.textContent='정확한 주소 한 곳을 찾지 못했습니다. 아래에서 목적지를 선택하세요.'
  }
  async function online(q,key){
   const ticket=++lookup
   list.replaceChildren();status.textContent='브이월드에서 검색하고 있습니다…'
   const result=await vworldSearch(q.replace(/^경기도\s*/,'').replace(/^화성(?:특례)?시\s*/,''),{key})
   if(token!==revision||ticket!==lookup)return
   const found=result.filter(r=>insideHwaseong(r.coords,ring))
   status.textContent=found.length?'브이월드 검색 결과 · 목적지를 선택하세요.':'검색 결과가 없거나 연결할 수 없습니다. 지도로 지정해 주세요.'
   for(const row of found)offer({...row,meters:distance(driver.point,row.coords)})
  }
  function render(){
   if(token!==revision)return
   const q=term.value.trim()
   const source=sights?tour:id==='work'&&(!q||!entries)?offices:entries
   list.replaceChildren();rows=[];lookup++;map.textContent='지도에서 지정'
   pin=field?fieldPoint(q,ring):null
   send.disabled=pin===false
   if(pin===false){status.textContent=ring?.length?'화성시 경계 안의 좌표인지 확인하세요.':'경계 자료가 없어 좌표를 확인할 수 없습니다.';return}
   if(!source&&!pin){status.textContent=failed?'자료를 불러오지 못했습니다. 지도로 지정하거나 다시 시도하세요.':'장소를 불러오고 있어요…';return}
   rows=pin?[{label:'지정 현장',coords:pin,detail:pin[1].toFixed(6)+', '+pin[0].toFixed(6),meters:distance(driver.point,pin)}]:matches(source,id,q,driver.point)
   if(field&&rows.length&&!pin&&!(rows[0].kind==='주소'||rows[0].label===q))map.textContent='지도에서 지정'
   else map.textContent=field&&rows.length?'위치 확인 · 수정':'지도에서 지정'
   const desc=pin?'화성시 경계 내 좌표 · 인근 도로까지 주행':id==='food'?'등록 상호 기준 · 영업 여부와 평점 미확인':sights?'현재 차량에서 가까운 순':'동탄·병점 주소와 화성시 주요 기관 · 개인정보 입력 금지'
   status.textContent=(entries?.partial?'일부 자료만 표시 · ':'')+desc+' · 직선거리'
   if(!rows.length)list.append(element('p',field&&roadKey(q)?'이 주소는 내장 자료에 없습니다. 지도로 지정하거나 주변 시설을 검색하세요.':'검색 결과가 없습니다. 다른 이름이나 주변 시설을 검색하세요.'))
   const cfg=window.SIA_VWORLD_CONFIG
   if(field&&q&&!pin&&ring?.length&&cfg?.apiKey&&location.hostname===cfg.hostname&&!rows.some(r=>r.kind==='주소'&&roadKey(r.label)===roadKey(q))){
    list.append(button('브이월드에 검색어 전송 · 주소 찾기',()=>online(q,cfg.apiKey),'purpose-course'))
   }
   for(const row of rows)offer(row)
   if(waiting&&entries){waiting=false;submit()}
  }
  term.onkeydown=e=>{if(field&&e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();submit()}}
  term.oninput=()=>{waiting=false;body.scrollTop=0;render()};render()
  if(!sights)loadBook().then(data=>{entries=data;render()}).catch(()=>{failed=true;render()})
 }
 async function partners(spot,group='전체'){
  const token=++revision
  const status=element('p','주변 상호를 불러오는 중…'),tabs=element('div','','purpose-actions')
  status.setAttribute('role','status')
  body.replaceChildren(button('‹ 관광지 변경',()=>choose('course'),'purpose-back'),element('h2','② '+spot.label+' 주변 맛집'),tabs,status)
  for(const title of ['전체','식사','카페']){
   const tab=button(title,()=>partners(spot,title),title===group?'purpose-next':'purpose-course')
   tab.setAttribute('aria-pressed',String(title===group));tabs.append(tab)
  }
  open()
  let rows
  try{rows=await loadBook()}catch{if(token===revision)status.textContent='상호 자료를 불러오지 못했습니다. 다시 선택하세요.';return}
  if(token!==revision)return
  const nearby=pairings(rows,spot,group)
  status.textContent='관광지에서 출발하는 차량 경로를 비교하고 있습니다…'
  let picks
  try{picks=nearby.length?await rank(spot,nearby,()=>token===revision):[]}
  catch{if(token===revision)status.textContent='도로를 불러오지 못했습니다. 분류를 다시 눌러 주세요.';return}
  if(token!==revision)return
  status.textContent=(rows.partial?'일부 자료만 표시 · ':'')+(picks.length?'근처 후보 최대 6곳 · 주행거리순 · 영업 여부와 평점 미확인':'15km 안에 연결 가능한 후보가 없습니다. 분류나 관광지를 바꿔 보세요.')
  for(const row of picks){
   const b=button('',()=>review(spot,row,group),'purpose-row')
   b.append(element('b',row.label),element('span','차량 '+metres(row.roadMetres)+' · 하차 후 직선 '+metres(row.walkGap)),element('span',row.detail));body.append(b)
  }
 }
 async function review(spot,foodStop,group,reversed=false){
  const token=++revision,stops=[{...spot,scenic:true},foodStop]
  if(reversed)stops.reverse()
  const status=element('p','두 구간의 연결 도로를 확인하는 중…')
  status.setAttribute('role','status')
  body.replaceChildren(button('‹ 맛집 변경',()=>partners(spot,group),'purpose-back'),element('h2','추천 코스 확인'),status)
  open()
  let plan
  try{plan=await preview(stops)}catch{if(token===revision)status.textContent='도로 자료를 불러오지 못했습니다. 다시 시도하세요.';return}
  if(token!==revision)return
  if(!plan){status.textContent='두 구간을 연결할 수 없습니다. 다른 코스를 선택하세요.';return}
  status.textContent='예상 주행 '+metres(plan[0].distance+plan[1].distance)+' · 첫 도착 후 다음 출발을 선택하세요.'
  stops.forEach((row,i)=>{
   const card=element('div','','purpose-stop')
   card.append(element('b',(i?'② ':'① ')+row.label),element('p',row.detail||row.kind),element('span','차량 '+metres(plan[i].distance)+' · 하차 후 직선 '+metres(plan[i].gap)))
   body.append(card)
  })
  body.append(element('p','가상 경로입니다. 실제 출입구와 영업시간은 방문 전에 확인하세요.'),
   button('코스 출발',()=>start(stops[0].scenic?'tour':'food',{...stops[0],course:stops,step:0}),'purpose-next'),
   button('순서 바꾸기',()=>review(spot,foodStop,group,!reversed),'purpose-course'))
 }
 function failed(row,message,alternative){
  revision++
  body.replaceChildren(element('h2',row.label),element('p',message))
  if(alternative)body.append(button('약 '+alternative+'m 떨어진 도로까지 이동',()=>start(row.id,{...row,extended:true}),'purpose-next'))
  if(openPin&&ring?.length)body.append(button('지도에서 진입로 지정',()=>pinAt(row.course?'site':row.id,row.coords),'purpose-course'))
  body.append(button('다시 시도',()=>start(row.id,row),'purpose-course'),button('목적지 변경',menu,'purpose-other'))
  open()
 }
 function arrive({id,label,course,step,coords,origin,returning,journey,no,detail},gap){
  if(journey){
   const next=course[step+1]
   const token=++revision
   body.replaceChildren(element('p',journey+' · '+(step+1)+' / '+course.length+(next?'':' · 완주')),
    element('h2',label),element('p',detail+' · 기준점까지 약 '+metres(gap)))
   if(next){
    const go=()=>start('tour',{...next,course,step:step+1,origin,journey})
    body.append(button('다음 출발 · '+next.label,go,'purpose-next'))
    if(query.get('continuous')==='1'){
     let left=8
     const pause=button('',()=>{clearInterval(timer);pause.remove()},'purpose-course')
     const tick=()=>{
      if(!dialog.open||token!==revision||!pause.isConnected){clearInterval(timer);return}
      if(document.hidden)return
      if(!left){clearInterval(timer);go();return}
      pause.textContent=left--+'초 후 자동 출발 · 대기하기'
     }
     body.append(pause)
     const timer=setInterval(tick,1000);tick()
    }
   }
   body.append(button('명소 3D 보기 ↗',()=>window.open('./journey.html#p'+no,'_blank','noopener'),'purpose-other'),
    button('코스 목록',()=>location.assign('./journey.html'),'purpose-other'),button('자유 주행',close,'purpose-other'))
   open();return
  }
  revision++
  const tasks=returning?[]:modes[id]?.slice(2)||[]
  const stage=returning?'출발지 복귀 완료':course?(step?'추천 코스 완료':'추천 코스 1 / 2'):purposeName(id)+' · 모의 주행 종료'
  body.replaceChildren(element('p',stage),element('h2',label),
   element('p','차량 정차 지점에서 목적지까지 직선 약 '+metres(gap)+' · 실제 방문이나 업무 처리는 별도로 진행하세요.'))
  if(course&&!step){
   const next=course[1]
   body.append(button('다음 출발 · '+next.label,()=>start(next.scenic?'tour':'food',{...next,course,step:1,origin}),'purpose-next'),
    button('여기서 코스 종료',close,'purpose-course'))
  }
  for(const task of tasks){
   const line=element('label',''),check=element('input','');check.type='checkbox'
   line.append(check,document.createTextNode(task));body.append(line)
  }
  if(tasks.length)body.append(element('p','체크한 내용은 닫으면 사라집니다.'))
  if(!returning&&origin&&(!course||step===1)&&distance(driver.point,origin)>50){
   body.append(button('출발지 복귀',()=>start('site',{label:'처음 출발한 곳',coords:origin,returning:true}),'purpose-course'))
  }
  if(!course&&!returning&&openPin&&ring?.length)body.append(button('지도에서 현장 다시 보기',()=>pinAt(id,coords),'purpose-course'))
  body.append(button('다음 목적지 선택',menu,course&&!step?'purpose-other':'purpose-next'),button('주행 화면으로',close,'purpose-other'))
  open()
 }
 function progress(request,remaining){
  const hud=document.getElementById('sight-hud')
  if(!hud)return
  const title=request.journey?(request.step+1)+'/'+request.course.length+' '+request.label:request.returning?'출발지 복귀':request.course?(request.step+1)+'/2 '+purposeName(request.id):request.id==='site'?'현장 이동':purposeName(request.id)
  hud.textContent=title+' · '+metres(Math.ceil(remaining))+' · 중지'
  hud.hidden=false
 }
 const quick=document.getElementById('sight-quick')
 if(quick&&query.get('drive')==='1'){quick.textContent='이동 목적';quick.onclick=menu}
 document.getElementById('sight-open')?.before(button('출장 · 현장 확인 · 관광 · 맛집',menu,'purpose-map'))
 async function addressHits(q){
  const pin=fieldPoint(q,ring)
  if(pin===false)return []
  if(pin)return [{kind:'좌표',label:'지정 현장',coords:pin,meters:distance(driver.point,pin)}]
  return matches(await loadBook(),'site',q,driver.point)
 }
 const mode=query.get('purpose')
 const run=driver.roads.regional&&itinerary(query)
 if(run&&query.get('drive')==='1'){
  const course=run.stops,origin=[...driver.point]
  queueMicrotask(()=>{
   if(course.length===1)arrive({...course[0],course,step:0,origin,journey:run.title},distance(origin,course[0].coords))
   else start('tour',{...course[1],course,step:1,origin,journey:run.title})
  })
 }else if(mode&&query.get('drive')==='1'&&!query.has('go')&&!query.has('permit')&&!query.has('store')){
  queueMicrotask(()=>Object.hasOwn(modes,mode)||['course','site'].includes(mode)?choose(mode):menu())
 }
 return {progress,failed,choose,addressHits,field:row=>start('site',row),arrive:(trip,at)=>arrive(trip,distance(trip.coords,at))}
}
