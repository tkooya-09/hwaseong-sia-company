// Compatibility renderer for browsers without WebGL. The same CPU physics,
// stage path, route progress, steering controls and saved cars are used.
// Sprites are transparent renders of the game's own 3D meshes.
import {read} from './race-career.js?v=race98'
import {noise} from './race-light.js'

async function atlas(name){
 const img=new Image()
 img.src=new URL(name,import.meta.url)
 await img.decode()
 return img
}
function gradient(c,top,bottom,h){
 const g=c.createLinearGradient(0,0,0,h)
 g.addColorStop(0,top);g.addColorStop(1,bottom)
 return g
}
function tower(i,night){
 const cv=document.createElement('canvas')
 cv.width=384;cv.height=896
 const g=cv.getContext('2d'),w=cv.width,h=cv.height
 const background=night?'#162134':['#3f5463','#806959','#bcb8a9','#2e485c'][i]
 g.fillStyle=background;g.fillRect(0,0,w,h)
 g.fillStyle=gradient(g,night?'#26315a':'#c1e4ff',night?'#080e1d':'#183141',h)
 g.fillRect(3,4,w-6,h-4)
 for(let x=0;x<w;x+=24){
  g.fillStyle=background;g.fillRect(x,0,i===2?6:2,h)
  g.fillStyle='#fff6';g.fillRect(x+2,0,1,h)
  for(let y=0;y<h;y+=32){
   const light=noise(x+31*y+i)
   g.fillStyle=night&&light>.64?'#ffdb93':light>.49?'#12213345':'#ffffff24'
   g.fillRect(x+4,y+2,20,29)
   g.fillStyle=background;g.fillRect(x,y,24,i===1?9:3)
   g.fillStyle='#0004';g.fillRect(x,y+3,24,2)
  }
 }
 return cv
}

