import {civic} from './src/civic-places.js?v=school196'
import {towns} from './civic-towns.js'
const centers=new Map(towns.map(t=>[t,civic.find(o=>o.name===t+' 행정복지센터')?.point]))
const geo=document.getElementById('geo')
const response=await fetch('./data/hwaseong-boundary.geojson')
if(!response.ok)throw Error('boundary unavailable')
const outline=(await response.json()).geometry.coordinates[0]
const xy=([lon,lat])=>[(lon-127)*.797,37.2-lat]
export function drawMap(rows,selected,mode,choose){
 const entries=rows.filter(r=>centers.get(r.town))
 const points=(entries.length===towns.length?outline:entries.map(r=>centers.get(r.town))).map(xy)
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
 const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys)
 const scale=Math.min(526/(maxX-minX),260/(maxY-minY))
 const map=coord=>{const [x,y]=xy(coord);return [300+scale*(x-(minX+maxX)/2),166+scale*(y-(minY+maxY)/2)]}
 const path=outline.map(p=>map(p).map(x=>x.toFixed(1)).join(',')).join(' ')
 const stops=entries.map(r=>{
  const [x,y]=map(centers.get(r.town))
  return {x,y,a:x,b:y,r}
 })
 // Keep tappable dots separated. Fine lines connect them to their source positions.
 for(let iteration=0;iteration<70;iteration++){
  for(let i=0;i<stops.length;i++){
   const p=stops[i]
   for(const q of stops.slice(i+1)){
    const dx=q.x-p.x,dy=q.y-p.y,len=Math.hypot(dx,dy)||.01
    if(len>=31)continue
    const s=(31-len)/2/len
    p.x-=dx*s;p.y-=dy*s;q.x+=dx*s;q.y+=dy*s
   }
   p.x=Math.max(17,Math.min(583,p.x));p.y=Math.max(20,Math.min(311,p.y))
  }
 }
 const active=stops.find(p=>p.r.town===selected)
 const lines=stops.map(p=>'<path stroke="#729787" stroke-width="1.7" d="M'+p.a+' '+p.b+' L'+p.x+' '+p.y+'"/>').join('')
 const dots=stops.map(p=>{
  const r=p.r,n=r[mode].left,fill=n===0?'#258270':n<10?'#e2a51c':'#dc6040'
  return '<g role="button" tabindex="0" data-town="'+r.town+'" aria-label="'+r.town+' 미처리 '+n+'건" aria-pressed="'+(p===active)+'" transform="translate('+p.x+','+p.y+')"><title>'+r.town+' · '+n+'건</title><circle r="14" fill="'+fill+'" stroke="'+(p===active?'#173a31':'white')+'" stroke-width="'+(p===active?4:2)+'"/><circle r="4" fill="white"/></g>'
 }).join('')
 const tag=active?'<g pointer-events="none" transform="translate('+(active.x>300?96:504)+','+(active.y>166?26:306)+')"><rect x="-83" y="-18" width="166" height="36" rx="10" fill="#123e36"/><text fill="#fff" font-size="21" text-anchor="middle" font-weight="700" y="7">'+active.r.town+' '+active.r[mode].left+'건</text></g>':''
 geo.innerHTML='<svg viewBox="0 0 600 332" role="group" aria-label="화성시 민원실 위치. 가까운 표식은 연결선으로 분리했습니다."><polygon points="'+path+'" fill="#d5e8d3" stroke="#96b7a1" stroke-width="2"/>'+lines+dots+tag+'</svg>'
 function select(e){
  const g=e.target.closest('[data-town]')
  if(!g)return
  choose(g.dataset.town)
  if(e.type==='keydown')geo.querySelector('[aria-pressed=true]')?.focus()
 }
 geo.onclick=select
 geo.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(e)}}
}