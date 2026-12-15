import {courtyard,glow} from './courtyard74.js'
import * as T from './game/three.module.js'
export function preview(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,4000)
 const key=new T.DirectionalLight(0xfff2dc,2.25)
 key.position.set(180,320,215)
 const sky=new T.HemisphereLight(0xe3f6ff,0xc5cfb4,1.85)
 scene.add(key,sky)
 const halo=new T.MeshBasicMaterial()
 let front=0,originX=0,originZ=0,baseSpan,baseHeight,windows,glass,lamps,variant=0
 function look(place){
  const locations={play:[-32,1,9],gate:[-6,0,8],shop:[16,0,7],ramp:[33,0,10]}
  const pt=locations[place]
  originX=pt?.[0]??0;originZ=pt?front+pt[1]:10
  zoom=1;span=pt?pt[2]*.91:baseSpan;focus=pt?1.4:baseHeight
  yaw=pt?(place==='ramp'?.26:.36):.52
  tilt=pt?(place==='ramp'?.62:.29):.42
  draw()
 }
 const box=new T.BoxGeometry(),tree=new T.IcosahedronGeometry(1,0),mat=new T.MeshStandardMaterial({roughness:.82})
 const dummy=new T.Object3D(),color=new T.Color()
 let yaw=.59,tilt=.46,zoom=1,span,focus,drag,sceneModel,park
 function draw(){
  if(!span||!canvas.clientWidth)return
  const w=canvas.clientWidth,h=canvas.clientHeight,a=w/h
  renderer.setSize(w,h,false)
  const r=span/zoom
  Object.assign(camera,{left:-r*a,right:r*a,top:r,bottom:-r})
  camera.position.set(originX+Math.sin(yaw)*1350*Math.cos(tilt),focus+1350*Math.sin(tilt),originZ+Math.cos(yaw)*1350*Math.cos(tilt))
  camera.lookAt(originX,focus,originZ);camera.updateProjectionMatrix()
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
  if(sceneModel){scene.remove(sceneModel);sceneModel.children.forEach(m=>{if(m.isInstancedMesh)m.dispose();else{m.material.map.dispose();m.material.dispose();m.geometry.dispose()}})}
  sceneModel=new T.Group();scene.add(sceneModel)
  yaw=.59;tilt=.46;zoom=1
  const cols=Math.ceil(Math.sqrt(s.blocks)),rows=Math.ceil(s.blocks/cols),w=cols*56+16,d=rows*49+22
  const pieces=[],leaves=[],cars=[],bulbs=[]
  glass=[];variant=s.units+s.blocks*13
  function sign(x,y,z,w,h,label,bg){
   const c=document.createElement('canvas');c.width=512;c.height=96
   const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,512,96);g.fillStyle='#fff'
   g.font='bold 63px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(label,256,49,492)
   const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
   const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
   panel.position.set(x,y,z);sceneModel.add(panel)
  }
  const add=(...args)=>pieces.push(args)
  baseHeight=s.floors*1.1;baseSpan=Math.max(56,(w+d)*.238+s.floors*1.18+8)
  front=d/2+12
  courtyard(s,front,add,(...a)=>leaves.push(a),(...a)=>bulbs.push(a),sign)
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
      glass.push([x+p,1.65+f*3,z+side*7.1,5.2,1.92,.45,(i+f+p)%7===0?0x80afbd:0x406279])
     }
     add(x,.56+f*3,z+side*7.3,32,.33,1,0xd9e6ea)
    }
   }
  }
  function mesh(geo,items,material=mat){
   const m=new T.InstancedMesh(geo,material,items.length)
   items.forEach(([x,y,z,a,b,c,hex,rx=0,rz=0],i)=>{
    dummy.rotation.set(rx,0,rz);dummy.position.set(x,y,z);dummy.scale.set(a,b,c);dummy.updateMatrix()
    m.setMatrixAt(i,dummy.matrix);m.setColorAt(i,color.setHex(hex))
   })
   sceneModel.add(m);return m
  }
  mesh(box,pieces);mesh(tree,leaves);park=mesh(box,cars)
  windows=mesh(box,glass,halo);lamps=mesh(box,bulbs,halo)
  look('all')
 }
 function update(rate,t,away,count){
  if(!park)return
  park.count=Math.round(park.instanceMatrix.count*Math.min(1,rate))
  const fraction=glow(t,away,count)
  const dark=t>=36||t<12,twilight=t===34||t===35||t===12||t===13
  key.intensity=dark?.32:twilight?1.15:2.25
  sky.intensity=dark?.48:twilight?1.1:1.85
  key.color.set(dark?0x7498ef:twilight?0xffad69:0xfff2dc)
  canvas.style.background=dark?'linear-gradient(#091832,#324868)':twilight?'linear-gradient(#a7b2dc,#ffc68e)':'linear-gradient(#c2dfef,#f1f6ef)'
  lamps.visible=dark||twilight
  let on=0
  glass.forEach((p,i)=>{
   const seed=Math.sin((i+variant)*127.1)*43758.5453
   const active=seed-Math.floor(seed)<fraction
   if(active)on++
   windows.setColorAt(i,color.set(active?[0xffdc8f,0xffb85a,0xffe7ba,0xf9c57d,0xc7efff][i%5]:dark?0x142944:twilight?0x475777:p[6]))
  })
  windows.instanceColor.needsUpdate=true
  draw()
  return Math.round(100*on/glass.length)
 }
 return {build,look,update,scale(f){zoom=T.MathUtils.clamp(zoom*f,.4,4);draw()}}
}
