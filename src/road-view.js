import * as T from './game/three.module.js'
import {paint,amber} from './lane-markings.js?v=lines1'

export function street(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,140)
 scene.background=new T.Color('#b9dbe2');scene.fog=new T.Fog('#cde4eb',27,72)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 const sun=new T.DirectionalLight(0xfff1d3,2)
 sun.castShadow=true
 sun.shadow.mapSize.set(1024,1024)
 Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:.5,far:64})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.035
 sun.position.set(-13,28,12);scene.add(sun,new T.HemisphereLight(0xf4fbff,0xb4b6ca,1.9))
 const cube=new T.BoxGeometry(),leaf=new T.DodecahedronGeometry(.5),mats=new Map()
 const road=new T.MeshStandardMaterial(),yellow=new T.MeshBasicMaterial(),white=new T.MeshBasicMaterial()
 function part(x,y,z,w,h,d,c,geo=cube,parent=scene){
  if(!c.isMaterial&&!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c}))
  const m=new T.Mesh(geo,c.isMaterial?c:mats.get(c))
  m.castShadow=h>.24;m.receiveShadow=w>2;m.scale.set(w,h,d);m.position.set(x,y,z);parent.add(m);return m
 }
 const grain=document.createElement('canvas');grain.width=grain.height=256
 const g=grain.getContext('2d'),pixels=g.createImageData(256,256)
 let seed=43
 for(let i=0;i<pixels.data.length;i+=4){
  seed=seed*16807%2147483647
  pixels.data.fill(180+seed%76,i,i+3);pixels.data[i+3]=255
 }
 g.putImageData(pixels,0,0)
 road.map=new T.CanvasTexture(grain);road.map.wrapS=road.map.wrapT=T.RepeatWrapping;road.map.repeat.set(3,14)
 part(0,-.14,-18,14,.28,72,road)
 part(0,-.5,-18,70,.36,72,0x7ea97a)
 const markings=new T.Group();scene.add(markings)
 for(const s of [-1,1]){
  part(8.55*s,.035,-18,3.1,.2,72,0xb4ada0)
  part(8.47*s,.141,-18,.32,.012,72,0xf4c85a)
  for(let z=-48;z<18;z+=2){
   part(s*7.1,.08,z,.2,.21,1.97,0xd6d8d3)
   part(s*8.6,.138,z,2.8,.005,.025,0x847f78)
  }
  for(let i=0;i<8;i++){
   const z=14-i*8
   part(s*9.5,1.54,z,.28,3,.28,0x735845)
   part(s*9.5,3.8,z,3.3,4,3.3,i%2?0x44896b:0x639849,leaf)
   part(s*9.9,4.9,z+.4,2.15,2.3,2.1,0x86b862,leaf)
   part(s*9.42,.16,z,1.25,.04,1.6,0x50685d)
   if(i%2===0){
    part(s*7.48,3,z-3,.105,6,.105,0x506575)
    part(s*6.75,6,z-3,1.6,.1,.1,0x506575)
    part(s*6,5.95,z-3,.88,.16,.33,0xfaf6d7)
   }
   if(z<-6){
    const h=7+(i*7+s)%9
    part(s*14,h/2,z,6,h,7.5,i%2?0xadc0cb:0xe1cfb6)
    for(let j=2;j<h;j+=2.4)part(s*10.95,j,z,.12,1.15,6.9,0x49677a)
   }
  }
 }
 // Zebra bars lie in the gap between two painted road segments.
 for(let x=-6.35;x<7;x+=1.1)part(x,.025,-9,.56,.02,2.7,white)
 for(const s of [-1,1])part(3.48*s,.025,-9+s*2.55,5.95,.02,.36,white)
 for(const [x,z,c] of [[1.75,4,0xd8352e],[-5.25,-4,0xf5ead3],[-1.75,1,0x3182a9],[5.25,-18,0xeee9e0]]){
  part(x,.04,z,2.07,.04,4.54,0x252e38)
  part(x,.67,z,1.86,.77,4.2,c)
  part(x,1.25,z,1.61,.49,2.38,0x1c3143)
  part(x,1.51,z,1.66,.09,2.41,c)
  for(const end of [-1,1]){
   part(x,1.24,z+end*1.32,1.61,.055,.63,0x1d3244).rotation.x=end*.77
   part(x,.39,z+end*2.108,1.72,.13,.055,0x27323d)
   part(x,.67,z+end*2.12,.49,.15,.025,0xf7f6e9)
  }
  for(const s of [-1,1]){
   part(x+s*.64,.8,z+2.11,.48,.17,.04,x>0?0xff4a35:0xfff9cc)
   part(x+s*.83,1.26,z,.08,.5,.14,c)
   part(x+s*.97,1.09,z+(x>0?-.85:.85),.28,.14,.18,c)
   for(const a of [-1,1])part(x+s*.9,.36,z+a*1.3,.68,.21,.68,0x172231,new T.CylinderGeometry(.5,.5,1,14)).rotation.z=Math.PI/2
  }
 }
 let angle=.26,zoom=1,view=0,x,prev
 function draw(){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  renderer.setSize(w,h,false);cam.aspect=w/h;cam.zoom=zoom
  const d=Math.max(1,1.35/cam.aspect)
  if(view===2){cam.position.set(5.25,1.55,9);cam.lookAt(5.25-15*Math.sin(angle),.48,9-15*Math.cos(angle))}
  else{
   const r=view===1?.02:14*d
   cam.position.set(r*Math.sin(angle),view===1?21*d:12*d,r*Math.cos(angle))
   cam.lookAt(0,0,0)
  }
  cam.updateProjectionMatrix();renderer.render(scene,cam)
 }
 canvas.onpointerdown=e=>{x=e.clientX;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(view!==1&&canvas.hasPointerCapture(e.pointerId)){angle=Math.max(-.98,Math.min(.98,angle+(x-e.clientX)*.009));x=e.clientX;draw()}}
 return {draw,update(key,finish){
  road.color.set(finish[5]);yellow.color.set(finish[3]);white.color.set(finish[4])
  if(prev!==key){
   prev=key;markings.clear()
   for(const [start,end] of [[0,25],[29,72]])paint({width:14,length:72,lanes:4,oneWay:false,style:key,phase:2,start,end},
    (kind,x,w,a,b)=>part(x,.02,18-(a+b)/2,w,.02,b-a,amber(kind)?yellow:white,cube,markings))
  }
  draw()
 },change(i){view=i;zoom=1;angle=i?0:.26;draw()},scale(k){zoom=Math.max(.7,Math.min(2.6,zoom*k));draw()}}
}
