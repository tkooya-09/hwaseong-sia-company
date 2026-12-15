import {schools} from './schools.js'
import {crowd} from './crossing-people.js?v=studio72'
// Homes and workplaces are fictional pairings. Endpoints are nearby road junctions.
export function routes({points,roads,buildings}){
 const graph=new Map(),cells=new Map(),jobs=new Map(),classes=new Map(),homes=[]
 const cell=x=>Math.floor(x/100)
 for(const [,nodes,w,,,,,bridge] of roads){
  if(bridge||w>24)continue
  for(let i=1;i<nodes.length;i++){
   const a=nodes[i-1],b=nodes[i]
   for(const [from,to] of [[a,b],[b,a]]){
    if(!graph.has(from)){
     graph.set(from,[])
     const [x,z]=points[from],key=cell(x)+','+cell(z)
     if(!cells.has(key))cells.set(key,[])
     cells.get(key).push(from)
    }
    graph.get(from).push([to,w])
   }
  }
 }
 const campuses=schools.map(({name,point:[lon,lat]})=>Object.assign([[[(lon-127.097)*88600,(37.2-lat)*111195]]],{school:name}))
 for(const b of [...buildings,...campuses]){
  const home=b.apartmentSign?.filter(Boolean).join(' '),job=b.tenants?.[0]?.name
  if(!home&&!job&&!b.school)continue
  const [x,z]=b[0][0]
  let best=b.school?180**2:10000,node
  for(let i=cell(x)-1;i<=cell(x)+1;i++)for(let j=cell(z)-1;j<=cell(z)+1;j++){
   for(const k of cells.get(i+','+j)||[]){
    const [u,v]=points[k],d=(x-u)**2+(z-v)**2
    if(d<best){best=d;node=k}
   }
  }
  if(node===undefined)continue
  if(home)homes.push([node,home])
  if(job)jobs.set(node,job)
  if(b.school)classes.set(node,b.school)
 }
 // Interleave neighbourhoods so that adjacent apartment blocks don't fill the roster.
 homes.sort((a,b)=>Math.imul(a[0],2654435761)-Math.imul(b[0],2654435761))
 const results=[]
 for(let i=0;i<homes.length&&results.length<80;i++){
  const [start,home]=homes[i]
  const student=i%3===0&&classes.size>0,goals=student?classes:jobs
  const queue=[start],parent=new Map([[start,null]])
  for(let j=0;j<queue.length&&j<(student?1500:700);j++){
   const k=queue[j],[x,z]=points[k],[a,b]=points[start]
   if(goals.has(k)&&Math.hypot(x-a,z-b)>165+i%6*35){
    const path=[]
    for(let n=k;n!==null;n=parent.get(n))path.push(n)
    path.reverse()
    let length=0
    const edges=[]
    for(let l=1;l<path.length;l++){
     const p=path[l-1],q=path[l],[x,z]=points[p],[u,v]=points[q]
     const d=Math.hypot(u-x,v-z)
     if(!d)continue
     const width=graph.get(p).find(([id])=>id===q)[1]
     edges.push({x,z,dx:(u-x)/d,dz:(v-z)/d,d,start:length,offset:width/2+.78})
     length+=d
    }
    results.push({home,student,job:goals.get(k),edges,length,path})
    break
   }
   for(const [n] of graph.get(k))if(!parent.has(n)){parent.set(n,k);queue.push(n)}
  }
 }
 return results
}
export function locate(r,f){
 const dist=r.length*f,e=r.edges.find(e=>dist<=e.start+e.d)||r.edges.at(-1)
 return {x:e.x+e.dx*(dist-e.start),z:e.z+e.dz*(dist-e.start),e}
}
// Join offset sidewalks around corners without teleporting between their normals.
export function footPose(route,f){
 const d=route.length*f,edges=route.edges
 let i=edges.findIndex(e=>d<=e.start+e.d)
 if(i<0)i=edges.length-1
 const e=edges[i],u=d-e.start
 const edgePoint=(e,t)=>[e.x+e.dx*t-e.dz*e.offset,e.z+e.dz*t+e.dx*e.offset]
 const left=i>0&&u<e.d/2?i-1:i
 if(left>=0&&left+1<edges.length){
  const a=edges[left],b=edges[left+1],r=Math.min(a.d*.48,b.d*.48,Math.max(a.offset,b.offset)+1.2),delta=d-b.start
  if(Math.abs(delta)<r){
   const p=edgePoint(a,a.d-r),q=edgePoint(b,r),t=(delta/r+1)/2,v=1-t
   const reach=Math.min(r,Math.hypot(q[0]-p[0],q[1]-p[1])*.43)
   const axes=['dx','dz'].map((axis,j)=>{
    const m=p[j]+reach*a[axis],n=q[j]-reach*b[axis]
    return [v**3*p[j]+3*v*v*t*m+3*v*t*t*n+t**3*q[j],v*v*(m-p[j])+2*v*t*(n-m)+t*t*(q[j]-n)]
   })
   return {x:axes[0][0],z:axes[1][0],yaw:Math.atan2(axes[0][1],axes[1][1])}
  }
 }
 const [x,z]=edgePoint(e,u)
 return {x,z,yaw:Math.atan2(e.dx,e.dz)}
}
export function routine(r,i,phase,seconds){
 const student=r.student,delay=(i*7)%11,duration=36+i%12
 const u=Math.min(1,Math.max(0,(seconds-delay)/duration))
 const f=[u,1,1-u,0][phase]
 const label=phase===3?'집에서 휴식':phase===1?(student?'수업 중':'근무 중'):
  f===0?(phase===0?'외출 준비':'귀가 완료'):f===1?(student?'학교':'직장')+' 도착':
  phase===0?(student?'등교 중':'출근 중'):(student?'하교 중':'퇴근 중')
 return {phase,f,label}
}
export function commuters(scene,data,day){
 const all=routes(data),people=crowd(scene,24,'출퇴근 시민')
 let index=0,canvas,info,base
 function state(i){
  const s=routine(all[i],i,day.phase(),day.seconds())
  return {...locate(all[i],s.f),...s}
 }
 function render(x,z,t){
  people.reset()
  let count=0
  for(let i=0;i<all.length&&count<24;i++){
   const s=state(i),e=s.e
   if(s.f===0||s.f===1||(s.x-x)**2+(s.z-z)**2>175**2)continue
   const pose=footPose(all[i],s.f)
   people.person(pose.x,.28,pose.z,pose.yaw+(s.phase===0?0:Math.PI),i,(s.phase===0?s.f:1-s.f)*all[i].length*5.23,1,(s.x-x)**2+(s.z-z)**2<36**2)
   count++
  }
  people.finish()
 }
 function draw(){
  if(!canvas||!canvas.isConnected||!canvas.offsetWidth)return
  const r=all[index],s=state(index),ctx=canvas.getContext('2d')
  if(!base){
   const path=r.path.map(n=>data.points[n])
   const xs=path.map(p=>p[0]),zs=path.map(p=>p[1])
   const l=Math.min(...xs),h=Math.min(...zs),w=Math.max(...xs)-l,d=Math.max(...zs)-h
   const scale=Math.min(635/(w||1),262/(d||1))
   const xy=(x,z)=>[360+(x-l-w/2)*scale,175+(z-h-d/2)*scale]
   const bg=document.createElement('canvas');bg.width=720;bg.height=350
   const c=bg.getContext('2d');c.lineJoin=c.lineCap='round'
   c.strokeStyle='#fff';c.lineWidth=6;c.beginPath()
   for(const [,nodes] of data.roads){
    let first=true
    for(const n of nodes){
     const [a,b]=xy(...data.points[n])
     if(a< -150||a>870||b< -150||b>500){first=true;continue}
     if(first)c.moveTo(a,b);else c.lineTo(a,b)
     first=false
    }
   }
   c.stroke();c.strokeStyle='#137664';c.lineWidth=9;c.beginPath()
   for(const p of path)c.lineTo(...xy(...p))
   c.stroke();c.font='bold 24px sans-serif';c.fillStyle='#113841';c.textAlign='center'
   for(const [label,p] of [['집',path[0]],[r.student?'학교':'직장',path.at(-1)]]){
    const [a,b]=xy(...p);c.fillText(label,a,b-17)
   }
   base={bg,xy}
  }
  ctx.clearRect(0,0,720,350);ctx.drawImage(base.bg,0,0)
  ctx.beginPath();ctx.arc(...base.xy(s.x,s.z),13,0,Math.PI*2);ctx.fillStyle='#fa7332';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.stroke()
  info.textContent=(r.student?'학생 ':'직장인 ' )+(index+1)+' / '+all.length+' · '+s.label+' · '+Math.round(r.length)+'m\n집  '+r.home+'\n'+(r.student?'학교  ':'직장  ')+r.job+'\n아침 '+(r.student?'등교 · 낮 수업 · 저녁 하교':'출근 · 낮 근무 · 저녁 퇴근')+' · 밤 휴식'
 }
 function mount(bar){
  if(!all.length)return
  const button=document.createElement('button'),next=document.createElement('button')
  button.textContent='시민 하루';next.textContent='다음 시민'
  const panel=document.createElement('div')
  panel.hidden=true;panel.innerHTML='<canvas id="journey" width="720" height="350"></canvas><div id="tripInfo" style="white-space:pre-line"></div>'
  canvas=panel.firstChild;info=panel.lastChild
  canvas.style.height='clamp(95px,30dvh,173px)'
  info.style.lineHeight='1.45'
  button.onclick=()=>{panel.hidden=!panel.hidden;next.hidden=panel.hidden;button.textContent=panel.hidden?'시민 하루':'지도 닫기';draw()}
  next.hidden=true;next.onclick=()=>{index=(index+1)%all.length;base=null;draw()}
  bar.append(button,next);bar.after(panel)
  day.listen(draw)
  setInterval(draw,160)
 }
 return {mount,render}
}
