import {finish} from './surface-light.js?v=hd3';
export function startDetail(T,scene,car,buildings){
 const box=new T.BoxGeometry(),Attr=box.attributes.position.constructor
 function solid(parent,geo,material,x=0,y=0,z=0){
  const mesh=new T.Mesh(geo,material);mesh.position.set(x,y,z);parent.add(mesh);return mesh
 }
 function label(parent,text,x,y,z,w,h,yaw,bg,fg){
  const c=document.createElement('canvas');c.width=1024;c.height=192
  const ctx=c.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,1024,192)
  ctx.font='bold 127px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=fg;ctx.fillText(text,512,96,950)
  const map=new T.CanvasTexture(c);map.colorSpace='srgb'
  solid(parent,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}),x,y,z).rotation.y=yaw
 }
 const blocks=new Map()
 function tile(color,x,y,z,w,h,d,yaw=0){
  if(!blocks.has(color))blocks.set(color,[])
  const obj=new T.Group();obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.y=yaw;obj.updateMatrix();blocks.get(color).push(obj.matrix)
 }
 for(const i of [890,891,892,1075,922]){
  const [ring,height]=buildings[i]||[]
  if(!ring||!ring.every(([x,z])=>x>=-65&&x<40&&z>180&&z<410))continue
  const park=i===8287
  const dir=Math.sign(ring.reduce((v,[x,z],j)=>{const [a,b]=ring[(j+1)%ring.length];return v+x*b-z*a},0))
  ring.forEach(([x,z],j)=>{
   const [a,b]=ring[(j+1)%ring.length],len=Math.hypot(a-x,b-z),dx=(a-x)/len,dz=(b-z)/len
   if(len<8||dz*dir>0.1||dx*dir>.15)return
   function facade(color,t,y,depth,w,h,d){tile(color,x+t*dx+dz*dir*depth,y,z+t*dz-dx*dir*depth,w,h,d,-Math.atan2(dz,dx))}
   const count=Math.ceil(len/(park?3.5:4.3)),step=len/count
   if(park){
    facade('#23373e',len/2,4.94,.25,len,3.65,.22)
    for(let k=0;k<count*3;k++)facade('#a6b3b0',(k+.5)*step/3,5,.52,.14,3.25,.44)
    for(const y of [3.38,6.8])facade('#e3dfd3',len/2,y,.55,len,.39,.85)
    for(let k=0;k<count;k++)facade('#536066',(k+.5)*step,1.77,.33,.23,3.3,.42)
    return
   }
   const floors=Math.round((height-5)/3.25),pitch=(height-5)/floors
   facade('#ccd1cc',len/2,(height+5)/2,.17,len,height-5,.16)
   for(let k=0;k<count;k++){
    const t=(k+.5)*step
    facade(k%4===0?'#485c69':'#e7e5de',k*step+.21,(height+5)/2,.46,.41,height-5,.46)
    for(let f=0;f<floors;f++){
     const y=5+(f+.52)*pitch
     facade(['#688394','#476173','#839ca8','#587889'][(k*17+f*7+i+f*k)%4],t,y,.32,step-.7,pitch*.7,.12)
     facade('#c4cbcd',t+.13,y,.42,.08,pitch*.7,.1)
    }
   }
   facade('#eae9e2',len/2,height-.25,.47,len,.65,.78)
  })
 }
 label(scene,'P   동탄역 그린파킹파크',-55.06,5.15,311,15,2.3,-Math.PI/2,'#133943','#f8fff7')
 label(scene,'P   그린파킹파크',-33,5.15,328.3,12,2.1,0,'#133943','#f8fff7')
 // Planting strip along the open west side, clear of the junction.
 for(let z=330;z>=252;z-=9){
  tile('#a7aa9a',-81.6,.25,z,2.65,.13,9)
  tile('#788852',-82,.34,z,1.55,.12,8.94)
  tile('#6d6255',-82,2.15,z,.19,3.7,.19)
 }
 const crowns=new T.InstancedMesh(new T.SphereGeometry(1,9,7),new T.MeshStandardMaterial({color:'#59753c',roughness:.92}),27)
 for(let i=0;i<27;i++){
  const obj=new T.Group(),side=i%3-1
  obj.position.set(-82+side*.65,4.65-Math.abs(side)*.9,330-9*Math.floor(i/3)+Math.sin(i)*.52)
  obj.scale.set(1.15,1.58+.3*Math.cos(i),1.42);obj.updateMatrix();crowns.setMatrixAt(i,obj.matrix)
 }
 finish(crowns.material,'leaf');
 crowns.receiveShadow=true;crowns.castShadow=true;scene.add(crowns)
 for(const [color,matrices] of blocks){
  const m=new T.InstancedMesh(box,new T.MeshStandardMaterial({color,roughness:.55}),matrices.length)
  matrices.forEach((v,i)=>m.setMatrixAt(i,v));m.receiveShadow=true;m.castShadow=true;scene.add(m)
 }
 if(car.userData.studioKind===20)return
 // Keep animated wheels, mirrors and lighting. Build curved body sections in vehicle metres.
 for(const o of car.children)o.visible=/wheel|mirror|headlight|rear.?light|rear.?diffuser/i.test(o.name)
 const paint=new T.MeshPhysicalMaterial({color:'#cb1128',metalness:.48,roughness:.28,clearcoat:1,clearcoatRoughness:.12})
 const dark=new T.MeshStandardMaterial({color:'#161f27',metalness:.55,roughness:.29})
 const glass=new T.MeshStandardMaterial({color:'#233845',metalness:.69,roughness:.23,envMapIntensity:1.2})
 function shell(rows,mat){
  const points=[],idx=[],n=24
  for(const [z,y,w,h] of rows){
   const base=points.length/3
   for(let k=0;k<n;k++){
    const a=k*2*Math.PI/n,curve=v=>Math.sign(v)*Math.pow(Math.abs(v),.54)
    points.push(w*curve(Math.cos(a)),y+h*curve(Math.sin(a)),z)
    const u=base+k,v=base+(k+1)%n
    if(base)idx.push(u-n,v-n,u,v-n,v,u)
   }
  }
  const end=points.length/3-n
  for(let k=1;k<n-1;k++)idx.push(0,k+1,k,end,end+k,end+k+1)
  const geo=new T.BufferGeometry();geo.setAttribute('position',new Attr(new Float32Array(points),3));geo.setIndex(idx);geo.computeVertexNormals()
  solid(car,geo,mat).castShadow=true
 }
 shell([[-2.1,.53,.85,.22],[-2.02,.57,.97,.3],[-1.65,.62,1.055,.36],[-1.27,.63,1.06,.39],[-.7,.58,.99,.34],[.54,.58,.98,.33],[1.32,.57,1.05,.35],[1.8,.54,.99,.29],[2.16,.47,.88,.19]],paint)
 shell([[-1.65,.89,.67,.05],[-1.05,.99,.79,.21],[-.56,1.06,.79,.32],[.11,1.06,.76,.32],[.56,.98,.77,.23],[1.15,.86,.81,.035]],glass)
 shell([[-.82,1.27,.6,.038],[-.49,1.35,.696,.064],[.06,1.35,.69,.062],[.31,1.29,.64,.04]],paint)
 function part(mat,x,y,z,w,h,d){const m=solid(car,box,mat,x,y,z);m.scale.set(w,h,d);return m}
 part(dark,0,.615,-2.108,1.73,.18,.04)
 const led=new T.MeshStandardMaterial({color:'#ff2437',emissive:'#da000b'})
 for(const side of [-1,1]){
  part(led,side*.58,.648,-2.14,.5,.03,.026).name='RearLightBar'
  part(led,side*.665,.59,-2.14,.33,.016,.026)
  part(led,side*.823,.619,-2.14,.018,.067,.026)
 }
 label(car,'S  I  A',0,.622,-2.145,.36,.075,Math.PI,'#131a20','#eeeeee')
 for(let i=0;i<4;i++)part(dark,0,.986-i*.022,-1.48-i*.088,1.13-i*.046,.014,.046)
 for(let i=-2;i<=2;i++)part(dark,i*.18,.274,-2.177,.023,.13,.1)
 part(paint,0,.866,-1.98,1.78,.036,.19)
 label(car,'S I A    09',0,.446,-2.137,.53,.129,Math.PI,'#e7eced','#121f24')
 for(const side of [-1,1]){
  part(paint,side*.77,1.088,-.91,.1,.07,.85).rotation.x=-.48
  part(dark,side*.79,1.08,-.25,.043,.43,.068)
  part(dark,side*.99,.25,0,.11,.085,1.9)
  for(const x of [.59,.76])solid(car,new T.CylinderGeometry(.07,.07,.16,16),dark,side*x,.31,-2.147).rotation.x=Math.PI/2
 }
 // Rear glass heater, dark window surround and a high-mounted stop light.
 for(let i=0;i<6;i++)part(dark,0,1.205-i*.037,-1.044-i*.093,1.12-i*.035,.004,.009)
 part(dark,0,1.234,-.983,.66,.041,.074)
 part(led,0,1.236,-1.025,.55,.019,.012)
 for(const side of [-1,1]){
  part(dark,side*.795,.34,-2.102,.201,.042,.05)
  part(led,side*.795,.34,-2.132,.152,.019,.014)
 }
 car.scale.x=.89
}
