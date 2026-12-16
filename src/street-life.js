import {restStops} from './rest68.js'
import * as T from './game/three.module.js'
import {ageBand} from './life-cycle.js'
import {leg} from './mobility.js?v=work54'
import {gallery} from './street-gallery.js?v=build42'
import {driveModel,types,sculpt} from '../sculta/live.js'
import {roadsideTrees} from './drive-hd.js?v=life53'
import {crowd,crossingPeople} from './crossing-people.js?v=ped78'
import {stripes} from './ped78.js'

// Synthetic scenery, never used by routing, traffic or destination search.
const alley=[10,13,14,16,18,26,27,30,39,46,47,60,61,62,63,64,66,68,70,71,72,73,79,82,83,84,90,92,93,96,98]
const avenue=[10,13,14,20,22,25,28,29,30,31,32,33,34,35,36,37,38,40,41,42,43,44,46,47,48,50,51,52,53,54,55,56,57,58,59,61,62,67,68,69,70,72,80,81,82,83,90,91,92,95,96,97,99]
const work=[9,11,12,15,17,19,20,21,22,23,24,25,27,28,29,36,45,49,73,74,75,76,77,78,79,94]
const garden=[16,30,31,32,37,39,56,57,61,62,65,66,67,68,69,72,80,81,82,83,84,85,86,87,88,89,90,92,93,95,96,97,98]
const flush=[0,1,2,3,4,5,6,7,8]
const hash=(a,b)=>((Math.imul(a,73856093)^Math.imul(b,19349663))>>>0)
const dist=(p,x,z)=>(p.x-x)**2+(p.z-z)**2

