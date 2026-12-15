// The face is painted in spherical coordinates, with a shaped jaw and a sculpted nose.
import * as T from './game/three.module.js'
const V=T.Vector3
function paint(girl){
 const canvas=document.createElement('canvas')
 canvas.width=1536;canvas.height=768
 const c=canvas.getContext('2d')
 const tex=new T.CanvasTexture(canvas)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const oval=(x,y,w,h,col)=>{
  c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,2*Math.PI);c.fill()
 }
 const fill=(d,col)=>{c.fillStyle=col;c.fill(new Path2D(d))}
 const glow=(x,y,w,h,col)=>{
  c.save();c.translate(x,y);c.scale(w,h)
  const grad=c.createRadialGradient(0,0,0,0,0,1)
  grad.addColorStop(0,col);grad.addColorStop(1,col.slice(0,7)+'00')
  oval(0,0,1,1,grad);c.restore()
 }
 const wash=(y,h,...colors)=>{
  const grad=c.createLinearGradient(0,y,0,y+h)
  colors.forEach((color,i)=>grad.addColorStop(i/(colors.length-1),color))
  return grad
 }
 let last=''
 return {tex,draw(blink,smile){
  const k=blink+'-'+smile
  if(k===last)return
  last=k
  c.setTransform(.75,0,0,.75,768,0)
  c.fillStyle=wash(295,552,...(girl?['#e5a484','#ffdbbb','#ffd9b8','#eead91']:['#d78a68','#ffce9e','#ffcd9e','#e59770']))
  c.fillRect(-1024,0,2048,1024)
  glow(0,467,236,162,'#fff3daba')
  for(const s of [-1,1]){
   c.save();c.scale(s,1)
   glow(205,634,152,89,girl?'#ec596f83':'#dd5b4556')
   glow(129,542,127,113,'#a64b353b')
   if(!girl)for(const [x,y] of [[176,639],[205,628],[218,646]])oval(x,y,3,3,'#b5593d80')
   c.save();c.translate(136,554);c.rotate(girl?-.095:.065)
   const brow=girl?'M-63 -90 Q-1 -130 74 -91 Q14 -112 -59 -81 Z':'M-66 -81 Q-63 -94 -54 -96 Q12 -119 75 -83 Q12 -98 -60 -76 Z'
   fill(brow,girl?'#693733':'#432534')
   if(blink===2){
    fill('M-65 10 Q-2 -41 68 5 Q-3 -19 -65 15Z','#3c2231')
   }else{
    c.scale(1,blink===1?.48:1)
    if(!girl)c.scale(.99,.84)
    const eye='M-67 12 C-71 -82 53 -95 71 -4 C65 71 -53 76 -67 12Z'
    fill(eye,wash(-54,100,'#c9bac6','#fffaf5','#fffefa'))
    c.save();c.clip(new Path2D(eye))
    oval(-5,-4,51,63,'#2b1b2a')
    oval(-5,-2,46,58,wash(-34,89,...(girl?['#331b2a','#84412a','#fab457']:['#131d33','#234556','#5cd0c4'])))
    oval(-5,-16,32,46,'#22192a')
    oval(-5,39,15,5,girl?'#ffdd88':'#adffe7')
    oval(-s*19-4,-27,15,14,'#ffffff')
    oval(20*s-5,-8,6,6,'#ffffffec')
    oval(29*s-6,21,4,4,'#fffbee')
    c.restore()
    fill('M-68 9 C-74 -70 30 -96 64 -38 Q71 -27 75 -30 Q74 -22 70 -20 L72 8 C58 -67 -45 -75 -68 9Z','#321c29')
    if(girl)fill('M44 -48 Q66 -37 78 -57 Q77 -38 62 -33 Z M58 -30 Q83 -15 90 -27 Q85 -8 68 -9 Z','#371e2a')
    fill('M23 51 Q51 44 66 21 Q56 48 23 51Z','#9b5347')
   }
   c.restore();c.restore()
  }
  glow(0,623,46,33,'#d65c507e');oval(-4,615,9,4,'#ffe6cf')
  glow(0,713,84,41,'#e86a5e5c')
  c.save();c.translate(0,696);c.scale(smile?1.16:1,smile?1.3:1)
  if(smile||!girl){
   const lip='M-58 -11 Q-7 8 58 -12 Q13 57 -25 29 Q-44 19 -58 -11Z'
   fill(lip,'#862f38');c.clip(new Path2D(lip))
   oval(0,36,41,21,'#f57472')
   fill('M-53 -12 Q0 8 53 -12 L46 1 Q0 18 -48 0Z','#fff7e5')
  }else{
   fill('M-60 -11 Q0 22 60 -11 Q0 39 -60 -11Z','#953c40')
   oval(0,21,16,3,'#fff4e5b0')
  }
  c.restore();tex.needsUpdate=true
 }}
}

