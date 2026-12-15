import {stage} from './civic-stage.js?v=civic1'
import {lots} from './parking-data.js'
import {schools} from './schools.js'

const zones=[
 ['장애인 전용','주차 가능 표지와 탑승자 확인','주차 가능 표지를 부착하고 보행상 장애가 있는 사람이 탑승해야 합니다. 옆의 승하차 공간도 비워 두세요.','장애인ㆍ노인ㆍ임산부등의편의증진보장에관한법률','제17조'],
 ['전기차 충전','충전 공간과 진입로 확보','충전구역에 일반 내연기관 차량을 주차하거나 물건을 쌓아 충전을 방해하지 마세요. 충전 가능 시간은 현장 안내를 확인하세요.','환경친화적자동차의개발및보급촉진에관한법률','제11조의2'],
 ['소방차 전용','긴급 출동 공간 확보','소방자동차 전용구역에는 차를 주차하거나 소방차의 진입을 방해하면 안 됩니다.','소방기본법','제21조의2'],
 ['어린이보호구역','주정차는 원칙적으로 금지','어린이 승하차 등을 위해 안전표지로 허용한 곳에서는 정해진 시간과 방법을 지켜야 합니다.','도로교통법','제32조']
]
const tabs=['lines','zones','patrol','map']
export function civic(root,doc,base,inGame){
 const main=root.querySelector('main'),panel=root.host?.parentElement
 const nav=doc.createElement('nav'),section=doc.createElement('section')
 const buttons=(labels)=>labels.map(v=>'<button type="button">'+v+'</button>').join('')
 nav.className='ctabs';nav.innerHTML=buttons(['차선 8종','전용구역','단속 체험','공공지도'])
 main.querySelector('header').after(nav,section)
 section.innerHTML=`<style>
 .ctabs,.choices,.tools{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:12px 0;font-size:14px}
 .choices{grid-template-columns:repeat(2,1fr)}.tools{grid-template-columns:1fr 1fr 2fr;margin:6px 0}
 #city3d,#points{background:#173744;border-radius:15px;touch-action:pan-y;height:clamp(218px,32vw,340px)}
 #points{height:auto;aspect-ratio:1.72}#case button{width:100%;margin-top:7px}
 #facilities{max-height:245px;overflow:auto}#facilities button{display:block;width:100%;text-align:left;padding:9px;margin-bottom:4px;font-size:14px}
 #geo .choices{grid-template-columns:repeat(3,1fr);font-size:13px}
 #geo input{width:100%;padding:10px;font:inherit;border-radius:9px;border:0;margin-bottom:7px}
 button:disabled{opacity:.55;cursor:default}#details a,#geo a{color:#9eefd6}#case output{display:block;color:#ffdb7a;font-weight:bold}
 </style>
 <div id="studio" class="layout"><div><canvas id="city3d" aria-label="가상 교통행정 실습 모형"></canvas>
 <div class="tools">${buttons(['−','＋','시점 전환'])}</div>
 <div class="choices" id="zoneList">${buttons(zones.map(z=>z[0]))}</div>
 <div class="hint">좌우로 끌어 회전 · 교육용 모형으로 실제 시설 규격과 다를 수 있습니다.</div></div>
 <div class="copy"><div id="details"></div><div id="case">
 <strong>황색 복선 옆 불법주차</strong><p>일반구역 · 승용차 · 운전자 부재 · 10분 주차 · 예외 사유 없음</p>
 <output aria-live="polite"></output>
 <button id="issue" class="go" disabled>모의 과태료 부과</button><button id="hold" disabled>추가 확인을 위해 보류</button><button id="again">같은 조건으로 다시 체험</button>
 <p id="total"></p><footer>현장 확인 → 기록 검토 → 사전통지·의견제출 절차를 간략화한 체험입니다. 실제 신고·납부·차량 조회는 없습니다. <a href="https://www.law.go.kr/법령/도로교통법시행령/제88조" target="_blank" rel="noopener">시행령 제88조·별표 6</a></footer></div></div></div>
 <div id="geo"><div class="choices">${buttons(['공영주차장','어린이보호구역','단속 카메라 후보'])}</div>
 <div class="layout"><div><canvas id="points" aria-label="화성시 시설 분포와 선택한 지점"></canvas>
 <p id="pin"></p><div class="hint" id="notes"></div></div><div><input type="search" placeholder="시설 이름이나 주소 검색" aria-label="시설 검색"><div id="facilities"></div>
 ${inGame?'<button id="cityPark" class="go">공영주차장 길찾기 열기</button>':''}</div></div>
 <footer>공영주차장 2025-11-17 · 보호구역과 카메라는 2026-12-02 가공본 · 실시간 정보 제외<br>
 <a href="https://www.data.go.kr/data/15153965/fileData.do" target="_blank">화성시 주차장</a> · <a href="https://www.data.go.kr/data/15012891/standard.do" target="_blank">보호구역</a> · <a href="https://www.data.go.kr/data/15028200/standard.do" target="_blank">단속 카메라</a> · <a id="raw" target="_blank">가공본</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank">경계 © OpenStreetMap</a></footer></div>`
 const q=s=>section.querySelector(s),all=s=>[...section.querySelectorAll(s)]
 const mark=(list,index)=>list.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
 let view,tab,frame,count=0,held=0,elapsed=0,done=false,last=0,geo
 const status=q('output')
 function tick(now){
  if(tab!==2||done||panel&&!panel.open)return
  if(last&&now-last<65){frame=requestAnimationFrame(tick);return}
  if(q('#studio').clientWidth)elapsed+=last?Math.min(.25,(now-last)/1000):0
  last=now;view?.tick(elapsed)
  const msg=elapsed<4?'① 단속원 도보 순찰 중':elapsed<6?'② 주차 위치와 차량 기록 확인':elapsed<8?'③ 사전통지 후 의견 검토 중':'④ 위반 확인 · 40,000원 부과 예시'
  if(status.textContent!==msg)status.textContent=msg
  if(elapsed<8)frame=requestAnimationFrame(tick)
  else q('#issue').disabled=q('#hold').disabled=false
 }
 function reset(){
  elapsed=last=0;done=false;q('#issue').disabled=q('#hold').disabled=true
  status.textContent='① 단속원 도보 순찰 중'
  q('#total').textContent='부과 '+count+'건 · 총 '+(count*40000).toLocaleString('ko-KR')+'원 · 보류 '+held+'건'
  cancelAnimationFrame(frame);frame=requestAnimationFrame(tick)
 }
 for(const id of ['issue','hold'])q('#'+id).onclick=()=>{
  if(done||elapsed<8)return
  done=true
  if(id==='issue')count++;else held++
  q('#issue').disabled=q('#hold').disabled=true
  status.textContent=id==='issue'?'부과 완료 · 모의 40,000원':'검토 보류 · 부과 없음'
  q('#total').textContent='부과 '+count+'건 · 총 '+(count*40000).toLocaleString('ko-KR')+'원 · 보류 '+held+'건'
 }
 q('#again').onclick=reset
 all('.tools button').forEach((b,i)=>b.onclick=()=>i===2?view?.top():view?.scale(i?1.18:1/1.18))
 function zone(i){
  const [name,rule,desc,law,art]=zones[i]
  mark(all('#zoneList button'),i)
  q('#details').innerHTML=`<h3>${name}</h3><strong>${rule}</strong><p>${desc}</p><a target="_blank" rel="noopener" href="https://www.law.go.kr/법령/${law}/${art}">${law} ${art}</a>`
  view?.load(i)
 }
 all('#zoneList button').forEach((b,i)=>b.onclick=()=>zone(i))
 function show(i){
  tab=i;cancelAnimationFrame(frame)
  if(!inGame)doc.documentElement.dataset.civic=tabs[i]
  mark([...nav.children],i)
  for(const el of main.querySelectorAll(':scope > h1,:scope > .layout'))el.style.display=i?'none':''
  section.hidden=!i
  q('#studio').style.display=i===1||i===2?'':'none'
  q('#case').hidden=i!==2;q('#details').hidden=i!==1;q('#zoneList').style.display=i===1?'':'none'
  q('#geo').hidden=i!==3
  if(i===1||i===2){
   if(!view)try{view=stage(q('#city3d'))}catch{q('#city3d').hidden=true;q('.tools').textContent='3D 화면을 열 수 없습니다. 아래 행정 안내를 이용하세요.'}
   if(i===1)zone(0)
   else{view?.load(4);reset()}
  }
  if(i===3){
   if(!geo)geo=map(q,all,mark,panel,doc)
   geo.then(refresh=>refresh()).catch(()=>{geo=null;q('#pin').textContent='지도 불러오기 실패 · 탭을 다시 눌러 주세요.'})
  }
 }
 if(panel){
  panel.addEventListener('close',()=>cancelAnimationFrame(frame))
  new MutationObserver(()=>{if(panel.open){if(tab===2&&!done){cancelAnimationFrame(frame);last=0;frame=requestAnimationFrame(tick)}if(tab===3)geo?.then(refresh=>refresh()).catch(()=>{})}}).observe(panel,{attributes:true,attributeFilter:['open']})
 }
 ;[...nav.children].forEach((b,i)=>b.onclick=()=>show(i))
 show(Math.max(0,tabs.indexOf(base.searchParams.get('civic'))))
}

