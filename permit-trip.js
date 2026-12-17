import {ledger} from './ledger.js'
import {showBook} from './handbook.js?v=offices3'
if(new URLSearchParams(location.search).get('permit')==='1'){
 const office=new URLSearchParams(location.search).get('deskType')==='city'?'city':'district'
 const field=document.getElementById('drive-address'),status=document.getElementById('trip-status')
 let data
 try{data=JSON.parse(sessionStorage.getItem('sia.permit.1'))}catch{}
 const box=document.createElement('a')
 box.href='./permit.html?return&office='+office
 box.style.cssText='position:fixed;z-index:99999;left:50%;transform:translateX(-50%);top:max(6px,env(safe-area-inset-top));width:max-content;max-width:68vw;white-space:normal;border-radius:16px;padding:10px 14px;background:#ffdf76;color:#123d36;font:bold 14px/1.4 system-ui;text-align:center;text-decoration:none;box-shadow:0 2px 12px #0003'
 document.body.append(box)
 const valid=Array.isArray(data)&&data.length===6&&data.every(x=>typeof x==='string')
 const label=valid?data[2]:'인허가'
 if(valid&&field&&data[1])field.value=data[1]
 let arrival=''
 const remember=()=>{try{sessionStorage.setItem('sia.permit.stop',arrival)}catch{}}
 box.onclick=remember
 function present(){
  if(!valid||document.getElementById('permitArrival'))return
  const d=document.createElement('dialog')
  d.id='permitArrival'
  d.innerHTML='<style>#permitArrival{margin:auto;width:min(94vw,560px);max-height:80dvh;overflow:auto;border:0;border-radius:18px;background:#fffef7;color:#15473e;font:16px/1.55 system-ui;padding:18px;box-sizing:border-box;overflow-wrap:anywhere;pointer-events:auto}#permitArrival::backdrop{background:#102c29aa}#permitArrival :is(select,input,a,button){box-sizing:border-box;display:block;width:100%;min-height:44px;background:#e1f4eb;color:#103d36;border:0;border-radius:10px;padding:10px;font:inherit;margin:8px 0;position:static}#permitArrival h2{font-size:20px}#permitArrival h4{margin:8px 0}</style><h2>코리요의 도착 안내</h2><p></p><strong></strong><a href="./permit.html?return">전체 점검표와 필지 확인 →</a><button type="button">주행으로 돌아가기</button><div></div>'
  d.querySelector('p').textContent=arrival+' 예정지 — '+data[0]+' '+(data[1]||'주소 미입력')+' · '+(data[5]||data[2])
  const compact=s=>s.replace(/\s/g,'')
  const match=data[1]&&compact(arrival.replace(' 인근에 도착했습니다.','').split(' · ')[0])===compact(data[1])
  d.querySelector('strong').textContent=(match?'장소명이 일치해도 실제 필지는 별도 확인하세요.':'도착지와 예정지의 일치를 확인할 수 없습니다. ' )+'입력한 지역과 민원을 기준으로 아래 서류와 담당 부서를 대조하세요.'
  d.querySelector('a').href=box.href;d.querySelector('a').onclick=remember
  d.querySelector('button').onclick=()=>d.close()
  d.onclose=()=>d.remove()
  document.body.append(d);d.showModal()
  showBook(d.querySelector('div'),data,office)
  const property=document.createElement('div');d.append(property);ledger(property,data)
 }
 function update(){
  const s=status?.textContent||''
  const arrived=s.endsWith('인근에 도착했습니다.')
  arrival=arrived?s:''
  box.textContent=arrived?'도착 · 전체 점검표 →':(s.includes('자율주행 중')?'코리요 주행 중':s?'경로 확인':'지도에서 목적지 검색·출발')+' · '+label+' 점검표 →'
  box.style.background=arrived?'#adf4da':'#ffdf76'
  if(arrived)present()
 }
 update()
 if(status)new MutationObserver(update).observe(status,{childList:true,subtree:true,characterData:true})
}
