import * as T from './game/three.module.js'
import {courtyard} from './courtyard74.js'
import {sign,boxes} from './workplace55.js'
import {navigation} from './path75.js'
const cream=0xfff3db,oak=0xba7548,white=0xfffef6,coal=0x223346,sea=0x257673,sun=0xffb443,rose=0xec8064,blue=0x679abd
export function room(kind,site,night){
 const root=new T.Group(),items=[],walls=[],trees=[],doors=[]
 const box=(...a)=>items.push(a)
 const wall=(x,z,w,d,h=1,c=cream)=>{box(x,h/2,z,w,h,d,c);walls.push([x,z,w,d])}
 const plank=(x,z,w,d,c)=>box(x,-.06,z,w,.12,d,c)
 const board=(...a)=>sign(root,...a)
 function plant(x,z,y=0){
  box(x,y+.22,z,.46,.44,.46,0xd78a63)
  for(let i=0;i<5;i++)trees.push([x+.19*Math.sin(i*1.26),y+.72+i*.06,z+.19*Math.cos(i*1.26),.19,.42,.17,i%2?0x347957:0x6aab60])
 }
 let bounds
 if(kind==='yard'){
  bounds=[-42,42,-15,18]
  plank(0,1,110,62,0x81aa74)
  courtyard(site,0,(x,y,z,w,h,d,c,rx,rz)=>{
   // Leave the store entrance clear and show shelving inside.
   if(x===16&&w===13&&h===4)return
   if(x===16&&w===12.6)return
   if(x===16&&h===1.1&&d===10)return
   if(x===16&&w===.12)return
   if(Math.abs(x)<5&&z===1&&y===1.31)return
   box(x,y,z,w,h,d,c,rx,rz)
  },(...a)=>trees.push(a),box,(x,y,z,w,h,label,bg)=>board(label,x,y,z,w,h,bg))
  walls.push([-36,-1,9,7],[-27,-3,6,4],[-8,-2,5.8,5.4],[33,-3,10,18],[-28,3,3.2,.8],[-37,3,3.2,.8])
  for(const x of [-43,-21,-13,8,25,43])for(const z of [-8,4])walls.push([x,z,.4,.4])
  for(const x of [-22,-10,9,26])walls.push([x,5,.16,.16])
  for(const x of [-4.1,4.1])walls.push([x,1,.45,.46])
  for(const x of [9.5,22.5])wall(x,-3,.2,8,4)
  wall(16,-7,13,.2,4);wall(13,1.2,6,.3,1,sea);wall(20,1.2,4.3,.3,1,sea)
  wall(13,-4.6,5,.9,1.05,oak)
  box(16,4,2.4,14,.86,.45,sea)
  for(let j=0;j<4;j++){
   box(16,.45+j*.6,-6.5,12,.12,.9,oak)
   for(let i=0;i<29;i++)box(10.5+.39*i,.7+j*.6,-6.3,.28,.4,.36,[rose,blue,sea,sun][(j+i)%4])
  }
  board('계산대',13,1.46,-4.45,1.6,.4)
  for(let i=-1;i<=1;i++){
   const x=i*33,n=Math.min(site.floors,16)
   box(x,n*1.5,-22,30,n*3,12,cream)
   box(x,n*1.5,-15.9,4,n*3,.5,sea)
   for(let f=0;f<n;f++)for(let j=-3;j<=3;j++)if(j){
    box(x+j*4,f*3+1.6,-15.9,3.2,1.95,.35,night&&(f*7+j)%3?0xffd378:0x557f99)
    box(x+j*4,f*3+.53,-15.7,3.6,.26,.8,white)
   }
   box(x,1.6,-15.55,3.2,3.2,.35,coal)
   board((101+i)+'동  공동현관',x,3.75,-15.5,4,.73)
  }
  plank(0,-13.9,9,4,0xccccbd)
  for(const x of [-4.1,4.1]){
   box(x,.23,-13.8,1.1,.43,3.9,0xb58662)
   for(let i=0;i<6;i++)trees.push([x,.7,-15.26+i*.57,.57,.53,.54,i%2?0x559544:0x41884b])
  }
  for(const x of [-3.35,3.35])box(x,.18,-7.42,2.97,.08,9.19,0xd3c7ae)
  for(let j=0;j<6;j++)box(0,.215,-11.6+j*.53,3.5,.04,.27,white)
  for(let j=0;j<4;j++)box(0,.211,-5.29+j*.74,.22,.03,.39,0xffd954)
  plant(-2.8,-14);plant(2.8,-14)
  box(0,.02,15,90,.08,6,0x55626a)
  for(let i=-40;i<40;i+=5)box(i,.09,13,.14,.05,2,white)
  for(const x of [-9,8,19,25]){box(x,.45,14,2,.9,4,blue);box(x,1,14,1.8,.7,2.4,coal);walls.push([x,14,2,4])}
  board('입주민 주차장',2,2.3,12,3,.56)
 }else if(kind==='hall'){
  bounds=[-4.4,4.4,-3.2,4.6]
  plank(0,.6,10,10,0xe3d9c9)
  for(let j=-4;j<=5;j++){
   box(j,.005,.6,.014,.01,10,0xbba98f)
   box(0,.005,j,10,.01,.014,0xbba98f)
  }
  wall(0,-3.9,10,.24,4,0x9dadae)
  wall(-4.85,.6,.2,9,.9);wall(4.85,.6,.2,9,.9)
  for(const x of [-1,1]){
   wall(3.25*x,-1.5,3.5,.28,3.7,cream)
   wall(1.5*x,-2.7,.2,2.4,3.4,coal)
   const panel=new T.Mesh(new T.BoxGeometry(1.4,2.95,.15),new T.MeshStandardMaterial({color:0x7f9ca4,metalness:.34}))
   panel.position.set(.71*x,1.49,-1.43);root.add(panel);doors.push(panel)
  }
  box(0,3.25,-1.46,3.3,.5,.26,coal)
  board('ELEVATOR',0,3.27,-1.29,2.15,.38)
  for(let i=0;i<2;i++)box(1.92,1.12+.25*i,-1.28,.18,.18,.1,sun)
  wall(3.45,-1.21,1.85,.32,2.9,oak);board('우리 집',3.45,2,-1,1.54,.41)
  box(2.8,1.13,-1,.14,.34,.12,coal)
  for(let j=0;j<4;j++)for(let i=0;i<4;i++)box(-4.4+i*.62,.65+j*.41,-1.24,.58,.38,.12,j%2?oak:0xc19567)
  plant(-4,2);plant(4,2)
  box(0,.02,4,3.2,.04,1.4,sea)
 }else{
  bounds=[-6.55,6.55,-4.55,6.3]
  plank(0,.8,14,12,0xecc696)
  for(let i=0;i<24;i++)box(0,.002,-5+.5*i,14,.004,.014,0xbe9469)
  wall(0,-5,14,.16,3,cream)
  for(const x of [-6.9,6.9])wall(x,.7,.2,11.5,.7,cream)
  for(const x of [-2,3])wall(x,-2.55,.17,4.9,1.12,white)
  for(const [x,w] of [[-6,1.8],[-2,2.6],[2.5,3.5],[6.5,.9]])wall(x,0,w,.18,.87,white)
  // Offset plank seams and grain, tiled splashback, cabinet hardware.
  for(let j=0;j<23;j++){
   const z=-4.75+.5*j
   for(let i=0;i<5;i++){
    const x=-6.9+(j%3)*.92+2.8*i
    box(x,.004,z,.012,.004,.5,0xc29b74)
    box(x+.51,.004,z+.12,.8,.004,.009,0xe3bd8e)
   }
  }
  for(let i=0;i<5;i++){
   const x=-6.22+i*.91
   box(x,1.87,-4.414,.32,.037,.038,coal)
   box(x,.41,-3.829,.028,.78,.03,0x165751)
   box(x+.17,.74,-3.81,.22,.036,.04,0xe8c477)
  }
  box(-5.5,1.28,-4.72,.067,.46,.07,coal)
  box(-5.5,1.49,-4.58,.067,.064,.35,coal)
  for(const x of [-5.4,-3.1])box(x,.83,-1.76,.52,.66,.08,oak)
  for(const x of [-4.68,-3.86]){
   trees.push([x,.935,-2.38,.29,.03,.29,white])
   trees.push([x,.983,-2.38,.15,.073,.15,rose])
  }
  box(-6.25,1.38,-2.43,1.08,.038,.04,coal)
  box(-5.85,1.7,-2.412,.055,.44,.055,coal)
  // Kitchen, island and two stools.
  wall(-4.45,-4.37,4.7,1.06,.94,sea)
  box(-4.45,.98,-4.37,4.8,.09,1.17,white)
  for(let i=0;i<5;i++)box(-6.22+i*.91,2.23,-4.7,.89,.98,.54,oak)
  box(-3.3,1.05,-4.34,1.27,.07,.77,coal)
  for(const x of [-3.68,-3])box(x,1.1,-4.34,.41,.03,.43,0x849399)
  box(-5.5,1.04,-4.36,1.1,.08,.7,blue)
  wall(-6.25,-3,1.06,1.1,2.3,white)
  wall(-4.25,-2.38,2.25,.9,.84,oak)
  box(-4.25,.86,-2.38,2.4,.1,1,cream)
  for(const x of [-5.43,-3.06])wall(x,-1.51,.5,.5,.48,sun)
  // Bedroom.
  wall(.35,-3.27,2.4,3,.46,oak)
  box(.35,.54,-3.27,2.42,.28,3,white)
  box(.35,.76,-2.86,2.45,.21,2.1,0x719aab)
  for(const x of [-.24,.94])box(x,.81,-4.24,1.02,.24,.62,cream)
  wall(2.43,-3.45,.86,2.7,2.24,oak)
  box(.35,1.04,-4.69,2.54,.69,.11,oak)
  for(let j=0;j<3;j++)box(.35,.88,-2.15-j*.11,2.46,.035,.065,0xeab981)
  for(const x of [-.36,.36,1.08])for(const z of [-3.38,-2.88])box(x,.874,z,.1,.022,.1,cream)
  box(-1.37,.41,-4.25,.72,.82,.72,oak)
  box(-1.37,1.04,-4.25,.06,.48,.06,coal)
  trees.push([-1.37,1.34,-4.25,.28,.25,.28,0xffc55d])
  box(.33,2.14,-4.86,1.63,1.04,.08,oak)
  box(.33,2.14,-4.8,1.49,.92,.07,0x31506e)
  trees.push([.65,2.3,-4.72,.19,.19,.03,0xffd99b])
  trees.push([.16,1.86,-4.74,.64,.19,.04,0x479586])
  for(const z of [-2.8,-3.7])box(1.965,1.2,z,.08,.4,.065,coal)
  // Tiled bath.
  box(4.95,.018,-2.49,3.73,.032,4.8,0xb9dcdb)
  wall(4.98,-4.21,3.25,1.22,.62,white)
  box(4.98,.63,-4.21,2.94,.06,.94,0x7ec9d2)
  wall(6.34,-2,.85,1.36,.89,white);box(6.34,.95,-2,.61,.09,.91,blue)
  wall(3.63,-2.03,.7,1.12,.48,white);box(3.63,.8,-2.5,.7,.74,.25,white)
  for(let j=0;j<7;j++){
   box(5,.041,-.51-j*.62,3.72,.01,.016,0xf0f5ec)
   box(3.17+j*.59,.041,-2.5,.016,.01,4.7,0xf0f5ec)
  }
  for(const x of [4.4,4.73,5.66])trees.push([x,.703,-4.08,.21,.023,.11,white])
  box(5.91,1.66,-4.81,.062,2.12,.07,0x577783)
  box(5.91,2.7,-4.53,.08,.08,.62,0x577783)
  trees.push([5.91,2.66,-4.24,.23,.086,.23,0x577783])
  box(6.76,1.79,-1.94,.08,1.28,1.22,blue)
  for(let i=0;i<3;i++)box(3.58+i*.2,.89,-4.6,.15,.36,.16,[rose,sea,sun][i])
  // Living room and balcony.
  wall(-5.78,2.16,1.4,3.1,.54,0x287974)
  box(-6.32,1,2.16,.38,1,3.18,sea)
  for(const z of [1.12,2.16,3.2])box(-5.61,.61,z,.97,.22,.96,0x6daf98)
  box(-1.9,.03,2.2,3.4,.05,2.74,0xffe7bd)
  wall(-1.86,2.25,1.44,1.04,.42,oak)
  box(-1.86,.46,2.25,1.5,.09,1.12,white)
  wall(5.93,2.16,1,3,.67,oak)
  box(5.94,1.5,2.16,.14,1.65,2.62,coal)
  box(5.84,1.5,2.16,.07,1.48,2.45,blue)
  box(0,.045,5.35,13.55,.08,2.36,0xb1babc)
  for(let i=-6;i<=6;i++)box(i,.48,6.63,.08,.96,.08,white)
  box(0,.98,6.63,13.6,.1,.12,white)
  for(let i=-12;i<=12;i++){
   const h=3+Math.sin(i*33)*2
   box(i*2.6,h/2-4,12,2.3,h,2.5,i%2?0x769498:0x8396aa)
  }
  for(const z of [1.22,3.06])trees.push([-6,1.02,z,.27,.42,.45,z>2?sun:cream])
  box(-1.92,.075,2.2,3.1,.016,2.47,0xd78b60)
  box(-1.92,.089,2.2,2.95,.016,2.32,0xf7dba4)
  plant(-2.3,2.26,.53)
  box(-1.58,.545,2.16,.42,.072,.38,blue)
  box(-1.58,.594,2.16,.37,.052,.34,white)

  for(const x of [-5.59,-2.46,2.94,6.28])box(x,1.71,-4.85,.08,2.42,.1,oak)
  for(const x of [-4.3,4.3])wall(x,4.26,5,.15,.32,0xc7e0eb)
  for(const x of [-6,-5,5,6]){plant(x,5.58,.08);walls.push([x,5.58,.48,.48])}
  box(3.63,.02,2.38,1.84,.03,1.16,rose)
 }
 for(const [geo,parts] of [[new T.BoxGeometry(),items],[new T.IcosahedronGeometry(1,1),trees]]){
  const m=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.79}),parts.length),obj=new T.Object3D()
  parts.forEach(([x,y,z,w,h,d,c,rx=0,rz=0],i)=>{
   obj.position.set(x,y,z);obj.rotation.set(rx,0,rz);obj.scale.set(w,h,d);obj.updateMatrix()
   m.setMatrixAt(i,obj.matrix);m.setColorAt(i,new T.Color(c))
  })
  root.add(m)
 }
 // Soft contact shadows stay fixed to furniture and walls.
 if(kind!=='yard'){
  const c=document.createElement('canvas');c.width=c.height=512
  const g=c.getContext('2d');g.fillStyle='#482a194c';g.filter='blur(7px)'
  for(const [x,z,w,h] of walls)g.fillRect((x-w/2+8)*32,(z-h/2+8)*32,w*32+3,h*32+3)
  const m=new T.Mesh(new T.PlaneGeometry(16,16),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}))
  m.position.y=.095;m.rotation.x=-Math.PI/2;root.add(m)
 }
 return {root,doors,nav:navigation(bounds,walls)}
}
