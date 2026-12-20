import {insideHwaseong} from './hwaseong-limit.js'
import {buildPlaceIndex,normalize,searchPlaces} from './place-search.js'

// The address book is fetched by region. Queries and check marks stay in this dialog.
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
export function matches(rows,mode,term,origin){
 const pool=mode==='food'?rows.filter(r=>r.kind==='상호'&&food.test(r.label)&&!excluded.test(r.label)):rows
 // Prefix stripping in address search can turn both 화성시청 and 동탄구청 into 청.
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
export function mountPurposes({driver,query,civic,facilities,visits,local,loadIndex,region,gz,ring,depart}){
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
 dialog.addEventListener('close',()=>{if(!dialog.open){revision++;body.replaceChildren()}})
 const mapped=(places,kind)=>places.map(s=>({label:s.name,kind,name:normalize(s.name),key:normalize([s.name,s.gu,s.description,kind].filter(Boolean).join(' ')),detail:s.description||s.gu||'',coords:s.dropoff??s.point,place:s}))
 const offices=mapped(civic,'기관')
 const tour=[...local].map(([index,s])=>({...mapped([s],s.type||'관광')[0],index})).concat(mapped(visits,'명소'))
 async function directory(){
  const other=region==='dongtan'?'byeongjeom':'dongtan'
  const [here,away]=await Promise.allSettled([loadIndex(),Promise.all(['addresses','names'].map(f=>gz('./data/retail/'+other+'-'+f+'.json.gz')))])
  if(here.status==='rejected'&&away.status==='rejected')throw Error('지역 자료')
  const entries=[...offices,...mapped(facilities,'시설'),...tour,...(here.value||[])]
  if(away.value)entries.push(...buildPlaceIndex({},...away.value,ring))
  return entries
 }
 function menu(){
  revision++;body.replaceChildren(element('p','어떤 목적으로 이동하시나요?'))
  for(const [id,[title,hint]] of Object.entries(modes)){
   const b=button('',()=>choose(id),'purpose-row')
   b.append(element('b',title),element('span',hint));body.append(b)
  }
  body.append(button('전체 관광지 · 주차장 · 기관',()=>{close();document.getElementById('sight-open').click()},'purpose-other'),
   button('자유 주행',close,'purpose-other'))
  open()
 }
 function choose(id){
  const token=++revision
  const field=['work','issue','permit'].includes(id)
  const title=modes[id][0],term=element('input',''),status=element('p',''),list=element('div','')
  term.type='search';term.autocomplete='off';term.maxLength=80
  term.placeholder=id==='food'?'음식 종류 또는 상호':id==='tour'?'명소·지역 검색':'기관명 · 도로명 주소 · 위도, 경도'
  term.setAttribute('aria-label',title+' 목적지 검색')
  status.setAttribute('role','status')
  body.replaceChildren(button('‹ 목적 변경',menu,'purpose-back'),element('h2',title),term,status,list)
  open()
  let entries=null,failed=false
  function render(){
   if(token!==revision)return
   const q=term.value.trim()
   const source=id==='tour'?tour:id==='work'&&(!q||!entries)?offices:entries
   list.replaceChildren()
   const pin=field?fieldPoint(q,ring):null
   if(pin===false){status.textContent=ring?.length?'화성시 경계 안의 좌표인지 확인하세요.':'경계 자료가 없어 좌표를 확인할 수 없습니다.';return}
   if(!source&&!pin){status.textContent=failed?'장소 자료를 불러오지 못했습니다. 목적을 다시 선택해 주세요.':'장소를 불러오고 있어요…';return}
   const rows=pin?[{label:'지정 현장',coords:pin,detail:pin[1].toFixed(6)+', '+pin[0].toFixed(6),meters:distance(driver.point,pin)}]:matches(source,id,q,driver.point)
   const desc=pin?'화성시 경계 내 좌표 · 인근 도로까지 주행':id==='food'?'동탄·병점 상호 기준 · 영업 여부와 평점 미확인':id==='tour'?'관광지와 산책 명소':'화성시 기관과 동탄·병점 주소 · 개인정보 입력 금지'
   status.textContent=desc+' · 직선거리'
   if(!rows.length)list.append(element('p','일치하는 장소가 없습니다. 다른 이름이나 주변 시설을 검색하세요.'))
   for(const row of rows){
    const b=button('',()=>{close();if(document.body.classList.contains('mapOn'))document.getElementById('pocketMap')?.click();depart(id,pin?{...row,detail:''}:row)},'purpose-row')
    b.append(element('b',row.label),element('span',[row.detail,metres(row.meters),'모의 주행'].filter(Boolean).join(' · ')))
    list.append(b)
   }
  }
  term.oninput=()=>{body.scrollTop=0;render()};render()
  if(id!=='tour'){
   book??=directory()
   book.then(rows=>{entries=rows;render()}).catch(()=>{book=null;failed=true;render()})
  }
 }
 function arrive({id,label},gap){
  revision++
  const [name,,...tasks]=modes[id]
  body.replaceChildren(element('p',name+' · 모의 주행 종료'),element('h2',label),
   element('p','목적지까지 직선거리 약 '+metres(gap)+' · 실제 방문이나 업무 처리는 별도로 진행하세요.'))
  for(const task of tasks){
   const line=element('label',''),check=element('input','');check.type='checkbox'
   line.append(check,document.createTextNode(task));body.append(line)
  }
  body.append(element('p','체크한 내용은 닫으면 사라집니다.'),button('다음 목적지 선택',menu,'purpose-next'),button('주행 화면으로',close,'purpose-other'))
  open()
 }
 function progress(request,remaining){
  const hud=document.getElementById('sight-hud')
  if(!hud)return
  hud.textContent=modes[request.id][0]+' · '+metres(Math.ceil(remaining))+' · 중지'
  hud.hidden=false
 }
 const quick=document.getElementById('sight-quick')
 if(quick&&query.get('drive')==='1'){quick.textContent='이동 목적';quick.onclick=menu}
 document.getElementById('sight-open')?.before(button('출장 · 현장 확인 · 관광 · 맛집',menu,'purpose-map'))
 const mode=query.get('purpose')
 if(mode&&query.get('drive')==='1'&&!query.has('go')&&!query.has('permit')&&!query.has('store')){
  queueMicrotask(()=>Object.hasOwn(modes,mode)?choose(mode):menu())
 }
 return {progress,arrive:(trip,at)=>arrive(trip,distance(trip.coords,at))}
}
