import {facade} from './frontage-kit.js?v=street10'
// OSM-derived matches and illustrative scenery. All dimensions are game metres.
import * as T from './game/three.module.js'
const white='f5f1e5',glass='315c73',steel='7d909b',ink='233643',brick='ab5839',jade='236e66'
const stamp=([x,z])=>Math.round(x*10)+','+Math.round(z*10)
export const matchSite=(data,ring)=>data.sites?.[stamp(ring[0])]
function batch(){
 const parts=new Map(),obj=new T.Object3D()
 function add(type,col,x,y,z,w,h,d,yaw=0,roll=0,pitch=0){
  if(!parts.has(type))parts.set(type,[])
  obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(pitch,yaw,roll,'YXZ');obj.updateMatrix()
  parts.get(type).push([obj.matrix.clone(),new T.Color('#'+col)])
 }
 function finish(group){
  for(const [kind,list] of parts){
   const geo=kind===0?new T.BoxGeometry():kind===1?new T.CylinderGeometry(.5,.5,1,10):new T.DodecahedronGeometry(.5)
   const m=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.76}),list.length)
   list.forEach(([matrix,c],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,c)})
   m.receiveShadow=true;m.name='SIA · 시설 상세';group.add(m)
  }
 }
 return {finish,at(x,z,a){
  const c=Math.cos(a),s=Math.sin(a)
  return (col,u,y,t,w,h,d,type=0,roll=0,pitch=0)=>add(type,col,x+u*c+t*s,y,z-u*s+t*c,w,h,d,a,roll,pitch)
 }}
}
export function architecture(){
 const pool=batch()
 let trimLeft=720
 function detail(row,site,civic,clear){
  const [ring,h]=row
  const type=row[3]?.[0]
  const plain=!site&&!civic
  const campus=civic?.kind==='대학'
  if(plain&&(trimLeft<=0||!['apartments','commercial','retail','industrial','warehouse'].includes(type)||row.streetShops?.length||row.businessNames?.size||row[4]||row[3]?.[1]==='롯데백화점'))return
  if(!site&&civic?.kind&&!civic.school&&!campus)return
  const [kind,name,full]=site||[plain?type:campus?'university':civic.school?'school':'office',civic?.name,1]
  const school=kind==='school',clinic=kind==='hospital'||kind==='hallym',church=kind==='chapel'||kind==='namyang',temple=kind==='temple'
  const accent=school?'c68a3e':clinic?'00869b':church?brick:temple?'973d2d':'1d6577'
  let best=0,main=0,sum=0
  for(let i=0;i<ring.length;i++){
   const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length],L=Math.hypot(u-x,v-z)
   sum+=x*v-u*z
   if(L>best){best=L;main=i}
  }
  if(best<4||!sum)return
  if(plain||campus){
   if(best<9||h<3.5)return
   const [x,z]=ring[main],[u,v]=ring[(main+1)%ring.length]
   const a=Math.atan2(z-v,u-x)+(sum>0?Math.PI:0),X=(x+u)/2,Z=(z+v)/2
   const B=pool.at(X,Z,a)
   // Only project onto a facade if its outer edge stays clear of the carriageway.
   const samples=Math.ceil(best/2)
   for(let i=0;i<=samples;i++){
    const t=i/samples
    if(clear&&!clear(x+(u-x)*t+Math.sin(a)*.52,z+(v-z)*t+Math.cos(a)*.52,1.17))return
   }
   const seed=Math.abs(Math.round(7*x+11*z))
   const pieces=[]
   facade((...args)=>pieces.push(args),kind,best-.32,h,seed)
   if(pieces.length<=trimLeft){for(const args of pieces)B(...args);trimLeft-=pieces.length}
   return
  }
  for(let i=0;i<ring.length;i++){
   const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length],L=Math.hypot(u-x,v-z)
   const front=i===main
   if(!front&&(!full||L<9))continue
   const a=Math.atan2(z-v,u-x)+(sum>0?Math.PI:0),X=(x+u)/2,Z=(z+v)/2
   const B=pool.at(X,Z,a),bays=Math.min(24,Math.max(2,Math.floor(L/3.6)))
   if(full&&!civic){
    B(temple?'622e21':church?brick:clinic?'e4ebeb':school?'e7d3b6':'d3d7d2',0,h/2,.14,L,h,.18)
    if(church||temple){
     for(let j=0;j<bays;j++){
      const q=L*((j+.5)/bays-.5)
      B(temple?'dba66b':'35495a',q,h*.52,.27,L/bays*(temple?.61:.34),h*.65,.12)
      B(temple?'892f22':'89422f',q-L/bays*.44,h*.49,.36,.28,h*.98,.47)
      if(church)B('de9d58',q,h*.52,.36,.09,h*.65,.07)
     }
     if(temple)for(let j=0;j<4;j++)B([jade,'a23b23','377268',ink][j],0,h-.61+j*.22,.53,L+.8+j*.25,.23,.7+.26*j)
    }else{
     const floors=Math.min(18,Math.max(1,Math.round(h/3.55))),rise=h/floors
     for(let f=0;f<floors;f++){
      const y=(f+.55)*rise
      B(clinic?'326989':glass,0,y,.26,L-.65,rise*.57,.09)
      B('8ab5bf',0,y+rise*.18,.32,L-.72,.16,.06)
      B(f===0?accent:white,0,y-rise*.32,.4,L,.16,.52)
     }
     for(let j=1;j<bays;j++)B(school&&j%4===0?accent:white,L*(j/bays-.5),h/2,.35,j%4===0?.52:.14,h,.35)
     B(accent,0,h+.09,.21,L+.21,.28,.51)
    }
   }
   if(full&&kind==='hallym'){
    for(let j=0;j<3;j++)B('d8e6ec',j*(L*.072)-L*.35,h*.5,.6,.41,h,.8)
    B('4f818e',0,h+.8,.18,L,.92,.52)
   }
   if(full&&temple){
    for(let j=0;j<10;j++){
     const t=(j+.5)/10-.5
     B('37454e',L*t,h+.53+1.5*t*t,.24,L*.102,.27,2,0,0,.22)
    }
   }
   if(!front)continue
   if(full&&(school||clinic)&&L>=9)facade(B,kind,L-.32,h,Math.abs(Math.round(X+Z)))
   const W=Math.min(7,L*.55),height=Math.min(3.33,h*.69)
   if(!full){B(accent,0,height,.31,Math.min(3,W),.72,.22)}
   else{
    const depth=clear(X+Math.sin(a)*1.8,Z+Math.cos(a)*1.8,.6)?2.25:.73
    B(ink,0,height*.5,.45,W,height,.34)
    for(let j=-1;j<=1;j++)B('75a4b2',j*W*.312,height*.48,.69,W*.285,height*.9,.12)
    B(accent,0,height+.14,.51+depth/2,W+.48,.33,depth)
    for(const s of [-1,1]){
     B(white,s*W*.47,height/2,depth+.24,.21,height,.21,1)
     B('e4c28d',s*.12,1.26,.8,.05,.67,.08)
    }
   }
   if(clinic){
    const y=full?Math.max(height+.77,h-.93):height
    B('147a8d',0,y,.85,1.36,1.36,.19)
    B(white,0,y,.97,.28,.95,.07);B(white,0,y,.98,.96,.28,.07)
   }else if(school&&full){
    const y=h+.76
    B(accent,0,h+.25,.25,3,3,.77)
    B(white,0,y,.72,1.7,.18,1.7,1,0,Math.PI/2)
    B(ink,0,y+.25,.85,.064,.55,.05);B(ink,.17,y,.85,.39,.069,.05)
   }else if(church&&full){
    for(const s of kind==='namyang'?[-1,1]:[1]){
     const q=s*W*.68
     B(brick,q,h*.68,.41,W*.3,h*1.36,1.47)
     B(ink,q,h*1.18,1.17,.49,h*.24,.09)
     B('d4b17a',q,h*1.36+.7,.52,.13,1.6,.15)
     B('d4b17a',q,h*1.36+.89,.52,.83,.12,.15)
    }
    if(kind==='namyang')for(let j=0;j<18;j++){
     const t=(j+.5)*Math.PI/18,r=Math.min(L*.38,9)
     B('b17a4c',r*Math.cos(t),h+r*Math.sin(t),-4,r*.183,.28,8,0,t-Math.PI/2)
    }
   }else if(!temple&&full){
    for(let j=-2;j<=2;j++)B(white,j*W*.18,h*.5+height*.5,.58,.11,Math.max(.2,h-height),.53)
   }
  }
 }
 return {detail,finish:pool.finish}
}
function roadside(pool,[kind,x,z,a,L]){
 const B=pool.at(x,z,a)
 if(kind===0||kind===3){
  const power=kind===3,h=power?9.6:5.8
  B(power?'afb0a9':'737e81',0,h/2,0,.25,h,.25,1)
  B(steel,0,.26,0,.48,.52,.48,1)
  for(let i=0;i<5;i++)B(i%2?ink:'f3c43f',0,.71+.19*i,0,.28,.18,.28,1)
  if(power){
   for(const y of [7.7,9.15]){
    B(ink,0,y,0,.15,.14,2.42)
    for(const t of [-1,0,1])B('ccded3',0,y+.18,t,.19,.34,.19,1)
   }
   B(steel,0,6.86,.49,.63,1.18,.63,1)
   for(const y of [6.37,6.93,7.41])B('50646b',0,y,.49,.69,.07,.69,1)
   B('486580',0,2.25,-.16,.21,.34,.044)
  }else{
   B('a9b8be',0,5.81,-2.01,.09,.052,4.12)
   for(const y of [1.76,2.92,5.63])B('526770',0,y,0,.315,.112,.315,1)
   B('d7dee0',0,2.51,.146,.16,.35,.041)
   // Extra mast fixtures are unlit. The traffic controller owns active lenses.
   B(steel,0,5.66,-2.01,.13,.14,4.22)
   B(steel,0,5.37,-1.29,.07,.06,2.68,0,0,.22)
   B(ink,0,5.22,-3.03,.36,.72,1.89)
   for(let i=-1;i<=1;i++){
    B('465559',.2,5.22,-3.03+i*.54,.09,.42,.42,2)
    B(ink,.33,5.49,-3.03+i*.54,.45,.09,.49)
   }
   B('485159',0,2.45,-.38,.3,.78,.48)
  }
 }else if(kind===4){
  const N=Math.max(1,Math.floor(L/7))
  for(let j=0;j<N;j++){
   const X=L*((j+.5)/N-.5),h=3.8+Math.abs(Math.sin(x+j*7))*.95
   B('726047',X,h*.37,0,.25,h*.74,.25,1)
   for(const s of [-1,1]){
    B('70533d',X+s*.32,h*.57,0,.14,1.48,.14,1,-s*.48)
    B(j%2?'547b3f':'4a7946',X+s*.65,h*.84,s*.21,2.07,2.54,2.35,2)
   }
   B(j%2?'87a74d':'74a257',X,h*1.06,0,2.61,2.5,2.49,2)
   B('97af57',X-.36,h*1.16,.32,1.77,1.61,1.8,2)
   B('61523b',X,.2,0,1.17,.15,1.17,1)
  }
 }else{
  const sound=kind===1,n=Math.ceil(L/(sound?3.2:4.6)),w=L/n
  B('898f8c',0,.34,0,L,.67,.57)
  if(sound){
   for(let j=0;j<=n;j++)B('59717b',j*w-L/2,2.19,0,.14,4.34,.41)
   for(let j=0;j<n;j++){
    const t=(j+.5)*w-L/2
    B(j%2?'8bb4bc':'a5c9c9',t,2.39,0,w-.13,3.48,.14)
    for(let k=0;k<4;k++)B('507784',t,.92+k*.91,0,w,.09,.23)
    B('c8dfdd',t,3.41,0,w-.25,.12,.18)
   }
   B(steel,0,4.21,0,L,.13,.33)
  }else{
   for(let j=0;j<n;j++){
    const t=(j+.5)*w-L/2
    for(let k=0;k<4;k++)B(['9c9c90','adada3','b5b4a8','a4a496'][(k+j)%4],t,.76+.56*k,.074*k,w-.04,.54,.56)
    B('4e5652',t,1.11,-.25,.15,.15,.16)
   }
   B('cecec0',0,2.79,.21,L,.16,.72)
  }
 }
}
const blockBounds=new WeakMap()
function collision(block,X,Z,c,s,len,radius){
 const plot=block.userData.surveyPlot
 let bounds=blockBounds.get(block)
 if(!bounds){
  bounds=[]
  for(const row of plot.buildings){
   const ring=row[0]
   if(row[2]||!ring.length)continue
   let a=Infinity,b=Infinity,u=-Infinity,v=-Infinity
   for(const [x,z] of ring){a=Math.min(a,x);b=Math.min(b,z);u=Math.max(u,x);v=Math.max(v,z)}
   bounds.push([a,b,u,v])
  }
  blockBounds.set(block,bounds)
 }
 for(const [a,b,u,v] of bounds){
  if(Math.abs(X-(a+u)/2)>(u-a+Math.abs(c)*len)/2+radius||Math.abs(Z-(b+v)/2)>(v-b+Math.abs(s)*len)/2+radius)continue
  if(Math.abs((X-(a+u)/2)*s+(Z-(b+v)/2)*c)<(Math.abs(s)*(u-a)+Math.abs(c)*(v-b))/2+radius)return true
 }
 return false
}
export function roadTour(source,driver){
 const cells=new Map(),visible=new Map(),checked=new Set(),rejected=new Set(),filled=new Set()
 const key=(i,j)=>i*10000+j,tile=160
 for(const item of source.features||[]){
  const id=key(Math.floor(item[1]/tile),Math.floor(item[2]/tile))
  if(!cells.has(id))cells.set(id,[])
  cells.get(id).push(item)
 }
 const group=new T.Group(),info=document.createElement('output')
 info.id='tourCheck'
 info.style.cssText='position:fixed;z-index:9;left:50%;transform:translateX(-50%);bottom:calc(108px + env(safe-area-inset-bottom));pointer-events:none;font:600 12px system-ui;white-space:nowrap;background:#102f41db;color:white;padding:6px 10px;border-radius:10px'
 info.hidden=true;document.body.append(info)
 let prev='',active=false
 function draw(scene,x,z){
  if(group.parent!==scene){scene.add(group);prev=''}
  const i=Math.floor(x/tile),j=Math.floor(z/tile)
  const blocks=scene.children.filter(b=>b.visible&&b.userData.surveyPlot)
  const touring=!!(driver.touring||driver.destinationDrive)
  info.hidden=!touring
  const state=key(i,j)+'/'+blocks.map(m=>m.id).join()+Boolean(touring)
  if(state===prev)return
  prev=state
  // Re-test the visible design against newly loaded road and building blocks.
  const keep=new Set()
  for(let u=i-2;u<=i+2;u++)for(let v=j-2;v<=j+2;v++){
   const id=key(u,v),list=cells.get(id)
   if(!list)continue
   keep.add(id)
   const good=[]
   for(const item of list){
    const [kind,X,Z,a,len,gap]=item
    const c=Math.cos(a),s=Math.sin(a)
    let safe=true
    for(const block of blocks){
     if(collision(block,X,Z,c,s,len,kind===4?1.65:.85)){safe=false;break}
     if(!block.roadClear)continue
     const n=Math.ceil(len/1.6)||1
     for(let l=0;l<=n;l++){
      const d=len*(l/n-.5)
      if(!block.roadClear(X+d*c,Z-d*s,kind===4?1.6:.78)){safe=false;break}
     }
     if(!safe)break
    }
    if(touring){
     checked.add(item)
     if(!safe){rejected.add(item);filled.delete(item)}
     else {rejected.delete(item);if(gap)filled.add(item)}
    }
    if(safe)good.push(item)
   }
   const old=visible.get(id)
   if(old&&old.items.length===good.length&&old.items.every((item,index)=>item===good[index]))continue
   if(old)release(old)
   const pool=batch(),node=new T.Group()
   for(const item of good)roadside(pool,item)
   pool.finish(node);group.add(node);visible.set(id,{items:good,node})
  }
  for(const [id,item] of visible)if(!keep.has(id)){release(item);visible.delete(id)}
  if(touring||active)info.textContent='점검 '+checked.size+'곳 · 빈 곳 보완 '+filled.size+' · 겹침 제외 '+rejected.size
  active=Boolean(touring)
 }
 function release({node}){
  for(const m of node.children){m.geometry.dispose();m.material.dispose();m.dispose()}
  group.remove(node)
 }
 return draw
}
export function tourBounds(net,data){
 if(!data||net.points.length!==data.n||net.edges.length!==data.count||!data.anchors.every(([i,x,y])=>net.points[i][0]===x&&net.points[i][1]===y))return false
 net.tourExcluded=new Set(data.blocked.map(i=>net.edges[i]))
 return true
}