async function map(q,all,mark,panel,doc){
 const [data,boundary]=await Promise.all(['civic-points.json','hwaseong-boundary.geojson'].map(file=>fetch(new URL('../data/'+file,import.meta.url)).then(r=>r.json())))
 const dist=(a,b)=>Math.hypot((a[0]-b[0])*88800,(a[1]-b[1])*111000)
 const groups=[lots.map(l=>({...l,label:l.name+' · '+l.spaces+'면 '+l.address})),data.school.map((point,i)=>{
  const near=schools.find(s=>dist(point,s.point)<100)
  return {point,label:'보호구역 시설 '+(i+1)+(near?' · '+near.name+' 인근':'')}
 }),data.camera.map(([x,y,name])=>({point:[x,y],label:name+' · 단속 후보'}))]
 const hints=['주차면은 전체 규모입니다. 빈자리 수는 길찾기 화면에서 확인하세요.','시설 대표점이며 법정 경계가 아닙니다. 100m 이내 학교명은 위치 참고용입니다.','가공 자료에서 주정차 관련으로 분류된 후보입니다. 주정차 단속 용도와 가동 여부는 개별 확인되지 않았습니다.']
 const canvas=q('#points'),p=canvas.getContext('2d'),input=q('#geo input'),list=q('#facilities'),filters=all('#geo .choices button')
 q('#raw').href=data.source
 canvas.width=860;canvas.height=500
 const ring=boundary.geometry.coordinates[0]
 const coords=ring.map(([x,y])=>[x,-1.25*y])
 const bounds=[0,1].map(i=>[Math.min(...coords.map(c=>c[i])),Math.max(...coords.map(c=>c[i]))])
 const scale=Math.min(...bounds.map(([a,b],i)=>(i?460:820)/(b-a)))
 const xy=([x,y])=>[x,-1.25*y].map((v,i)=>(v-(bounds[i][0]+bounds[i][1])/2)*scale+(i?250:430))
 let index=0,rows=[],origin,selected
 function draw(item){
  selected=item
  p.clearRect(0,0,860,500);p.beginPath()
  ring.forEach(pt=>p.lineTo(...xy(pt)));p.fillStyle='#2a5660';p.fill();p.strokeStyle='#83aab3';p.lineWidth=2;p.stroke()
  const dot=(pt,r,c)=>{p.beginPath();p.arc(...xy(pt),r,0,7);p.fillStyle=c;p.fill()}
  for(const s of rows)dot(s.point,5,['#74e7cb','#ffda6a','#ffa38b'][index])
  if(origin)dot(origin,9,'#69baff')
  if(item){dot(item.point,14,'white');dot(item.point,9,'#f04b31')}
  q('#pin').textContent=item?item.label+' · '+item.point.slice().reverse().map(n=>n.toFixed(5)).join(', '):'검색 결과가 없습니다.'
  mark([...list.children],rows.indexOf(item))
  if(panel)q('#cityPark').style.display=index===0&&item?'':'none'
 }
 function refresh(){
  origin=panel?.dataset.point?JSON.parse(panel.dataset.point):null
  rows=groups[index].filter(s=>s.label.replaceAll(' ','').includes(input.value.trim().replaceAll(' ','')))
  if(origin)rows.sort((a,b)=>dist(a.point,origin)-dist(b.point,origin))
  q('#notes').textContent=rows.length+'건 · 빨강은 선택 지점'+(origin?' · 파랑은 게임 차량 · 직선거리순':'')+' · '+hints[index]
  list.replaceChildren()
  for(const s of rows){
   const b=doc.createElement('button')
   b.textContent=(origin?(dist(s.point,origin)/1000).toFixed(2)+' km · ':'')+s.label
   b.onclick=()=>draw(s);list.append(b)
  }
  draw(rows[0]);list.scrollTop=0
 }
 filters.forEach((b,i)=>{
  b.textContent+=' '+groups[i].length
  b.onclick=()=>{index=i;mark(filters,i);input.value='';refresh()}
 })
 mark(filters,0);input.oninput=refresh
 canvas.onclick=e=>{
  if(!rows.length)return
  const gap=s=>{const [x,y]=xy(s.point);return Math.hypot(x-e.offsetX*860/canvas.clientWidth,y-e.offsetY*500/canvas.clientHeight)}
  draw(rows.reduce((a,b)=>gap(a)<gap(b)?a:b))
  list.children[rows.indexOf(selected)].scrollIntoView({block:'nearest'})
 }
 if(panel)q('#cityPark').onclick=()=>{
  const open=doc.querySelector('#parking-open')
  if(!open){q('#pin').textContent='주행 준비가 끝나면 다시 선택해 주세요.';return}
  panel.close();open.click()
  const field=doc.querySelector('#parking input')
  if(field){field.value=selected.name;field.dispatchEvent(new Event('input'))}
 }
 return refresh
}
