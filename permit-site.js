import {ledger} from './ledger.js'
import {districtNames,districtIndex} from './civic-towns.js'
const el=(tag,text)=>{const node=document.createElement(tag);node.textContent=text;return node}
function link(text,url){
 const n=el('a',text+' ↗');n.href=url;n.target='_blank';n.rel='noopener noreferrer';return n
}
const config=window.SIA_VWORLD_CONFIG
function request(path,args){
 if(location.hostname!==config?.hostname||!config?.apiKey)return Promise.resolve(null)
 const url=new URL('https://api.vworld.kr/'+path)
 url.search=new URLSearchParams({...args,domain:location.hostname,key:config.apiKey,format:'json',errorformat:'json'})
 if(path.startsWith('ned/'))return fetch(url,{signal:AbortSignal.timeout(9000),credentials:'omit'}).then(r=>r.json()).catch(()=>null)
 return new Promise(resolve=>{
  const cb='vwPermit'+crypto.getRandomValues(new Uint32Array(2)).join('')
  const script=document.createElement('script')
  function finish(x){clearTimeout(timer);script.remove();delete window[cb];resolve(x?.response?.result)}
  const timer=setTimeout(()=>finish(null),8500)
  window[cb]=finish;url.searchParams.set('callback',cb)
  script.onerror=()=>finish(null);script.src=url.href;document.head.append(script)
 })
}
async function lookup(query){
 const q=query.replace(/^(경기도\s*)?화성(특례)?시\s*/,'')
 const types=/\d/.test(q)?['road','parcel']:['place']
 const results=await Promise.all(types.map(t=>request('req/search',{service:'search',request:'search',version:'2.0',crs:'EPSG:4326',size:10,query:'화성시 '+q,type:t==='place'?'place':'address',...(t==='place'?{}:{category:t})})))
 const seen=new Set(),items=[]
 for(const entry of results.flatMap(x=>x?.items||[])){
  const {road='',parcel=''}=entry.address||{}
  const x=Number(entry.point?.x),y=Number(entry.point?.y),id=parcel||road
  if(!/화성(특례)?시\s/.test(id)||seen.has(id)||!(x>126&&x<128&&y>36&&y<38))continue
  seen.add(id);items.push({road,parcel,x,y,title:entry.title||''})
 }
 return items
}
function layer(data,{x,y}){
 return request('req/data',{service:'data',request:'GetFeature',version:'2.0',data,crs:'EPSG:4326',geomFilter:'POINT('+x+' '+y+')',geometry:true,attribute:true,size:30}).then(r=>r?.featureCollection?.features||[])
}
function shape(host,geometry){
 const polys=geometry?.type==='Polygon'?[geometry.coordinates]:geometry?.type==='MultiPolygon'?geometry.coordinates:[]
 const pts=polys.flat(2)
 if(!pts.length||pts.length>30000)return
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),west=Math.min(...xs),north=Math.max(...ys)
 const k=Math.min(270/(Math.max(...xs)-west)/.8,145/(north-Math.min(...ys)))
 if(!Number.isFinite(k))return
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox','0 0 300 175');svg.setAttribute('aria-label','연속지적도 필지 윤곽');svg.setAttribute('role','img')
 svg.style.cssText='width:100%;max-height:180px;background:#eff7f1;border-radius:12px'
 for(const poly of polys){
  const path=document.createElementNS(svg.namespaceURI,'path')
  path.setAttribute('d',poly.map(ring=>'M'+ring.map(([x,y])=>[15+(x-west)*k*.8,15+(north-y)*k].join(',')).join('L')+'Z').join(' '))
  path.setAttribute('fill-rule','evenodd');path.setAttribute('fill','#a8decd');path.setAttribute('stroke','#006858');path.setAttribute('stroke-width','2');svg.append(path)
 }
 host.append(svg,el('small','브이월드 연속지적도 · 필지 윤곽 참고용, 측량용으로 사용할 수 없습니다.'))
}
export function showSite(host,[town,place,kind,a,b,topic]){
 const root=el('div',''),out=el('div',''),start=el('button','주소로 필지·건물 조회')
 host.replaceChildren(root)
 const district=districtNames[districtIndex(town)]
 const register=el('div','')
 root.append(el('h2','예정지 확인'),register)
 ledger(register,[town,place,kind,a,b,topic],(pnu,detail)=>{
  const button=el('button','이 지번으로 지적도·토지이용계획 조회')
  const result=el('div','')
  detail.append(el('small','조회 시 필지고유번호를 브이월드에 전송합니다.'),button,result)
  button.onclick=async()=>{
   button.disabled=true;result.textContent='필지 번호 대조 중…'
   try{
    const res=await request('req/data',{service:'data',request:'GetFeature',version:'2.0',data:'LP_PA_CBND_BUBUN',crs:'EPSG:4326',attrFilter:'pnu:=:'+pnu,geometry:true,attribute:true,size:2})
    const plots=res?.featureCollection?.features?.filter(f=>String(f.properties.pnu)===pnu)||[]
    result.textContent=plots.length===1?'대장 지번과 일치 · '+pnu:'지적도 필지 미확인 · 토지이음에서 대조하세요.'
    if(plots.length===1)shape(result,plots[0].geometry)
    const names=await landUse(pnu)
    result.append(el('p',names.length?'토지이용계획 참고 · '+names.join(' / '):'토지이용계획 조회 미확인 · 위 토지이음 원문을 확인하세요.'))
   }catch{result.textContent='필지 정보를 불러오지 못했습니다. 토지이음에서 확인하세요.'}finally{button.disabled=false}
  }
 })
 root.append(el('h4','다른 주소 또는 장소명으로 확인'),el('small','조회 시 예정지 주소 또는 장소명만 브이월드에 전송합니다. 동·호수, 이름, 연락처는 입력하지 마세요.'))
 if(place)root.append(start)
 else root.append(el('p','위에서 도로명과 건물번호 또는 지번을 입력한 뒤 점검표를 다시 열어 주세요.'))
 root.append(out,link('정부24 · 건축물대장 원본 열람','https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=15000000098'),link('토지이음 · 토지이용계획 열람','https://www.eum.go.kr/'))
 start.onclick=async()=>{
  start.disabled=true;out.textContent='주소 후보 조회 중…'
  const rows=await lookup(place).catch(()=>[])
  start.disabled=false;out.replaceChildren()
  if(!rows.length){out.textContent='주소를 확인하지 못했습니다. 도로명·건물번호나 지번으로 다시 시도하거나 아래 공식 서비스에서 확인하세요.';return}
  out.append(el('p','실제 예정지와 일치하는 주소를 선택하세요.'))
  for(const item of rows){
   const btn=el('button',[item.title,item.road,item.parcel].filter(Boolean).join(' · '))
   btn.onclick=()=>inspect(item).catch(()=>out.append(el('p','일부 정보를 불러오지 못했습니다. 원문을 확인하세요.')))
   out.append(btn)
  }
 }
 async function inspect(item){
  const address=item.parcel||item.road
  out.replaceChildren(el('strong',address))
  const other=districtNames.find(n=>address.includes(n+' '))
  if(other&&other!==district){out.append(el('p','선택한 '+district+'와 주소의 '+other+'가 다릅니다. 지역을 수정한 뒤 다시 확인하세요.'));return}
  start.disabled=true
  const status=el('p','지적도와 건축물 위치 확인 중…');out.append(status)
  try{
   const [plots,buildings]=await Promise.all([layer('LP_PA_CBND_BUBUN',item),layer('LT_C_BLDGINFO',item)])
   const parcel=plots.length===1?plots[0]:null
   const pnu=String(parcel?.properties?.pnu||'')
   if(!/^\d{19}$/.test(pnu)){status.textContent='한 필지로 확인되지 않았습니다. 인근 필지나 건물을 대신 표시하지 않습니다.';return}
   status.textContent='지도상 필지 · '+[parcel.properties.addr,parcel.properties.jibun].filter(Boolean).join(' ')+'  /  '+pnu
   shape(out,parcel.geometry)
   out.append(link('토지이음에서 이 필지 대조','https://www.eum.go.kr/web/ar/lu/luLandDet.jsp?isNoScr=script&mode=search&pnu='+pnu))
   out.append(el('h4','건축물 공간정보 · 주소 지점 기준'))
   if(!buildings.length)out.append(el('p','건물 정보 미확인 · 빈 땅으로 판단하지 마세요.'))
   for(const {properties:r} of buildings.slice(0,6)){
    out.append(el('p',[r.bld_nm,r.dong_nm,r.usability&&'용도 '+r.usability,r.grnd_flr&&'지상 '+r.grnd_flr+'층',r.totalarea&&'연면적 '+r.totalarea+'㎡',r.useapr_day&&'사용승인 '+r.useapr_day].filter(Boolean).join(' · ')||'건물 속성 미확인'))
   }
   out.append(el('small','건축물대장 원본의 층별 용도·위반건축물 표시는 정부24에서 별도로 확인하세요.'))
   const msg=el('p','토지이용계획 조회 중…');out.append(msg)
   const features=await landUse(pnu)
   if(features.length)msg.textContent='토지이용계획 참고 · '+[...new Set(features)].join(' / ')
   else{
    const zones=(await Promise.all([111,112,113,114].map(i=>layer('LT_C_UQ'+i,item)))).flat().map(z=>z.properties?.uname).filter(Boolean)
    msg.textContent=zones.length?'지점 용도지역만 확인 · '+[...new Set(zones)].join(' / ')+' · 필지 전체는 토지이음에서 확인하세요.':'용도지역 미확인 · 토지이음에서 직접 대조하세요.'
   }
   const q=topic||kind
   out.append(el('strong',/식당|음식점|카페|제과/.test(q)?'영업할 층의 실제 용도와 조리시설을 대조하세요.':/태양광|건축|개발/.test(q)?'해당 필지의 행위 제한과 예외를 담당 부서에 확인하세요.':'신청 대상지와 지도상 지번이 같은지 확인하세요.'))
  }finally{start.disabled=false}
 }
}

async function landUse(pnu){
   const res=await request('ned/data/getLandUseAttr',{pnu,numOfRows:1000,pageNo:1})
   const features=[]
   function collect(obj){
    if(!obj||typeof obj!=='object')return
    if(String(obj.pnu)===pnu&&obj.prposAreaDstrcCodeNm)features.push(obj.prposAreaDstrcCodeNm+' '+(obj.cnflcAtNm||''))
    else Object.values(obj).forEach(collect)
   }
   collect(res)
   return [...new Set(features)]
}
