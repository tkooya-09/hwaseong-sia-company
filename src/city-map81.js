import {civic} from './civic-places.js?v=school196'
import {alt,install} from './landscape4.js?v=stride64'
const local=([x,y])=>[(x-127.097)*88600,(37.2-y)*111195]
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const sites=[[0,170],[-230,-150],[240,-170],[240,170]]
const labels=['도로','공원','학교','병원']
export async function start({$,towns,citizens,gu,fmt,state}){
 const [border,dem]=await Promise.all(['hwaseong-boundary.geojson','sia-relief.json'].map(async f=>(await fetch('./data/'+f)).json()))
 install([dem,{},{}])
 const ring=border.geometry.coordinates[0].map(local)
 const centers=new Map(civic.filter(o=>o.name.endsWith(' 행정복지센터')).map(o=>[o.name.split(' ')[0],o.id]))
 const hubs=Object.fromEntries(civic.filter(o=>o.name.endsWith(' 행정복지센터')).map(o=>[o.name.split(' ')[0],local(o.point)]))
 const view=$('view81'),canvas=view.querySelector('canvas'),ctx=canvas.getContext('2d'),layer=document.createElement('canvas'),g=layer.getContext('2d')
 let cx=-24000,cz=1550,span=59000,yaw=0,w,h,k,ratio,dirty=true,roads=[],minute=480,playing=true,last=0,drag,selected,buildings=[]
 const angle=.78,up=.626
 function project(x,z,y=0){
  let a=x-cx,b=z-cz
  return [w/2+k*(a*Math.cos(yaw)-b*Math.sin(yaw)),h/2+k*((a*Math.sin(yaw)+b*Math.cos(yaw))*angle-up*y)]
 }
 function surface(x,z){return project(x,z,alt(x,z)*2)}
 function poly(c,p){g.beginPath();for(let v of p)g.lineTo(...v);g.closePath();g.fillStyle=c;g.fill()}
 function line(c,p,size){g.beginPath();for(let v of p)g.lineTo(...v);g.strokeStyle=c;g.lineWidth=size;g.stroke()}
 const mesh=[]
 for(let z=-18000;z<21600;z+=240){
  const edges=[]
  for(let i=1;i<ring.length;i++){
   let [x,a]=ring[i-1],[u,b]=ring[i]
   if((a>z+120)!=(b>z+120))edges.push(x+(u-x)*(z+120-a)/(b-a))
  }
  edges.sort((a,b)=>a-b)
  for(let j=1;j<edges.length;j+=2)for(let x=Math.floor(edges[j-1]/240)*240;x<edges[j];x+=240){
   let y=alt(x,z),shade=clamp(83-y*.17+(alt(x+240,z+240)-y)*.06,34,88)
   mesh.push([x,z,'hsl('+Math.round(76+y*.26)+' 32% '+Math.round(shade)+'%)'])
  }
 }
 function block(x,z,a,b,height,color){
  const pts=[[x-a,z-b],[x+a,z-b],[x+a,z+b],[x-a,z+b]],y=alt(x,z)*2
  const base=pts.map(([u,v])=>project(u,v,y)),roof=pts.map(([u,v])=>project(u,v,y+height))
  for(let i=0;i<4;i++){let j=(i+1)%4;if(base[i][0]>base[j][0])poly(i%2?'#526c77':'#779394',[base[i],base[j],roof[j],roof[i]])}
  poly(color,roof)
 }
 function backdrop(){
  dirty=false;k=w/span;g.fillStyle='#a5d6df';g.fillRect(0,0,w,h)
  const rad=Math.hypot(w,h/angle)/k/2+1200,visible=(x,z)=>Math.abs(x-cx)<rad&&Math.abs(z-cz)<rad
  const land=mesh.filter(([x,z])=>visible(x,z)).sort((a,b)=>(a[0]-b[0])*Math.sin(yaw)+(a[1]-b[1])*Math.cos(yaw))
  for(let [x,z,c] of land){
   const p=[surface(x,z),surface(x+240,z),surface(x+240,z+240),surface(x,z+240)]
   poly(c,p);g.lineWidth=1;g.strokeStyle=c;g.stroke()
  }
  line('#44887e',ring.map(([x,z])=>surface(x,z)),1)
  g.beginPath()
  for(let [x,z,u,v,width] of roads){
   if((span>22000&&width<9)||(!visible(x,z)&&!visible(u,v)))continue
   g.moveTo(...surface(x,z));g.lineTo(...surface(u,v))
  }
  g.strokeStyle='#fefbee';g.lineWidth=clamp(7*k,.65,4);g.stroke()
  view.querySelectorAll('span').forEach(n=>n.remove())
  function tag(t,x,z,pick=false){
   if(x<0||x>w||z<0||z>h+22)return
   const n=document.createElement('span');n.textContent=t;n.className=pick?'pick':''
   n.style.left=clamp(x,40,w-40)+'px';n.style.top=clamp(z,24,h)+'px';view.append(n)
  }
  for(let t of towns){
   const [x,z]=hubs[t],[a,b]=surface(x,z)
   g.fillStyle='#164d48';g.fillRect(a-3,b-3,6,6)
   if(t===selected||span<6500||span>22000&&['향남읍','봉담읍','병점2동','동탄8동','서신면','남양읍'].includes(t))tag(t,a,b-6,t===selected)
  }
  for(const [t,j,pending] of buildings){
   const x=hubs[t][0]+sites[j][0],z=hubs[t][1]+sites[j][1],[a,b]=surface(x,z)
   if(j===0){line('#415361',[surface(x-150,z),surface(x+150,z)],Math.max(4,k*23));line('#ffed91',[surface(x-150,z),surface(x+150,z)],1)}
   if(j===1){block(x,z,90,75,6,'#54bc70');for(let dx of [-45,0,45])block(x+dx,z,13,14,38,'#19785a')}
   if(j>1){block(x,z,70,36,j===2?36:65,j===2?'#ffbd67':'#fff');block(x,z,13,13,j===2?48:76,j===2?'#ae632c':'#e75b55')}
   g.fillStyle=pending?'#ffc24a':'#144956';g.fillRect(a-3,b-3,6,6)
   if(span<4200)tag(labels[j]+(pending?' 예정':''),a,b-14,pending)
  }
 }
 const agents=citizens.map(p=>{
  const [x,z]=hubs[p.t],[u,v]=hubs[p.work],r=p.taste*700+110
  const pt=(a,b)=>[a,b,alt(a,b)*2+9]
  return {p,center:pt(x+Math.cos(p.i*4)*20,z+Math.sin(p.i*4)*20),home:pt(x+Math.cos(p.i)*r,z+Math.sin(p.i)*r),job:pt(u+Math.sin(p.i*7)*460,v+Math.cos(p.i*3)*460),shop:pt(x-100+p.taste*200,z+80),meal:pt(u+80,v+p.taste*240),park:pt(x-230,z-150),school:pt(x+240,z-170),}
 })
 let built=new Set(),lastBucket=-1
 const zones=Object.fromEntries(towns.map(t=>[t,{pop:0,here:0,moving:0,buying:0}]))
 for(const p of citizens)zones[p.t].pop++
 const cells=towns.map(t=>{
  const row=$('towns83').insertRow(),button=document.createElement('button')
  button.textContent=t
  button.onclick=()=>{$('focus81').value=t;$('focus81').onchange();view.scrollIntoView({block:'center'})}
  row.insertCell().append(button)
  return [t,row.insertCell(),row.insertCell(),row.insertCell()]
 })
 for(const b of $('times83').children)b.onclick=()=>{
  $('time81').value=60*Number(b.dataset.hour);$('time81').dispatchEvent(new Event('input'))
 }
 function update83(modes){
  const current=zones[selected],delta=current.here-current.pop
  const hour=Math.floor(minute/60)
  const href=go=>'./dongtan.html?'+new URLSearchParams({station:1,drive:1,models:'on',city:1,go,hour,time:hour<6||hour>=22?3:hour<10?0:hour<17?1:2,v:'lake83'})
  $('route83').hidden=!centers.has(selected)
  $('route83').textContent=hour+'시 · 동탄역 → '+selected+' 행정복지센터 ↗'
  $('route83').href=href(centers.get(selected))
  $('lake83').href=href('lake')
  const busiest=towns.reduce((a,b)=>zones[a].moving>=zones[b].moving?a:b)
  $('activity83').innerHTML='<b>'+selected+' · 현재 '+fmt(current.here)+'명</b><small>거주 '+fmt(current.pop)+'명 대비 '+(delta>0?'+':'')+fmt(delta)+'명 · 이동 '+fmt(current.moving)+'명 · 소비 '+fmt(current.buying)+'명</small><small>시 전체 출퇴근 중　'+modes.map((n,i)=>['승용차','버스','철도','도보 등'][i]+' '+fmt(n)).join(' · ')+'</small>'+(zones[busiest].moving?'<small>이동 인원 최다　'+busiest+' '+fmt(zones[busiest].moving)+'명</small>':'<small>현재 이동 중인 시민이 없습니다.</small>')
  for(const [t,h,m,b] of cells){
   h.textContent=fmt(zones[t].here);m.textContent=fmt(zones[t].moving);b.textContent=fmt(zones[t].buying)
  }
  for(const b of $('times83').children)b.classList.toggle('on83',Math.floor(minute)===Number(b.dataset.hour)*60)
 }
 let highlight=0
 window.highlightVisitor=id=>{highlight=id;dirty=true}
 $('locateVisit').disabled=false
 function refresh(){
  if(selected!==$('town').value)highlight=0
  lastBucket=-1;selected=$('town').value
  buildings=[...(state().built||[]),...(state().orders||[]).map(([t,j])=>[t,j,true])]
  built=new Set((state().built||[]).map(([t,j])=>t+j));dirty=true
 }
 window.refresh81=refresh
 function focus(){refresh();[cx,cz]=hubs[selected];span=1900;dirty=true}
 window.focusSite81=focus;refresh()
 function all(){cx=-24000;cz=1550;yaw=0;span=Math.max(59000,w/h*34500);dirty=true}
 $('all81').onclick=all;$('near81').onclick=focus
 $('rot81').onclick=()=>{yaw+=Math.PI/4;dirty=true}
 function zoom(f){span=clamp(span*f,850,125000);dirty=true}
 $('plus81').onclick=()=>zoom(.65);$('minus81').onclick=()=>zoom(1.5)
 canvas.onwheel=e=>{e.preventDefault();zoom(e.deltaY>0?1.2:.82)}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]}
 canvas.onlostpointercapture=()=>drag=null
 canvas.onpointermove=e=>{
  if(!drag)return
  const x=(e.clientX-drag[0])/k,z=(e.clientY-drag[1])/k/angle
  cx-=x*Math.cos(yaw)+z*Math.sin(yaw);cz+=x*Math.sin(yaw)-z*Math.cos(yaw)
  drag=[e.clientX,e.clientY];dirty=true
 }
 $('play81').onclick=()=>{playing=!playing;$('play81').textContent=playing?'일시정지':'재생'}
 $('time81').oninput=e=>{minute=+e.target.value;lastBucket=-1;playing=false;$('play81').textContent='재생'}
 function resize(){
  w=view.clientWidth;h=view.clientHeight;ratio=Math.min(2,devicePixelRatio)
  for(let c of [canvas,layer]){c.width=w*ratio;c.height=h*ratio;c.getContext('2d').scale(ratio,ratio)}
  if(span>=59000)all();dirty=true
 }
 resize();new ResizeObserver(resize).observe(view)
 function frame(now){
  requestAnimationFrame(frame)
  if(document.hidden||now-last<65)return
  
  if(playing)minute=(minute+Math.min(250,now-last)*.002*Number($('speed81').value))%1440
  const tick=Math.floor(minute)
  last=now
  if(dirty)backdrop()
  ctx.drawImage(layer,0,0,w,h)
  let moving=0,buying=0,spent=0,visiting=0,atCenter=0,marked=null
  const modes=[0,0,0,0]
  for(const t of towns){const a=zones[t];a.here=0;a.moving=0;a.buying=0}
  for(let {p,center,home,job,shop,meal,park,school} of agents){
   let m=tick,from=home,to=home,f=0,status=0
   if(p.job===0&&built.has(p.t+2))job=school
   const {start,back,lunch,travel,evening}=p.day83
   const outbound=m>=start&&m<start+travel,inbound=m>=back&&m<back+travel
   if(outbound){to=job;f=(m-start)/travel;status=1}
   else if(m>=start+travel&&m<back){
    from=job
    if(p.job>=2&&m>=lunch&&m<lunch+48){
     to=meal;f=clamp(Math.min(m-lunch,lunch+48-m)/10,0,1);status=f===1?2:1
    }
   }else if(inbound){from=job;to=home;f=(m-back)/travel;status=1}
   else if(m>=evening){
    const elapsed=m-evening
    if(p.trip&&elapsed<90){
     to=park;f=clamp(Math.min(elapsed,90-elapsed)/14,0,1);status=f<1?1:3
     if(elapsed>=30&&elapsed<70){
      from=park;to=shop;f=clamp(Math.min(elapsed-30,70-elapsed)/10,0,1);status=f===1?2:1
     }
    }else if(!p.trip&&elapsed<50){
     to=shop;f=clamp(Math.min(elapsed,50-elapsed)/14,0,1);status=f===1?2:1
    }
   }
   const workSide=outbound?f>=.5:inbound?f<.5:m>=start+travel&&m<back
   const ticket=window.townVisits?.get(p.i+1)
   if(ticket){
    const arrival=540+ticket.issued,leave=540+(ticket.finish??540)
    if(minute>=arrival-16&&minute<=leave+16){
     // Blend from the scheduled position and back, so the rest of the daily route is continuous.
     const base=[from[0]+(to[0]-from[0])*f,from[1]+(to[1]-from[1])*f,from[2]+(to[2]-from[2])*f]
     from=base;to=center;f=clamp(Math.min(minute-arrival+16,leave+16-minute)/16,0,1)
     status=f===1&&minute<leave?4:1
     if(status===4){visiting++;if(p.t===selected)atCenter++}
    }
   }
   const zone=zones[workSide&&to!==center?p.work:p.t]
   zone.here++
   if(status===1){
    zone.moving++;moving++
    if(to!==center&&p.job>=2&&(outbound||inbound))modes[p.mode83]++
   }
   if(status===2)zone.buying++
   if(status===2)buying++
   const [mealCost,food,cafe]=p.spend81
   spent+=(m>=lunch+18?mealCost:0)+(m>=evening+(p.trip?50:22)?food+cafe:0)
   const [x,y]=project(from[0]+(to[0]-from[0])*f,from[1]+(to[1]-from[1])*f,from[2]+(to[2]-from[2])*f)
   if(x<0||x>w||y<0||y>h)continue
   if(highlight===p.i+1)marked=[x,y]
   ctx.fillStyle=['#46566785','#055dec','#ed5d12','#038444','#7025bd'][status]
   const size=span<5000?4:status?2.2:1.3
   ctx.fillRect(x,y,size,size)
  }
  if(marked){
   ctx.beginPath();ctx.arc(marked[0],marked[1],10,0,Math.PI*2)
   ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.stroke()
   ctx.strokeStyle='#6120b0';ctx.lineWidth=3;ctx.stroke()
  }
  if(lastBucket!==Math.floor(minute)){update83(modes);lastBucket=Math.floor(minute)}
  $('time81').value=Math.floor(minute)
  $('clock81').textContent=[Math.floor(minute/60),Math.floor(minute%60)].map(x=>('0'+x).slice(-2)).join(':')
  $('live81').textContent='시 전체 10,000명 · 이동 '+fmt(moving)+'명 · 소비 중 '+fmt(buying)+'명 · 민원실 '+fmt(visiting)+'명 ('+selected+' '+atCenter+'명) · 오늘 '+fmt(spent/30)+'만 원'
 }
 requestAnimationFrame(frame)
 $('source81').textContent='시 경계 · SRTM 표고 2배 · 도로 준비 중'
 try{
  const res=await fetch('./data/hwaseong-roads.json.gz')
  const data=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).json()
  const localPoints=data.points.map(local),widths=new Uint8Array(data.ways.length).fill(9)
  try{
   const profile=await fetch('./data/region/streets.gz')
   const [spans]=await new Response(profile.body.pipeThrough(new DecompressionStream('gzip'))).json()
   for(const [first,n,width] of spans)widths.fill(width,first,first+n)
  }catch{}
  for(let index=0;index<data.ways.length;index++){
   const ids=data.ways[index][1],width=widths[index]
   for(let i=1;i<ids.length;i++){
    const [x,z]=localPoints[ids[i-1]],[u,v]=localPoints[ids[i]]
    roads.push([x,z,u,v,width||4])
   }
  }
  dirty=true;$('source81').textContent='시 경계 · SRTM 표고 2배 · 도로망'
 }catch{$('source81').textContent='시 경계 · SRTM 표고 2배 · 도로망 로드 실패'}
}
