import * as T from './game/three.module.js'
import {actor} from './neighbors72.js?v=life78'
import {boxes,sign} from './workplace55.js'

export function theater(canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(1.6,devicePixelRatio))
 const camera=new T.OrthographicCamera(-3,3,2,-2,.1,60)
 const scene=new T.Scene(),sun=new T.DirectionalLight(0xfff2d8,1.64)
 sun.position.set(-4,8,5)
 scene.add(sun,new T.HemisphereLight(0xfffaff,0xffdfce,1.68))
 let set,cast=[],last=0,active=true,start=0,moving=false,working=false,wide=0,action=0,meal=false
 const observer=new IntersectionObserver(([e])=>active=e.isIntersecting)
 observer.observe(canvas)
 function clear(){
  for(const a of cast)a.dispose()
  cast=[]
  if(!set)return
  scene.remove(set)
  set.traverse(o=>{
   if(!o.isMesh)return
   o.geometry.dispose();o.material.map?.dispose();o.material.dispose();o.dispose?.()
  })
 }
 function stage(list,e){
  clear();set=new T.Group();scene.add(set);start=performance.now()
  const b=boxes(set),p=list[0],k=e.kind,j=p.job?.id,work=k==='work',farm=work&&j===0
  moving=k==='travel'||k==='park'
  working=work&&list.length===1
  action=j;meal=/식사|보드게임|점심/.test(e.label)
  const outdoor=moving||farm
  const wood=0xbf8052,teal=0x21655e,cream=0xfff2d4,ink=0x203b4a,leaf=0x50985a
  b(0,-.11,0,22,.2,12,outdoor?0x89be78:0xe5c295)
  if(!outdoor){
   b(0,1.78,-2.2,18,3.6,.12,work?0xb7d5d3:0xffe8c2)
   b(0,.1,-2.08,18,.17,.1,wood)
   b(0,.008,.08,5.6,.014,2.28,work?0xa0bbb1:0xd19975)
   for(const s of [-1,1]){
    b(s*2,1.72,-2.06,1.76,1.7,.12,cream)
    b(s*2,1.72,-1.98,1.62,1.54,.05,0x98dbed)
    b(s*2,1.72,-1.93,.06,1.54,.05,cream)
    b(s*2,1.59,-1.93,1.62,.06,.05,cream)
    b(s*2,.87,-1.91,1.94,.09,.29,wood)
   }
   b(-2.1,.29,-1.2,.46,.55,.46,0xc77451)
   for(let i=0;i<5;i++)b(-2.1+.108*(i-2),.68,-1.2,.13,.45+.2*(i%3),.24,leaf)
  }else{
   b(0,0,0,20,.04,2.72,k==='travel'?0x9aabb1:0xead7ae)
   for(let i=-6;i<=6;i++){
    const h=.9+((i+7)*7%5)*.27
    b(i*1.15,h/2,-4.2,1.08,h,1,0xadc5cc)
    for(let n=0;n<3;n++)b(i*1.15+(n-1)*.29,h-.3,-3.67,.18,.23,.03,0xe5f5f8)
    b(i,.22,-2.9,1,.46,.86,0x558e51)
    if(Math.abs(i)%3===2){
     b(i,.83,-2.2,.17,1.66,.18,0x845639)
     b(i,1.94,-2.2,1.05,1.24,1,leaf)
     b(i+.25,2.29,-2.21,.81,.8,.87,0x79b550)
    }
   }
   if(k==='travel')for(let i=-8;i<=8;i++)b(i*.7,.025,.8,.38,.01,.07,cream)
  }
  if(k==='shop'){
   sign(set,'동네 상점',0,1.66,-1.84,2.06,.34)
  }
  if(!moving&&!farm){
   const front=meal||working||k==='shop'
   const z=front?.58:-1.25
   b(0,.676,z,2.82,.104,.62,wood)
   for(const x of [-1.23,1.23])b(x,.343,z,.09,.68,.48,ink)
   if(meal){
    for(let i=-1;i<=1;i++){
     b(i*.8,.74,z,.37,.03,.34,cream)
     for(let l=0;l<3;l++)b(i*.8+(l-1)*.091,.79,z,.068,.07,.093,[0xd96c4b,leaf,0xf2b334][l])
    }
   }else if(k==='shop'||j===5&&work)for(let i=0;i<6;i++)b((i-2.5)*.4,.88,z,.32,.3,.35,[0xf6c766,teal,0xf19979][i%3])
   else if(work&&(j===7||j===6)){
    for(const x of [-.94,.89]){b(x,.82,z,.43,.23,.4,0x899da7);b(x,.958,z,.47,.04,.43,cream)}
    if(j===6){b(0,1.47,-2,.17,.65,.11,teal);b(0,1.47,-2,.65,.17,.11,teal)}
   }else if(work&&(j===9||j===8)){
    for(let i=0;i<5;i++)b(.62+i%2*.3,.81+Math.floor(i/2)*.167,z,.27,.15,.32,0xce6c3b)
    b(-.69,.756,z,.8,.04,.46,0x9ce2ee)
   }else if(work&&(j===2||p.age<19)){
    b(0,1.41,-2,2.1,.96,.08,teal)
    sign(set,'2 + 3 = 5',0,1.51,-1.94,1.43,.25)
    for(let i=0;i<4;i++)b(.85,.763+i*.074,z,.56,.069,.41,[teal,cream][i%2])
   }else if(work){
    b(-.83,.89,z,.086,.36,.11,ink);b(-.83,1.05,z,.68,.41,.06,ink)
    b(-.83,1.05,z+.04,.61,.33,.02,0x79bfd3)
    b(.16,.746,z,.66,.036,.27,cream)
   }else{
    b(0,1.42,-2,1.43,.8,.1,ink)
    b(0,1.42,-1.93,1.32,.69,.04,0x658da2)
    for(let i=0;i<5;i++)b(i*.15-.28,.78,z,.11,.11,.15,0xfacf6e)
   }
  }else if(farm)for(let i=-5;i<=5;i++){
   b(i*.49,.13,.74,.48,.27,.53,0x95653d)
   b(i*.49,.34,.74,.27,.32,.28,leaf)
   b(i*.49+.09,.49,.82,.16,.16,.17,0xd5482c)
  }
  b.finish()
  const count=list.length
  wide=Math.max(3.62,Math.min(6,count)*1.02)
  cast=list.map((q,i)=>{
   const mode=k==='travel'?q.aid:q.aid===2||q.aid===3?q.aid:0
   const type=q.type
   const a=actor(type,mode,!work);set.add(a.mesh)
   const row=Math.floor(i/6),col=i%6
   const x=(col-(Math.min(6,count-row*6)-1)/2)*.96
   const size=q.age<3?.41:q.age<6?.56:q.age<12?.73:q.age<16?.9:q.age>70?.92:1
   return {...a,x,z:row?-.79:count>6?.56:0,size,build:q.body}
  })
 }
 function draw(now){
  requestAnimationFrame(draw)
  if(!active||!set||now-last<40)return
  last=now
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  const t=(now-start)*.001,r=w/h,v=Math.max(1.39,wide/(2*r))
  if(canvas.width!==Math.floor(w*renderer.getPixelRatio())||canvas.height!==Math.floor(h*renderer.getPixelRatio()))renderer.setSize(w,h,false)
  camera.left=-v*r;camera.right=v*r;camera.top=v;camera.bottom=-v;camera.updateProjectionMatrix()
  camera.position.set(.24,2.16,8);camera.lookAt(0,.95,0)
  cast.forEach((a,i)=>{
   const swing=Math.sin(t*2.4+i),talk=cast.length>1&&Math.floor(t/2.35)%cast.length===i
   const d=Math.sin(t*.66),walk=moving?Math.abs(Math.cos(t*.66)):0
   const angle=moving?Math.atan2(Math.cos(t*.66),.3):a.x===0?0:-Math.sign(a.x)*.54
   const reach=working&&!meal?[.87,1.1,1.32,.94,.91,.74,1.1,.83,1.01,.9][action]??.9:talk?.85:meal?.61:0
   a.pose(a.x+(moving?d*.85:0),.02,a.z,angle,4.9*d+i,walk,a.size,a.build,reach?reach+.23*swing:0)
   if(working&&[0,3,4,5,7,9].includes(action)){
    a.mesh.getObjectByName('arm-1').rotation.x=-reach+.17*Math.cos(t*3)
   }
   const head=a.mesh.getObjectByName('head')
   head.rotation.z=talk?.07*swing:0
   if(talk)head.rotation.x+=.06*swing
  })
  renderer.render(scene,camera)
 }
 requestAnimationFrame(draw)
 return stage
}
