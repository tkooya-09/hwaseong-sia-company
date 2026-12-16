import {loadRegister,applyRegister} from './register84.js'
import {applyDistrictSurvey} from './district-survey.js'
import {loadDistrictBuildings} from './byeongjeom-buildings.js?v=signs'
import {bay} from './coast-map.js'
import {coast} from './jebu-outline.js'
import {parkView} from './yeoul-drive.js?v=83'
import * as T from './game/three.module.js'
import {stops,localPoint} from './roam.js?v=ped78'
const $=id=>document.getElementById(id)
const list=[...stops.filter(s=>!s.gu),...stops.filter(s=>s.gu)]
const xy=s=>s.id==='yeoul'?[-900,-7]:localPoint(s.point)
const title=s=>s.name.replace(' 행정복지센터','')
let current=list.find(s=>s.id===location.hash.slice(1))||list[0],overview=!location.hash
let focus=()=>{},draw=()=>{},width,height,span,angle=0,pitch=.84,sunset=false,X,Z
for(const label of ['관광지','행정복지센터']){
 const group=document.createElement('optgroup');group.label=label
 for(const s of list.filter(s=>!!s.gu===(label==='행정복지센터')))group.append(new Option(title(s),s.id))
 $('places').append(group)
}
function select(s,zoom=true){
 current=s;$('places').value=s.id;$('title').textContent=title(s)
 $('info').textContent=s.id==='yeoul'?'지도에 배치한 가상 온실과 놀이터 · 남쪽 국제작가정원':s.description||s.gu+' · 행정복지센터 인근 도로에서 출발'
 for(const k of ['walk','drive','tour']){
  const u=new URL('./dongtan.html',location.href)
  u.searchParams.set('travel','1');u.searchParams.set('models','on')
  if(k==='tour')u.searchParams.set('outing',s.id)
  else{u.searchParams.set(k,'1');u.searchParams.set('explore',s.id)}
  $(k).href=u.href
 }
 if(zoom){overview=false;history.replaceState(null,'','#'+s.id);focus()}
}
$('places').onchange=e=>select(list.find(s=>s.id===e.target.value))
for(const [id,delta] of [['next',1],['prev',-1]])$(id).onclick=()=>select(list[(list.indexOf(current)+delta+list.length)%list.length])
select(current,false)
const read=async file=>{
 const res=await fetch('./data/'+file)
 if(!res.ok)throw Error(file)
 return file.endsWith('.gz')?new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).json():res.json()
}
async function main(){
 const registry=loadRegister()
 const renderer=new T.WebGLRenderer({canvas:$('map'),antialias:true,alpha:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))
 const [dem,boundary,rivers,roads]=await Promise.all(['sia-relief.json','hwaseong-boundary.geojson','sia-rivers.json','hwaseong-roads.json.gz'].map(read))
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,1,300000)
 const sun=new T.DirectionalLight(0xfff6df,2.05),sky=new T.HemisphereLight(0xf5ffff,0x97b4a9,1.62)
 sun.position.set(-4,5,2);scene.add(sun,sky)
 const heights=Uint8Array.from(atob(dem.data),x=>x.charCodeAt(0))
 const W=dem.w,H=dem.h,w=(W-1)*120,h=(H-1)*120
 const clamp=(v,l,r)=>Math.max(l,Math.min(r,v))
 function elevation(x,z){
  const a=clamp((x+54000)/120,0,W-1.001),b=clamp((z+18000)/120,0,H-1.001),i=Math.floor(a),j=Math.floor(b),q=a-i,r=b-j,k=i+j*W
  return 2*((heights[k]*(1-q)+heights[k+1]*q)*(1-r)+(heights[k+W]*(1-q)+heights[k+W+1]*q)*r)
 }
 // Flatten the terrain samples supporting the three model platforms.
 for(const [x,z,rx,rz] of [[-936,-7,180,160],[-835,-7,145,145],[-980,370,195,215]]){
  const y=Math.round(elevation(x,z)/2)
  for(let i=0;i<heights.length;i++)if(Math.abs(i%W*120-54000-x)<rx&&Math.abs(Math.floor(i/W)*120-18000-z)<rz)heights[i]=y
 }
 const terrain=new T.PlaneGeometry(w,h,W-1,H-1).rotateX(-Math.PI/2).translate(w/2-54000,0,h/2-18000)
 const pos=terrain.attributes.position,colors=[]
 for(let i=0;i<pos.count;i++){
  pos.setY(i,heights[i]*2)
  const c=new T.Color('#dae4bf').lerp(new T.Color('#559d78'),Math.min(1,heights[i]/50)).lerp(new T.Color('#2c6951'),Math.min(1,heights[i]/160))
  colors.push(c.r,c.g,c.b)
 }
 terrain.setAttribute('color',new T.Float32BufferAttribute(colors,3));terrain.computeVertexNormals()
 const surface=document.createElement('canvas');surface.width=3072;surface.height=1920
 const g=surface.getContext('2d');g.scale(surface.width/w,surface.height/h);g.translate(54000,18000)
 function line(points){g.moveTo(...points[0]);for(let i=1;i<points.length;i++)g.lineTo(...points[i])}
 g.beginPath();line(boundary.geometry.coordinates[0].map(localPoint));g.closePath();g.fillStyle='#ffffff';g.fill();g.strokeStyle='#277978';g.lineWidth=65;g.stroke();g.clip()
 function shorelines(c,stroke){
  function fill(rings,color){
   c.beginPath()
   for(const ring of rings){stroke(ring);c.closePath()}
   c.fillStyle=color;c.fill('evenodd')
  }
  fill(bay.sea,'#60b7cf')
  for(const rings of bay.mud)fill(rings,'#8bb9b7')
  for(const r of [...bay.sand,...coast.beaches])fill([r],'#ead4a4')
 }
 shorelines(g,line)
 for(const [size,...p] of rivers.lines){g.beginPath();g.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)g.lineTo(p[j],p[j+1]);g.lineWidth=Math.max(22,size);g.strokeStyle='#69b9dc';g.stroke()}
 const points=roads.points.map(localPoint)
 g.strokeStyle='#93866eaa';g.lineWidth=25
 for(let j=0;j<roads.ways.length;j+=3000){
  g.beginPath();for(const [,ids] of roads.ways.slice(j,j+3000))if(ids.length>1)line(ids.map(i=>points[i]));g.stroke()
 }
 const texture=new T.CanvasTexture(surface);texture.colorSpace=T.SRGBColorSpace
 const land=new T.Mesh(terrain,new T.MeshLambertMaterial({map:texture,vertexColors:true,alphaTest:.28}));scene.add(land)
 const registerCount=await registry
 const districts=[],tiles=new Map()
 const nightUniform={value:0}
 // A single point layer avoids allocating one light per street segment.
 const lamps=[]
 for(const [,ids] of roads.ways){
  for(let i=1;i<ids.length;i++){
   const [x,z]=points[ids[i-1]],[a,b]=points[ids[i]],len=Math.hypot(a-x,b-z)
   if(len<16)continue
   for(let t=12;t<len;t+=55){
    const u=x+(a-x)*t/len,v=z+(b-z)*t/len
    lamps.push(u,elevation(u,v)+4,v)
   }
  }
 }
 const bulb=new T.BufferGeometry()
 bulb.setAttribute('position',new T.Float32BufferAttribute(lamps,3))
 const glow=new T.Points(bulb,new T.ShaderMaterial({
  uniforms:{diameter:{value:4}},depthWrite:false,transparent:true,blending:T.AdditiveBlending,
  vertexShader:'uniform float diameter;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=diameter;}',
  fragmentShader:'void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.77,.39,.7*exp(-d*d*32.)+.20*exp(-d*d*10.));}'
 }))
 scene.add(glow)
 const ray=new T.Raycaster()
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 sun.castShadow=true;sun.shadow.mapSize.setScalar(innerWidth<700?512:1024)
 sun.shadow.bias=-.0002;sun.shadow.normalBias=.8
 scene.add(sun.target)
 land.receiveShadow=true
 const parkGroup=new T.Group();scene.add(parkGroup)
 const showPark=parkView(parkGroup,elevation)
 const detail=document.createElement('canvas');detail.width=detail.height=2048
 const ctx=detail.getContext('2d'),stamp=new T.CanvasTexture(detail)
 stamp.colorSpace=T.SRGBColorSpace
 const patch=new T.Mesh(new T.PlaneGeometry(4800,4800,40,40).rotateX(-Math.PI/2),new T.MeshLambertMaterial({map:stamp,alphaTest:.25,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))
 patch.receiveShadow=true;scene.add(patch)
 let last=''
 const streets=[]
 for(const [,ids] of roads.ways)if(ids.length>1){
  const a=points[ids[0]],b=points[ids[ids.length-1]]
  streets.push([a,b,ids])
 }
 function refresh(){
  parkGroup.visible=patch.visible=span<=3600
  if(!patch.visible)return
  showPark(X,Z,0)
  const x=Math.round(X/480)*480,z=Math.round(Z/480)*480
  const key=[x,z,districts.length].join()
  if(last===key)return
  last=key
  const p=patch.geometry.attributes.position
  for(let i=0;i<p.count;i++)p.setY(i,elevation(x+p.getX(i),z+p.getZ(i))+.26)
  p.needsUpdate=true;patch.geometry.computeBoundingSphere();patch.position.set(x,0,z)
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,2048,2048)
  ctx.translate(1024,1024);ctx.scale(2048/4800,2048/4800);ctx.translate(-x,-z)
  function path(r){ctx.moveTo(...r[0]);for(let k=1;k<r.length;k++)ctx.lineTo(...r[k])}
  for(const d of districts)for(const [items,color] of [[d.fields||[],'#dacc95'],[d.parks,'#91bc80'],[d.water,'#63acbc']]){
   ctx.fillStyle=color
   for(const r of items)if(r.length>2){ctx.beginPath();path(r);ctx.fill()}
  }
  ctx.lineCap='round';ctx.lineJoin='round'
  if(x< -30000)shorelines(ctx,path)
  for(const [size,...r] of rivers.lines){
   ctx.beginPath();ctx.moveTo(r[0],r[1]);for(let i=2;i<r.length;i+=2)ctx.lineTo(r[i],r[i+1])
   ctx.lineWidth=Math.max(size,5);ctx.strokeStyle='#67aec4';ctx.stroke()
  }
  ctx.beginPath()
  for(const [a,b,ids] of streets){
   if(Math.abs(a[0]-x)>2800&&Math.abs(b[0]-x)>2800||Math.abs(a[1]-z)>2800&&Math.abs(b[1]-z)>2800)continue
   ctx.moveTo(...a);for(let j=1;j<ids.length;j++)ctx.lineTo(...points[ids[j]])
  }
  ctx.lineWidth=8;ctx.strokeStyle='#99a39f';ctx.stroke();ctx.lineWidth=5;ctx.strokeStyle='#fff5df';ctx.stroke()
  stamp.needsUpdate=true
 }

 // Same quarter-metre delta encoding and west-to-east partitions as district-streets.js.
 const ranges=[[-49493, -34726], [-34725, -30591], [-30591, -27484], [-27484, -25637], [-25637, -24180], [-24179, -22474], [-22473, -21006], [-21006, -19274], [-19274, -17441], [-17441, -15447], [-15447, -13658], [-13658, -11998], [-11998, -10507], [-10507, -9269], [-9269, -5993], [-5993, 3582]]
 const requested=new Set(),seen=new Set()
 function loadStrip(id){
  if(requested.has(id))return
  requested.add(id)
  read('region/'+id+'.gz').then(rows=>{
   const buildings=[]
   for(const row of rows){
    let [x,z,kind,levels]=row
    const ring=[[x/4,z/4]]
    for(let i=6;i<row.length;i+=2){x+=row[i];z+=row[i+1];ring.push([x/4,z/4])}
    buildings.push([ring,Math.max(kind===2?6:3.6,(levels||1)*(kind===2?4.5:kind===4?3.65:3.12)+.52)])
   }
   addDistrict({buildings},'strip')
  }).catch(()=>{$('info').textContent='일부 지역의 건물 정보를 불러오지 못했습니다.'})
 }
 function nearby(){
  if(span>3600)return
  const radius=Math.min(5000,span*(1+width/height)*.6)
  ranges.forEach(([left,right],i)=>{if(X>=left-radius&&X<=right+radius)loadStrip('block'+i)})
  if(X<4000)loadStrip('extra')
 }
 read('region/land.gz').then(rows=>{
  const land={parks:[],water:[],fields:[]}
  for(const [type,...a] of rows){
   const r=[]
   for(let i=0;i<a.length;i+=2)r.push([a[i],a[i+1]])
   if(r.length>2)land[type==='water'?'water':type==='farmland'?'fields':'parks'].push(r)
  }
  districts.unshift(land);draw()
 }).catch(()=>console.warn('지역 토지피복 생략'))
 function addDistrict(d,west){
  const batches=new Map()
  for(const row of d.buildings){
   const [ring,high]=applyRegister(row)
   if(!ring?.length||ring.length<3)continue
   const [x,z]=ring[0];if(west!=='strip'&&(west?x>=-5330:x< -5330))continue
   const fingerprint=ring.length+':'+Math.round(x*2)+','+Math.round(z*2)+':'+ring[1].join(',')
   if(seen.has(fingerprint))continue
   seen.add(fingerprint)
   const key=Math.floor(x/800)+','+Math.floor(z/800)
   if(!batches.has(key))batches.set(key,[])
   batches.get(key).push([ring,high,row.register])
  }
  for(const [k,rows] of batches){
   const old=tiles.get(k)
   if(old?.mesh){scene.remove(old.mesh);old.mesh.geometry.dispose();old.mesh.material.dispose()}
   tiles.set(k,{rows:old?old.rows.concat(rows):rows})
  }
  if(d.parks)districts.push(d);draw()
 }
 function build(rows){
  const v=[],c=[],ids=[]
  for(const item of rows){
   const [r,h,entry]=item
   const top=Math.max(...r.map(([x,z])=>elevation(x,z)))+(entry?.height||Math.max(3,h||6))
   const base=Math.min(...r.map(([x,z])=>elevation(x,z)))-4
   const tint=new T.Color(entry?.use?.includes('업무')?'#84b6c6':entry?.use?.includes('공장')?'#cab8af':h>48?'#a4c8cd':h>16?'#e5daca':'#f5ebd9')
   function tri(a,b,d,color){ids.push(item);v.push(...a,...b,...d);for(let i=0;i<3;i++)c.push(color.r,color.g,color.b)}
   const roof=r.map(([x,z])=>[x,top,z])
   for(const [a,b,d] of T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(...p)),[]))tri(roof[a],roof[b],roof[d],new T.Color('#fff8e8'))
   for(let i=0;i<r.length;i++){
    const a=roof[i],b=roof[(i+1)%r.length],u=[a[0],base,a[2]],t=[b[0],base,b[2]]
    tri(a,b,u,tint);tri(u,b,t,tint)
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.computeVertexNormals()
  const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}));mesh.userData.rows=ids
  mesh.castShadow=true;mesh.receiveShadow=true
  mesh.material.onBeforeCompile=shader=>{
   shader.uniforms.cityNight=nightUniform
   shader.vertexShader='varying vec3 wallPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwallPos=position;')
   shader.fragmentShader='varying vec3 wallPos; uniform float cityNight;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 windowGrid=vec2((wallPos.x+wallPos.z)*.29,wallPos.y*.31);
    vec2 grid=fract(windowGrid);
    float lights=step(.52,fract(sin(dot(floor(windowGrid),vec2(13.33,71.31)))*683.73));
    float mask=step(.23,grid.x)*step(grid.x,.8)*step(.25,grid.y)*step(grid.y,.76);
    float fade=1.-smoothstep(.35,1.,length(fwidth(windowGrid)));
    outgoingLight+=cityNight*vec3(1.,.58,.19)*lights*mask*fade*(1.-abs(normal.y));
    #include <opaque_fragment>`)
  }
  scene.add(mesh);return mesh
 }
 const pins=new Map(list.map(s=>{
  const b=document.createElement('button');b.textContent=title(s);b.onclick=()=>select(s);$('pins').append(b);return [s,b]
 }))
 let frame
 function render(){
  frame=0
  const wide=width/height
  const ratio=span/height,scale=1+clamp((span-3600)/5500,0,5)
  const cy=elevation(X,Z)*scale
  land.scale.y=scale
  glow.visible=!!nightUniform.value&&span<14000
  glow.scale.y=scale
  glow.material.uniforms.diameter.value=clamp(14/ratio,2,12)*renderer.getPixelRatio()
  const shift=(height<520?0:46)*ratio
  const x=X+Math.sin(angle)*shift/Math.sin(pitch),z=Z+Math.cos(angle)*shift/Math.sin(pitch)
  cam.left=-span*wide/2;cam.right=-cam.left;cam.top=span/2;cam.bottom=-cam.top
  cam.position.set(x+Math.sin(angle)*110000*Math.cos(pitch),cy+110000*Math.sin(pitch),z+Math.cos(angle)*110000*Math.cos(pitch))
  cam.lookAt(x,cy,z);cam.updateProjectionMatrix();cam.updateMatrixWorld()
  nearby()
  const reach=Math.min(3400,span*.94)
  sun.target.position.set(X,cy,Z)
  sun.position.set(X-reach,cy+reach*(sunset?.51:1.4),Z+reach*(sunset?-.33:.45))
  sun.castShadow=span<=3600&&!nightUniform.value
  Object.assign(sun.shadow.camera,{left:-reach,right:reach,top:reach,bottom:-reach,near:1,far:reach*4})
  sun.shadow.camera.updateProjectionMatrix()
  let count=0,matched=0
  for(const [key,tile] of tiles){
   const [i,j]=key.split(',').map(Number)
   const show=span<=3600&&Math.hypot(i*800+400-X,j*800+400-Z)<Math.hypot(span*wide/2,span*.83)+620
   if(show&&!tile.mesh)tile.mesh=build(tile.rows)
   if(!show&&tile.mesh){
    scene.remove(tile.mesh);tile.mesh.geometry.dispose();tile.mesh.material.dispose();tile.mesh=null
   }
   if(show){count+=tile.rows.length;for(const r of tile.rows)if(r[2])matched++}
  }
  refresh();renderer.render(scene,cam)
  const occupied=[],bottom=height-$('rail').parentElement.offsetHeight-25
  for(const s of [current,...list.filter(s=>s!==current)]){
   const pin=pins.get(s),[a,b]=xy(s),p=new T.Vector3(a,elevation(a,b)*scale+10,b).project(cam)
   const l=(p.x+1)*width/2,t=(1-p.y)*height/2,r=title(s).length*7+16
   pin.hidden=l<r||l>width-r||t<112||t>height-12||(l<460&&t>bottom)||(l>width-85&&Math.abs(t-height*.46)<160)||occupied.some(([u,v,h])=>Math.abs(u-l)<r+h&&Math.abs(t-v)<42)
   if(!pin.hidden){occupied.push([l,t,r]);pin.classList.toggle('active',s===current);pin.style.left=l+'px';pin.style.top=t+'px'}
  }
  $('hint').textContent='화면 폭 '+(span*wide/1000).toFixed(1)+' km · 지형 높이 ×'+scale.toFixed(1)+(count?' · 주변 건물 '+count.toLocaleString()+'동':'')
  $('meta').textContent=(count?'건물을 누르면 높이 확인':'확대하면 건물 자료가 있는 곳에 모형 표시')+' · '+(registerCount<0?'대장 연결 실패':'표제부 '+matched.toLocaleString()+'동 연결')
 }
 draw=()=>{if(!frame)frame=requestAnimationFrame(render)}
 function fit(){$('tilt').textContent='수직';X=-24000;Z=3200;angle=0;pitch=1.12;span=Math.max(47000,65000*height/width);draw()}
 focus=()=>{$('tilt').textContent='수직';[X,Z]=xy(current);span=width<600?2000:1450;angle=-.36;pitch=.78;draw()}
 function resize(){width=innerWidth;height=innerHeight;renderer.setSize(width,height,false);if(overview)fit();else draw()}
 addEventListener('resize',resize);resize();if(!overview)focus()
 $('all').onclick=()=>{overview=true;history.replaceState(null,'',location.pathname);fit()}
 function zoom(f){overview=false;span=clamp(span*f,480,Math.max(85000,70000*height/width));draw()}
 $('plus').onclick=()=>zoom(.62);$('minus').onclick=()=>zoom(1.62)
 $('rotate').onclick=()=>{overview=false;angle+=Math.PI/6;draw()}
 $('tilt').onclick=()=>{overview=false;pitch=pitch>1.5?.78:1.5707;$('tilt').textContent=pitch>1.5?'입체':'수직';draw()}
 let phase=0
 $('light').onclick=()=>{
  phase=(phase+1)%3;sunset=phase===1;nightUniform.value=phase===2?1:0
  sun.color.set([0xfff6df,0xffad71,0x8cb4ff][phase]);sun.intensity=[2.05,1.7,.38][phase]
  sky.intensity=[1.62,1.1,.46][phase];sky.color.set(phase===2?0x6989d7:0xf5ffff)
  patch.material.color.set([0xffffff,0xffe2c0,0x758cae][phase])
  document.body.style.background=['#c1e1e9','#edc4a4','#101f36'][phase]
  $('light').textContent=['노을','밤','낮'][phase];draw()
 }
 const canvas=$('map'),contacts=new Map()
 let down
 canvas.addEventListener('pointerdown',e=>{down=contacts.size?null:[e.clientX,e.clientY]})
 canvas.addEventListener('pointerup',e=>{
  if(!down||Math.hypot(down[0]-e.clientX,down[1]-e.clientY)>5)return
  ray.setFromCamera(new T.Vector2(e.clientX*2/width-1,1-e.clientY*2/height),cam)
  const hit=ray.intersectObjects([...tiles.values()].map(t=>t.mesh).filter(Boolean),false)[0]
  if(!hit)return
  const [,h,record]=hit.object.userData.rows[hit.faceIndex]
  $('info').textContent=record?['표제부',record.use||'용도 미상',record.floors?record.floors+'층':'층수 미상',record.height?record.height+' m':'추정 '+h.toFixed(1)+' m'].join(' · '):'모형 높이 '+Number(h||6).toFixed(1)+' m · 대장 미연결'
 })
 canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(clamp(e.deltaY,-200,200)*.002))}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);contacts.set(e.pointerId,e)}
 canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>contacts.delete(e.pointerId)
 canvas.onpointermove=e=>{
  const old=contacts.get(e.pointerId);if(!old)return
  contacts.set(e.pointerId,e);overview=false
  if(contacts.size===2){
   const other=[...contacts.values()].find(v=>v!==e)
   const distance=p=>Math.max(5,Math.hypot(other.clientX-p.clientX,other.clientY-p.clientY))
   zoom(distance(old)/distance(e));return
  }
  const dx=(old.clientX-e.clientX)*span/height,dz=(old.clientY-e.clientY)*span/height/Math.sin(pitch)
  X=clamp(X+dx*Math.cos(angle)+dz*Math.sin(angle),-54000,9000)
  Z=clamp(Z-dx*Math.sin(angle)+dz*Math.cos(angle),-18000,21000);draw()
 }
 for(const [file,west] of [['dongtan-game.gz',false],['byeongjeom-city.gz',true]])read(file).then(async d=>{
  try{
   if(west)await loadDistrictBuildings(d.buildings)
   await applyDistrictSurvey(d,west?'byeongjeom':'dongtan')
  }catch{console.warn('기본 건물 윤곽으로 표시',file)}
  addDistrict(d,west)
 }).catch(()=>{$('info').textContent='일부 건물 자료를 불러오지 못했습니다.'})
}
main().catch(e=>{console.warn(e);$('hint').textContent='입체지도 로드 실패 · 목록에서 장소를 선택해 출발하세요';document.querySelector('nav').hidden=true;$('all').hidden=true})