// Called only for uninterrupted pavement already clipped against neighboring roads.
export function sidewalkRun(block,frame,side,width,depth,lo,hi){
 if(hi-lo<9)return
 const offset=side*(width/2+depth*.61)
 const start=frame(lo+1.4,offset,.3),end=frame(hi-1.4,offset,.3)
 const dx=end[0]-start[0],dz=end[2]-start[2],length=Math.hypot(dx,dz)
 if(length<6)return
 const seed=hash(Math.round(start[0]*10),Math.round(start[2]*10))
 const a=dx/length,b=dz/length
 const at=(t,d)=>{
  const [x,,z]=frame((lo+hi)/2+t*(hi-lo-2.8)/length,offset+d*side,.3)
  return {x,z}
 }
 const route={at,x:start[0]+dx*.5,z:start[2]+dz*.5,a,b,side,depth,width,length,seed}
 ;(block.userData.walkways??=[]).push(route)
}
const rect=ring=>{
 let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity
 for(const [x,z] of ring){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,z);b=Math.max(b,z)}
 return [l,r,t,b]
}
export function finishWalkways(group,data,trees,lamps){
 if(!group.userData.walkways)return
 const bounds=[...data.buildings.map(row=>rect(row[0])),...data.water.map(rect)]
 const parks=data.parks.map(rect)
 for(const [x,z] of [...trees,...lamps,...data.canopy])bounds.push([x-.32,x+.32,z-.32,z+.32])
 group.userData.streetArea={bounds,parks,clear:data.clear,open:data.open}
}
const contains=([l,r,t,b],x,z,m)=>x>l-m&&x<r+m&&z>t-m&&z<b+m
const templates=new Map()
// Collapse per-material pieces into one vertex-coloured geometry per fixture.
function fixture(i){
 if(templates.has(i))return templates.get(i)
 const obj=i<0?sculpt({k:120+i,n:1,hd:true}):driveModel(120+i)
 const pos=[],norm=[],colors=[],idx=[]
 for(const {geometry:g,material:m} of obj.children){
  const start=pos.length/3
  for(const v of g.attributes.position.array)pos.push(v)
  for(const v of g.attributes.normal.array)norm.push(v)
  for(let k=0;k<g.attributes.position.count;k++)colors.push(m.color.r,m.color.g,m.color.b)
  for(const n of g.index.array)idx.push(n+start)
  g.dispose();m.dispose()
 }
 const geo=new T.BufferGeometry()
 for(const [key,attr] of [['position',pos],['normal',norm],['color',colors]])geo.setAttribute(key,new T.Float32BufferAttribute(attr,3))
 geo.setIndex(idx);geo.computeBoundingBox()
 const size=geo.boundingBox.getSize(new T.Vector3()),center=geo.boundingBox.getCenter(new T.Vector3())
 geo.translate(-center.x,-geo.boundingBox.min.y,-center.z)
 const spec={geo,size}
 templates.set(i,spec)
 return spec
}
export function streetLife(){
 const group=new T.Group(),props=new T.Group(),walkers=crowd(group,18,'보도 산책자')
 group.name='거리 풍경 · 가상 배치'
 props.name='보도 시설물 배치'
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.76,side:T.DoubleSide})
 const updateGallery=gallery(group,fixture,material)
 const trees=roadsideTrees(group)
 const crossings=[],crossers=crossingPeople(group,crossings)
 const placeSeats=restStops(group),social={seats:[],people:[]}
 const visitors=crowd(group,12,'상점 방문객과 이웃')
 const dialogue=new T.Group(),bubbles=[];group.add(dialogue,props)
 function speech(i,label){
  if(!globalThis.document?.createElement)return
  if(!bubbles[i]){
   const canvas=document.createElement('canvas');canvas.width=320;canvas.height=80
   const ctx=canvas.getContext('2d')
   ctx.fillStyle='#13374b';ctx.beginPath();ctx.roundRect(1,1,318,70,27);ctx.fill()
   ctx.fillStyle='white';ctx.font='bold 36px sans-serif';ctx.textAlign='center';ctx.fillText(label,160,49,296)
   const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
   const sprite=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false}))
   sprite.scale.set(2.15,.54,1);dialogue.add(sprite);bubbles[i]=sprite
  }
  return bubbles[i]
 }
 let shops=[],routes=[],previous='',time=-1,serial=0
 function refresh(scene,x,z,mobility){
  const marks=[]
  const paths=[],areas=[],canopies=[],blocks=[];shops=[]
  function visit(o){
   if(!o.visible||o===group)return
   for(const c of o.userData.pedStripes||[])if(dist(c,x,z)<125**2)marks.push(c)
   for(const q of o.userData.shopDoors||[])if(dist(q,x,z)<95**2)shops.push(q)
   if(o.userData.surveyPlot)blocks.push(o)
   if(o.userData.studioTrees)canopies.push(...o.userData.studioTrees)
   if(o.userData.walkways){
    const area=o.userData.streetArea
    if(!area)return
    areas.push(area)
    for(const path of o.userData.walkways){
     if(dist(path,x,z)<(128+path.length*.5)**2)paths.push({path,area})
    }
   }else if(o.isGroup||o.isScene)for(const child of o.children)visit(child)
  }
  visit(scene)
  crossings.splice(0,crossings.length,...stripes(marks).filter(c=>!c.staffed))
  updateGallery(blocks,x,z)
  trees.update(canopies,x,z)
  paths.sort((m,n)=>dist(m.path,x,z)-dist(n.path,x,z))
  const boxes=[],parks=[]
  for(const area of areas){
   for(const box of area.bounds)if(contains(box,x,z,153))boxes.push(box)
   for(const box of area.parks)if(contains(box,x,z,153))parks.push(box)
  }
  const locations=[],jobs=[],walk=[],seats=[]
  for(const {path:p,area} of paths){
   const {a,b,side,depth,width,length,seed}=p
   const at=p.at
   const open=(q,r)=>area.clear(q.x,q.z,r)&&area.open?.(q.x,q.z)!==false&&!boxes.some(box=>contains(box,q.x,q.z,r))
   if(walk.length<(mobility?.walkers??18)&&length>7&&dist(p,x,z)<(74+length*.5)**2){
    // Walk the longest unobstructed part, turning before poles and tree trunks.
    let start=0,longest=0,center=0
    for(let u=0;u<=length;u+=.75){
     if(!open(at(u-length/2,0),.45))start=u+.75
     if(u-start>longest){longest=u-start;center=(u+start-length)/2}
    }
    if(longest>=5.25)walk.push({...p,...at(center,0),center,length:longest-.65})
   }
   if(seats.length<14&&length>6.5&&depth>=1.5){
    const offset=Math.min(depth*.34,1.22)
    for(let i=0,n=Math.ceil(length/14);i<n&&seats.length<14;i++){
     const t=((i+.5)/n-.5)*length
     const q=at(t,offset),inward=at(t,offset-1)
     const seat={...q,fx:inward.x-q.x,fz:inward.z-q.z}
     if(dist(q,x,z)>65**2||locations.some(p=>dist(p,q.x,q.z)<(p.r+2.5)**2))continue
     if(![-.82,0,.82,1.75,2.3].every(k=>open({x:q.x+k*seat.fz,z:q.z-k*seat.fx},.36)))continue
     seats.push(seat);locations.push({...q,r:2.3})
    }
   }
   if(jobs.length>=48)continue
   const steps=Math.max(1,Math.floor(length/16))
   for(let j=0;j<steps&&jobs.length<48;j++){
    const t=((j+.5)/steps-.5)*length,q=at(t,0)
    if(dist(q,x,z)>118**2)continue
    const key=hash(seed+j,Math.round(q.z))
    const park=parks.some(box=>contains(box,q.x,q.z,9))
    const bucket=key%6===0?flush:park?garden:key%11===1?work:width>=8?avenue:alley
    for(let f=0;f<3;f++){
     const i=bucket[((key>>>4)+f*7)%bucket.length]
     const {geo,size}=fixture(i),flat=i<9||i===35||i===93
     const r=Math.hypot(size.x,size.z)/2
     if(size.x>length-1||r>length*.48)continue
     // Leave the walking line free. Larger items need a vacant verge behind the curb.
     const curb=flat||size.z<.64&&size.x<3.9
     const d=curb?-depth*.61+size.z*.5+.12:depth*.39+size.z*.5+.29
     const location=at(t,d),yaw=Math.atan2(b*side,-a*side)
     if(![0,-.49,.49].every(u=>open(at(t+u*size.x,d),size.z*.5+.04)))continue
     if(locations.some(s=>dist(s,location.x,location.z)<(s.r+r+.65)**2))continue
     locations.push({...location,r})
     jobs.push({i,geo,yaw,...location,y:flat?.295-size.y+.012:curb?.29:.035})
     break
    }
   }
  }
  shops.sort((a,b)=>dist(a,x,z)-dist(b,x,z));shops.length=Math.min(shops.length,6)
  // Fill busy areas without sending overlapping walkers down the same strip.
  while(mobility&&walk.length<mobility.walkers&&walk.length){
   const p=walk.reduce((a,b)=>a.length>b.length?a:b)
   if(p.length<24)break
   const shift=p.length/4,center=p.center
   p.length=p.length/2-.8
   p.center=center-shift
   Object.assign(p,p.at(p.center,0))
   walk.push({...p,...p.at(center+shift,0),center:center+shift,seed:hash(p.seed,walk.length)})
  }
  const offices=[]
  if(mobility?.dir)for(const block of blocks)for(const r of block.userData.surveyPlot.buildings){
   if(!r.tenants?.length&&!['industrial','office','commercial','retail'].includes(r[3]?.[0]))continue
   const [a,b]=r[0][0]
   if((a-x)**2+(b-z)**2<200**2)offices.push([a,b])
  }
  for(const p of walk){
   if(!mobility)continue
   p.age=ageBand(p.seed,mobility.row)
   let nearest,gap=125**2
   for(const point of offices){
    const d=(point[0]-p.x)**2+(point[1]-p.z)**2
    if(d<gap){nearest=point;gap=d}
   }
   p.trip=leg(p,mobility,nearest)
  }
  placeSeats(seats);social.seats=seats
  routes=walk
  while(props.children.length>jobs.length)props.remove(props.children.at(-1))
  jobs.forEach(({geo,x,z,y,yaw,i},j)=>{
   let mesh=props.children[j]
   if(!mesh){mesh=new T.Mesh(geo,material);props.add(mesh)}
   mesh.userData.studioKind=120+i;mesh.geometry=geo;mesh.name=types[120+i];mesh.rotation.y=yaw;mesh.position.set(x,y,z)
   mesh.receiveShadow=true
  })
  group.userData.count=jobs.length
  group.userData.routes=walk.length
  const toggle=globalThis.document?.getElementById('sia-models')
  if(toggle){
   toggle.dataset.props=String(jobs.length);toggle.dataset.walkers=String(walk.length)
   toggle.title='주변 가상 시설물 '+jobs.length+'개 · 보도 산책자 '+walk.length+'명. 누르면 가상 모형을 끄고 주행을 다시 시작합니다.'
  }
 }
 return (scene,x,z,clock,hidden=false,mobility)=>{
  if(group.parent!==scene){scene.add(group);previous='';time=-1}
  scene.userData.walkSocial=hidden?null:social
  social.people.length=0
  group.visible=!hidden
  if(hidden){trees.clear();previous="";return}
  const tile=[Math.floor(x/12),Math.floor(z/12),mobility?.h,mobility?.walkers].join(',')
  if(tile!==previous||clock>time){
   previous=tile;time=clock+(serial++<4?.38:3)
   refresh(scene,x,z,mobility)
  }
  crossers(clock,[127.097+x/88600,37.2-z/111195])
  walkers.reset()
  for(const p of routes){
   const pose=p.trip?commutePose(p,clock):walkPose(p,clock)
   if(!pose)continue
   const {x:X,z:Z,yaw,phase}=pose
   social.people.push({x:X,z:Z,seed:p.seed})
   walkers.person(X,.295,Z,yaw,p.seed,phase,pose.effort??1,(X-x)**2+(Z-z)**2<35**2,p.age)
  }
  walkers.finish()
  visitors.reset()
  for(const b of bubbles)if(b)b.visible=false
  for(const door of shops.slice(0,mobility?Math.ceil(mobility.walkers/3):6)){
   const pos=visitPose(door,clock)
   if(pos)visitors.person(pos.x,.28,pos.z,pos.yaw,door.seed,pos.phase,1,dist(pos,x,z)<32**2)
  }
  let spoken=false
  for(const path of routes.filter(p=>!p.trip&&p.length>8&&p.depth>=1.6).slice(0,mobility?Math.floor(mobility.walkers/5):3)){
   const t=(clock+path.seed%19)%19,talk=t>=4&&t<10
   const distance=.73+Math.min(1,Math.max(0,4-t,t-10)/4)*(path.length*.45-.73)
   if(t>=14)continue
   for(const side of [-1,1]){
    const q=path.at(path.center+side*distance,.32),dir=side*(t>=10?1:-1)
    const yaw=Math.atan2(dir*path.a,dir*path.b)+(talk?.12*Math.sin(4*t+side):0)
    visitors.person(q.x,.295,q.z,yaw,(path.seed+(side+1)+3)>>>0,t*6,talk?.06:1,false)
    if(talk&&!spoken&&dist(q,x,z)<31**2&&side===(t<7?-1:1)){
     const bubble=speech(t<7?0:1,t<7?'안녕하세요!':'반가워요!')
     if(bubble){bubble.position.set(q.x,2.52,q.z);bubble.visible=true;spoken=true}
    }
   }
  }
  visitors.finish()
  const reply=social.reply
  if(reply&&performance.now()<reply.until){
   const who=social.people.find(p=>p.seed===reply.seed)
   if(who){
    const bubble=speech(2,'안녕하세요!')
    if(bubble){bubble.position.set(who.x,2.45,who.z);bubble.visible=true}
   }
  }
 }
}

