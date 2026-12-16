import {towns} from './civic-towns.js'
// The existing travel screen updates this link with the in-game service area.
// Keep the WebGL, travel controls and the stand-alone race untouched.
function attach(){
 const byId=id=>document.getElementById(id)
 const source=byId('life-more'),desk=byId('town-desk'),board=byId('town-board'),button=byId('visit-center')
 if(!source||!desk||!board||!button)return
 function update(){
  let town
  try{town=new URL(source.href).searchParams.get('town')}catch{}
  const valid=towns.includes(town)
  const suffix=valid?'?area='+encodeURIComponent(town):''
  const label=valid?town+' 가상 민원실':'가상 민원실'
  desk.href='./center.html'+suffix
  board.href='./mayor.html'+suffix
  desk.textContent=label+' ↗'
  board.textContent=(valid?town+' 현황 비교':'시장실에서 비교')+' ↗'
  button.title=label+' 열기'
  button.setAttribute('aria-label','민원창구 · '+label+' 열기')
 }
 update()
 new MutationObserver(update).observe(source,{attributeFilter:['href']})
}
if(!document.documentElement.classList.contains('racing'))attach()
