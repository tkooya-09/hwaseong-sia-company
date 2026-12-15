import * as T from './game/three.module.js'
let heights,names={},W,H
const cells=new Map(),key=(x,z)=>Math.floor(x/300)*10000+Math.floor(z/300)
export function install([dem,places,rivers]){
 names=places.names||{}
 if(dem.data){W=dem.w;H=dem.h;heights=Uint8Array.from(atob(dem.data),c=>c.charCodeAt(0))}
 for(const [w,...pts] of rivers.lines||[])for(let i=2;i<pts.length;i+=2){
  const [x,z,u,v]=pts.slice(i-2,i+2),n=Math.ceil(Math.hypot(u-x,v-z)/35)
  for(let j=0;j<n;j++){
   const dx=(u-x)/n,dz=(v-z)/n,a=x+j*dx,b=z+j*dz,id=key(a,b)
   if(!cells.has(id))cells.set(id,[])
   cells.get(id).push([a,b,dx,dz,w])
  }
 }
}
// Warehouse footprint anchors from OSM, also indexed for overlapping game tiles.
const warehouses=new Set([[2488.0, 3158.6], [2487.75, 3159.0], [1421.3, 4831.2], [1480.25, 4855.0], [2871.3, 3266.6], [2986.75, 3173.0], [3582.25, 3355.75], [3460.1, 3182.0], [-32814.0, 4640.5], [-30.6, 4780.3], [1.75, 4830.0], [66.75, 4738.25], [-0.3, 4640.3], [-10.75, 4712.75], [-42.1, 4658.5], [232.2, 4621.3], [230.25, 4724.75], [78.5, 4741.4], [95.25, 4772.25]].map(pt=>pt.join()))
export function identify(row){
 const [ring,h,skip,detail]=row
 if(skip||!ring.length||row.apartmentSign||row.stationShop)return
 if(warehouses.has(ring[0].join())&&!row.streetShops?.length)row[3]=["warehouse",detail?.[1]||""]
 const match=names[ring[0].map(x=>Math.round(x*10)).join()]
 if(!match)return
 const [name,stores]=match
 const known=new Set([detail?.[1],...(row.businessNames||[]),...(row.streetShops||[]).flatMap(s=>[s.name,s.text])].filter(Boolean).map(s=>s.replace(/\s/g,'')))
 for(const text of [name,...stores]){
  const id=text.replace(/\s/g,'')
  if(!id||known.has(id))continue
  known.add(id)
  if(text===name&&!row[3]?.[1]&&!row.streetShops?.length)row[3]=[detail?.[0]||'building',name]
  else (row.businessNames??=new Set()).add(text)
 }
}
export function works(batch,quad,x,z,u,v,h,side,clear,warehouse,secondary){
 const L=Math.hypot(u-x,v-z),dx=(u-x)/L,dz=(v-z)/L
 const at=(t,y,d)=>[x+dx*t+dz*side*d,y,z+dz*t-dx*side*d]
 const seed=Math.abs(Math.round(x*7+z*19)),dock=warehouse||L>32&&seed%3!==1
 const trim=['#16637b','#34517f','#28736c','#a75034','#677383'][seed%5]
 const plate=(c,a,b,y,t,d)=>quad(batch,new T.Color(c),at(a,y,d),at(b,y,d),at(b,t,d),at(a,t,d))
 function box(c,a,b,y,t,d){
  plate(c,a,b,y,t,d)
  const shade=new T.Color(c).multiplyScalar(.68)
  for(const p of [a,b])quad(batch,shade,at(p,y,.06),at(p,y,d),at(p,t,d),at(p,t,.06))
  for(const p of [y,t])quad(batch,shade,at(a,p,.06),at(b,p,.06),at(b,p,d),at(a,p,d))
 }
 const pale=['#d2d9da','#b1c5cd','#d5d9cd','#ded5c1','#c5cbd3'][seed%5]
 plate(pale,0,L,0,h-.08,.032)
 if(secondary){
  const step=L/Math.min(15,Math.max(1,Math.ceil(L/5)))
  plate('#536471',0,L,0,.56,.05)
  box(trim,0,L,h-.55,h-.12,.18)
  for(let i=0;i<L-.01;i+=step){
   box('#96a4ae',i,i+.13,.45,h-.56,.115)
   if(step<2.2)continue
   const y=h*.56
   plate('#345462',i+.42,i+step-.32,y,y+1.15,.064)
   plate('#7495a1',i+.42,i+step-.32,y+.8,y+1.15,.07)
   for(let j=1;j<=3;j++)plate('#d6e4e6',i+j*step/4,i+j*step/4+.08,y,y+1.15,.08)
   box('#e2e6e5',i+.32,i+step-.22,y-.1,y,.19)
  }
  return
 }
 const top=Math.min(h*.65,4.8),bays=Math.max(1,Math.min(7,Math.floor((L-3)/(dock?6:10)))),span=(L-2)/bays
 plate('#54616a',0,L,0,.48,.05)
 box(trim,0,L,h-.63,h-.12,.23)
 for(let i=0;i<bays;i++){
  const mid=1+(i+.5)*span,r=Math.min(span*.37,2.15),a=mid-r,b=mid+r
  if(!dock&&i>0){
   plate('#274958',mid-span*.4,mid+span*.4,1.35,top,.09)
   for(let k=-2;k<=2;k++)plate('#cddbdc',mid+k*span*.16,mid+k*span*.16+.09,1.35,top,.11)
   plate('#dce4e4',mid-span*.4,mid+span*.4,top-.6,top-.52,.13)
   continue
  }
  const base=dock?.75:.08
  plate('#303b46',a-.28,b+.28,.05,top+.2,.09)
  plate('#a5b4bc',a,b,base,top,.13)
  for(let y=base+.29;y<top-.05;y+=.41)plate('#727d88',a,b,y,y+.046,.15)
  for(let k=-1;k<=1;k++)plate('#294658',mid+k*r*.6-r*.21,mid+k*r*.6+r*.21,top-.87,top-.49,.16)
  for(const p of [a-.14,b+.14]){
   box('#283943',p-.14,p+.14,.04,top+.16,.32)
   for(let j=0;j<3;j++)plate('#ffc04c',p-.139,p+.139,.28+j*.42,.49+j*.42,.33)
  }
  const [X,,Z]=at(mid,0,1.28)
  const depth=clear(X,Z,.65)&&[a,b].every(p=>{const [m,,n]=at(p,0,1.28);return clear(m,n,.65)})?1.24:.36
  box(trim,a-.48,b+.48,top+.14,top+.33,depth)
  plate('#fff2bf',mid-.65,mid+.65,top+.17,top+.28,depth+.01)
 }
}
export function alt(x,z){
 if(!heights)return 0
 const a=Math.min(W-1.001,Math.max(0,(x+54000)/120)),b=Math.min(H-1.001,Math.max(0,(z+18000)/120))
 const i=Math.floor(a),j=Math.floor(b),k=j*W+i,t=a-i,s=b-j
 return 2*((heights[k]*(1-t)+heights[k+1]*t)*(1-s)+(heights[k+W]*(1-t)+heights[k+W+1]*t)*s)
}
// A shared tangent plane keeps traffic, roads and bridges together near the camera.
// Project the DEM onto the mapped tangent. Blend two baselines to reduce
// stair steps from the 120 m grid and suppress hillside crossfall on roads.
export function roadGradient(x,z,dx,dz){
 const derivative=(u,v,r)=>(alt(x+r*u,z+r*v)-alt(x-r*u,z-r*v))/(2*r)
 const along=.65*derivative(dx,dz,65)+.35*derivative(dx,dz,155)
 const grade=.08*Math.tanh(along/.08)
 const bank=.012*Math.tanh(derivative(-dz,dx,120)/.08)
 return {gx:grade*dx-bank*dz,gz:grade*dz+bank*dx,grade}
}
export function relief(scene,camera,x,z,dx,dz,off,walkingPlane){
 if(off||!heights)return
 const {gx,gz}=walkingPlane||roadGradient(x,z,dx,dz)
 const grade=gx*dx+gz*dz
 scene.matrixAutoUpdate=false
 scene.matrix.set(1,0,0,0,gx,1,gz,-x*gx-z*gz,0,0,1,0,0,0,0,1)
 scene.matrixWorldNeedsUpdate=true
 camera.position.y+=(camera.position.x-x)*gx+(camera.position.z-z)*gz
 camera.rotateX(.8*grade)
 return grade
}
export function resetRelief(scene){
 scene.matrixAutoUpdate=true;scene.updateMatrix()
}
export function ridges(scene){
 if(!heights)return null
 const count=384,group=new T.Group()
 scene.add(group)
 const layers=[780,1400,2300].map((radius,j)=>{
  const geo=new T.PlaneGeometry(1,1,count,1),attr=geo.attributes.position
  const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({color:[0x5f805c,0x6b8777,0x8297a0][j],side:T.DoubleSide}))
  mesh.frustumCulled=false;group.add(mesh)
  return {radius,geo,attr}
 })
 let X=Infinity,Z=Infinity
 return (x,z)=>{
  group.position.set(x,0,z)
  if(Math.hypot(x-X,z-Z)<12)return
  X=x;Z=z
  const base=alt(x,z)
  for(const {radius,geo,attr} of layers){
   for(let i=0;i<=count;i++){
    const a=i*Math.PI*2/count,c=Math.cos(a),s=Math.sin(a)
    let h=0
    for(let r=radius-250;r<=radius+550;r+=100)h=Math.max(h,(alt(x+c*r,z+s*r)-base)*radius/r)
    attr.setXYZ(i,c*radius,h,s*radius);attr.setXYZ(i+count+1,c*radius,-14,s*radius)
   }
   attr.needsUpdate=true;geo.computeVertexNormals()
  }
 }
}
export function waterways(){
 const group=new T.Group(),mats=['#508896','#759e9c','#b1b18a','#758f51'].map(color=>new T.MeshLambertMaterial({color,side:T.DoubleSide}))
 let prev
 return (scene,x,z)=>{
  if(group.parent!==scene)scene.add(group)
  const id=key(x,z)
  if(id===prev)return
  prev=id
  for(const m of group.children)m.geometry.dispose()
  group.clear()
  const pos=mats.map(()=>[])
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(const [a,b,dx,dz,w] of cells.get(id+i*10000+j)||[]){
   const len=Math.hypot(dx,dz),nx=-dz/len,nz=dx/len
   const p=(t,k,y)=>[a+dx*t+nx*k,y,b+dz*t+nz*k]
   const strip=(index,l,r,y,h)=>pos[index].push(...p(0,l,y),...p(1,l,y),...p(1,r,h),...p(0,l,y),...p(1,r,h),...p(0,r,h))
   strip(0,-w*.78,w*.78,.046,.046)
   for(const s of [-1,1]){
    strip(1,s*w*.78,s*w,.046,.05)
    strip(2,s*w,s*(w+.36),.05,.19)
    strip(3,s*(w+.36),s*(w+.85),.19,.035)
   }
  }
  pos.forEach((v,i)=>{
   if(!v.length)return
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals()
   group.add(new T.Mesh(g,mats[i]))
  })
 }
}