// A narrow continuous loop keeps both lanes on the clear side of the curb.
const pace=age=>age===0?.72:age===1?.9:age===8?.78:1
export function commutePose(p,clock){
 const {sign,mode,end,dir}=p.trip
 const speed=(1.16+p.seed%6*.065)*pace(p.age)
 const length=p.length/2+end
 const pause=mode==='bus'?5:mode==='rail'?1:.6
 const t=(clock+(p.seed%431)*.29)%(length/speed+pause+2)
 if(t>=length/speed+pause)return
 const distance=Math.min(length,Math.max(0,t-(dir<0?pause:0))*speed)
 const u=dir>0?-p.length/2+distance:-end+distance
 return {...p.at(p.center+u*sign,0),yaw:Math.atan2(sign*p.a,sign*p.b),
  phase:distance*5.23,effort:distance>0&&distance<length?1:0}
}
export function walkPose(p,clock){
 const speed=(1.06+p.seed%7*.071)*pace(p.age),r=Math.min(.205,p.depth*.125)
 const L=p.length-2*r,half=L+Math.PI*r
 const distance=(clock+(p.seed%431)*.29)*speed
 function sample(d){
  const u=d%(half*2),sign=u<half?1:-1,v=u%half
  const theta=Math.max(0,v-L)/r
  const t=sign*(Math.min(v,L)-L/2+r*Math.sin(theta))
  return p.at(p.center+t,sign*r*Math.cos(theta))
 }
 const q=sample(distance),ahead=sample(distance+.035)
 return {...q,yaw:Math.atan2(ahead.x-q.x,ahead.z-q.z),phase:distance*5.23}
}

// Move along the storefront, turn toward the door, stay inside and return.
export function visitPose(p,clock){
 const t=(clock+p.seed%20)%20
 if(t>3&&t<15||t>18)return null
 const u=t<=3?t:18-t,along=Math.min(0,u-1.8),out=1.48-Math.max(0,u-1.8)*1.19
 const a=Math.min(1,Math.max(0,(u-1.55)*2))
 return {x:p.x+p.dx*along+p.nx*out,z:p.z+p.dz*along+p.nz*out,
 yaw:Math.atan2(p.dx*(1-a)-p.nx*a,p.dz*(1-a)-p.nz*a)+(t>3?Math.PI:0),phase:t*5.6}
}
