import * as T from './game/three.module.js'
export function preview(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,4000)
 const key=new T.DirectionalLight(0xfff2dc,2.25)
 key.position.set(180,320,215)
 scene.add(key,new T.HemisphereLight(0xe3f6ff,0xc5cfb4,1.85))
 const box=new T.BoxGeometry(),tree=new T.IcosahedronGeometry(1,0),mat=new T.MeshStandardMaterial({roughness:.82})
 const dummy=new T.Object3D(),color=new T.Color()
 let yaw=.59,tilt=.46,zoom=1,span,focus,drag,sceneModel,park
 function draw(){
  if(!span||!canvas.clientWidth)return
  const w=canvas.clientWidth,h=canvas.clientHeight,a=w/h
  renderer.setSize(w,h,false)
  const r=span/zoom
  Object.assign(camera,{left:-r*a,right:r*a,top:r,bottom:-r})
  camera.position.set(Math.sin(yaw)*1350*Math.cos(tilt),focus+1350*Math.sin(tilt),Math.cos(yaw)*1350*Math.cos(tilt))
  camera.lookAt(0,focus,0);camera.updateProjectionMatrix()
  renderer.render(scene,camera)
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e}
 canvas.onpointermove=e=>{
  if(!drag)return
  yaw-=(e.clientX-drag.clientX)*.012;tilt=T.MathUtils.clamp(tilt+(e.clientY-drag.clientY)*.008,.12,1.4)
  drag=e;draw()
 }
 canvas.onlostpointercapture=()=>drag=null
 new ResizeObserver(draw).observe(canvas)
 function build(s){
  if(sceneModel){scene.remove(sceneModel);sceneModel.children.forEach(m=>m.dispose())}
  sceneModel=new T.Group();scene.add(sceneModel)
  yaw=.59;tilt=.46;zoom=1
  const cols=Math.ceil(Math.sqrt(s.blocks)),rows=Math.ceil(s.blocks/cols),w=cols*56+16,d=rows*49+22
  const pieces=[],leaves=[],cars=[]
  const add=(...args)=>pieces.push(args)
  focus=s.floors*1.25;span=Math.max(57,(w+d)*.32+s.floors*1.3)
  add(0,-1,0,w,2,d,0x87b67f)
  for(let j=0;j<=rows;j++){
   const z=(j-rows/2)*49
   add(0,.04,z,w,.08,9,0x53676f)
   for(let i=0;i<w-6;i+=8)add(i-w/2+4,.11,z,4,.05,.18,0xffcf66)
   for(let i=0;i<w-8;i+=5){
    const x=i-w/2+5
    add(x,1,z-7,.6,2,.6,0x795036)
    leaves.push([x,3.4,z-7,2,2.8,2,i%2?0x307b4e:0x549450])
    cars.push([x,.84,z+6.5,2,1.5,3.8,[0x264461,0xfbf6eb,0xc46748,0x6b7882][i%4]])
   }
  }
  for(let i=0;i<s.blocks;i++){
   const x=(i%cols-(cols-1)/2)*56,z=(Math.floor(i/cols)-(rows-1)/2)*49
   const n=i===0?s.floors:Math.max(1,s.floors-i%3),h=n*3
   const accent=[0x327275,0xb16a43,0x456483][i%3]
   add(x,.15,z,45,.3,25,0xd7d5c9)
   add(x,h/2,z,32,h,14,0xfffcf1)
   add(x,h+.4,z,32.5,.8,14.5,0xbec9ca)
   add(x,h+1.6,z,8,3,7,0x8b9a9d)
   add(x+16,h/2,z,1,h,4,accent)
   for(const side of [-1,1]){
    add(x,h/2,z+side*7.3,4,h,1.5,accent)
    add(x,1.65,z+side*8.3,5,3.3,2,0x243e49)
    for(let f=0;f<n;f++){
     for(const p of [-12,-6,6,12]){
      add(x+p,1.65+f*3,z+side*7.1,5.2,1.92,.45,(i+f+p)%7===0?0x80afbd:0x406279)
     }
     add(x,.56+f*3,z+side*7.3,32,.33,1,0xd9e6ea)
    }
   }
  }
  function mesh(geo,items){
   const m=new T.InstancedMesh(geo,mat,items.length)
   items.forEach(([x,y,z,a,b,c,hex],i)=>{
    dummy.position.set(x,y,z);dummy.scale.set(a,b,c);dummy.updateMatrix()
    m.setMatrixAt(i,dummy.matrix);m.setColorAt(i,color.setHex(hex))
   })
   sceneModel.add(m);return m
  }
  mesh(box,pieces);mesh(tree,leaves);park=mesh(box,cars)
  draw()
 }
 return {build,parking(r){if(park){park.count=Math.round(park.instanceMatrix.count*Math.min(1,r));draw()}},
  scale(f){zoom=T.MathUtils.clamp(zoom*f,.4,4);draw()}}
}
