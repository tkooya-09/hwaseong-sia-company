import {districtIndex,districtNames} from './civic-towns.js'
const districts=['','','효행구','병점구','동탄구','만세구','만세구','시청','시청','시청','시청']
const norm=s=>s.replace(/[^가-힣a-z0-9]/gi,'').toLowerCase()
let pending
export function loadBook(){
 return pending??=fetch('./handbook.json.gz?v=1217').then(async r=>{
  if(!r.ok)throw Error()
  const bytes=await r.arrayBuffer()
  const raw=new Uint8Array(bytes)[0]===31?await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text():new TextDecoder().decode(bytes)
  const rows=JSON.parse(raw)
  if(!rows.length)throw Error()
  return rows
 }).catch(e=>{pending=null;throw e})
}
export function searchKey([town,place,kind,a,b,topic]){
 const q=norm(topic||kind)
 const food=/식당|음식점|휴게음식|카페|커피|제과|빵집/.test(q)
 const publicHealth=/미용|네일|이발|세탁소|목욕장|헤어숍/.test(q)&&!/동물|애견/.test(q)
 if(food||publicHealth){
  const name=publicHealth?'공중위생':'식품위생'
  if(/인수|승계/.test(a+q))return name+' 지위승계'
  if(/변경/.test(a+q))return name+' 변경'
  if(/폐업/.test(a+q))return name+' 폐업'
  return publicHealth?'공중위생 영업신고':/유흥|단란/.test(q)?'식품접객업 영업허가':'식품접객업 영업신고'
 }
 if(/태양광/.test(q))return b==='자가 소비'?'개발행위허가':'전기사업허가'
 const aliases=[['도로점용','도로점용'],['간판|현수막|옥외광고','옥외광고물'],['통신판매|쇼핑몰|스마트스토어','통신판매'],['공장설립','공장설립'],['용도변경','용도변경'],['건축증축|건축허가|신축','건축허가'],['형질변경|개발행위','개발행위허가'],['체육시설|헬스장','체육시설업'],['개인하수','개인하수'],['농지전용','농지전용'],['산지전용','산지전용']]
 return aliases.find(([pat])=>new RegExp(pat).test(q))?.[1]||topic||kind
}
const make=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n}
function source(i){
 const quarter=i===5||i===6?'4':'3'
 const volume=i>=7?' · '+[4,1,2,3][i-7]+'권':i===5?' · 1권':i===6?' · 2권':''
 const a=make('a',districts[i]+' 2026년 '+quarter+'분기'+volume+' 원문 ↗')
 a.href='https://www.hscity.go.kr/www/user/bbs/BD_selectBbs.do?q_bbsCode=1018&q_bbscttSn='+(quarter==='4'?'20261210110242184':'20261110092145354')
 a.target='_blank';a.rel='noopener noreferrer';return a
}
export async function showBook(host,data){
 const district=districtNames[districtIndex(data[0])]
 const root=document.createElement('div')
 host.replaceChildren(root)
 root.append(make('h2','화성시 민원편람'),make('small','시청 및 '+district+' 창구 후보 · 2026년 3분기, 만세구 4분기 반영. 관할과 신청 유형을 대조하세요.'))
 const query=make('input',''),summary=make('small','자료 읽는 중…'),list=make('select',''),info=make('div','')
 query.type='search';query.placeholder='예시  건축허가 · 비우면 전체 목록';query.setAttribute('aria-label','편람 검색어')
 query.value=searchKey(data);list.setAttribute('aria-label','민원과 담당 창구 선택')
 summary.setAttribute('role','status');list.hidden=true
 root.append(query,summary,list,info)
 let rows
 try{rows=await loadBook()}catch{summary.textContent='자료를 열지 못했습니다. 편람 원문에서 확인하세요.';root.append(source(district==='만세구'?5:4));return}
 const local=rows.filter(([i])=>[district,'시청'].includes(districts[i]))
 let hits
 function fill(){
  info.replaceChildren()
  const row=hits[list.selectedIndex]
  if(!row){info.append(source(district==='만세구'?5:4));return}
  const [i,name,dept,time,docs,law]=row
  info.append(make('h3',name),make('p',districts[i]+' · '+(dept||'담당 부서 원문 확인')),make('strong','처리기간  '+(time||'원문 확인')))
  const doc=make('p',(docs||'구비서류 원문 확인').replace(/\s+(?=○|●|▶|▪|□|\d{1,2}\.\s)/g,'\n'))
  doc.style.whiteSpace='pre-line'
  info.append(make('h4','구비서류 · 해당 조건별 확인'),doc,make('h4','편람 기재 근거'),make('p',law||'원문 확인'),source(i))
  if(/태양광/.test(data[2]+data[5]))info.append(make('small','발전사업과 개발행위는 별도 검토합니다. 자가 소비 여부와 부지를 확인하세요.'))
 }
 function search(){
  const q=norm(query.value),parts=query.value.split(/\s+/).map(norm).filter(Boolean)
  hits=local.filter(([,n,d])=>{const name=norm(n);return !q||name.includes(q)||parts.every(v=>name.includes(v))||norm(d).includes(q)})
  function score([i,n]){
   const v=norm(n)
   return (q&&v===q?1000:0)+(districts[i]===district?100:0)+(q&&v.startsWith(q)?40:0)-v.length
  }
  if(q)hits.sort((a,b)=>score(b)-score(a))
  summary.textContent=hits.length?'전체 '+rows.length.toLocaleString('ko-KR')+'건 중 후보 '+hits.length+'건 · 아래에서 민원과 창구를 선택하세요.':'일치하는 창구가 없습니다. 짧은 민원명으로 다시 검색하세요.'
  list.replaceChildren(...hits.map(([i,n,d],j)=>new Option(districts[i]+' · '+n+' / '+d,j)))
  list.hidden=!hits.length
  if(!q&&hits.length){list.selectedIndex=-1;info.replaceChildren();return}
  fill()
 }
 list.onchange=fill;query.oninput=search;search()
}
