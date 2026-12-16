import * as T from './src/game/three.module.js'
const clothes=[0x256da0,0xe99435,0x805eaa,0x418b6e,0xce6251,0x414e69,0xbc5d87]
const hair=[0x312623,0x604333,0x1f2532,0x85756b,0x42332d]
const skin=[0xffc18f,0xdaa37c,0xf4c49e,0xd19675]
export function visitorLayer(scene){
 const root=new T.Group()
 scene.add(root)
 const sphere=new T.SphereGeometry(1,14,10),cube=new T.BoxGeometry(1,1,1)
 function make(parent,geo,x,y,z,w,h,d,color){
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.82}))
  m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m
 }
 // Ticket dispenser and floor markers are part of the simulation view only.
 const block=(...args)=>make(root,cube,...args)
 block(-4.1,.63,3.55,.68,1.26,.6,0x16594d)
 block(-4.1,1.2,3.58,.77,.68,.65,0xffcc34)
 block(-4.1,1.28,3.93,.53,.29,.035,0x17483d)
 block(-4.1,1.03,3.94,.4,.06,.08,0x223833)
 block(-4.1,.94,4.03,.31,.025,.22,0xffffff)
 for(let j=0;j<3;j++)for(let i=0;i<3;i++)block((i-1)*2.85,.013,1.78+j*1.12,1,.024,.10,0xdb9033)
 function actor(){
  const group=new T.Group();root.add(group)
  const oval=(...args)=>make(group,sphere,...args)
  const body=oval(0,.8,0,.3,.36,.207,0xffffff)
  const head=oval(0,1.29,0,.3,.321,.294,0xfcc795)
  const cap=oval(0,1.38,.042,.317,.267,.297,0x473025)
  const bun=oval(.13,1.59,.19,.155,.15,.145,0x473025)
  const legs=[],arms=[],hands=[]
  for(const side of [-1,1]){
   const leg=new T.Group();group.add(leg);leg.position.set(side*.124,.56,0)
   make(leg,sphere,0,-.227,0,.10,.256,.111,0x344865)
   make(leg,sphere,0,-.46,-.053,.108,.084,.16,0x263442)
   legs.push(leg)
   const arm=new T.Group();group.add(arm);arm.position.set(side*.30,.985,0)
   const sleeve=make(arm,sphere,0,-.153,0,.087,.201,.10,0xffffff)
   const hand=make(arm,sphere,0,-.336,0,.078,.092,.089,0xffffff)
   hands.push(hand);arms.push({arm,sleeve})
   oval(side*.096,1.28,-.277,.025,.035,.022,0x302327)
  }
  const shadow=make(group,sphere,0,.015,0,.39,.015,.28,0x977e61)
  shadow.material.transparent=true;shadow.material.opacity=.28
  const tag=document.createElement('canvas');tag.width=192;tag.height=64
  const tex=new T.CanvasTexture(tag);tex.colorSpace=T.SRGBColorSpace
  const label=new T.Sprite(new T.SpriteMaterial({map:tex,depthTest:false,transparent:true}))
  label.position.set(0,1.94,0);label.scale.set(1.18,.397,1);label.renderOrder=4;group.add(label)
  let id='',targetX=0,targetZ=0,dir=0
  function assign(t,x,z,focus){
   const key=t.code+(focus?'*':'')
   if(!group.visible||!id){group.position.set(-3.46,0,3.95);group.visible=true}
   if(id!==key){
    id=key
    const seed=t.seed
    const c=clothes[seed%clothes.length]
    body.material.color.set(c);arms.forEach(a=>a.sleeve.material.color.set(c))
    for(const part of [head,...hands])part.material.color.set(skin[seed%skin.length])
    cap.material.color.set(hair[seed%hair.length]);bun.material.color.copy(cap.material.color)
    bun.visible=seed%3===0
    group.scale.setScalar(.86+seed%5*.034)
    const ctx=tag.getContext('2d')
    ctx.fillStyle=focus?'#ffda42':'#153c32';ctx.fillRect(0,0,192,64)
    ctx.fillStyle=focus?'#153c32':'white';ctx.font='bold 51px sans-serif';ctx.textAlign='center';ctx.fillText(t.code,96,50)
    tex.needsUpdate=true
   }
   targetX=x;targetZ=z;dir=0
  }
  function tick(dt,instant){
   const p=group.position,dx=targetX-p.x,dz=targetZ-p.z
   const distance=Math.hypot(dx,dz)
   const walking=distance>.016&&!instant
   if(walking){
    const step=Math.min(distance,dt*5.2)
    p.x+=step*dx/distance;p.z+=step*dz/distance
    dir+=step*7.4;group.rotation.y=Math.atan2(-dx,-dz)
   }else{p.x=targetX;p.z=targetZ;group.rotation.y=0}
   const swing=walking?Math.sin(dir)*.56:0
   for(let i=0;i<2;i++){
    legs[i].rotation.x=i?swing:-swing
    arms[i].arm.rotation.x=i?-swing:swing
   }
   return walking
  }
  group.visible=false
  return {group,assign,tick}
 }
 const pool=Array.from({length:9},actor)
 const visible=new Map()
 function update(groups,chosen){
  root.visible=!!groups
  if(!groups){visible.clear();for(const a of pool)a.group.visible=false;return}
  const targets=[]
  for(let i=0;i<3;i++){
   const working=groups.active.filter(t=>t.desk===i)
   const waiting=groups.wait.filter(t=>t.desk===i)
   const front=working.includes(chosen)?chosen:working[0]
   if(front)targets.push([front,(i-1)*2.85-.35,1.39,chosen===front])
   const seats=waiting.slice(0,2)
   if(waiting.includes(chosen)&&!seats.includes(chosen))seats[1]=chosen
   seats.forEach((t,k)=>targets.push([t,(i-1)*2.85+(k?.43:-.55),k?3.88:2.67,t===chosen]))
  }
  for(const [key,a] of visible)if(!targets.some(([t])=>key===t.code)){
   a.group.visible=false;visible.delete(key)
  }
  for(const [ticket,...args] of targets){
   const a=visible.get(ticket.code)||pool.find(a=>!a.group.visible)
   a.assign(ticket,...args);visible.set(ticket.code,a)
  }
 }
 return {update,tick(dt,instant){
  let moving=false
  for(const a of visible.values())moving=a.tick(dt,instant)||moving
  return moving
 }}
}