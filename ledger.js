import {districtIndex,districtNames} from './civic-towns.js'
const cached=new Map()
function table(index){
 if(!cached.has(index))cached.set(index,fetch('./hs'+index+'.gz?v=202610').then(async response=>{
  if(!response.ok)throw Error()
  const bytes=await response.arrayBuffer()
  const raw=new Uint8Array(bytes)[0]===31?await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text():new TextDecoder().decode(bytes)
  return JSON.parse(raw)
 }).catch(e=>{cached.delete(index);throw e}))
 return cached.get(index)
}
const compact=s=>s.replace(/\s+/g,'').replace(/번지$/,'')
const node=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n}
export async function ledger(host,[town,input,kind,a,b,topic],choose){
 const index=districtIndex(town),district=districtNames[index]
 const block=node('div','')
 host.replaceChildren(block)
 block.append(node('h3','건축물대장 표제부'),node('small','국토교통부 건축HUB · 2026년 10월 · '+district+' 주소 검색'))
 const address=input.replace(/^(경기도\s*)?화성(특례)?시\s*/,'').replace(/\s*\([^()]+\)\s*$/,'')
 const q=compact(address.replace(new RegExp('^'+district+'\\s*'),''))
 if(!q||!/\d$/.test(q)){
  block.append(node('p','도로명과 건물번호 또는 법정동·리와 지번을 입력하면 대장 자료를 자동 대조합니다.'));return
 }
 const msg=node('p','해당 구의 표제부 확인 중…');block.append(msg)
 let rows
 try{rows=await table(index)}catch{msg.textContent='표제부 자료를 열 수 없습니다. 정부24에서 확인하세요.';return}
 const hits=rows.filter(([lot,road])=>compact(lot)===q||compact(road)===q)
 if(!hits.length){msg.textContent='같은 주소의 표제부를 찾지 못했습니다. 선택한 구와 법정동·지번을 확인하세요. 미등재 여부를 단정할 수 없습니다.';return}
 msg.textContent='일치하는 주소 '+hits.length+'건 · 건물 '+hits.reduce((s,r)=>s+r[3].length,0)+'동'
 const detail=node('div','')
 function display([lot,road,pnu,buildings]){
  detail.replaceChildren(node('strong',district+' '+lot+(road?' · '+road:'')))
  const units=node('div','')
  if(buildings.length>1){
   const sel=node('select','');sel.setAttribute('aria-label','같은 주소의 표제부 선택')
   sel.add(new Option('여러 건물 중 용도와 면적을 대조해 선택하세요',''))
   buildings.forEach(([use,f,area,sub],i)=>sel.add(new Option((i+1)+' · '+(sub?'부속':'주건물')+' · '+(use||'용도 미확인')+' · '+f+'층 / '+area+'㎡',i)))
   sel.onchange=()=>sel.value===''?units.replaceChildren():draw(buildings[+sel.value]);detail.append(sel)
  }
  function draw([use,f,area,sub]){
   units.replaceChildren(node('p',[(sub?'부속건축물':'주건축물'),use||'주용도 미확인',f?'지상 '+f+'층':'층수 미확인',area?'연면적 '+area+'㎡':'연면적 미확인'].join(' · ')))
  }
  if(buildings.length===1)draw(buildings[0])
  detail.append(units)
  const purpose=topic||kind
  detail.append(node('small',(/식당|음식점|카페|제과|미용/.test(purpose)?'영업할 층의 용도·면적과 용도변경 필요 여부를 확인하세요.':/태양광/.test(purpose)?'옥상 설치라면 지붕 구조와 하중 검토 자료도 확인하세요.':'변경 전후 용도와 면적을 확인하세요.')+' 대표 지번 기준이며 층별 현황과 이후 변경은 원본을 확인하세요.'))
  if(pnu){
   const a=node('a','토지이음 · 해당 지번 열람 ↗')
   a.href='https://www.eum.go.kr/web/ar/lu/luLandDet.jsp?isNoScr=script&mode=search&pnu='+pnu;a.target='_blank';a.rel='noopener noreferrer';detail.append(a)
   if(choose)choose(pnu,detail)
  }
 }
 if(hits.length>1){
  const pick=node('select','');pick.setAttribute('aria-label','표제부 주소 선택')
  pick.add(new Option('여러 주소 중 예정지를 선택하세요',''))
  hits.forEach(([lot,road],i)=>pick.add(new Option(lot+' · '+road,i)))
  pick.onchange=()=>pick.value===''?detail.replaceChildren():display(hits[+pick.value]);block.append(pick)
 }else display(hits[0])
 block.append(detail)
}