export async function compatibility(canvas,mode,water,forest,dusk){
 const [cars,trees]=await Promise.all([atlas('./race-cars.webp'),atlas('./race-trees.webp')])
 const c=canvas.getContext('2d',{alpha:false}),selected=read().car
 const night=mode==='night',wet=mode==='rain',white=mode==='snow'
 const towers=[0,1,2,3].map(i=>tower(i,night))
 const grain=document.createElement('canvas');grain.width=grain.height=196
 const gc=grain.getContext('2d'),pixels=gc.createImageData(196,196)
 for(let i=0;i<pixels.data.length;i+=4){
  pixels.data.fill(noise(i)*255,i,i+3);pixels.data[i+3]=25
 }
 gc.putImageData(pixels,0,0)
 const grit=c.createPattern(grain,'repeat')
 const canopy=document.createElement('canvas')
 canopy.width=512;canopy.height=400
 const shade=canopy.getContext('2d')
 shade.drawImage(trees,512,0,512,400,0,0,512,400)
 shade.globalCompositeOperation='source-in'
 const falloff=shade.createLinearGradient(0,0,0,391)
 falloff.addColorStop(0,'#05132756');falloff.addColorStop(.52,'#05132743');falloff.addColorStop(.9,'#05132700')
 shade.fillStyle=falloff;shade.fillRect(0,0,512,400)
 const crest=new Float32Array(137)
 let w,h,side
 function resize(ratio){
  w=canvas.width=Math.floor(innerWidth*ratio);h=canvas.height=Math.floor(innerHeight*ratio)
 }
 function quad(a,b,u,v,fill){
  c.fillStyle=fill;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y)
  c.lineTo(u.x,u.y);c.lineTo(v.x,v.y);c.closePath();c.fill()
 }
 function shadow(x,y,width,height,alpha){
  c.save();c.translate(x,y);c.scale(width,height)
  const g=c.createRadialGradient(0,0,.12,0,0,1)
  g.addColorStop(0,'rgba(6,12,22,'+alpha+')');g.addColorStop(1,'rgba(5,9,16,0)')
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 }
 function draw(ui,point,view,dt){
  const {race}=ui,me=race.player,s=me.s,grid=ui.mode==='ready',phone=w<h,seat=view===1,aerial=view===2
  const gap=grid?(phone?11.4:8.8):seat?0:aerial?20:view===3?8.1:view===4?9.5:phone?14:11
  const camY=grid?2.93:seat?1.44:aerial?8.45:view===3?1.52:3.44
  const f=h*(phone?.86:1.02)/(1+ui.lens*.011)
  const horizon=grid?h*(phone?.315:.225):seat?h*.49:aerial?h*.28:view===3?h*.52:h*.372
  const target=me.lane*race.at(s).span
  side=grid?target:(side??target)+(target-(side??target))*(1-Math.exp(-9*dt))
  const base=s-gap,origin=point(base,side),turn=point(s+2),start=point(s-3)
  const heading=(turn.h+origin.h)*.5,cs=Math.cos(heading),sn=Math.sin(heading)
  const grade=Math.tan((origin.pitch+start.pitch)*.5)
  const project=(d,dx=0,y=0)=>{
   const q=point(d,dx),x=q.x-origin.x,z=q.z-origin.z
   const depth=x*sn-z*cs,unit=f/Math.max(1,depth)
   return {x:w*.5+(x*cs+z*sn)*unit,y:horizon+(camY+origin.y-q.y-y+grade*depth)*unit,unit,depth}
  }
  const tunnel=mode==='tunnel'&&s>34&&s<race.length-28&&((s-36)%455)<314
  const skyline=night?['#0d1933','#98556f']:wet?['#717f8a','#c0cdd5']:dusk?['#eb9e85','#ffe0b6']:['#5097dc','#dfedf4']
  c.fillStyle=gradient(c,skyline[0],skyline[1],h*.54);c.fillRect(0,0,w,h)
  const seaLevel=Math.max(.05*h,Math.min(h*.66,horizon+grade*f))
  if(water){
   c.save();c.translate(0,seaLevel)
   c.fillStyle=gradient(c,dusk?'#eed3b4':'#88c6d1','#197689',h*.6);c.fillRect(0,0,w,h)
   for(let j=0;j<130;j++){
    const v=noise(j*9)*h*.42
    c.fillStyle='#ffffff50';c.fillRect(noise(j+7)*w,v,w*.07*noise(j),1)
   }
   c.restore()
  }
  // Distant massing, then terrain and a strip of perspective-correct pavement.
  for(let i=Math.floor(base/21)+13;i>=Math.floor(base/21);i--){
   const d=i*21+8
   for(const k of [-1,1]){
    if(k>0&&water||tunnel)continue
    const a=project(d,k*(forest?22:17)),seed=noise(i*12+k)
    if(a.depth<2||a.x< -a.unit*18||a.x>w+a.unit*18)continue
    const width=a.unit*19,height=a.unit*((forest?12:30)+seed*(forest?7:54))
    c.globalAlpha=Math.max(.22,1-a.depth/340)
    c.drawImage(towers[Math.floor(noise(i*37+k*3)*4)],a.x-width*.5,a.y-height,width,height+6*a.unit)
    c.fillStyle='#101e2c52';c.fillRect(a.x-width*.48,a.y-height,width*.24,height+5*a.unit)
    c.fillStyle='#d7e2ef99';c.fillRect(a.x-width*.5,a.y-4.1*a.unit,width,.25*a.unit)
    c.globalAlpha=1
   }
  }
  if(tunnel){c.fillStyle='#182330';c.fillRect(0,0,w,h)}
  const step=2
  let road
  const surface=(d)=>{
   const a=project(d),b=project(d,1),dx=b.x-a.x,dy=b.y-a.y
   crest[Math.floor(d/step)-Math.floor(base/step)]=a.y
   return x=>({x:a.x+x*dx,y:a.y+x*dy})
  }
  const pavement=tunnel?'#434851':white?'#d1d7df':wet?'#51606b':night?'#373943':'#777571'
  for(let i=Math.floor(base/step)+135;i>Math.floor(base/step);i--){
   const d=i*step,near=surface(d),far=road||surface(d+step);road=near
   const strip=(x,y,color)=>quad(near(x),near(y),far(y),far(x),color)
   if(!water)strip(-16,16,forest?'#5f7343':night?'#41464c':'#b6b2a9')
   else strip(-18,9,'#c1bdad')
   strip(-7.8,7.8,pavement)
   strip(-7.8,7.8,grit)
   for(const k of [-1,1]){
    strip(k*.04,k*.15,'#edb753')
    if(i%4<2)strip(k*2.98,k*3.1,'#f1f3f3')
    strip(k*5.51,k*5.62,'#e7e8e3')
    strip(k*7.59,k*7.74,'#e8ba50')
    strip(k*7.81,k*8,'#7d8082')
   }
   if(i%46===14&&!tunnel)for(let j=-7;j<=7;j++)strip(j*.93-.19,j*.93+.19,'#eeeade')
   if(tunnel){
    for(const k of [-1,1]){
     const a=near(k*8),b=far(k*8)
     quad(a,b,{x:b.x,y:b.y-f*6/(d+step-base)},{x:a.x,y:a.y-f*6/(d-base)},'#334252')
     if(i%3)quad(project(d,k*4,6),project(d,k*4.4,6),project(d+2,k*4.4,6),project(d+2,k*4,6),'#d7f8ff')
    }
   }
  }
  // Sort foliage and cars by distance so nearby trees pass out of frame naturally.
  // Clip distant sprites at the crest of the nearest hill.
  crest[0]=h*2
  for(let i=1;i<crest.length;i++)crest[i]=Math.min(crest[i-1],crest[i])
  const ceiling=d=>crest[Math.max(0,Math.min(136,Math.floor(d/step)-Math.floor(base/step)-1))]
  const objects=[]
  for(let i=Math.floor(base/8)+29;i>=Math.floor(base/8);i--){
   const d=i*8+2
   if(tunnel||d<base+2)continue
   const line=ceiling(d)
   for(const k of [-1,1]){
    const a=project(d,k*8.64),key=i*69+k*11
    if(k>0&&water){
     if(i%9===0){
      const b=project(d,15)
      c.fillStyle='#f5f5ee';c.beginPath();c.moveTo(b.x,b.y);c.lineTo(b.x-3*b.unit,b.y);c.lineTo(b.x,b.y-7*b.unit);c.fill()
     }
     continue
    }
    if(a.depth<1)continue
    const length=a.unit*((forest?15:13)+noise(key)*5)
    if(a.x+length*.6>0&&a.x-length*.6<w&&a.y-length<line){
     const q=project(d+1,k*6)
     if(q.y-1<line){
      shadow(q.x,q.y,a.unit*6,a.unit*1.16,.42)
      if(!night&&a.depth<95){
       const spread=length*(.76+noise(key+3)*.2)
       c.globalAlpha=Math.min(1,50/a.depth)
       c.drawImage(canopy,q.x-(k>0?.8:.6)*spread,q.y-.08*length,spread,length*.208)
       c.globalAlpha=1
      }
     }
     objects.push({d,draw(){
      const col=Math.floor(noise(key+44)*3)
      c.drawImage(trees,512*col,0,512,512,a.x-length*.5,a.y-length*.984,length,length)
     }})
    }
    if(noise(key+3)>.58&&d>base+6)objects.push({d,park:project(d,k*6.64),car:Math.floor(noise(key+24)*10)})
   }
  }
  if(race.length-s<210){
   const d=race.length,a=project(d,0,5.5)
   objects.push({d,draw(){
    c.fillStyle='#102236';c.fillRect(a.x-6*a.unit,a.y-a.unit,12*a.unit,a.unit*2)
    c.fillStyle='#c7fc56';c.font='italic 900 '+a.unit*1.41+'px Arial';c.textAlign='center';c.fillText('FINISH',a.x,a.y+.55*a.unit)
   }})
  }
  const ranked=race.racers.filter(r=>(!r.i&&!seat)||(r.i&&!r.done&&r.s>base+3&&r.s<s+220))
  for(const r of ranked)objects.push({d:r.s,r,car:r.i?(r.i+selected)%10:selected})
  objects.sort((a,b)=>b.d-a.d)
  for(const o of objects){
   const line=ceiling(o.d)
   if(o.draw){
    c.save();c.beginPath();c.rect(0,0,w,Math.max(0,line));c.clip()
    o.draw();c.restore();continue
   }
   const r=o.r,a=o.park||project(o.d,r.lane*race.at(r.s).span)
   if(a.depth<=2)continue
   const axis=o.park?0:r.i?point(r.s).h-heading:grid?.3:ui.slide+ui.steering*.13
   const col=Math.abs(axis)>.38?2:Math.abs(axis)>.10?1:0
   const width=a.unit*4.15,height=width*.65
   if(a.x+width*.5<0||a.x-width*.5>w||a.y-height>line)continue
   c.save()
   if(a.y+width*.1>line){
    c.beginPath();c.rect(0,0,w,Math.max(0,line));c.clip()
   }
   c.translate(a.x,a.y)
   if(axis<0)c.scale(-1,1)
   shadow(0,-width*.035,width*.4,width*.089,.97)
   c.drawImage(cars,col*360,o.car*234,360,234,-width*.5,-height*.85,width,height)
   if(r?.boosting&&!o.park)for(const k of [-1,1])shadow(k*width*.16,-height*.05,width*.075,width*.09,.57)
   c.restore()
  }
  if(night||tunnel||wet){
   c.fillStyle=night?'#07122c65':wet?'#11233326':'#0a174024';c.fillRect(0,0,w,h)
   const glow=c.createRadialGradient(w*.5,h*.5,1,w*.5,h*.48,h*.32)
   glow.addColorStop(0,'#d2eaff40');glow.addColorStop(1,'#d2eaff00');c.fillStyle=glow;c.fillRect(0,0,w,h)
  }
  if(wet||white)for(let i=0;i<360;i++){
   const x=noise(i+743)*w,y=((noise(i)+race.time*(white?.15:.86))%1)*h
   c.fillStyle=wet?'#def0ff75':'#ffffffb8';c.fillRect(x,y,white?2.7:1,white?2.7:11)
  }
  const edges=c.createRadialGradient(w*.5,h*.44,h*.17,w*.5,h*.44,Math.hypot(w,h)*.56)
  edges.addColorStop(0,'rgba(4,11,22,0)');edges.addColorStop(1,'rgba(4,11,22,.38)')
  c.fillStyle=edges;c.fillRect(0,0,w,h)
 }
 return {draw,resize}
}
