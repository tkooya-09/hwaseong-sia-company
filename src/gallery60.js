// The visitor galleries are fictional exhibits, not floor plans of public buildings.
export const galleries=new Map([
 ['lake',['달빛 수변관','wave','호수와 빛의 물결']],
 ['yeoul',['반석산 정원관','leaf','숲과 정원 산책']],
 ['central',['도시숲 전시관','leaf','공원 속 작은 숲']],
 ['jebu',['제부 바닷길관','boat','섬으로 가는 길']],
 ['gung',['궁평 낙조관','boat','노을과 어선']],
 ['marina',['전곡 요트관','boat','돛과 바람']],
 ['fossil',['공룡알 탐구관','egg','둥지와 알']],
 ['wetland',['습지 생태관','leaf','갈대와 물가 식물']],
 ['garden',['우리꽃 온실','leaf','꽃과 잎의 생김새']],
 ['royal',['왕릉 건축관','roof','숲과 전통 건축']],
 ['temple',['용주사 건축관','roof','기와와 처마']],
 ['jeam',['제암리 기억관','memory','기억의 빛']],
 ['dangseong',['당성 역사관','roof','성곽과 옛 건축']],
 ['botong',['보통리 수변관','wave','물결과 산책길']],
 ['pinebeach',['해송 전시관','leaf','바다와 소나무']]
])
export const galleryRoute=[[0,6],[-4.6,6],[-4.6,-5.5],[4.6,-5.5],[4.6,6]]
export function galleryFloor(x,z){
 if(Math.abs(x)>7.25||Math.abs(z)>7.4||Math.abs(x)<2.7&&Math.abs(z)<2.6)return null
 if(Math.abs(x)>5.7&&Math.abs(z)<4.5)return null
 return .03
}
export function galleryScene(T,id){
 const [name,kind,caption]=galleries.get(id)
 const scene=new T.Scene(),batches=new Map(),v=(...p)=>new T.Vector3(...p)
 const box=new T.BoxGeometry(),post=new T.CylinderGeometry(.5,.5,1,16),orb=new T.SphereGeometry(.5,16,12)
 const sea=kind==='boat'||kind==='wave',warm=kind==='roof'||kind==='memory'
 const accent=sea?0x125771:warm?0x783830:0x22584a,brass=0xdca95b,oak=0xa46a45
 function put(color,x,y,z,w,h,d,g=box,rz=0,ry=0){
  const key=g.id+'-'+color
  if(!batches.has(key))batches.set(key,{g,color,rows:[]})
  batches.get(key).rows.push(new T.Matrix4().compose(v(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry,rz,'YXZ')),v(w,h,d)))
 }
 scene.background=new T.Color(0xe7e4db)
 scene.add(new T.HemisphereLight(0xfff9e7,0xb0c5d1,1.98))
 const key=new T.DirectionalLight(0xffecd3,1.65)
 key.position.set(6,9,3);scene.add(key)
 for(let i=-8;i<8;i++)for(let j=-8;j<8;j++)put((i+j)%2?0xdccfbb:0xe5d9c8,i+.5,-.06,j+.5,.99,.16,.99)
 put(0xf5eddb,0,5.65,0,16.5,.18,16.5)
 for(let i=-7;i<=7;i+=2){
  put(oak,i,5.4,0,.13,.28,16)
  put(0xfff7cd,i+.25,5.44,0,.18,.08,15)
 }
 for(const side of [-1,1]){
  put(accent,0,2.76,side*8,16,5.6,.2)
  put(0xf0e7d8,side*8,2.76,0,.2,5.6,16)
  for(let j=-7;j<=7;j++){
   put(oak,side*7.84,2.72,j,.18,5.5,.1)
   if(Math.abs(j)>4)put(oak,j,2.75,side*7.84,.15,5.5,.18)
  }
  for(const z of [-3,0,3]){
   const x=side*6.75
   put(0xf8eee1,x,.44,z,1,.85,2.35)
   put(brass,x,.9,z,1.15,.09,2.5)
   put(accent,side*7.69,2.29,z,.09,2.28,2.45)
   for(let j=-2;j<=2;j++){
    const h=1.3+.44*Math.cos(z+j+name.length)
    put(j%2?brass:0xe4e7d4,x,1+h/2,z+j*.34,.17,h,.17,post)
    put(j%2?0xf1bc78:0x76bcaa,x,1+h,z+j*.34,.32,.35,.32,orb)
   }
  }
  put(brass,side*3.52,.031,0,.04,.014,9)
  put(brass,0,.031,side*4.5,7.08,.014,.04)
 }
 put(accent,0,.41,0,4.4,.8,4.2)
 put(brass,0,.85,0,4.55,.12,4.35)
 put(0xfff1d0,0,.96,0,4.58,.13,4.38)
 if(kind==='boat'){
  put(0x377f9a,0,1.08,0,4.24,.08,4)
  for(let j=0;j<5;j++)put(j===4?0xece3c7:0x964727,0,1.18+j*.12,0,2.4+j*.32,.14,.8+j*.16)
  put(oak,0,2.98,0,.09,3.25,.09,post)
  for(let i=0;i<28;i++)for(const s of [-1,1]){
   const w=(1-i/28)*(s===1?1.44:1.14)
   put(s===1?0xfff5d8:0xf48a51,s*(w/2+.08),1.94+i*.083,0,w,.09,.08)
  }
 }else if(kind==='leaf'){
  for(let i=0;i<13;i++){
   const a=i*2.4,x=Math.cos(a)*Math.sqrt(i)*.46,z=Math.sin(a)*Math.sqrt(i)*.46,h=1.9+Math.cos(i)*.76
   put(0x865b41,x,1+h/2,z,.1,h,.1,post)
   for(const s of [-1,1])put(s<0?0x317456:0x589257,x+s*.21,1+h*.75,z,.42,.88,.4,orb,-s*.64)
   if(id==='garden'){
    for(let j=0;j<6;j++)put(i%2?0xe7756e:0xffca5b,x+Math.sin(j*1.047)*.25,1+h+Math.cos(j*1.047)*.25,z,.36,.36,.24,orb)
    put(0xffe09c,x,1+h,z,.27,.27,.32,orb)
   }else put(id==='wetland'?0xc79755:0x3a885a,x,1+h,z,id==='wetland'?.22:.96,1.04,.76,orb)
  }
 }else if(kind==='egg'){
  put(0xb48358,0,1.18,0,4.05,.36,3.9,orb)
  for(let i=0;i<9;i++){
   const x=Math.sin(i*2.4)*Math.sqrt(i)*.52,z=Math.cos(i*2.4)*Math.sqrt(i)*.5
   put(i%2?0xffd79c:0xeec08d,x,1.87,z,.78,1.3,.78,orb,.23*Math.sin(i))
   for(let j=0;j<9;j++)put(0x9f6748,x+.371*Math.sin(j*2),1.74+.2*Math.cos(j),z+.371*Math.cos(j*2),.09,.1,.09,orb)
  }
 }else if(kind==='roof'){
  for(const s of [-1,1])for(const t of [-1,1]){
   put(0x973f30,s*1.36,1.98,t*1.26,.23,1.95,.23,post)
   put(0x3f8472,s*1.36,2.8,t*1.26,.53,.32,.53)
  }
  put(0x28584c,0,3,0,3.62,.24,3.4)
  for(const s of [-1,1])for(let j=0;j<12;j++)put(0x344354,s*(j+.5)*.18,3.14+.78*(1-j/12)**2,0,.21,.19,4.05,box,-s*.62*(1-j/12))
  put(0x293949,0,4,0,.3,.26,4.24)
 }else{
  for(let i=-10;i<=10;i++){
   const h=kind==='wave'?1.7+Math.sin(i*.53):3-Math.abs(i)*.19
   put(kind==='wave'?(i%2?0x65c4ce:0x2285ad):0xffdd9e,i*.18,1+h/2,0,.15,h,.5,post)
  }
 }
 for(const {g,color,rows} of batches.values()){
  const mesh=new T.InstancedMesh(g,new T.MeshStandardMaterial({color,roughness:.75}),rows.length)
  rows.forEach((m,i)=>mesh.setMatrixAt(i,m));scene.add(mesh)
 }
 for(const s of [-1,1]){
  const label=document.createElement('canvas');label.width=1024;label.height=256
  const ctx=label.getContext('2d');ctx.fillStyle='#fff6df';ctx.textAlign='center';ctx.font='bold 85px system-ui';ctx.fillText(name,512,110)
  ctx.fillStyle='#f6cd84';ctx.font='44px system-ui';ctx.fillText(caption,512,205)
  const map=new T.CanvasTexture(label);map.colorSpace=T.SRGBColorSpace
  const panel=new T.Mesh(new T.PlaneGeometry(8,2),new T.MeshBasicMaterial({map,transparent:true}))
  panel.position.set(0,3.85,s*7.77);panel.rotation.y=s>0?Math.PI:0;scene.add(panel)
 }
 return {scene,dispose(){
  const geometries=new Set()
  for(const obj of scene.children)if(obj.isMesh){
   geometries.add(obj.geometry);obj.material.map?.dispose();obj.material.dispose();obj.dispose?.()
  }
  for(const g of geometries)g.dispose()
 }}
}
