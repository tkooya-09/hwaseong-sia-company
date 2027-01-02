import * as T from './game/three.module.js'
import {cars} from './race-career.js?v=race98'

// Metres, nose facing +Z. The four glass stations control the shape of the
// C-pillar, roof and windscreen independently of the wheelbase and haunches.
//    l/2   w/2 belt roof tyre axle   glass stations       wing  spokes
const profiles=[
 [2.24,.968,.925,1.33,.350,1.34,-1.75,-.85,.38,1.37,0,5],   // GT
 [2.13,.965,.888,1.24,.346,1.28,-1.58,-.89,.42,1.42,1.12,7],
 [2.32,.985,.955,1.39,.361,1.40,-1.65,-.96,.21,1.12,1.04,5],
 [2.37,.998,.904,1.29,.358,1.46,-1.91,-.88,.31,1.40,0,10],
 [1.91,.884,.963,1.49,.321,1.26,-1.77,-1.47,.50,1.33,0,6],
 [2.22,.946,.914,1.32,.350,1.43,-1.89,-.84,.53,1.62,0,10],
 [2.24,.990,1.102,1.71,.395,1.39,-2.07,-1.68,.58,1.41,0,6],
 [2.35,.97,.945,1.38,.360,1.38,-1.52,-.95,.10,.96,0,5],
 [2.02,.954,.858,1.12,.341,1.26,-1.27,-.50,.47,1.18,1.01,8],
 [2.31,1.02,.866,1.18,.359,1.39,-1.81,-.62,.59,1.65,1.25,9]
]
const tau=2*Math.PI, mix=(a,b,t)=>a+(b-a)*t, sat=x=>Math.min(1,Math.max(0,x))
const rubber=0x171a20, carbon=0x212832, black=0x080d13, steel=0x63707e, alloy=0xc7ced6

