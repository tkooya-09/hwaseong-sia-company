import * as T from './game/three.module.js'

// Public-facing architectural studies, in metres. The interiors and proportions
// are scenic interpretations. The same models are used in the journey viewer.
export function sign(parent,label,x,y,z,width,height,bg='#143f54',ink='#ffffff'){
 const c=document.createElement('canvas');c.width=1024;c.height=160
 const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height)
 g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';g.font='bold 104px system-ui'
 g.fillText(label,512,76,968)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.userData.owned=true
 const m=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map,toneMapped:false}))
 m.position.set(x,y,z);parent.add(m);return m
}
export function boxes(parent){
 const items=[]
 function box(x,y,z,w,h,d,c){items.push([x,y,z,w,h,d,c])}
 box.finish=()=>{
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.54,metalness:.19}),items.length)
  items.forEach(([x,y,z,w,h,d,c],i)=>{
   mesh.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z))
   mesh.setColorAt(i,new T.Color(c))
  })
  mesh.receiveShadow=true;parent.add(mesh)
 }
 return box
}
export function campus(id){
 const group=new T.Group(),b=boxes(group),s=id==='samsung',k=id==='kia'
 const accent=s?0x144d92:k?0x212c37:0x177764,glass=s?0x386680:k?0x425660:0x40767e
 const h=s?42:k?13:18
 group.name=s?'삼성전자 화성캠퍼스':k?'기아 오토랜드 화성':'향남제약단지'
 b(0,h/2,-9,45,h,17,0xc8d1d7)
 // Recessed curtain wall bays, horizontal spandrels and a stepped parapet.
 for(const side of [-1,1]){
  const x=side*12.9
  b(x,h/2,-.6,18.7,h,1,s?0xdce3e9:k?0x8996a2:0xe7ece8)
  const floors=s?11:k?2:4
  for(let j=0;j<floors;j++){
   const y=1.75+j*(h-3)/floors,gh=s?2.8:k?1.95:2.4
   b(x,y,-.06,17.7,gh,.23,j%3===1?glass:0x35596c)
   b(x,y-gh/2,.12,17.9,.16,.46,0xc8d9e1)
   b(x,y+gh*.31,.07,17.6,.11,.06,0x91baca)
  }
  for(let n=-5;n<=5;n++)b(x+n*1.6,h/2,.12,.11,h,.25,0xb7c6cc)
  for(let n=0;n<5;n++){
   b(x+(n-2)*3.3,h+.7,-6,2.6,1.5,3.1,0xb2bfc6)
   for(let j=0;j<4;j++)b(x+(n-2)*3.3,h+.3+j*.24,-4.42,2,.12,.12,0x536976)
  }
  b(x,h+.16,-.4,19.6,.43,.65,accent)
  if(k){
   b(x,10.3,.1,18.7,3.9,.5,0x35424b)
   for(let i=-12;i<=12;i++)b(x+i*.72,10.36,.44,.12,3.9,.3,0x697884)
   for(let i=-1;i<=1;i++){
    const a=x+i*5.5
    b(a,2.28,.25,4.82,4.56,.54,0x242d36)
    for(let j=0;j<8;j++)b(a,.37+j*.5,.55,4.36,.45,.1,j===5?0x456471:0x96a1ac)
    b(a,4.89,.45,4.86,.16,.22,0xf7ad51)
   }
  }
  if(s){
   b(side*21.9,h*.51,-6,1.35,h*1.02,13,0xf3f5f4)
   for(let j=0;j<11;j++)b(side*22.61,2+j*3.55,-8,.2,2.4,12,glass)
  }
 }
 b(0,h/2,.1,7.8,h,.78,accent)
 for(let i=0;i<7;i++)b((i-3)*1.03,h/2,.54,.12,h,.17,0x9bafb9)
 b(0,2.4,.62,7.6,4.8,1.2,0x163c4c)
 for(const side of [-1,1]){
  b(side*1.23,1.68,1.26,2.37,3.36,.12,0x648799)
  b(side*.14,1.5,1.37,.06,1,.09,0xfff6d7)
  b(side*4.34,2.1,3.37,.22,4.2,.22,0xcdd6d9)
  b(side*8,.34,2.25,4,.68,1.45,0x839093)
  b(side*8,.93,2.25,3.74,.68,1.25,0x468055)
 }
 b(0,4.24,2.19,10.4,.4,4.4,accent)
 b(0,4.04,4.41,10.2,.09,.12,0xffeabc)
 b(0,h-1.5,.65,19,2.9,.68,accent)
 sign(group,s?'SAMSUNG':k?'KIA   ·   EVO Plant':'PHARMA',0,h-1.5,1.01,18,2.8,k?'#202d38':s?'#154888':'#177764')
 sign(group,group.name,0,5.31,1.27,10.3,1.6)
 b.finish()
 return group
}
// Align each study to a selected building polygon in the existing OSM-derived scenery.
const plots=[
 [-2250,-2948,'samsung',-2307,-2952,-2.49,1.64,3.3,5.9],
 [-2308,-3383,'samsung',-2225,-3295,.248,2.15,1.18,4.9],
 [-30049.5,17921.25,'kia',-29952,17776,Math.PI,4.42,1.65,7.9],
 [-30161.25,17714.75,'kia',-30261,17627,Math.PI+.41,.86,1.15,5.6]
]
export function placeCampus(scene,row){
 const [a,b]=row[0][0]
 const plot=plots.find(p=>Math.abs(p[0]-a)<.11&&Math.abs(p[1]-b)<.11)
 if(!plot)return false
 const [,,id,x,z,angle,w,h,d]=plot,m=campus(id)
 m.position.set(x,0,z);m.rotation.y=angle;m.scale.set(w,h,d)
 scene.add(m);return true
}
