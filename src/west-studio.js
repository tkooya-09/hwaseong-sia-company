import {fitting} from './traffic-detail.js?v=41'
// Illustrative designs for regional tiles. Geometry is generated once per recipe,
// merged into one draw per site, and fitted inside the source footprint.
import * as T from './game/three.module.js'
import {sculpt,types,families,sculpted} from '../sculta/live.js'
const cache=new Map(),mappedFarms=[]
export function template(k,n,hd=false){
 const id=(k*2000+n)*2+Number(hd)
 if(!hd&&cache.has(id))return cache.get(id)
 const root=sculpt({k,n,hd})
 const p=[],norm=[],color=[],idx=[]
 root.updateMatrixWorld(true)
 root.traverse(m=>{
  if(!m.isMesh)return
  const g=m.geometry.applyMatrix4(m.matrixWorld),base=p.length/3,c=m.material.color
  for(const a of g.attributes.position.array)p.push(a)
  for(const a of g.attributes.normal.array)norm.push(a)
  for(let i=0;i<g.attributes.position.count;i++)color.push(c.r,c.g,c.b)
  if(g.index)for(const a of g.index.array)idx.push(a+base)
  else for(let i=0;i<g.attributes.position.count;i++)idx.push(i+base)
  g.dispose();m.material.dispose()
 })
 const g=new T.BufferGeometry()
 for(const [key,list] of [['position',p],['normal',norm],['color',color]])g.setAttribute(key,new T.Float32BufferAttribute(list,3))
 g.setIndex(idx);g.computeBoundingBox()
 const size=g.boundingBox.getSize(new T.Vector3()),center=g.boundingBox.getCenter(new T.Vector3())
 g.translate(-center.x,-g.boundingBox.min.y,-center.z)
 const value={g,size}
 if(hd)return value
 if(cache.size>=28)cache.delete(cache.keys().next().value)
 cache.set(id,value)
 return value
}
function inside(ring,x,z){
 let hit=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[i],[u,v]=ring[j]
  if((b>z)!==(v>z)&&x<(u-a)*(z-b)/(v-b)+a)hit=!hit
 }
 return hit
}
function site(ring,field,clear){
 let dx=0,dz=0,len=0
 for(let i=0;i<ring.length;i++){
  const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length],d=Math.hypot(u-x,v-z)
  if(d>len){len=d;dx=(u-x)/d;dz=(v-z)/d}
 }
 if(!len)return
 let l=Infinity,r=-Infinity,b=Infinity,f=-Infinity
 for(const [x,z] of ring){
  const a=x*dx+z*dz,t=z*dx-x*dz
  l=Math.min(l,a);r=Math.max(r,a);b=Math.min(b,t);f=Math.max(f,t)
 }
 const x=((l+r)*dx-(b+f)*dz)/2,z=((l+r)*dz+(b+f)*dx)/2
 let w=(r-l)*.91,d=(f-b)*.91
 if(field){
  if(Math.hypot(x-ring[0][0],z-ring[0][1])>176)return
  const s=Math.min(1,w/76,d/60)
  if(s<.43)return
  w=76*s;d=60*s
 }else if(d<5||w<6||w>95||d>76||w/d>2.6||d/w>1.85)return
 const cols=Math.ceil(w/1.25),rows=Math.ceil(d/1.25)
 for(let i=0;i<=cols;i++)for(let j=0;j<=rows;j++){
  const a=w*(i/cols-.5),t=d*(j/rows-.5),u=x+a*dx-t*dz,v=z+a*dz+t*dx
  if(!clear(u,v,.95))return
  if((!i||!j||i===cols||j===rows)&&!inside(ring,u,v))return
 }
 return {x,z,w,d,yaw:Math.atan2(-dz,dx)}
}
const catalog=family=>Object.values(family).flat().filter(sculpted)
export const buildingFamilies={
 industrial:catalog(families.산업시설),
 house:[...families.주택.단독주택,...families.주택.농가주택].filter(sculpted),
 residential:families.주택.빌라.filter(sculpted),
 apartments:[types.indexOf('아파트')],commercial:catalog(families.상업시설)
}
const groups={
 ...buildingFamilies,
 construction:[451],field:[452,452,448,449,450,385,386,387]
}
export function westStudio(scene,data){
 const entries=[]
 for(const row of data.buildings){
  const [ring,h,skip,[kind,name]=[]]=row
  if(!groups[kind]||name||skip||row.siaShape||row.streetShops?.length||row.businessNames?.size||row.apartmentSign||row.holes?.length||row[4]||ring.length<3||ring[0][0]>-6000)continue
  if(kind==='apartments'&&h<18)continue
  entries.push({ring,h,row,kind:kind==='residential'&&h<7?'house':kind,rank:kind==='industrial'?0:kind==='commercial'?2:3})
 }
 for(const ring of data.fields||[])if(ring[0][0]<-6000)entries.push({ring,kind:'field',rank:1})
 entries.sort((a,b)=>a.rank-b.rank)
 let count=0,fieldPlaced=false
 for(const {ring,h,row,kind} of entries){
  if(count>=(entries.length>12?6:4))break
  const field=kind==='field'
  if(field&&fieldPlaced)continue
  const plot=site(ring,field,data.clear)
  if(!plot)continue
  const {x,z,w,d,yaw}=plot
  if(field&&mappedFarms.some(([a,b])=>Math.hypot(x-a,z-b)<Math.hypot(w,d)/2+40))continue
  if(field&&data.buildings.some(([r])=>r.some(([a,b])=>Math.hypot(a-x,b-z)<Math.hypot(w,d)/2+4)||inside(r,x,z)))continue
  // Nearest of the two district offices selects the architectural palette.
  const east=+(Math.hypot(x+12237,z+997)<Math.hypot(x+15272,z-7223))
  const hash=(Math.imul(Math.round(x*4),73856093)^Math.imul(Math.round(z*4),19349663))>>>0
  const list=groups[kind],k=list[hash%list.length]
  const n=k===4?51+east*12:k<320?101+east*55:k<408?1+east:k<448?1+east*250+(k*17)%97:1+east*25+east
  const {g,size}=template(k,n)
  const mesh=new T.Mesh(g.clone(),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
  const sy=field?Math.min(w/size.x,d/size.z):h/size.y
  mesh.scale.set(w/size.x,sy,d/size.z)
  mesh.position.set(x,.04,z);mesh.rotation.y=yaw
  mesh.name='SIA · '+types[k]+' '+n+'번'
  mesh.userData.studio={k,n};mesh.receiveShadow=true
  scene.add(mesh)
  if(buildingFamilies[kind]){
   ;(scene.userData.studioBuildings??=[]).push({mesh,k,n,x,z,w,d,h})
  }
  if(row)row.siaShape=true
  if(field)fieldPlaced=true
  count++
 }
 return count
}

// Supplemental objects streamed in the same coordinate system as the drive.
// Source and checks are recorded in data/sia-survey.md.
export function surveyLayer(lots=[],stops){
 const tiles=new Map(),visible=new Map(),size=240,group=new T.Group()
 const key=(x,z)=>x*1e5+z
 function put(x,z,item){
  const id=key(Math.floor(x/size),Math.floor(z/size))
  if(!tiles.has(id))tiles.set(id,[])
  tiles.get(id).push(item)
 }
 for(const lot of lots){put(lot[1],lot[2],{item:lot});mappedFarms.push([lot[1],lot[2]])}
 fetch('./data/sia-survey.json?v=west453').then(r=>r.json()).then(([buildings,objects])=>{
  for(const [ring,h,kind] of buildings){mappedFarms.push(ring[0]);put(...ring[0],{ring,h,kind})}
  for(const item of objects){
   put(item[1],item[2],{item})
   if(stops&&item[0]==='bus_stop')stops.push(item.slice(1,4))
  }
  for(const m of visible.values()){group.remove(m);m.geometry.dispose();m.material.dispose()}
  visible.clear();last=null
 }).catch(e=>console.warn('추가 경관 자료',e))
 let last=null
 return (scene,x,z)=>{
  if(group.parent!==scene)scene.add(group)
  const a=Math.floor(x/size),b=Math.floor(z/size)
  if(!tiles.size||last===key(a,b))return
  last=key(a,b)
  const keep=new Set()
  for(let i=a-2;i<=a+2;i++)for(let j=b-2;j<=b+2;j++){
   const id=key(i,j)
   if(!tiles.has(id))continue
   keep.add(id)
   if(visible.has(id))continue
   const mesh=surveyMesh(tiles.get(id))
   visible.set(id,mesh);group.add(mesh)
  }
  for(const [id,m] of visible)if(!keep.has(id)){
   group.remove(m);m.geometry.dispose();m.material.dispose();visible.delete(id)
  }
 }
}
export function surveyMesh(records){
 const p=[],colors=[],idx=[],unit=new T.BoxGeometry(),color=new T.Color()
 const white='f0ede2',iron='3b494f',glass='486f7f',green='217766',timber='ac7746'
 function vertex([x,y,z]){p.push(x,y,z);colors.push(color.r,color.g,color.b)}
 function block(c,x,y,z,w,h,d,yaw=0){
  color.set('#'+c)
  const co=Math.cos(yaw),si=Math.sin(yaw),base=p.length/3,v=unit.attributes.position
  for(let i=0;i<v.count;i++){
   const u=v.getX(i)*w,t=v.getZ(i)*d
   vertex([x+co*u+si*t,y+v.getY(i)*h,z-si*u+co*t])
  }
  for(const i of unit.index.array)idx.push(i+base)
 }
 for(const {item,ring,h,kind} of records){
  if(item&&item.length===6){
   const [type,x,z,w,d,a]=item,c=Math.cos(a),s=Math.sin(a)
   const B=(col,u,y,t,W,H,D)=>block(col,x+u*c+t*s,y,z-u*s+t*c,W,H,D,a)
   const yard=type==='dock'||type==='factory'||type==='cargo'||type==='farm'
   B(yard?'939897':'8a713f',0,.07,0,w,.12,d)
   if(yard){
    if(type==='cargo'){
     for(let j=-1;j<=1;j++){
      const u=j*3
      B(['b06543','406877','647e87'][j+1],u,1.43,0,2.45,2.6,5.7)
      for(const k of [-1,1]){
       for(let t=-2.6;t<=2.6;t+=.48)B('88969a',u+k*1.23,1.42,t,.058,2.4,.077)
       B('d3d3c5',u+k*.56,1.45,2.89,.065,2.45,.07)
      }
     }
    }else{
     const h=type==='farm'?3.4:type==='dock'?6.3:7.8,F=d*.1,W=w-.9
     B('d0d4d1',0,h/2+.13,-d*.18,W,h,d*.56)
     B(type==='farm'?'994d38':'375974',0,h+.24,-d*.18,W+.52,.28,d*.59)
     B('42687a',0,h-.65,F+.07,W,.61,.19)
     const bays=Math.floor(W/4.7)
     for(let j=0;j<bays;j++){
      const u=W*((j+.5)/bays-.5),H=Math.min(h*.62,4.1)
      B(iron,u,H/2+.16,F+.12,3.5,H,.22)
      for(let i=1;i<=6;i++)B('9da7a5',u,.18+i*H/7,F+.25,3.13,H/8,.04)
      B('375974',u,H+.42,F+.68,4,.13,1.56)
      for(const v of [-1,1])B('e4b447',u+v*1.9,.62,F+.81,.13,1,.14)
      B(white,u,.15,F+d*.2,.085,.025,d*.31)
     }
     for(let j=-1;j<=1;j++){
      B('afbaba',j*W*.32,h+.78,-d*.18,1.3,.85,1.32)
      B(iron,j*W*.32,h+1.23,-d*.18,1,.09,1)
     }
     for(const side of [-1,1])for(let j=0;j<5;j++)B(glass,side*W/2,h*.63,-d*.4+j*d*.1,.09,1,d*.073)
    }
   }else{
    const rice=type==='paddy'
    B(rice?'8bada1':'7e6339',0,.16,0,w-.52,.065,d-.52)
    for(let i=-w/2+.85;i<w/2-.5;i+=type==='orchard'?3:1.1){
     if(type==='orchard'){
      for(let j=-d/2+1.4;j<d/2-1;j+=3){B(timber,i,.98,j,.2,1.62,.2);B('527c37',i,2,j,1.95,1.63,1.92)}
     }else{
      B(rice?'a5ae4c':'557e39',i,.44,0,.79,.5,d-1.2)
      B(rice?'d9bf58':'80a346',i,.73,0,.46,.13,d-1.5)
     }
    }
   }
   continue
  }
  if(item){
   const [type,x,z,angle]=item
   const B=(c,u,y,t,w,height,d)=>block(c,x+u*Math.cos(angle)+t*Math.sin(angle),y+.17,z-u*Math.sin(angle)+t*Math.cos(angle),w,height,d,angle)
   if(type==='shelter'||type==='bicycle_parking'){
    const scale=type==='shelter'?.73:1.15
    for(const [c,u,y,t,w,h,d] of fitting(type==='shelter'?10:16))B(c,u*scale,y,t*scale,w*scale,h,d*scale)
   }else if(type==='bench'){
    for(const s of [-1,1])B(iron,s*.64,.29,0,.09,.57,.48)
    for(let i=0;i<3;i++)B(timber,0,.56,i*.17-.17,1.78,.09,.15)
    B(timber,0,.89,-.23,1.76,.36,.07)
   }else if(type==='bus_stop'){
    B(iron,0,.136,0,.38,.27,.38)
    B('dee7e6',0,1.53,0,.53,1.06,.079)
    B('ffb244',0,.74,0,.102,.16,.102)
    for(const a of [-1,1]){
     B(iron,a*.119,2.27,0,.074,.064,.16)
     B('25595f',a*.105,2.52,0,.165,.121,.159)
    }
    B(iron,0,1.26,0,.084,2.52,.084);B(green,0,2.46,0,.7,.67,.13)
    B(white,0,2.47,0,.42,.35,.15);B('2977ae',0,1.51,0,.45,.81,.11)
    for(let j=0;j<4;j++)B(white,0,1.72-j*.12,0,.37,.05,.14)
   }else if(type==='telephone'){
    B(iron,0,1.13,-.28,.8,2.25,.08);B(glass,0,1.7,-.19,.71,.86,.1)
    B('4595ad',0,2.28,0,.94,.16,.78);B(white,0,1.33,0,.47,.38,.25)
   }else{
    const c=({post_box:'b03429',charging_station:'248db0',recycling:'29855a',vending_machine:'be4544',telephone:'4483a8',waste_basket:'607a67'})[type]||'828f94'
    const top=type==='charging_station'||type==='vending_machine'?1.74:1.03
    B(c,0,top/2,0,.65,top,.54);B(iron,0,top+.04,0,.7,.09,.59)
    B(white,0,top*.73,0,.53,.21,.56);B(iron,0,top*.74,0,.37,.09,.57)
   }
   continue
  }
  if(kind==='greenhouse'){
   let L=0,a=0
   ring.forEach(([x,z],i)=>{
    const [u,v]=ring[(i+1)%ring.length],d=Math.hypot(x-u,z-v)
    if(d>L){L=d;a=Math.atan2(v-z,u-x)}
   })
   const co=Math.cos(a),si=Math.sin(a)
   const X=ring.map(([x,z])=>x*co+z*si),Z=ring.map(([x,z])=>z*co-x*si)
   const width=Math.max(...Z)-Math.min(...Z)
   const count=Math.max(1,Math.round(width/7.4)),w=width/count*.91
   for(let j=0;j<count;j++){
    const mid=Math.min(...Z)+(j+.5)*width/count
    // Clip each run to the polygon including multi-bay outlines.
    const cuts=[]
    for(let i=0;i<X.length;i++){
     const k=(i+1)%X.length
     if((Z[i]>mid)!==(Z[k]>mid))cuts.push(X[i]+(mid-Z[i])*(X[k]-X[i])/(Z[k]-Z[i]))
    }
    cuts.sort((a,b)=>a-b)
    for(let r=0;r+1<cuts.length;r+=2){
     const l=cuts[r]+.42,u=cuts[r+1]-.42
     if(u-l<2)continue
     const at=(x,i,raise=0)=>{
      const theta=Math.PI*i/10,z=mid+Math.cos(theta)*(w/2+raise)
      return [co*x-si*z,1.39+Math.sin(theta)*(Math.min(2.7,w*.36)+raise),si*x+co*z]
     }
     const patch=(c,...points)=>{
      const v=p.length/3;color.set('#'+c);points.forEach(vertex);idx.push(v,v+1,v+2,v,v+2,v+3)
     }
     const foot=(x,i)=>{const p=at(x,i);p[1]=.03;return p}
     for(const k of [0,10])patch('8cb9b2',foot(l,k),foot(u,k),at(u,k),at(l,k))
     for(let i=0;i<10;i++){
      patch(i%2?'bcded9':'b4d8d5',at(l,i),at(u,i),at(u,i+1),at(l,i+1))
      for(const x of [l,u])patch('a7cdc8',at(x,i),at(x,i+1),foot(x,i+1),foot(x,i))
      for(let t=l;t<u-.1;t+=2.7)patch('668d8b',at(t,i,.04),at(t+.095,i,.04),at(t+.095,i+1,.04),at(t,i+1,.04))
     }
     for(const t of [l,u])block('537f7b',t*co-mid*si,1,t*si+mid*co,.14,2,Math.min(w*.54,2),-a)
    }
   }
   continue
  }
  const factory=kind==='industrial',wall=factory?'afbec5':kind==='commercial'?'d5d9d7':'d8cdb9'
  const shape=ring.map(([x,z])=>new T.Vector2(x,z))
  const triangles=T.ShapeUtils.triangulateShape(shape,[])
  const base=p.length/3
  color.set(factory?'#557a92':'#798484')
  for(const [x,z] of ring)vertex([x,h,z])
  for(const tri of triangles)idx.push(...tri.map(i=>i+base))
  const sign=Math.sign(T.ShapeUtils.area(shape))
  for(let j=0;j<ring.length;j++){
   const [x,z]=ring[j],[u,v]=ring[(j+1)%ring.length],L=Math.hypot(u-x,v-z)
   if(!L)continue
   const a=Math.atan2(z-v,u-x),cx=(x+u)/2,cz=(z+v)/2
   block(wall,cx,h/2,cz,L,h,.12,a)
   block(iron,cx,h,cz,L,.23,.26,a)
   const floors=factory?1:Math.min(20,Math.max(1,Math.round(h/3.3)))
   if(L>3)for(let floor=0;floor<floors;floor++){
    const y=(floor+.56)*h/floors,offset=.098*sign
    block(glass,cx+(v-z)*offset/L,y,cz-(u-x)*offset/L,L-.95,1.47,.05,a)
   }
   if(L>4)for(let k=2.7;k<L-1;k+=3.15)block(white,x+k*(u-x)/L,h/2,z+k*(v-z)/L,.18,h,.32,a)
  }
 }
 unit.dispose()
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(idx);g.computeVertexNormals()
 const mesh=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 mesh.name='화성시 추가 경관';mesh.receiveShadow=true
 return mesh
}
// Keep source row indices stable for routing and labels. Replace only render copies.
export function displayRows(rows,district,fix){
 const output=[]
 for(const [i,row] of rows.entries()){
  const change=fix?.[district+'-'+i]
  if(!change||Math.hypot(row[0][0][0]-change[0][0],row[0][0][1]-change[0][1])>.02){
   output.push(row);continue
  }
  for(const [index,[ring,...holes]] of change[1].entries()){
   // Original facade-edge references are invalid after cutting the outline.
   const copy=[ring,row[1],row[2],index?[row[3]?.[0]||'building','']:row[3],null,row[5]]
   copy.holes=holes
   if(!index){
    copy.businessNames=row.businessNames
    copy.apartmentSign=row.apartmentSign
   }
   output.push(copy)
  }
 }
 return output
}