// Adjacent patches keep their own normals at sharp creases. All panels
// sharing a finish are packed in one indexed draw, including small trim.
function batch(){
 const position=[],index=[],colors=[]
 const rgb=new T.Color()
 function grid(n,m,point,color=0xffffff,reverse=false){
  rgb.set(color)
  const start=position.length/3
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   position.push(...point(i/n,j/m,i,j))
   colors.push(rgb.r,rgb.g,rgb.b)
   if(i&&j){
    const a=start+(j-1)*(n+1)+i-1,b=a+1,c=a+n+1,d=c+1
    if(reverse)index.push(a,c,b,b,c,d)
    else index.push(a,b,c,b,d,c)
   }
  }
 }
 function box(color,x,y,z,w,h,d,angle=0,axis='x'){
  const rot=new T.Matrix4()['makeRotation'+axis.toUpperCase()](angle)
  const corners=Array.from({length:8},(_,i)=>{
   const p=new T.Vector3((i&1?.5:-.5)*w,(i&2?.5:-.5)*h,(i&4?.5:-.5)*d).applyMatrix4(rot)
   return [p.x+x,p.y+y,p.z+z]
  })
  for(const [a,b,c] of [[0,2,1],[4,1,2],[0,4,2],[1,2,4],[0,1,4],[2,4,1]])
   grid(1,1,(u,v)=>corners[a+u*b+v*c],color)
 }
 function geo(){
  const g=new T.BufferGeometry()
  g.setIndex(index)
  g.setAttribute('position',new T.Float32BufferAttribute(position,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.computeVertexNormals()
  return g
 }
 return {grid,box,geo}
}

function wheel(radius,count,width,lite,variant){
 const b=batch(),n=lite?16:40
 const ring=(profile,color)=>b.grid(n,profile.length-1,(u,v,i,j)=>{
  const [x,r]=profile[j]
  return [x*width,r*radius*Math.cos(u*tau),r*radius*Math.sin(u*tau)]
 },color)
 ring([[-1,.72],[-1,.9],[-.9,.974],[-.69,1],[.69,1],[.9,.974],[1,.9],[1,.72]],rubber)
 if(!lite){
  for(const x of [-.48,0,.48])ring([[x-.054,1.001],[x+.054,1.001]],black)
  ring([[.999,.83],[1.006,.816],[1.006,.80],[.999,.79]],0x303138)
 }
 ring([[-1,.72],[-1,0]],black)
 ring([[.99,.74],[1.026,.734],[1.026,.68],[.6,.67]],alloy)
 ring([[.60,.67],[.60,0]],black)
 ring([[.74,.574],[.74,.20]],steel)
 ring([[.74,.24],[.998,.232],[1.03,.19],[1.03,0]],carbon)
 ring([[1.038,.117],[1.038,0]],alloy)
 for(let i=0;i<count;i++){
  const a=tau*i/count, twin=!lite&&[0,2,3,7].includes(variant)
  for(const offset of twin?[-1,1]:[0]){
   b.grid(2,2,(u,v)=>{
    const r=radius*mix(.19,.704,v)
    const theta=a+v*(variant%3)*.077+(u-.5)*(twin?.115:.28)*(1.4-.55*v)+offset*(.054+.065*v)
    return [width*(.93+.096*v-(u-.5)**2*.16),r*Math.cos(theta),r*Math.sin(theta)]
   },variant===9||variant===1?steel:alloy,true)
  }
  if(!lite)b.box(alloy,1.036*width,radius*.172*Math.cos(a),radius*.172*Math.sin(a),.006,.012,.012,a)
 }
 return b.geo()
}

function coach(i,lite){
 const [l,w,b,h,r,ax,rear,c,a,front,wing]=profiles[i]
 const paint=batch(),glass=batch(),trim=batch(),tail=batch(),led=batch()
 const high=i===6,hatch=i===4||high,classic=i===7,open=i===8,supercar=i===9
 const curb=high?.234:.153,flare=high?.046:.025
 const shoulder=z=>b+.041*Math.exp(-(((Math.abs(z)-ax)/.43)**2))-
  (hatch?.178:classic?.126:.222)*Math.pow(sat(z/l),4)-.056*Math.pow(sat(-z/l),5)
 const width=z=>w*(.969+.033*Math.exp(-(((Math.abs(z)-ax)/.55)**2))-.054*Math.pow(Math.abs(z/l),9))
 const fender=z=>{
  const d=Math.abs(Math.abs(z)-ax),cut=r+flare
  if(d>=cut+.05)return curb
  return r+Math.sqrt(Math.max(0,cut*cut-d*d))-(r-curb)*sat((d-cut)/.05)
 }
 const arch=[[-1,curb],[-1,r],...Array.from({length:lite?7:15},(_,j)=>{
  const t=Math.PI*(j+1)/(lite?8:16)
  return [-Math.cos(t),r+(r+flare)*Math.sin(t)]
 }),[1,r],[1,curb]]
 const zs=[]
 for(const k of [-1,1]){
  for(const [t,y] of arch)zs.push(k*ax+t*(r+flare)+(y===curb?.05*t:0))
 }
 for(let n=0;n<=(lite?18:42);n++)zs.push(l*(2*n/(lite?18:42)-1))
 zs.sort((a,b)=>a-b)
 const section=[
  [.91,0],[.982,.06],[.992,.11],[.964,.28],[.97,.53],[1,.75],[.998,.83],
  [.981,.90],[.949,.97],[.898,1],[.79,1.013],[.73,1.006],[.62,.979],[.33,.991],[0,1]
 ]
 const round=x=>(classic?.097:.23)*Math.pow(x,4)+.021*x*x
 const curve=(end,t)=>.028*Math.pow(1-t,5)+(end>0?.097:.036)*Math.pow(t,7)
 const face=(end,t,y)=>end*(l-round(t)-curve(end,sat((y-curb)/(shoulder(l*end)-curb))))
 function body(s,j,z){
  const [t,u]=section[j],f=fender(z)
  const x=t*width(z)
  const y=mix(f,shoulder(z),u)
  return [s*x,y,z-Math.pow(z/l,11)*(round(x/w)+curve(z,sat((y-curb)/(shoulder(z)-curb))))]
 }
 for(const side of [-1,1]){
  paint.grid(section.length-1,zs.length-1,(u,v,x,j)=>body(side,x,zs[j]),0xffffff,side<0)
  for(const k of [-1,1]){
   const profile=arch.map(([t,y])=>[k*ax+t*(r+flare)+(y===curb?.05*t:0),y])
   trim.grid(1,profile.length-1,(u,v,x,j)=>{
    const [z,y]=profile[j]
    return [side*(width(z)-.002-.27*u),y,z-Math.pow(z/l,11)*round(width(z)/w)]
   },black,(k<0)===(side<0))
   if(high||!lite)trim.grid(1,profile.length-1,(u,v,x,j)=>{
    const [z,y]=profile[j],t=1+u*(high?.102:.046),newZ=k*ax+(z-k*ax)*t
    return [side*(width(newZ)+.006),Math.max(curb,r+(y-r)*t),newZ-Math.pow(newZ/l,11)*round(width(newZ)/w)]
   },high?carbon:rubber,side<0)
  }
  trim.box(carbon,side*w*.96,curb+.034,0,.076,.083,2*(ax-r)-.08)
  if(!lite)paint.box(0xffffff,side*w*.99,curb+.047,0,.022,.029,2*(ax-r)-.12)
  for(const end of [-1,1]){
   const edge=body(side,7,l*end)
   paint.grid(lite?6:10,7,(u,v,j,k)=>{
    const [x,y]=body(side,k,l*end),t=x*u/w
    return [t*w,y,face(end,t,y)]
   },0xffffff,side*end<0)
   paint.grid(section.length-8,2,(u,v,j)=>{
    const [x,cap]=body(side,j+7,l*end),y=mix(cap,edge[1],v)
    return [x,y,face(end,x/w,y)]
   },0xffffff,side*end<0)
  }
 }
 trim.box(black,0,curb,0,1.6*w,.024,2*l-.22)

 // Glazing wraps over the roof. The outline is sliced using the same
 // parametrisation for the glass, roof, pillars and rubber seals.
 function canopy(s,u,z){
  const t=z<c?sat((z-rear)/(c-rear)):sat((front-z)/(front-a))
  const lift=t+.137*Math.sin(t*Math.PI)
  const roof=h-.048*Math.pow(2*(z-(a+c)*.5)/(front-rear),2)*3
  const sill=shoulder(z)-.041
  const crown=mix(sill+.03,roof,lift)
  const e=Math.min(1,u/.72),top=sat((u-.72)/.28)
  const x=w*(.902-e*(.05+.115*lift))*(1-top)
  const y=mix(sill,crown-.042,e)+.042*(1-(1-top)**2)
  return [s*x,y,z]
 }
 for(const s of [-1,1]){
  const patch=(dest,lo,hi,left,right,col=0xffffff,n=3,m=lite?2:4)=>{
   dest.grid(n,m,(u,v)=>canopy(s,mix(left,right,u),mix(lo,hi,v)),col,s<0)
  }
  // No coplanar overlays on windows. A single shared edge joins each
  // panel to its neighbour so distant cars do not shimmer on mobile.
  function roofPiece(lo,hi,side,top,pillar){
   patch(trim,lo,hi,0,.112,black,1)
   patch(side,lo,hi,.112,.629,side===trim?black:0xffffff,3)
   patch(pillar,lo,hi,.629,.72,pillar===trim?black:0xffffff,1)
   patch(top,lo,hi,.72,1,top===trim?black:0xffffff,5)
  }
  if(!open){
   const pillar=hatch?-.39:c+.236
   roofPiece(rear,c-.037,paint,glass,paint)
   roofPiece(c-.037,c,paint,paint,paint)
   roofPiece(c,pillar-.034,glass,paint,paint)
   roofPiece(pillar-.034,pillar+.034,trim,paint,paint)
   roofPiece(pillar+.034,a,glass,paint,paint)
  }else{
   // Twin headrests and tapered body-colour fairings behind the seats.
   trim.box(black,s*.368,b+.011,-.047,.658,.091,1.06)
   trim.grid(12,7,(u,v)=>{
    const t=Math.sin(v*Math.PI)
    return [s*.368+.202*t*Math.cos(u*tau),b+.121+.178*Math.cos(v*Math.PI),-.347+.108*t*Math.sin(u*tau)]
   },rubber)
   paint.grid(11,7,(u,v)=>{
    const t=Math.pow(v,.54)
    return [s*.368+.248*t*Math.cos(u*Math.PI),b+.03+.219*t*Math.sin(u*Math.PI),-1.314+.918*v]
   })
   trim.grid(11,1,(u,v)=>[s*.368+.248*Math.cos(u*Math.PI),b+.03+.219*v*Math.sin(u*Math.PI),-.395],black)
   roofPiece(a-.041,a,trim,trim,trim)
  }
  roofPiece(a,front,glass,glass,paint)
  const mirrorZ=front*.52
  trim.box(black,s*w*.932,b+.045,mirrorZ,.207,.045,.06,0)
  const mirrorX=w*1.053
  paint.grid(lite?6:10,lite?4:6,(u,v)=>{
   const k=Math.sin(v*Math.PI)
   return [s*mirrorX+.135*k*Math.cos(u*tau),b+.104+.069*Math.cos(v*Math.PI),mirrorZ+.103*k*Math.sin(u*tau)]
  })
  trim.box(steel,s*mirrorX,b+.098,mirrorZ-.074,.163,.078,.015)
  if(!lite){
   for(const z of hatch?[-.94,.125]:[c+.13]){
    trim.box(steel,s*w*.991,shoulder(z)-.142,z,.024,.029,.153)
    trim.box(black,s*w*.981,shoulder(z)-.159,z,.024,.013,.144)
   }
   for(const z of hatch?[-.39,.76]:[.72]){
    trim.grid(1,4,(u,v)=>[s*(width(z)*(.969+.026*Math.abs(2*v-1))+.007),mix(curb+.1,b-.07,v),z+.008*u+.066*v],black)
   }
  }
  if(high){
   trim.box(steel,s*.58,h+.019,-.52,.054,.066,1.87)
   for(const z of [-1.32,.28])trim.box(black,s*.58,h-.037,z,.06,.102,.17)
  }
 }
 // Continuous curved fascia, lamp blades, splitter, cooling slats.
 const band=(target,col,end,x0,x1,height,thick,depth,tilt=0)=>{
  target.grid(lite?6:13,1,(u,v)=>{
   const t=mix(x0,x1,u)
   const y=height+(v-.5)*thick+tilt*Math.abs(t)
   return [t*w,y,face(end,t,y)+end*depth]
  },col,end<0)
 }
 const rearY=b-.208, noseY=shoulder(l)-.116
 band(trim,black,-1,-.90,.90,rearY,.17,.012)
 band(trim,carbon,-1,-.85,.85,curb+.112,.197,.014)
 trim.grid(12,4,(u,v)=>{
  const t=(u-.5)*(1.07-.19*v),y=curb+.025+.224*v
  return [t*w,y,face(1,t,y)+.017]
 },black)
 for(const end of [-1,1])band(trim,carbon,end,-.85,.85,curb+.019,.063,.04)
 for(let n=-3;n<=3;n++)trim.box(black,n*.162,curb+.054,-l+round(n*.162/w),.025,.11,.139)
 for(let n=0;n<4;n++)band(trim,steel,1,-.455,.455,curb+.052+n*.049,.009,.024)
 const ring=(dest,x,y,z,r0,r1,col)=>dest.grid(lite?10:24,1,(u,v)=>{
  const radius=mix(r0,r1,v)
  const dx=x+radius*Math.cos(u*tau),dy=y+radius*Math.sin(u*tau)
  return [dx,dy,dest===tail?face(-1,dx/w,dy)-.025:z]
 },col)
 const longBar=[0,3,5,6,9].includes(i)
 if(longBar)band(tail,0xff4141,-1,-.845,.845,rearY+.029,.022,.026)
 for(const s of [-1,1]){
  if(i===2||classic){
   for(const x of [.445,.65])ring(tail,s*x*w,rearY,-l-.033,.046,.074,0xff3c35)
  }else if(supercar){
   for(let k=0;k<5;k++)band(tail,0xff3131,-1,s*(.31+k*.109),s*(.36+k*.109),rearY-.023,.059,.029)
  }else if(high){
   band(tail,0xff3434,-1,s*.681,s*.835,rearY-.042,.178,.026)
   band(led,0xbacbd7,-1,s*.418,s*.613,rearY-.027,.017,.024)
  }else if(i===1||i===4){
   for(const x of [.458,.606,.754])band(tail,0xff4343,-1,s*x,s*(x+.073),rearY,.115,.026)
  }else if(i===3){
   band(tail,0xff3b37,-1,s*.194,s*.839,rearY-.044,.023,.027,.021)
   band(led,0xe3efff,-1,s*.574,s*.828,rearY+.002,.009,.027)
  }else{
   band(tail,0xff3b37,-1,s*.39,s*.858,rearY-.061,.028,.029,.049)
   band(tail,0xff2c31,-1,s*.801,s*.861,rearY+.009,.104,.029)
  }
  trim.grid(5,5,(u,v)=>{
   const t=s*mix(.606-.066*v,.786+.038*v,u),y=curb+.058+.223*v+.038*u
   return [t*w,y,face(1,t,y)+.014]
  },carbon,s<0)
  for(const n of [0,1,2])band(trim,black,1,s*.605,s*.789,curb+.074+.047*n,.021,.022,.06)
  const lampSlope=classic?0:.087
  band(trim,black,1,s*.307,s*.854,noseY-.069,.108,.022,lampSlope)
  band(led,0xe4f7ff,1,s*.35,s*.838,noseY-.041,.019,.028,lampSlope)
  if(!lite)for(const x of [.55,.65,.75])band(led,0xd1f0ff,1,s*x,s*(x+.032),noseY-.081,.031,.028,lampSlope)
  if(i===0||i===3||i===5||i===9)band(trim,black,1,0,s*.31,noseY-.053,.032,.015,lampSlope)
  if(!lite&&(i===1||supercar||i===2)){
   for(let k=0;k<5;k++){
    const z=l*(.659+k*.022)
    trim.box(carbon,s*.516,shoulder(z)-.005,z,.192,.017,.026,.103)
   }
  }
  if(i!==5){
   const pipes=i===2||supercar?[.578,.734]:[.668]
   for(const x of pipes){
    const z=-l+.004+round(x)
    ring(trim,s*x*w,curb+.125,z-.057,.053,.068,alloy)
    ring(trim,s*x*w,curb+.125,z-.055,0,.053,black)
    trim.box(steel,s*x*w,curb+.125,z+.019,.103,.085,.129)
   }
  }
  band(tail,0xc72924,-1,s*.605,s*.836,curb+.257,.016,.019)
 }
 const plateY=rearY-.164
 trim.box(black,0,plateY,-l-.013,.468,.138,.024)
 trim.box(0xe4e9e7,0,plateY,-l-.029,.43,.109,.012)
 if(!lite){
  trim.box(0x1567af,.194,plateY,-l-.037,.035,.108,.006)
  // Small vector plate lettering faces the chase camera.
  const font={S:'111100111001111',I:'111010010010111',A:'010101111101101',
   0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',4:'101101111001001',
   5:'111100111001111',6:'111100111101111',7:'111001010010010',8:'111101111101111',9:'111101111001111'}
  Array.from('SIA'+String(i+1).padStart(2,'0')).forEach((ch,j)=>{
   for(let p=0;p<15;p++)if(font[ch][p]==='1'){
    const x=.119-j*.053-(p%3)*.013-(j>2?.025:0)
    trim.grid(1,1,(u,v)=>[x+.013*u,plateY+.025-Math.floor(p/3)*.013+.013*v,-l-.037],black,true)
   }
  })
 }
 if(wing||hatch){
  const top=wing||h-.032,z=hatch?c-.061:-l*.899
  const span=hatch?w*.751:w*1.015
  const blade=hatch?paint:trim
  blade.box(carbon,0,top,z,span*2,.044,.245,.11)
  if(hatch){
   trim.box(black,0,top-.062,z+.032,1.08,.089,.172)
   tail.box(0xff3933,0,top-.042,z-.07,.5,.023,.037)
  }
  for(const s of [-1,1])if(!hatch){
   trim.box(carbon,s*.58,(b+top)/2-.044,z,.039,top-b+.096,.131,-.17)
   trim.box(black,s*span,top,z,.033,.139,.298,.1)
  }
 }
 return [paint.geo(),glass.geo(),trim.geo(),tail.geo(),led.geo()]
}

function contactShadow(w,l){
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
  vertexShader:'varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 p;void main(){vec2 q=max(abs(p)-vec2(.55,.68),0.)/vec2(.45,.32);float a=1.-smoothstep(.0,1.,length(q));gl_FragColor=vec4(.008,.012,.018,a*.82);}'
 })
 const shade=new T.Mesh(new T.PlaneGeometry(2.52*w,2.24*l),material)
 shade.name='Contact shadow'
 shade.position.y=.023
 shade.rotation.x=-Math.PI/2
 return shade
}

