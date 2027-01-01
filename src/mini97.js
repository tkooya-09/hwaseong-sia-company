import * as T from './game/three.module.js'
// Stylized tabletop exhibits, not surveyed structures. Batch by primitive.
export function model(p){
 const g=new T.Group(),batch=new Map(),k=p.kind,n=p.no
 let seed=327*n
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 function add(type,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  if(!batch.has(type))batch.set(type,[])
  const m=new T.Object3D()
  m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.scale.set(w,h,d);m.updateMatrix()
  batch.get(type).push([m.matrix,c])
 }
 const box=(...v)=>add('box',...v),orb=(...v)=>add('orb',...v),cone=(...v)=>add('cone',...v),cyl=(...v)=>add('cyl',...v)
 const white=0xfff6dd,dark=0x304854,red=0xcd5038,wood=0x9b6648
 const sea=['port','light','marina','causeway','beach','rock','cable'].includes(k)
 const spring=n%3===0
 cyl(0x846648,0,-.32,0,5,.58,5)
 cyl(sea?0x329fac:0x9ec46d,0,-.04,0,5,.16,5)
 function pine(x,z,s){
  cyl(wood,x,.45*s,z,.1*s,.88*s,.1*s)
  for(let j=0;j<3;j++)cone([0x20665b,0x278365,0x51a269][j],x,(.94+j*.42)*s,z,(.64-j*.1)*s,1.1*s,(.64-j*.1)*s)
 }
 if(!sea){
  for(let i=0;i<12;i++){
   let a=-1.5+i*.26,r=3.5+random()*.8
   pine(r*Math.sin(a),-r*Math.cos(a),.5+random()*.68)
  }
  for(let i=0;i<9;i++)box(0xf0d199,Math.sin(i*.6+n)*.65,.065,i*.43+.9,.85,.045,.46)
 }
 if(sea||k==='lake'||k==='reed'){
  if(!sea)orb(0x429fac,0,.095,.8,3.8,.08,2.35)
  for(let i=0;i<30;i++){
   const x=random()*7-3,z=random()*5-2
   if(x*x+z*z<(sea?21:8))box(0x99dfd6,x,sea?.06:.18,z,.32+random()*.55,.025,.05)
  }
 }
 if(['marina','port','light','cable','causeway'].includes(k)){
  box(0xcebb9a,0,.24,0,8.9,.39,1.38)
  for(let i=-4;i<=4;i++){
   box(white,i,.45,0,.52,.02,.055)
   for(const z of [-.63,.63])cyl(dark,i,.55,z,.043,.53,.043)
  }
  if(k==='causeway')for(const z of [-.63,.63])box(white,0,.78,z,8.35,.05,.05)
  if(k==='light'||k==='port'){
   const c=k==='light'?red:white
   cyl(c,2,1.9,0,.6,3,.6);cyl(dark,2,3.35,0,.8,.18,.8)
   cyl(0xffcf4c,2,3.73,0,.48,.65,.48);cone(red,2,4.26,0,.73,.5,.73)
  }
  if(k==='cable'){
   for(const x of [-3,3])cyl(dark,x,2.1,0,.12,4,.12)
   box(dark,0,4,0,8,.05,.06)
   for(const x of [-2,0,2]){
    box(dark,x,3.6,0,.08,.8,.08);box(red,x,3,0,1,.85,.75);box(0x35596b,x,3.1,0,1.03,.44,.78)
   }
  }else if(k!=='causeway')for(const x of k==='marina'?[-2,0,2]:[-1]){
   orb(white,x,.24,1.9,.92,.28,.39);cyl(wood,x,1.45,1.9,.037,2.35,.037)
   cone(x===0?0xffb65a:white,x+.31,1.49,1.9,.49,1.86,.08,0,0,.23)
  }
 }else if(k==='beach'||k==='rock'){
  orb(0xf1cd8c,0,.08,-1,4.22,.16,2.38)
  if(k==='rock')for(let i=0;i<3;i++)orb(0x705a50,i*1.3-1.5,.5,.2,.94,3-i*.74,.92,0,0,-.18)
  else for(let i=-2;i<=2;i++){pine(i*1.3,-1.8,1);if(n===49)continue;cyl(wood,i*1.3,.77,.28,.04,1.4,.04);cone(i%2?red:white,i*1.3,1.46,.28,.69,.35,.69)}
 }else if(k==='lake'||k==='reed'){
  box(wood,-1,.31,2,4.8,.18,.76)
  for(let i=-3;i<=1;i++)cyl(dark,i,.43,2,.055,.78,.055)
  if(k==='reed')for(let i=0;i<58;i++)cyl(0xd6aa56,random()*6-3,.45,-1+random(),.04,random()+.5,.04,0,0,.17)
  else for(let i=0;i<8;i++)cyl(white,i*.32-.2,.25+Math.sin(i*.44)*.49,.45,.055,.5+Math.sin(i*.44),.055)
 }else if(k==='egg'||k==='tomb'||k==='hill'){
  if(k==='egg'){
   orb(0xba7549,0,.16,0,3,.48,2)
   for(let i=0;i<7;i++)orb(0xffdda6,1.65*Math.sin(i*.91),.8,Math.cos(i*.91),.53,.75,.53,0,0,i*.15)
  }else for(const x of [-1.57,1.57]){
   orb(0x6ba64b,x,.13,0,1.69,k==='hill'?2+random()*1.5:1.3,1.8)
   if(k==='tomb')for(const a of [-.96,.96])box(0xe0d9c8,x+a,.52,1.7,.26,1,.26)
  }
 }else if(k==='vine'||k==='market'){
  for(const x of [-2.25,2.25])for(let i=-2;i<=2;i++){
   box(wood,x,.8,i,.13,1.6,.13);box(k==='vine'?0x579042:i%2?red:white,x,1.62,i,2,.18,.98,0,0,x*.08)
   for(let j=0;j<5;j++)orb(k==='vine'?0x673e80:0xef9634,x+random()-.5,k==='vine'?1+random()*.37:.5,i,.19,.23,.19)
  }
 }else if(['temple','glass','fort','memorial'].includes(k)){
  if(k==='fort')for(let i=-5;i<=5;i++)box(0x938a78,i*.72,.52,0,.7,1.2,.82)
  box(k==='glass'?0x77bfc8:0xdbb891,0,1,0,4,2,2.4)
  for(let i=-3;i<=3;i++)box(k==="glass"?dark:red,i*.65,1,1.23,.13,2.1,.14)
  for(const s of [-1,1])box(dark,0,2.33,s*.75,5,.22,1.96,s*.41)
  for(let i=-11;i<=11;i++)for(const s of [-1,1])box(0x416061,i*.22,2.45,s*.75,.085,.11,1.96,s*.41)
  if(k==='memorial')box(0x92908d,0,1.6,2.3,.68,3.2,.63)
 }else if(k==='arena'){
  for(let i=0;i<36;i++){const a=i*Math.PI/18;box(i%2?white:0x658a96,3.5*Math.sin(a),.9,2.3*Math.cos(a),.72,1.8,.5,0,a);box(white,3.25*Math.sin(a),1.9,2.1*Math.cos(a),.8,.13,1.17,0,a)}
 }else if(k==='pine'||k==='meadow'){
  for(let i=0;i<22;i++){
   const x=(i%2?1:-1)*(1.15+random()*2.1),z=random()*4-1.8
   if(k==='pine')pine(x,z,.6+random())
   else {cyl(wood,x,.52,z,.08,1,.08);orb(spring?0xffbcc4:0xe7a744,x,1+random()*.6,z,.55,.65,.54)}
  }
  box(wood,1,.46,2.57,1.7,.16,.58)
 }else{
  for(let i=-1;i<=1;i++){
   const h=k==='tower'?4.4+random()*2.6:1.4+random()*1.6
   box(white,i*1.82,h/2,0,1.76,h,2.3)
   for(let y=.43;y<h;y+=.4)for(const z of [-1.16,1.16])box(k==='tower'?0x365878:0x568ba3,i*1.82,y,z,1.62,.25,.04)
   if(k==='factory')cyl(dark,i*1.82,h+.9,0,.19,1.9,.19)
  }
  box(k==='station'?red:dark,0,1.13,1.61,5.6,.15,1.1)
 }
 if(k==='temple'||k==='glass'){
  for(let j=0;j<4;j++)box(k==='glass'?dark:0x18856c,0,1.75+j*.088,1.33+j*.08,4.3+j*.21,.08,.15)
  for(const side of [-1,1])for(let j=0;j<5;j++)box(dark,side*(2.1+j*.15),2.03+j*j*.021,1.48,.2,.15,.54,0,0,side*j*.09)
  for(let j=-5;j<=5;j++)box(k==='glass'?dark:0xf1b644,j*.34,1,1.26,.043,1.4,.05)
  if(k==='glass'){
   for(let j=1;j<5;j++)box(white,0,j*.34,1.29,4,.04,.04)
   for(let j=0;j<70;j++)orb([white,red,0xffbf35,0xb484ee][j%4],(j%2?1:-1)*(.8+random()*2),.28,1.6+random()*1.6,.135,.16,.13)
  }else for(let j=0;j<5;j++)box(0xc9bcab,0,.08+j*.09,2.7-j*.25,2.7,.16,.34)
 }
 if(k==='market'){
  for(let j=0;j<=18;j++){
   const a=Math.PI*j/18
   box(n===12?0x4789ab:red,1.72*Math.cos(a),1.72+1.22*Math.sin(a),2.36,.29,.14,.17,0,0,a+1.57)
  }
  box(white,0,2.29,2.35,2.72,.48,.14)
  for(const x of [-1.68,1.68])cyl(dark,x,.93,2.36,.082,1.85,.082)
 }
 if(n===10||n===25||n===30||n===45||n===9){
  for(let j=-3;j<=3;j++){
   const h=1.9+random()*2.2,z=-2.85+.079*j*j
   box(n===10?dark:white,j,h/2,z,.84,h,.74)
   for(let y=.4;y<h;y+=.34)box(n===10?(random()>.5?0xffcd67:0x89ccec):0x60849d,j,y,z+.39,.62,.16,.05)
  }
 }
 if(n===13||n===16||n===23){
  for(let i=-7;i<=7;i++){
   const a=i*.18
   cyl(n===16?white:wood,3.46*Math.sin(a),.41,2.66*Math.cos(a),.069,.75,.069)
   box(n===16?white:wood,3.46*Math.sin(a),.62,2.66*Math.cos(a),.66,.09,.09,0,a)
  }
 }
 if(n===17||n===30||n===44)for(let i=0;i<30;i++){
  const x=random()*5-2.5,z=random()+.38
  cyl(0x67893f,x,.23,z,.19,.028,.19)
  if(i%4===0)orb(0xff93a6,x,.31,z,.08,.12,.08)
 }
 if(n===49||n===18||n===14){
  for(let j=-9;j<=9;j++){
   box(wood,.12*j,.42,j*.41,.93,.09,.39,0,.28)
   for(const s of [-1,1])cyl(dark,.12*j+s*.45,.57,j*.41,.034,.74,.034)
  }
 }
 if(n===3||n===6||n===8)for(let j=-3;j<=3;j++){
  box(0xb7a68b,j,.2,-1.52,.14,.3,2.7)
  orb(white,j+.42,.24,-1.77,.23,.2,.69)
  cyl(dark,j+.42,.83,-1.77,.023,1.42,.023)
 }
 if(n===11||n===38||n===50)for(let j=0;j<4;j++){
  box(white,0,.55+.43*j,1.29,5.35-.24*j,.075,.32)
  for(let u=-5;u<=5;u++)box(0x447987,u*.41,.75+.43*j,1.26,.39,.33,.07)
 }
 for(const [type,rows] of batch){
  const shape=type==='box'?new T.BoxGeometry():type==='orb'?new T.SphereGeometry(1,12,8):new T.CylinderGeometry(type==='cone'?0:1,1,1,type==='cone'?8:36)
  const mesh=new T.InstancedMesh(shape,new T.MeshStandardMaterial({roughness:.84}),rows.length)
  rows.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(c))})
  g.add(mesh)
 }
 return g
}
export function dispose(g){
 g.removeFromParent()
 for(const m of g.children){m.dispose();m.material.dispose();m.geometry.dispose()}
}

