import {satellite,credit} from './satellite.js?v=49'
import {landscape} from './city-relief.js?v=50'
import {islandView} from './jebu-shore.js?v=50'
import {flightBuildings} from './flight-buildings.js?v=50'
import {towns} from './drive-places.js'
import {PLACES} from './twin-data.js'

// This scene shares the camera, but has no local ground planes, fog or street textures.
export function coversView(tiles,left,top,right,bottom){
 // The tiles in one zoom level form a non-overlapping regular WMTS grid.
 let area=0
 for(const {userData:{a,b,u,v}} of tiles)
  area+=Math.max(0,Math.min(u,right)-Math.max(a,left))*Math.max(0,Math.min(v,bottom)-Math.max(b,top))
 return area+1e-3>=(right-left)*(bottom-top)
}
export function highCountry(T,roads,alt,ring,local,aerial){
 const scene=new T.Scene()
 scene.background=new T.Color('#e4ede9')
 const relief=new T.Group()
 scene.add(relief,new T.HemisphereLight(0xffffff,0xdaeee6,1.65))
 const sun=new T.DirectionalLight(0xfffbee,1.65)
 sun.position.set(-3,4,2);scene.add(sun)
 if(ring?.length)landscape(T,relief,ring,alt)
 // The close coastal layer keeps the original boats, surf and island landmarks.
 const coast=new T.Group()
 coast.backgroundIntensity=1;scene.add(coast)
 let island
 const buildings=flightBuildings(T,scene,alt)
 const points=roads.streetIndex.points
 const tracks=[[],[],[]]
 for(const e of roads.edges){
  const [x,z]=points[e.a],[u,v]=points[e.b]
  tracks[e.width>=14?2:e.width>=9?1:0].push(x,1,z,u,1,v)
 }
 const stroke=(color,opacity)=>new T.LineBasicMaterial({color,opacity,transparent:true,depthTest:false,depthWrite:false,toneMapped:false})
 const lines=tracks.map((positions,i)=>{
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  const line=new T.LineSegments(g,stroke(0x425a68,.5))
  line.renderOrder=5+i;scene.add(line);return line
 })
 const border=new T.LineLoop(new T.BufferGeometry().setFromPoints((ring||[]).map(([x,z])=>new T.Vector3(x,1,z))),stroke(0x087362,.98))
 border.renderOrder=9;scene.add(border)
 const overlay=document.createElement('canvas'),ctx=overlay.getContext('2d')
 overlay.id='flight-labels';overlay.setAttribute('aria-hidden','true')
 const controls=document.createElement('div'),info=document.createElement('details')
 controls.id='flight-controls';info.id='satSources'
 controls.innerHTML='<button class="level" aria-label="축소">−</button><button class="level" aria-label="확대">＋</button><button>화성 전체</button><button>제부도</button><button aria-pressed="false">위성</button>'
 const [minus,plus,all,sea,toggle]=controls.children
 minus.onclick=()=>aerial.zoom(1.6);plus.onclick=()=>aerial.zoom(.625)
 all.onclick=()=>document.getElementById('city-flight').click()
 sea.onclick=()=>document.getElementById('sea-view').click()
 document.body.append(overlay,controls,info)
 const imagery=[new T.Group(),new T.Group()]
 scene.add(...imagery)
 let want=false,started=false,mode=-1,notice='',timer
 function status(text){
  if(text===notice)return
  notice=text
  info.innerHTML='<summary>'+text+'</summary>© OpenStreetMap contributors · SRTM 120 m'+(mode>0?'<br>'+credit:'')
 }
 function setMode(next){
  if(mode===next)return
  mode=next
  relief.visible=!mode
  imagery.forEach((g,i)=>g.visible=mode===i+1)
  border.material.color.set(mode?'#ffe797':'#096e67')
  lines.forEach((l,i)=>l.material.color.set((mode?['#ffffff','#fff7d4','#ffd686']:['#687e83','#526b78','#245366'])[i]))
  toggle.textContent=mode?'지형':'위성'
  toggle.setAttribute('aria-pressed',String(!!mode))
  status(mode?'EOX · CC BY 4.0 · 지도 출처':'지도 출처')
 }
 setMode(0)
 toggle.onclick=()=>{
  want=!want;clearTimeout(timer)
  if(!want){setMode(0);status('지도 출처');return}
  status('위성사진 준비 중…')
  timer=setTimeout(()=>{if(!mode&&want){want=false;status('위성사진 연결 지연 · 지형 표시 중')}},15000)
  if(started)return
  started=true
  satellite(({image,a,b,u,v,z})=>{
   const tex=new T.Texture(image)
   tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true
   const mesh=new T.Mesh(new T.PlaneGeometry(u-a,v-b),new T.MeshBasicMaterial({map:tex,toneMapped:false}))
   mesh.userData={a,b,u,v}
   mesh.rotation.x=-Math.PI/2;mesh.position.set((a+u)/2,0,(b+v)/2)
   imagery[z===9?0:1].add(mesh)
  })
 }
 const names=['화성시청','동탄역','제부도','향남','병점','봉담','궁평항','새솔동','동탄호수공원','융건릉','남양','우정','비봉','정남','마도','서신','송산','장안','팔탄','양감','매송','화성호','입파도','국화도','여울공원','AI혁신센터']
 const labels=names.flatMap(name=>{
  const point=PLACES.find(p=>p.name.replace(/ 일대$/,'')===name)
  return point?[[name,...local(point.center)]]:[]
 })
 const p=new T.Vector3()
 let prev=''
 scene.userData.hide=()=>{info.open=false;prev=''}
 scene.userData.frame=(camera,h,x,z,heading,focusX,focusZ,source)=>{
  // Never mix different tile resolutions in the same view. Check every corner.
  let level=0
  if(want){
   let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity
   for(const u of [-1,1])for(const v of [-1,1]){
    p.set(u,v,.5).unproject(camera).sub(camera.position)
    p.multiplyScalar(-camera.position.y/p.y).add(camera.position)
    left=Math.min(left,p.x);right=Math.max(right,p.x)
    top=Math.min(top,p.z);bottom=Math.max(bottom,p.z)
   }
   for(const i of [1,0])if(coversView(imagery[i].children,left,top,right,bottom)){level=i+1;break}
   if(mode&&!level){want=false;clearTimeout(timer)}
  }
  setMode(level)
  buildings(source,focusX,focusZ,h,!mode)
  coast.visible=!mode&&h<11000&&focusX< -30500
  if(coast.visible){
   if(!island){
    island=islandView(coast)
    const water=coast.children[0].children.find(m=>m.material?.uniforms?.elevated)
    if(water){water.renderOrder=1;water.material.depthTest=false;water.material.depthWrite=false}
   }
   island(focusX,focusZ,h)
  }
  border.visible=!coast.visible||h>8500
  for(const m of relief.children)if(m.renderOrder===1)m.visible=!coast.visible
  const factor=T.MathUtils.smoothstep(h,5000,48000)
  lines[0].material.opacity=(mode?.27:.37)*(1-factor*.78)
  lines[1].material.opacity=mode?.55:.61
  lines[2].material.opacity=mode?.85:.91
  const w=innerWidth,b=innerHeight,r=Math.min(2,devicePixelRatio||1)
  const key=[w,b,r,mode,x,z,heading,camera.position.x,camera.position.y,camera.position.z,camera.fov].join(',')
  if(prev===key)return
  prev=key
  if(overlay.width!==Math.round(w*r)||overlay.height!==Math.round(b*r)){overlay.width=Math.round(w*r);overlay.height=Math.round(b*r)}
  ctx.setTransform(r,0,0,r,0,0);ctx.clearRect(0,0,w,b)
  function project(x,z){
   p.set(x,1,z).applyMatrix4(camera.matrixWorldInverse)
   // At low heights, far parts of the boundary can lie behind the camera.
   p.z=Math.min(p.z,-camera.near)
   p.applyMatrix4(camera.projectionMatrix)
   return [(1+p.x)*w/2,(1-p.y)*b/2]
  }
  // Clip the rectangular limit of the bathymetry to the actual municipal outline.
  if(ring?.length&&!(coast.visible&&Math.hypot(focusX+42220,focusZ-3550)<2700&&h<8500)){
   ctx.save()
   const outside=new Path2D()
   outside.rect(-40,-40,w+80,b+80)
   for(const [i,[a,d]] of ring.entries()){
    const [u,v]=project(a,d)
    if(i)outside.lineTo(u,v);else outside.moveTo(u,v)
   }
   outside.closePath()
   ctx.clip(outside,'evenodd')
   if(!mode){
    ctx.fillStyle='#e4eeef';ctx.fillRect(0,0,w,b)
    ctx.strokeStyle='#38666c10';ctx.lineWidth=1
    ctx.beginPath()
    for(let i=0;i<w;i+=32){ctx.moveTo(i,0);ctx.lineTo(i,b)}
    for(let i=0;i<b;i+=32){ctx.moveTo(0,i);ctx.lineTo(w,i)}
    ctx.stroke()
   }else{ctx.fillStyle='#18344a33';ctx.fillRect(0,0,w,b)}
   ctx.shadowColor='#305d6980';ctx.shadowBlur=8*r;ctx.lineWidth=3.8
   ctx.strokeStyle=mode?'#ffe694':'#19736d';ctx.stroke(outside)
   ctx.restore()
  }
  const [cx,cy]=project(x,z),busy=[[cx,cy,19,20]]
  busy.push([51,b<480?b-38:b-106,57,40],[28,84,21,21])
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 12px system-ui'
  for(const point of h<25000?[...labels,...towns]:labels){
   const [name,a,d]=point
   const small=!labels.includes(point)
   if(small&&busy.length>12)continue
   const [px,py]=project(a,d),l=ctx.measureText(name).width/2+7
   const vehicle=Math.hypot(px-cx,py-cy)<22
   const y=vehicle?cy+37:py-15
   if(px<l+4||px>w-l-4||y<68||py>b-85||busy.some(([u,v,m,n])=>Math.abs(u-px)<m+l+3&&Math.abs(v-y)<n+14))continue
   busy.push([px,y,l,14])
   ctx.fillStyle=mode?'#102c3dec':small?'#ffffffbd':'#fffffff2'
   ctx.beginPath();ctx.roundRect(px-l,y-10,2*l,21,7);ctx.fill()
   ctx.fillStyle=mode?'#fff':'#123d47';ctx.fillText(name,px,y)
   if(vehicle)continue
   ctx.beginPath();ctx.arc(px,py,3.3,0,Math.PI*2);ctx.fill();ctx.lineWidth=1.4;ctx.strokeStyle=mode?'#163f52':'white';ctx.stroke()
  }
  const [tx,ty]=project(x+Math.sin(heading)*20,z-Math.cos(heading)*20)
  ctx.save();ctx.translate(cx,cy);ctx.rotate(Math.atan2(ty-cy,tx-cx)+Math.PI/2)
  ctx.fillStyle='#1972ea44';ctx.beginPath();ctx.arc(0,0,18,0,7);ctx.fill()
  ctx.beginPath();ctx.moveTo(0,-13);ctx.lineTo(10,10);ctx.lineTo(0,6);ctx.lineTo(-10,10);ctx.closePath()
  ctx.fillStyle='#0968e8';ctx.fill();ctx.lineJoin='round';ctx.lineWidth=2.4;ctx.strokeStyle='white';ctx.stroke();ctx.restore()
  const [nx,ny]=project(focusX,focusZ-500),[mx,my]=project(focusX,focusZ)
  ctx.save();ctx.translate(28,84)
  ctx.fillStyle='#ffffffeb';ctx.beginPath();ctx.arc(0,0,18,0,Math.PI*2);ctx.fill()
  ctx.rotate(Math.atan2(ny-my,nx-mx)+Math.PI/2)
  for(const dir of [1,-1]){
   ctx.fillStyle=dir===1?'#d34539':'#496475'
   ctx.beginPath();ctx.moveTo(0,-dir*14);ctx.lineTo(5,0);ctx.lineTo(-5,0);ctx.fill()
  }
  ctx.restore()
  // Scale along the local east-west axis at the screen centre.
  const a=project(focusX,focusZ),d=project(focusX+1000,focusZ)
  const px=Math.hypot(a[0]-d[0],a[1]-d[1])
  const km=[.05,.1,.2,.5,1,2,5,10,20].filter(k=>k*px<=85).pop()||.05
  const lo=b<480?b-54:b-120
  ctx.save();ctx.translate(11,lo)
  ctx.fillStyle='#ffffffed';ctx.beginPath();ctx.roundRect(-3,-17,Math.max(44,km*px+12),28,7);ctx.fill()
  ctx.font='bold 11px system-ui';ctx.textAlign='left';ctx.fillStyle='#153845'
  ctx.fillText(km>=1?km+' km':km*1000+' m',3,-7)
  ctx.beginPath();ctx.moveTo(3,1);ctx.lineTo(3,5);ctx.lineTo(3+px*km,5);ctx.lineTo(3+px*km,1)
  ctx.lineWidth=1.6;ctx.strokeStyle='#153845';ctx.stroke();ctx.restore()
 }
 return scene
}
