import * as T from './game/three.module.js'

// One reusable, on-demand diorama. All distances are illustrative.
export function stage(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.1,80)
 scene.background=new T.Color(0x183847)
 scene.add(new T.HemisphereLight(0xffffff,0xc5d6f0,2))
 const sun=new T.DirectionalLight(0xfff5ce,2.1)
 sun.position.set(4,8,5);scene.add(sun)
 const group=(parent,x,y,z)=>{
  const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
 }
 const model=group(scene,0,0,0)
 const white=0xf8faf3,yellow=0xffc321,navy=0x162c48,metal=0xa5b2b9
 function mesh(parent,geo,color,x,y,z){
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color}))
  m.position.set(x,y,z);parent.add(m);return m
 }
 const box=(x,y,z,w,h,d,color,parent=model)=>mesh(parent,new T.BoxGeometry(w,h,d),color,x,y,z)
 function decal(label,x,y,z,w,h,color='#fff'){
  const c=document.createElement('canvas');c.width=768;c.height=384
  const p=c.getContext('2d');p.fillStyle=p.strokeStyle=color
  if(label==='wheel'){
   p.scale(2,1);p.lineWidth=26;p.lineCap='round'
   p.beginPath();p.arc(151,230,91,.25,4.55);p.stroke()
   p.beginPath();p.arc(130,45,31,0,7);p.fill()
   p.beginPath();p.moveTo(135,105);p.lineTo(154,206);p.lineTo(252,206);p.lineTo(293,292);p.lineTo(328,280);p.moveTo(147,149);p.lineTo(226,149);p.stroke()
  }else{
   p.font='bold 245px sans-serif';p.textAlign='center';p.textBaseline='middle';p.fillText(label,384,202,735)
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  const plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}))
  plane.position.set(x,y,z);plane.rotation.x=-Math.PI/2;model.add(plane)
 }
 let angle=.48,elevation=.76,zoom=1,walk=()=>{}
 function draw(){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  renderer.setSize(w,h,false)
  camera.aspect=w/h;camera.updateProjectionMatrix()
  const d=12.6*Math.max(1,1.2/camera.aspect)/zoom,r=d*Math.cos(elevation)
  camera.position.set(Math.sin(angle)*r,d*Math.sin(elevation)+.45,Math.cos(angle)*r)
  camera.lookAt(0,.45,0);renderer.render(scene,camera)
 }
 function load(id){
  model.traverse(m=>{m.geometry?.dispose();m.material?.map?.dispose();m.material?.dispose()})
  model.clear();walk=()=>{};angle=id===4?2.68:.48;elevation=.76;zoom=1
  box(0,-.17,0,8,.34,7,0x384450)
  for(const side of [-1,1]){
   box(0,.08,side*2.93,8,.16,1.14,0x9ba9ac)
   for(let i=-4;i<4;i++)box(i+.5,.13,side*2.34,.97,.26,.16,0xd4d9d3)
  }
  if(id<3){
   const color=[0x1662af,0x008667,0x762f34][id]
   box(0,.01,0,4,.02,4.44,color)
   for(const s of [-1,1]){
    box(1.97*s,.03,0,.095,.02,4.44,id===2?yellow:white)
    box(0,.03,2.16*s,4,.02,.09,id===2?yellow:white)
    if(id!==2)box(s*.93,.09,-1.72,.74,.16,.19,navy)
   }
   if(id===0){
    decal('wheel',0,.04,0,2,2);decal('장애인 전용',0,.04,1.57,2.9,.56)
    for(let i=0;i<9;i++)box(2.47,.03,-1.85+.46*i,.87,.02,.08,white).rotation.y=.4
   }else if(id===1){
    decal('ϟ',0,.04,-.22,1.2,2);decal('전기차 충전',0,.04,1.46,3,.68)
    box(0,1.23,-2.92,.88,2.2,.59,white);box(0,1.75,-2.6,.69,.51,.07,navy)
    box(0,1.76,-2.55,.5,.24,.04,0x49eabd)
    const cable=[[.3,1,-2.6],[.87,.43,-2.52],[1.03,1.32,-2.59],[.42,1.6,-2.7]]
    mesh(model,new T.TubeGeometry(new T.CatmullRomCurve3(cable.map(a=>new T.Vector3(...a))),24,.049,8),navy,0,0,0)
   }else{
    for(const s of [-1,1])for(let i=-3;i<=3;i++)box(i*.48,.04,s*1.45,.098,.02,1.28,yellow).rotation.y=.44
    decal('소방차 전용',0,.05,0,3.7,1,'#ffde4e')
   }
  }else if(id===3){
   box(0,.012,0,8,.024,4.46,0x984435)
   for(let i=0;i<8;i++)box(1.6,.04,-1.91+i*.55,2.2,.04,.36,yellow)
   decal('어린이',-1.75,.05,-.68,2.7,.91);decal('보호구역',-1.75,.05,.67,3.1,.9)
   for(let i=-4;i<=0;i++)box(i+.2,.66,-2.61,.09,1,.09,navy)
   for(const y of [.49,1.1])box(-1.8,y,-2.61,4.1,.11,.12,yellow)
   box(.77,1.33,-2.73,.11,2.36,.11,metal);box(.77,2.3,-2.73,1.23,.91,.12,yellow)
   const sign=model.children.length;decal('통학로',.77,2.3,-2.654,1.14,.55,'#162c48');model.children[sign].rotation.x=0
  }else{
   for(const z of [-2.08,-1.85])box(0,.015,z,8,.03,.105,yellow)
   for(const x of [-3,0,3])box(x,.015,.8,1.7,.03,.1,white)
   const red=0xdd4039
   box(0,.04,-1,4.4,.07,1.94,0x222b35)
   box(0,.64,-1,4.18,.73,1.68,red);box(.12,1.21,-1,2.4,.63,1.48,0x203a54)
   box(.12,1.56,-1,2.45,.1,1.55,red)
   for(const s of [-1,1]){
    box(.18,1.24,-1+s*.75,.12,.62,.055,navy)
    for(const x of [-1.34,1.34]){
     for(const [r,c] of [[.38,0x111821],[.21,metal]])mesh(model,new T.CylinderGeometry(r,r,r>.3?.25:.285,20),c,x,.405,-1+s*.78).rotation.x=1.57
    }
    box(-2.1,.77,-1+s*.54,.05,.2,.45,white)
   }
   const person=group(model,0,.16,-2.84)
   box(0,.99,0,.48,.53,.32,0xc2e444,person)
   for(const y of [.88,1.06])box(0,y,0,.49,.063,.33,white,person)
   mesh(person,new T.SphereGeometry(.206),0xf6ba88,0,1.49,0)
   box(0,1.68,.045,.45,.14,.51,navy,person)
   const legs=[],arms=[]
   for(const s of [-1,1]){
    const leg=group(person,s*.129,.76,0),arm=group(person,s*.31,1.2,0)
    legs.push(leg);arms.push(arm)
    box(0,-.32,0,.196,.66,.22,navy,leg);box(0,-.68,.05,.2,.14,.35,0x101725,leg)
    box(0,-.24,0,.14,.49,.19,navy,arm);box(0,-.53,0,.14,.13,.15,0xf6ba88,arm)
    if(s===1)box(0,-.61,0,.23,.29,.06,0x282f36,arm)
   }
   walk=t=>{
    person.position.x=-3.5+3*Math.min(1,t/4)
    person.rotation.y=1.57*Math.max(0,Math.min(1,4-t))
    const a=t<4?.52*Math.sin(t*Math.PI*2):0
    legs[0].rotation.x=arms[1].rotation.x=a;legs[1].rotation.x=arms[0].rotation.x=-a
    if(t>=4&&t<8)arms[1].rotation.x=-1.5
   }
  }
  walk(0);draw()
 }
 let x
 canvas.onpointerdown=e=>{x=e.clientX;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){angle+=(x-e.clientX)*.012;x=e.clientX;draw()}}
 new ResizeObserver(draw).observe(canvas)
 return {load,draw,tick:t=>{walk(t);draw()},top:()=>{elevation=elevation>1?.76:1.565;draw()},scale:k=>{zoom=Math.max(.65,Math.min(2,zoom*k));draw()}}
}
