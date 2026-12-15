// Synthetic training markings only. No enforcement data or road permissions.
export const samples=[
 ['double','가장자리','황색 실선 두 줄','주정차 금지','일반 차량의 주차와 정차를 모두 금지하는 구간입니다. 잠깐 승객을 내려주는 목적도 허용되지 않습니다.'],
 ['single','가장자리','황색 실선 한 줄','주정차 원칙적 금지','보조표지에서 허용한 요일과 시간 등 조건을 확인하세요. 한 줄이라는 이유로 잠시 세울 수는 없습니다.'],
 ['dash','가장자리','황색 점선','주차 금지 · 정차 가능','다른 금지 규정이 없는 곳에서 주차에 해당하지 않는 5분 이내의 정차만 가능합니다. 승객을 기다리거나 차를 떠나 즉시 운전할 수 없다면 5분 이내라도 주차입니다.'],
 ['white','가장자리','백색 실선 · 가장자리','현장 표지와 장소 확인','차도 가장자리를 구분합니다. 횡단보도 주변이나 어린이보호구역처럼 법으로 금지된 장소에서는 흰 선만 보고 주정차하면 안 됩니다.'],
 ['center','중앙선','황색 중앙선','반대 방향 통행 구분','도로 중앙의 황색 실선은 반대 방향 차로를 구분합니다. 중앙선을 넘어 앞지르지 마세요.'],
 ['median','중앙선','황색 이중 중앙선','반대 방향 통행 구분','넓은 양방향 도로 중앙의 두 줄입니다. 도로 가장자리의 주정차 금지선과 위치와 기능이 다릅니다.'],
 ['change','차로 경계','백색 점선','조건에 따라 차로 변경','같은 방향의 차로를 나눕니다. 주변 차량의 통행을 방해하지 않는지 확인하고 방향지시등으로 알린 뒤 이동하세요.'],
 ['keep','차로 경계','백색 실선 · 차로 사이','진로 변경 제한','같은 방향 차로 사이에 그어진 실선입니다. 실선 구간에서 차로를 바꾸지 마세요.']
]
export function mode(value){return samples.some(s=>s[0]===value)||value==='off'?value:'auto'}
export function edgeType(style,width,bridge){
 if(bridge||style==='off')return 'white'
 if(['single','double','dash','white'].includes(style))return style
 // Width selects varied examples, never a legal inference.
 return width>=13?'double':width>=9?'single':width>=6.5?'dash':'white'
}
// All coordinates in metres, measured from the road centre and segment start.
export function paint({width,length,lanes,oneWay,bridge=false,phase=0,start=0,end=length,style='auto',crossing=0},draw){
 if(!(width>0&&length>0&&end>start&&Number.isFinite(width+length+phase)))return
 function stroke(kind,x,w,lo,hi,period=0,span=0){
  if(hi<=lo)return
  if(!period){draw(kind,x,w,lo,hi);return}
  for(let s=lo-((lo+phase)%period+period)%period;s<hi;s+=period){
   const a=Math.max(lo,s),b=Math.min(hi,s+span)
   if(b-a>.005)draw(kind,x,w,a,b)
  }
 }
 const edge=edgeType(style,width,bridge)
 if(width>=5.5||bridge)for(const side of [-1,1]){
  const x=side*(width/2-.39)
  if(edge==='double')for(const offset of [-.145,.145])stroke('double',x+offset,.14,start,end)
  else stroke(edge,x,.15,start,end,edge==='dash'?5:0,2.5)
 }
 const lo=crossing===1?start+4.3:start,hi=crossing===-1?end-4.3:end
 if(hi<=lo)return
 for(let k=1;k<lanes;k++){
  const x=width*(k/lanes-.5)
  if(!oneWay&&k===Math.floor(lanes/2)){
   if(style==='median'||(style!=='center'&&style!=='off'&&lanes>=4&&width>=13)){
    for(const offset of [-.155,.155])stroke('median',x+offset,.145,lo,hi)
   }else stroke('center',x,.18,lo,hi)
  }else if(style==='keep')stroke('keep',x,.15,lo,hi)
  else stroke('change',x,.15,lo,hi,10,3)
 }
}
export const amber=kind=>!['white','change','keep'].includes(kind)
export const guide=`<h3>주정차 행정 안내</h3><p>표시가 없거나 백색이어도 법정 금지 장소를 먼저 확인하세요. 다음은 일반 승용차의 대표적인 주정차 금지 사례입니다.</p>
<ul><li><b>5m 이내</b>　교차로 가장자리·도로 모퉁이, 소방용수시설·비상소화장치 등</li><li><b>10m 이내</b>　횡단보도, 건널목 가장자리, 버스정류장 표시 기둥·표지판·선, 안전지대 사방</li><li><b>구역 안</b>　교차로·횡단보도·건널목·보도·어린이보호구역 등</li></ul>
<p>위험 방지를 위한 일시정지 등 법정 예외와 현장의 허용 표지를 확인하세요. 정차의 5분 기준은 단속 유예시간이 아닙니다. 게임은 실제 화성시 단속 구역·시간이나 과태료 부과 여부를 판단하지 않습니다.</p>
<footer>근거　<a href="https://www.law.go.kr/법령/도로교통법/제2조" target="_blank" rel="noopener">도로교통법 제2조</a> · <a href="https://www.law.go.kr/법령/도로교통법/제32조" target="_blank" rel="noopener">제32조</a> · <a href="https://www.law.go.kr/법령/도로교통법/제34조의2" target="_blank" rel="noopener">제34조의2</a> · <a href="https://www.law.go.kr/법령/도로교통법시행규칙/제8조" target="_blank" rel="noopener">시행규칙 제8조·별표 6</a></footer>`