export function build(i,color=cars[i].color,lite=false){
 const car=new T.Group(),body=new T.Group()
 const [l,w,,,r,ax,,,,,,count]=profiles[i]
 const width=i===4?.101:i===6?.128:.125
 car.name=cars[i].name
 car.userData.model=i
 car.userData.halfLength=l
 body.name='coachwork'
 car.add(body,contactShadow(w,l))
 const standard=(color,metalness,roughness,extra={})=>new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide,vertexColors:true,...extra})
 const paint=lite?standard(color,.39,.225):new T.MeshPhysicalMaterial({color,metalness:.44,roughness:.204,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.38,side:T.DoubleSide})
 const finishes=[
  ['Coach enamel',paint],
  ['Glazing',standard(0x172936,.56,.087,{envMapIntensity:1.2})],
  ['Brightwork',standard(0xffffff,.31,.362)],
  ['Tail lens',standard(0xffffff,.1,.24,{emissive:0xe41108,emissiveIntensity:.83})],
  ['Headlight',standard(0xffffff,.1,.19,{emissive:0xabdaff})]
 ]
 coach(i,lite).forEach((geometry,j)=>{
  const [name,material]=finishes[j]
  const part=new T.Mesh(geometry,material)
  part.name=name;part.castShadow=j<2;part.receiveShadow=true
  body.add(part)
 })
 const tyre=wheel(r,count,width,lite,i),finish=standard(0xffffff,.27,.48)
 for(const s of [-1,1])for(const end of [-1,1]){
  const axle=new T.Group(),rim=new T.Mesh(tyre,finish)
  axle.name='axle';axle.position.set(s*(w-width-.005),r,ax*end)
  axle.rotation.order='YXZ'
  axle.userData.radius=r
  rim.rotation.y=s<0?Math.PI:0
  rim.castShadow=!lite;rim.receiveShadow=true
  axle.add(rim);car.add(axle)
 }
 return car
}

export function animateWheels(car,travel,steer,braking){
 for(const a of car.children)if(a.name==='axle'){
  a.rotation.x=(a.rotation.x+travel/a.userData.radius)%tau
  if(a.position.z>0)a.rotation.y=-steer
 }
 car.getObjectByName('Tail lens').material.emissiveIntensity=braking?4:.83
}
