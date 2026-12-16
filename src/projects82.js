import * as T from './game/three.module.js'
import {civic} from './civic-places.js?v=school196'
const titles=['도로','공원','학교','병원'],offsets=[[0,170],[-230,-150],[240,-170],[240,170]]
const offices=new Map(civic.filter(x=>x.name.endsWith(' 행정복지센터')).map(x=>[x.name.split(' ')[0],x.point]))
export function projects82(params,local,geo){
 const sites=[]
 function sync(){
  let list=[]
  try{list=JSON.parse(localStorage.getItem('sia.city.v1'))?.built||[]}catch{}
  if(!Array.isArray(list))return
  const keep=new Set()
  for(const pair of list){
   if(!Array.isArray(pair))continue
   const [t,j]=pair,point=offices.get(t)
   if(!point||!Number.isInteger(j)||!offsets[j])continue
   const id=t+'-'+j
   keep.add(id)
   if(sites.some(s=>s.id===id))continue
   const [x,z]=local(point)
   sites.push({id,name:t+' '+titles[j],j,x:x+offsets[j][0],z:z+offsets[j][1]})
  }
  for(let i=sites.length-1;i>=0;i--)if(!keep.has(sites[i].id)){
   sites[i].model?.removeFromParent();sites.splice(i,1)
  }
 }
 sync()
 addEventListener('storage',e=>{if(e.key==='sia.city.v1')sync()})
 addEventListener('pageshow',sync)
 const selected=sites.find(s=>s.id===params.get('site82'))
 let preview=!!selected,closePreview=()=>{}
 if(preview){
  const b=document.createElement('button')
  b.textContent=selected.name+' · 주행 시작 →'
  b.style.cssText='position:fixed;top:25%;left:50%;transform:translateX(-50%);padding:13px 17px;z-index:9999;background:#0b5547;color:white;border:2px solid white;border-radius:18px;font:bold 15px system-ui;white-space:nowrap'
  document.body.append(b)
  function finish(){preview=false;b.remove();removeEventListener('keydown',finish)}
  closePreview=finish;b.onclick=finish;addEventListener('keydown',finish)
 }
 return {
  origin:selected?[selected.name,...geo([selected.x,selected.z]),0]:null,
  update(scene,camera,x,z,speed){
   if(preview&&(Math.abs(speed)>.05||!sites.includes(selected)))closePreview()
   for(const s of sites){
    if(Math.hypot(s.x-x,s.z-z)>850&&!(preview&&s===selected)){s.model?.removeFromParent();continue}
    s.model??=model(s)
    if(s.model.parent!==scene)scene.add(s.model)
   }
   if(preview){
    const {x,z,j}=selected,r=(j===0?80:46)*Math.max(1,1/camera.aspect)
    camera.position.set(x+r*.4,r*.72,z+r);camera.lookAt(x,j>=2?6:1,z)
   }
  }
 }
}
function model({x,z,j,name}){
 const group=new T.Group(),mats=new Map(),cube=new T.BoxGeometry(1,1,1)
 group.position.set(x,.19,z)
 function box(c,a,b,d,w,h,l,shape=cube){
  if(!mats.has(c))mats.set(c,new T.MeshLambertMaterial({color:c}))
  const mesh=new T.Mesh(shape,mats.get(c));mesh.position.set(a,b,d);mesh.scale.set(w,h,l);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh)
 }
 const white=0xf5f4e9,glass=0x337688,accent=j===2?0xd88a40:0x208e8c
 if(j===0){
  box(0x48535e,0,0,0,300,.22,10)
  for(const d of [-4.6,4.6])box(white,0,.12,d,300,.035,.16)
  for(let i=-145;i<150;i+=10)box(0xffcc4a,i,.14,0,5,.04,.19)
 }else if(j===1){
  box(0x7fb95c,0,0,0,50,.22,40)
  box(0xe5c99a,0,.12,0,50,.06,3);box(0xe5c99a,0,.12,0,3,.06,40)
  const leaves=new T.IcosahedronGeometry(1,1)
  for(const d of [-14,14])for(let a=-20;a<=20;a+=8){
   box(0x825c40,a,2,d,.55,4,.55);box(a%3?0x337e51:0x549b42,a,5,d,2.8,3.6,2.8,leaves)
  }
  for(const a of [-10,10]){box(0x895f3d,a,.55,3,3,.22,.7);box(0x895f3d,a,.93,3.32,3,.8,.15)}
 }else{
  const h=j===2?12:18
  box(white,0,h/2,0,32,h,18);box(accent,0,h+.35,0,33,.7,19)
  for(let y=2;y<h;y+=3)for(let a=-14;a<=14;a+=4)for(const d of [-9.05,9.05])box(glass,a,y,d,3,1.8,.18)
  box(accent,0,h/2,9.5,6,h,2);box(glass,0,1.8,10.6,4,3.6,.35);box(white,0,4,11,8,.4,4)
  if(j===3){box(white,0,13,10.6,4,1,.25);box(white,0,13,10.6,1,4,.25)}
  else{box(0xf8dda1,0,.02,17,36,.2,13);box(white,0,10,10.6,2.5,2.5,.2)}
 }
 const board=document.createElement('canvas');board.width=768;board.height=104
 const pen=board.getContext('2d');pen.fillStyle='#105649';pen.fillRect(0,0,768,104);pen.fillStyle='white';pen.font='bold 52px system-ui';pen.textAlign='center';pen.fillText('준공 · '+name,384,72,720)
 const tex=new T.CanvasTexture(board);tex.colorSpace=T.SRGBColorSpace
 const sign=new T.Sprite(new T.SpriteMaterial({map:tex,depthTest:false,depthWrite:false}))
 sign.scale.set(24,3.25,1);sign.position.y=[6,11,16,22][j];sign.renderOrder=100;group.add(sign)
 return group
}