// Keep a single exhibit loaded. Never place the display on a road.
export function roadside(road,local,list){
 const anchors=list.map(p=>{
  const [x,z]=local(p.coords)
  for(const r of [0,19,36,58,80])for(let i=0;i<(r?12:1);i++){
   const a=x+r*Math.sin(i*.524),b=z+r*Math.cos(i*.524)
   const {tile}=road.streetIndex
   const nearby=road.nearbyStreets(Math.floor(a/tile),Math.floor(b/tile),1)
   if(nearby.every(({w,points:[[u,v],[m,l]]})=>{
    const dx=m-u,dz=l-v
    const t=Math.max(0,Math.min(1,((a-u)*dx+(b-v)*dz)/(dx*dx+dz*dz)))
    return Math.hypot(a-u-t*dx,b-v-t*dz)>16+w/2
   }))return {p,a,b}
  }
 }).filter(Boolean)
 let current,item,px=Infinity,pz=Infinity,last
 return (scene,x,z)=>{
  if(last===scene&&Math.hypot(px-x,pz-z)<24)return
  px=x;pz=z;last=scene
  let next,min=620
  for(const entry of anchors){
   const d=Math.hypot(entry.a-x,entry.b-z)
   if(d<min){next=entry;min=d}
  }
  if(current!==next){
   if(item)dispose(item)
   current=next;item=next&&model(next.p)
   if(item){item.scale.setScalar(2.8);item.position.set(next.a,.5,next.b)}
  }
  if(item&&item.parent!==scene)scene.add(item)
 }
}
