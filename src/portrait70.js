import {style} from './styles72.js'
// The face is painted in spherical coordinates, with a shaped jaw and a sculpted nose.
import * as T from './game/three.module.js'
const V=T.Vector3
function paint(girl,look,lite){
 const f=look.face,scale=lite?.1875:.75
 const canvas=document.createElement('canvas')
 canvas.width=2048*scale;canvas.height=1024*scale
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
  c.setTransform(scale,0,0,scale,1024*scale,0)
  c.fillStyle=wash(295,552,...(girl?['#e5a484','#ffdbbb','#ffd9b8','#eead91']:['#d78a68','#ffce9e','#ffcd9e','#e59770']))
  if(f)c.fillStyle=wash(310,562,'#cf8568',look.skin,look.skin,look.skin,'#b87157')
  c.fillRect(-1024,0,2048,1024)
  glow(0,467,236,162,'#fff3da69')
  for(const s of [-1,1]){
   c.save();c.scale(s,1)
   glow(205,634,152,89,girl?'#ec596f83':'#dd5b4556')
   glow(129,542,127,113,'#a64b353b')
   if([0,3,5,9].includes(f)&&(!girl||f>0))for(const [x,y] of [[176,639],[205,628],[218,646]])oval(x,y,3,3,'#b5593d80')
   c.save();c.translate(136+[0,-6,1,6,-4,2,-9,0,5,-3][f],554+[0,6,0,-12,-4,9,6,0,-9,2][f])
   c.rotate((girl?-.095:.055)+[0,.088,0,-.14,.09,-.087,-.111,0,.042,-.095][f])
   c.scale(1+(f%3-1)*.045,1+((f*3)%5-2)*.038)
   if(look.band>=3)c.scale(.92,look.band>=6?.74:.86)
   if(look.band>=6){
    fill('M-48 66 Q2 92 59 54 Q10 103 -48 66Z','#9b523f95')
    fill('M62 25 L107 33 L68 31Z M61 36 L98 56 L60 42Z','#93473796')
    if(look.band===8)fill('M-77 136 Q-40 158 -48 212 Q-49 161 -82 140Z','#99503d99')
   }
   if(smile)c.translate(0,-4)
   const brow=girl?'M-63 -90 Q-1 -130 74 -91 Q14 -112 -59 -81 Z':'M-66 -81 Q-63 -94 -54 -96 Q12 -119 75 -83 Q12 -98 -60 -76 Z'
   fill(brow,look.band===8?'#796b67':girl?'#693733':'#432534')
   if(blink===2){
    fill('M-65 10 Q-2 -41 68 5 Q-3 -19 -65 15Z','#3c2231')
   }else{
    c.scale(1,blink===1?.48:1)
    if(!girl)c.scale(.99,.84)
    const eye='M-67 12 C-71 -82 53 -95 71 -4 C65 71 -53 76 -67 12Z'
    fill(eye,wash(-54,100,'#c9bac6','#fffaf5','#fffefa'))
    c.save();c.clip(new Path2D(eye))
    oval(-5,-4,51,63,'#2b1b2a')
    oval(-5,-2,46,58,wash(-34,89,'#231a31',look.iris,['#68d3c9','#ffbe66','#f9bd74','#93e5b1','#bdacf1','#f39e86','#89d8ff','#ffcf74','#fdb88c','#93dee5'][(look.i+f*2)%10]))
    for(let j=0;j<16;j++){
     const a=j*Math.PI/15
     oval(-5+39*Math.cos(a),-4+51*Math.sin(a),1.6,3,'#fff7d66b')
    }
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
  if(look.moustache)for(const sign of [-1,1]){
   c.save();c.scale(sign,1);fill('M-2 668 Q18 640 82 685 Q38 689 -2 672Z',look.hair);c.restore()
  }
  glow(0,713,84,41,'#e86a5e5c')
  c.save();c.translate(0,696+(f%4)*3);c.scale((smile?1.16:1)*(.88+f%4*.075),smile?1.44:1)
  if(smile||(girl?[3,5,8]:[0,1,4,6,9]).includes(f)){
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

export function portrait(girl,look=style(+girl),lite=false){
 const root=new T.Group(),body=new T.Group(),head=new T.Group()
 root.add(body);body.add(head);head.position.y=1.292;head.scale.set(.318*(1+(look.face%3-1)*.038),.318*(1+((look.face*3)%5-2)*.016),.318)
 if(look.band!=null){
  const scale=[1.16,1.08,.98,.89,.86,.87,.88,.89,.91][look.band]
  head.scale.multiplyScalar(scale)
  head.position.y+=.31*(scale-1)
  if(look.band>=6)head.position.z=.031
 }
 const materials=new Map(),sphere=new T.SphereGeometry(1,lite?10:24,lite?8:16)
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
  return mesh(p,new T.TubeGeometry(path,lite?6:16,r,lite?5:8),c)
 }
 const face=paint(girl,look,lite)
 face.draw(0,false)
 const geo=new T.SphereGeometry(1,lite?32:96,lite?22:64)
 geo.rotateY(-Math.PI*0.5)
 const pos=geo.attributes.position
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
  const jaw=1-(.033*(look.face%4)+(girl?.104:.069))*Math.max(0,-y)+.045*Math.exp(-(((y+.39)/.22)**2))
  const nose=.092*Math.exp(-((x/.095)**2+((y+.321)/.1)**2))
  pos.setXYZ(i,x*jaw,y*(girl?1:1.035),z*.946+(z>0?nose+.059*Math.max(0,-y):0))
 }
 geo.computeVertexNormals()
 mesh(head,geo,new T.MeshStandardMaterial({map:face.tex,roughness:.81,emissive:0xffffff,emissiveMap:face.tex,emissiveIntensity:.29,toneMapped:false}))
 const {skin,hair,coat}=look
 const light='#'+new T.Color(hair).lerp(new T.Color('#efbc98'),.061).getHexString()
 const gold='#ffc052',milk='#fff4de',ink='#21304a'
 for(const s of [-1,1]){
  if(girl)continue
  ball(head,skin,s*.944,-.234,.007,.178,.21,.133)
  ball(head,'#e98d74',s*1.005,-.225,.124,.089,.12,.023)

 }
 // Sweep tapered locks from the crown, perpendicular to their local tangent.
 function lock(c,w,d,...points){
  const path=new T.CatmullRomCurve3(points.map(a=>new V(...a)))
  const vertices=[],idx=[]
  const steps=lite?10:26
  for(let j=0;j<=steps;j++){
   const t=j/steps,v=path.getPoint(t),tangent=path.getTangent(t)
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
 const firstHair=head.children.length
 const cut=look.h%10,variant=Math.floor(look.h/10)
 const cap=(x,y,z,a,b,d,r=0,c=hair)=>ball(head,c,x,y,z,a,b,d,r)
 const sweep=(s,w=.21)=>lock(hair,w,.175,[-s*.1,1.074,.5],[s*.295,.774,.92],[s*.696,.535,.829],[s*.965,.04,.378])
 const fringe=(n,base,curly=false)=>{
  for(let i=0;i<n;i++){
   const v=(i-(n-1)*.5)*1.62/(n-1),z=Math.sqrt(1-v*v)
   if(curly)cap(v,.595-.142*v*v,.91*z,.228,.26+.034*Math.cos(i*4),.207,i*.47,i%3?hair:light)
   else lock(i%4===3?light:hair,1.08/n,.112,[v*.4,1.138,.46],[v*.91,.75,.907*z],[v,.47-.116*v*v,z*.958],[v+.036,base-.086*v*v+.055*Math.cos(i*2.4),z*.958])
  }
 }
 const ribbon=(x,y,z,c)=>{
  for(const s of [-1,1])ball(head,c,x+s*.112,y,z,.147,.1,.079,.37*s)
  ball(head,gold,x,y,z+.066,.069,.069,.062)
 }
 const sideLocks=(end,w=.175)=>{
  for(const s of [-1,1])lock(hair,w,.188,[.4*s,1.04,.39],[.841*s,.632,.578],[.967*s,.072,.358],[.99*s,end*.78,.242],[.87*s,end,.255])
 }
 const twist=(x,y,z,r)=>{
  cap(x,y,z,r,r*.97,r)
  for(let i=0;i<4;i++)cap(x+r*.39*Math.cos(i*1.57),y+r*.38*Math.sin(i*1.57),z+r*.46,r*.55,r*.51,r*.49,i,i===0?light:hair)
 }
 if(cut){
  sideLocks(girl&&[2,4,5].includes(cut)?-.94:-.27)
  if(girl){
   if([2,4,5,6].includes(cut)){
    const h=cut===4?.79:1.12
    cap(0,-.36,-.618,1.067,h,.527)
    for(const s of [-1,1]){
     cap(.893*s,-.32,-.19,.255,h,.538,-s*.077)
     if(cut===5)for(let j=0;j<4;j++)cap(s*(1.01+.093*Math.sin(j*3)),.11-j*.34,.093,.219,.408,.326,s*.5*(j%2?1:-1))
    }
   }
   if(cut===1||cut===8)for(const s of [-1,1]){
    if(cut===1)twist(s*.928,.996,-.166,.411)
    else {
     cap(s*1.122,-.446,-.327,.341,.809,.414,s*.238)
     ribbon(s*1.075,.236,.005,'#f78272')
    }
   }
   if(cut===3){
    cap(.841,.348,-.83,.562,.9,.55,.34)
    cap(0,1.13,-.73,.539,.411,.512)
    cap(.25,.367,-1.096,.53,.964,.412,.35)
    ribbon(0,1.278,-.233,'#db545c')
   }
   if(cut===6){
    for(let j=0;j<6;j++)cap(-.947-j*.016+.068*(j%2),-.235-j*.198,.46,.17-j*.009,.236,.148,j%2?-.55:.55,j%2?light:hair)
    ribbon(-1.025,-1.196,.55,'#5ebda4')
   }
   if(cut===7){twist(-.34,1.22,-.35,.459);ribbon(.02,1.174,.42,'#7fa6d3')}
   if(cut===9){
    sweep(-1,.31);sweep(1,.22)
    lock(light,.178,.122,[.44,1.17,.32],[.097,.775,.979],[-.32,.553,.934],[-.736,.115,.727])
   }else if([1,4,8].includes(cut))fringe(cut===4?9:6,cut===4?.264:.34)
   else{
    sweep(-1,cut===5?.32:.218);sweep(1,.237)
    if(cut===3||cut===6)lock(light,.136,.084,[-.255,1.043,.646],[-.037,.722,.935],[.327,.438,.949],[.552,.295,.841])
   }
  }else{
   if(cut===1){
    fringe(8,.38,true)
    for(let i=-3;i<=3;i++)cap(.264*i,1.089-.031*i*i,.226,.323,.3,.542,i*.23)
   }
   if(cut===5){
    for(let j=-2;j<=2;j++)lock(j===0?light:hair,.222,.154,[-.44,.974+j*.04,.51],[-.02+j*.16,.969,.908],[.315+j*.23,.662,.925-j*j*.052],[.1+j*.34,.311+.077*Math.sin(j),.96-j*j*.068])
   }
   if(cut===2||cut===7){sweep(-1,cut===2?.254:.17);sweep(1,cut===2?.254:.352)}
   if(cut===3||cut===7){
    for(let i=0;i<4;i++)lock(i===1?light:hair,.193,.174,[-.71,.67+i*.047,.621],[-.321,1.175-i*.105,.657+i*.1],[.281,1.278-i*.135,.55+i*.112],[.921,1.03-i*.128,.39])
   }
   if(cut===4)fringe(6,.277)
   if(cut===8){cap(0,.605,.012,1.118,.715,1.021);fringe(8,.237)}
   if(cut===6||cut===9){
    for(let i=-3;i<=3;i++){
     const a=.26*i
     lock(i%3?hair:light,.204,.168,[a,.47,.75-a*a*.43],[a,.795,.874-a*a*.54],[a+.13,.98,.669-a*a*.49],[a+(cut===6?.08:.3),(cut===6?1.21:1.53)-a*a*.51,.197])
    }
   }
  }
 }
 else if(girl){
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
 if(variant===1){
  const comb=head.children.slice(firstHair)
  for(const part of comb){part.position.x*=-1;part.scale.x*=-1;part.rotation.z*=-1}
  if(girl)ribbon(-.791,.717,.81,'#fa8796')
  else lock(light,.142,.095,[.53,1.046,.624],[.201,.889,.941],[-.061,.57,1.052],[-.173,.274,.926])
 }
 if(variant===2){
  fringe(7,.37,true)
  if(girl)twist(-.56,1.15,-.16,.317)
  else for(const s of [-1,1])cap(s*.974,.293,.368,.209,.213,.222)
 }
 if(look.glasses??[2,7].includes(look.face)){
  const frame=look.face===2?'#452f3e':'#995931'
  for(const s of [-1,1]){
   const rim=mesh(head,new T.TorusGeometry(.255,.019,8,48),frame,s*.399,-.145,.94)
   rim.rotation.y=s*.253
   tube(head,frame,.016,[s*.645,-.133,.878],[s*.925,-.09,.533],[s*.983,-.117,.081])
  }
  tube(head,frame,.018,[-.15,-.135,1.003],[0,-.097,1.013],[.15,-.135,1.003])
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
 const design=look.o%10,tailor=Math.floor(look.o/10)
 const band=(y,c,w=.205)=>{
  const pts=[]
  for(let n=-5;n<=5;n++){
   const v=n*.266
   pts.push([w*Math.sin(v),y,.012+.164*Math.cos(v)])
  }
  tube(body,c,.015,...pts)
 }
 const seam=(x,c)=>tube(body,c,.009,[x,.923,.118],[x,.812,.157],[x,.696,.177],[x,.603,.15])
 const pin=(x,y,c,r=.016)=>ball(body,c,x,y,.177,r,r,.012)
 if(design===0){
  tube(body,ink,.005,[-.099,.744,.148],[-.063,.695,.167],[.063,.695,.167],[.099,.744,.148])
  pin(.102,.792,gold,.026)
 }else if(design===1){
  band(.84,milk);band(.727,milk);band(.671,ink)
  for(const s of [-1,1])ball(body,milk,.062*s,.917,.12,.057,.097,.031,-s*.66)
 }else if(design===2){
  for(const s of [-1,1]){
   tube(body,ink,.032,[s*.118,.96,.028],[s*.101,.85,.144],[s*.088,.799,.172])
   pin(s*.084,.812,gold,.022)
  }
  ball(body,ink,0,.719,.122,.17,.124,.068)
  tube(body,milk,.006,[-.067,.738,.182],[0,.693,.193],[.067,.738,.182])
 }else if(design===3||design===8){
  for(const s of [-1,1]){
   tube(body,milk,.03,[s*.152,.931,.073],[s*.083,.891,.143],[0,.828,.17])
   ball(body,design===3?'#dd4141':gold,.052*s,.865,.196,.064,.033,.034,s*.37)
  }
  if(design===3)ball(body,'#ca3439',0,.789,.185,.028,.082,.02)
  else for(let j=0;j<3;j++)pin(0,.782-j*.061,milk)
 }else if(design===4){
  seam(0,milk);band(.637,ink);band(.665,milk)
  pin(.096,.821,gold,.046);ball(body,milk,.096,.821,.192,.023,.023,.01)
 }else if(design===5){
  ball(body,gold,0,.927,.042,.209,.074,.17)
  ball(body,gold,-.085,.807,.171,.055,.137,.041,-.35)
  ball(body,milk,-.119,.716,.193,.054,.024,.023,-.35)
 }else if(design===6){
  ball(body,milk,0,.839,.133,.092,.12,.037)
  ball(body,ink,0,.817,.174,.027,.094,.015)
  for(const s of [-1,1])ball(body,ink,s*.091,.825,.153,.034,.135,.025,-s*.49)
  pin(0,.687,gold)
 }else if(design===7){
  seam(0,gold)
  for(const s of [-1,1])ball(body,ink,s*.099,.747,.156,.069,.058,.025)
 }else for(let j=0;j<5;j++)band(.659+j*.052,j===4?gold:milk)
 if(girl&&[1,2,3,6,8].includes(design)&&tailor!==2){
  const hem=mesh(body,new T.CylinderGeometry(.18,.247,.162,32),design===2?ink:coat,0,.545,0)
  hem.scale.z=.77
 }
 if(tailor===2){
  const skirt=mesh(body,new T.CylinderGeometry(.196,girl?.297:.221,.228,32),coat,0,.583,0)
  skirt.scale.z=.814
  ball(body,ink,0,.661,0,.235,.048,.197)
  ball(body,gold,0,.661,.198,.04,.033,.012)
 }
 if(look.badge){
  for(const s of [-1,1])tube(body,'#354660',.008,[s*.109,.951,.115],[s*.066,.858,.188],[0,.733,.209])
  ball(body,'#f9f3de',0,.712,.215,.047,.061,.008)
  ball(body,'#005e78',0,.726,.225,.032,.016,.006)
 }
 if(look.pack!==false){
 ball(body,ink,0,.788,-.164,.183,.202,.091)
 ball(body,girl?'#ffa05d':'#e1a03c',0,.779,-.22,.155,.173,.058)
 ball(body,ink,0,.737,-.26,.13,.066,.032)
 ball(body,gold,0,.823,-.28,.029,.029,.008)
 }
 for(const s of [-1,1]){
  const arm=new T.Group(),leg=new T.Group(),knee=new T.Group()
  arm.position.set(.196*s,.886,0);leg.position.set(.103*s,.561,0);knee.position.y=-.233
  body.add(arm,leg);leg.add(knee);joints.push({s,arm,leg,knee})
  if(look.pack!==false)tube(body,ink,.025,[s*.152,.66,.097],[s*.157,.857,.094],[s*.16,.96,-.058],[s*.132,.841,-.211])
  if(design===0)tube(body,milk,.008,[s*.056,.913,.119],[s*.045,.858,.15],[s*.059,.799,.158])
  if(design===0)ball(body,milk,s*.059,.8,.158,.013,.022,.013)
  if(tailor===1){
   ball(arm,skin,0,-.208,0,.062,.156,.065)
   ball(arm,coat,0,-.066,0,girl?.109:.091,.136,.101)
  }else ball(arm,design===4?milk:coat,0,-.129,0,.081,.203,.086)
  ball(arm,gold,0,-.243,0,.069,.036,.076)
  if(tailor!==1)ball(arm,milk,0,-.278,0,.072,.042,.079)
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
  const blink=Math.abs((time+(look.i%6)*.34)%4.9-2.6)
  face.draw(blink<.067?2:blink<.112?1:0,wave>.2)
  weight+=(Math.min(1,(m.pace??d/dt)/.9)-weight)*(1-Math.exp(-14*dt))
  const sit=m.sit||0,air=m.air||0
  phase=m.phase??(phase+Math.min(1.5,d*4.8))
  const stride=weight*(1-sit)*(1-air),swing=stride*Math.sin(phase)
  for(const {s,leg,knee,arm} of joints){
   leg.rotation.x=s*swing*.61-sit*1.39-air*.64
   knee.rotation.x=.43*stride*Math.max(0,-s*Math.cos(phase))+.93*sit+air*.57
   arm.rotation.set(-s*swing*.56-air*.28-sit*.55,0,s*(.167+air*.72))
   if(s===-1)arm.rotation.z-=wave*(2.02+.26*Math.sin(12*time))
  }
  body.position.y=.006*Math.sin(time*2.65)+.039*Math.abs(swing)-.23*sit
  head.rotation.set(.018*Math.sin(time*2)-.31*(m.slope||0)+wave*.053,-neck+.032*Math.sin(time*1.27),.03*Math.sin(time*1.51)+wave*.085)
  root.position.set(x,y,z);root.rotation.y=Math.PI-yaw
  return true
 }
 function dispose(){
  root.removeFromParent()
  const geos=new Set(),mats=new Set()
  root.traverse(o=>{if(o.isMesh){geos.add(o.geometry);mats.add(o.material)}})
  for(const g of geos)g.dispose()
  for(const m of mats)m.dispose()
  face.tex.dispose()
 }
 return {root,update,dispose,body,head,joints,face}
}
