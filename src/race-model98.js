import * as T from './game/three.module.js'
import {cars} from './race-career.js?v=race98'
// Half-length, half-width, belt, roof, rear pillar, windshield, wing height.
const designs=[
 [1.91,.86,.83,1.45,-1.62,1.02,0],
 [2.19,.94,.78,1.23,-1.58,1.33,0],
 [2.16,.99,1.04,1.69,-1.86,1.19,1.74],
 [2.31,.96,.87,1.32,-1.61,.76,1.03],
 [2.04,.94,.68,1.06,-.96,1.11,1.12],
 [2.28,1.01,.71,1.13,-1.51,1.46,1.24]
]
export function build(i){
 const [l,w,b,h,rear,front,wing]=designs[i-4],car=new T.Group()
 car.name=cars[i].name
 const mat=(color,metalness=.35,roughness=.32,emissive=0)=>new T.MeshStandardMaterial({color,metalness,roughness,emissive,side:T.DoubleSide})
 const paint=mat(cars[i].color),glass=mat(0x142c40,.6,.14),dark=mat(0x171d25,.08,.78),silver=mat(0xbdccda,.72)
 const tail=mat(0xff1522,0,.2,0xc31208),led=mat(0xcffaff,0,.2,0x9deeff)
 function mesh(parent,g,m,x,y,z){
  const part=new T.Mesh(g,m);parent.add(part);part.position.set(x,y,z);return part
 }
 const cube=(m,x,y,z,a,d,c)=>mesh(car,new T.BoxGeometry(a,d,c),m,x,y,z)
 function shell(m,rows){
  const verts=[],idx=[]
  for(const [z,y,a,base] of rows){
   const j=verts.length/3
   for(const [x,t] of [[-1,0],[-1,.63],[-.84,.96],[0,1],[.84,.96],[1,.63],[1,0]])verts.push(x*a,base+t*(y-base),z)
   if(j)for(let u=j;u<j+6;u++)idx.push(u-7,u,u+1,u-7,u+1,u-6)
  }
  for(const j of [0,verts.length/3-7])for(let u=1;u<=5;u++)idx.push(j,j+u,j+u+1)
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals()
  mesh(car,g,m,0,0,0)
 }
 shell(paint,[[-l,b*.91,w*.92,.24],[-l*.68,b,w,.2],[0,b,w*.96,.2],[l*.62,b*.96,w,.2],[l,b*.68,w*.89,.23]])
 shell(glass,[[rear,b,w*.89,b*.76],[rear*.54,h,w*.78,b*.8],[front*.34,h,w*.77,b*.81],[front,b*.93,w*.9,b*.72]])
 if(i!==8)cube(paint,0,h,(rear*.54+front*.34)/2,1.26*w,.055,front*.34-rear*.54)
 cube(dark,0,.25,l-.12,1.85*w,.08,.36)
 cube(dark,0,.34,-l,1.6*w,.19,.06)
 if(wing)cube(dark,0,wing,-l*.88,2*w,.07,.28)
 for(const side of [-1,1]){
  if(wing)cube(paint,.58*side,(b+wing)/2-.05,-l*.88,.06,wing-b+.13,.12)
  cube(tail,side*w*.49,b*.66,-l-.015,w*.79,.095,.05).name='Tail lens'
  cube(led,side*w*.53,b*.49,l+.012,w*.55,.077,.04)
  cube(paint,side*w,b+.08,front*.54,.24,.099,.17)
  cube(dark,side*w*.97,.26,0,.085,.11,1.89)
  if(i===6)cube(dark,side*.53,h+.064,-.28,.065,.078,1.6)
  for(const z of [-l*.62,l*.62]){
   const axle=new T.Group(),r=i===6?.41:.34
   axle.name='axle';axle.position.set(side*(w-.065),r,z);axle.userData.radius=r;car.add(axle)
   for(const [radius,depth,m] of [[r,.24,dark],[r*.7,.25,silver],[r*.51,.26,glass],[r*.22,.27,paint]])
    mesh(axle,new T.CylinderGeometry(radius,radius,depth,24),m,0,0,0).rotation.z=Math.PI/2
   for(let j=0;j<3;j++)mesh(axle,new T.BoxGeometry(.014,.12,.035),silver,side*.133,.12*Math.cos(j*2.094),.12*Math.sin(j*2.094)).rotation.x=j*2.094
  }
 }
 return car
}
