if(new URLSearchParams(location.search).get('permit')==='1'){
 const field=document.getElementById('drive-address'),status=document.getElementById('trip-status')
 let data
 try{data=JSON.parse(sessionStorage.getItem('sia.permit.1'))}catch{}
 const box=document.createElement('a')
 box.href='./permit.html?return'
 box.style.cssText='position:fixed;z-index:99999;left:50%;transform:translateX(-50%);top:max(6px,env(safe-area-inset-top));width:max-content;max-width:68vw;white-space:normal;border-radius:16px;padding:10px 14px;background:#ffdf76;color:#123d36;font:bold 14px/1.4 system-ui;text-align:center;text-decoration:none;box-shadow:0 2px 12px #0003'
 document.body.append(box)
 const label=Array.isArray(data)?data[2]:'인허가'
 if(field&&data?.[1])field.value=data[1]
 let arrival=''
 box.onclick=()=>{try{sessionStorage.setItem('sia.permit.stop',arrival)}catch{}}
 const update=()=>{
  const s=status?.textContent||''
  const arrived=s.endsWith('인근에 도착했습니다.')
  arrival=arrived?s:''
  box.textContent=arrived?s+' 입력한 예정지와 대조 →':(s.includes('자율주행 중')?'코리요 주행 중':s?'경로 확인':'지도에서 목적지 검색·출발')+' · '+label+' 점검표 →'
  box.style.background=arrived?'#adf4da':'#ffdf76'
 }
 update()
 if(status)new MutationObserver(update).observe(status,{childList:true,subtree:true,characterData:true})
}