export function portrait(girl){
 const root=new T.Group(),body=new T.Group(),head=new T.Group()
 root.add(body);body.add(head);head.position.y=1.292;head.scale.setScalar(.318)
 const materials=new Map(),sphere=new T.SphereGeometry(1,24,16)
 function mat(color){
  if(typeof color!=='string')return color
  if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.63,emissive:color,emissiveIntensity:.16,toneMapped:false}))
  return materials.get(color)
 }
 function mesh(p,geo,c,x=0,y=0,z=0){
  const m=new T.Mesh(geo,mat(c));p.add(m);m.position.set(x,y,z);return m
 }
 function ball(p,c,x,y,z,a,b,d,r=0){
  const m=mesh(p,sphere,c,x,y,z);m.scale.set(a,b,d);m.rotation.z=r;return m
 }
 function tube(p,c,r,...points){
  const path=new T.CatmullRomCurve3(points.map(a=>new V(...a)))
  return mesh(p,new T.TubeGeometry(path,16,r,8),c)
 }
 const face=paint(girl)
 face.draw(0,false)
 const geo=new T.SphereGeometry(1,96,64)
 geo.rotateY(-Math.PI*0.5)
 const pos=geo.attributes.position
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
  const jaw=1-(girl?.135:.085)*Math.max(0,-y)+.045*Math.exp(-(((y+.39)/.22)**2))
  const nose=.092*Math.exp(-((x/.095)**2+((y+.321)/.1)**2))
  pos.setXYZ(i,x*jaw,y*(girl?1:1.035),z*.946+(z>0?nose+.059*Math.max(0,-y):0))
 }
 geo.computeVertexNormals()
 mesh(head,geo,new T.MeshStandardMaterial({map:face.tex,roughness:.81,emissive:0xffffff,emissiveMap:face.tex,emissiveIntensity:.29,toneMapped:false}))
 const skin=girl?'#ffcca9':'#fac092',hair=girl?'#582c32':'#202039',shade=girl?'#421e2b':'#17152b',light=girl?'#713739':'#302d49'
 const gold='#ffc052',milk='#fff4de',ink='#21304a',coat=girl?'#e24a52':'#057981'
 for(const s of [-1,1]){
  if(girl)continue
  ball(head,skin,s*.944,-.234,.007,.178,.21,.133)
  ball(head,'#e98d74',s*1.005,-.225,.124,.089,.12,.023)

 }
 // Sweep tapered locks from the crown, perpendicular to their local tangent.
 function lock(c,w,d,...points){
  const path=new T.CatmullRomCurve3(points.map(a=>new V(...a)))
  const vertices=[],idx=[]
  for(let j=0;j<=26;j++){
   const t=j/26,v=path.getPoint(t),tangent=path.getTangent(t)
   const side=new V(-tangent.y,tangent.x,0).normalize(),front=new V().crossVectors(tangent,side).normalize()
   const rad=.003+Math.pow(Math.sin(t*Math.PI),.6)*(1.19-.48*t)
   for(let i=0;i<14;i++){
    const a=i*Math.PI/7,n=j*14+i,next=j*14+(i+1)%14
    const q=v.clone().addScaledVector(side,Math.cos(a)*w*rad).addScaledVector(front,Math.sin(a)*d*rad)
    vertices.push(q.x,q.y,q.z)
    if(j)idx.push(n-14,next-14,n,next-14,next,n)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(idx);g.computeVertexNormals()
  mesh(head,g,c)
 }
 ball(head,hair,0,.145,-.275,1.095,1.107,.968)
 ball(head,hair,0,.685,-.132,1.053,.64,1.001)
 if(girl){
  ball(head,hair,0,-.4,-.532,1.048,1.05,.656)
  for(const s of [-1,1]){
   ball(head,hair,.855*s,-.271,-.243,.352,1.014,.652,-.055*s)
   lock(hair,.192,.204,[.25*s,1.17,.2],[.835*s,.72,.46],[.969*s,-.034,.41],[.925*s,-.807,.39],[.77*s,-1.037,.42])
   lock(light,.036,.046,[.72*s,.825,.655],[.907*s,.317,.615],[.945*s,-.153,.574],[.878*s,-.768,.562])
  }
  lock(hair,.346,.157,[.26,1.097,.41],[-.059,.788,.865],[-.619,.515,.81],[-.94,.146,.45])
  lock(light,.05,.032,[.133,1.135,.55],[-.126,.838,1.05],[-.51,.658,.994],[-.8,.38,.73])
  lock(hair,.275,.154,[.18,1.12,.472],[.452,.797,.864],[.818,.434,.686],[.945,.014,.443])
  lock(hair,.094,.071,[.245,.82,.841],[.122,.595,.949],[-.15,.424,.91],[-.294,.304,.896])
  for(let j=0;j<5;j++){
   const a=j*Math.PI*.4
   ball(head,milk,.822+.093*Math.sin(a),.55+.105*Math.cos(a),.838-.057*Math.sin(a),.071,.104,.066,-a)
  }
  ball(head,gold,.826,.551,.924,.081,.081,.063)
  ball(head,'#ffe997',.809,.58,.981,.028,.024,.011)
  lock(hair,.17,.143,[-.12,1.185,.364],[-.733,.908,.546],[-1.046,.463,.247],[-1.083,-.225,.12],[-1.145,-.845,.021])
 }else{
  lock(hair,.285,.196,[-.52,1.121,.204],[-.157,1.037,.72],[.415,.79,.861],[.88,.559,.642],[1.132,.62,.372])
  lock(light,.188,.109,[-.37,1.23,.154],[.176,1.12,.727],[.672,.872,.782],[1.034,.831,.423])
  lock(hair,.247,.158,[-.391,1.011,.534],[-.124,.711,.991],[.338,.518,.925],[.71,.381,.739])
  lock(hair,.14,.103,[-.425,.925,.65],[-.264,.635,.952],[-.134,.436,1.007],[-.181,.262,.954])
  lock(hair,.256,.153,[-.278,1.012,.443],[-.627,.764,.818],[-.87,.442,.576],[-1.12,.365,.213])
  lock(light,.079,.078,[-.323,1.217,.358],[-.664,1.003,.651],[-.893,.762,.66],[-1.041,.675,.53])
  for(const s of [-1,1])lock(hair,.139,.138,[s*.687,.82,.49],[s*.941,.464,.43],[s*.965,.109,.335],[s*.901,-.218,.341])
  lock(hair,.114,.114,[-.51,1.053,.161],[-.32,1.313,.133],[-.054,1.412,.132],[.084,1.36,.114])
 }
 const joints=[]
 ball(body,skin,0,.977,0,.077,.133,.078)
 ball(body,coat,0,.787,0,.211,.245,.149)
 ball(body,ink,0,.58,0,.181,.106,.124)
 ball(body,coat,0,.655,0,.213,.103,.153)
 ball(body,milk,0,.647,.009,.209,.073,.157)
 ball(body,coat,0,.707,.004,.221,.12,.159)
 ball(body,coat,0,.918,-.104,.238,.119,.148)
 ball(body,milk,0,.948,.016,.155,.051,.128)
 ball(body,gold,0,.906,.136,.036,.034,.016)
 tube(body,ink,.005,[-.099,.744,.148],[-.063,.695,.167],[.063,.695,.167],[.099,.744,.148])
 ball(body,milk,.107,.79,.145,.026,.026,.01)
 ball(body,gold,.107,.79,.156,.017,.017,.008)
 ball(body,ink,0,.788,-.164,.183,.202,.091)
 ball(body,girl?'#ffa05d':'#e1a03c',0,.779,-.22,.155,.173,.058)
 ball(body,ink,0,.737,-.26,.13,.066,.032)
 ball(body,gold,0,.823,-.28,.029,.029,.008)
 for(const s of [-1,1]){
  const arm=new T.Group(),leg=new T.Group(),knee=new T.Group()
  arm.position.set(.196*s,.886,0);leg.position.set(.103*s,.561,0);knee.position.y=-.233
  body.add(arm,leg);leg.add(knee);joints.push({s,arm,leg,knee})
  tube(body,ink,.025,[s*.152,.66,.097],[s*.157,.857,.094],[s*.16,.96,-.058],[s*.132,.841,-.211])
  tube(body,milk,.008,[s*.056,.913,.119],[s*.045,.858,.15],[s*.059,.799,.158])
  ball(body,milk,s*.059,.8,.158,.013,.022,.013)
  ball(arm,coat,0,-.129,0,.081,.203,.086)
  ball(arm,gold,0,-.243,0,.069,.036,.076)
  ball(arm,milk,0,-.278,0,.072,.042,.079)
  ball(arm,skin,0,-.339,.012,.062,.078,.066)
  ball(arm,skin,-s*.04,-.325,.059,.032,.048,.031)
  ball(leg,ink,0,-.116,0,.093,.189,.112)
  ball(knee,ink,0,-.087,0,.08,.15,.091)
  ball(knee,milk,0,-.217,0,.079,.053,.085)
  ball(knee,coat,0,-.251,.029,.095,.071,.142)
  ball(knee,milk,0,-.284,.04,.098,.044,.153)
  for(let j=0;j<2;j++)tube(knee,milk,.009,[-.051,-.192-j*.012,.068+j*.033],[0,-.182-j*.012,.068+j*.033],[.051,-.192-j*.012,.068+j*.033])
 }
 let lastX,lastZ,phase=0,time=0,weight=0
 function update(scene,x,y,z,yaw,show,neck=0,m={},dt=1/60){
  root.visible=show
  if(!show){lastX=undefined;weight=0;return false}
  if(root.parent!==scene)scene.add(root)
  const d=lastX===undefined?0:Math.hypot(x-lastX,z-lastZ)
  lastX=x;lastZ=z;time+=dt
  const wave=Math.min(1,(m.wave||0)*5,Math.max(0,(1.9-(m.wave||0))*6))
  const blink=Math.abs(time%4.9-2.6)
  face.draw(blink<.067?2:blink<.112?1:0,wave>.2)
  weight+=(Math.min(1,(m.pace??d/dt)/.9)-weight)*(1-Math.exp(-14*dt))
  const sit=m.sit||0,air=m.air||0
  phase+=Math.min(1.5,d*4.8)
  const stride=weight*(1-sit)*(1-air),swing=stride*Math.sin(phase)
  for(const {s,leg,knee,arm} of joints){
   leg.rotation.x=s*swing*.61-sit*1.39-air*.64
   knee.rotation.x=.43*stride*Math.max(0,-s*Math.cos(phase))+.93*sit+air*.57
   arm.rotation.set(-s*swing*.56-air*.28-sit*.55,0,s*(.167+air*.72))
   if(s===-1)arm.rotation.z-=wave*(2.02+.26*Math.sin(12*time))
  }
  body.position.y=.006*Math.sin(time*2.65)+.039*Math.abs(swing)-.23*sit
  head.rotation.set(.018*Math.sin(time*2)-.31*(m.slope||0),-neck,.03*Math.sin(time*1.51)+wave*.085)
  root.position.set(x,y,z);root.rotation.y=Math.PI-yaw
  return true
 }
 return {root,update}
}
