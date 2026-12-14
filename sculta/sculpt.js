import {current} from './revision.js'
import * as T from '../src/game/three.module.js'
const {piece}=await import(current('./parts.js'))
const {paints}=await import(current('./models.js'))
export const sculpted=k=>k<10||k>=110||k>=40&&k<90
// Merge parts of the same surface in local coordinates for the viewer, exports and drive.
export function sculpt({k,n=1,color,hd=true,f,solar,balcony,islandOnly=false}){
 if(k>=65&&k<78)return tree(k,n,paints[color],hd)
 if(k>=78&&k<90)return botanical(k,n,paints[color],hd)
 const bins=new Map(),root=new T.Group(),steps=hd?18:10
 const paint=paints[color],a=(n-1)%10,b=Math.floor((n-1)/10),sides=[-1,1]
 let joint=""
 let seed=n*311+k
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function add(c,g,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  if(joint)c+=":"+joint
  if(!bins.has(c))bins.set(c,{p:[],q:[],i:[]})
  const {p,q,i}=bins.get(c),base=p.length/3
  if(rx||ry||rz)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)))
  const v=g.attributes.position.array
  for(let l=0;l<v.length;l+=3)p.push(v[l]+x,v[l+1]+y,v[l+2]+z)
  for(const num of g.attributes.normal.array)q.push(num)
  if(g.index)for(const j of g.index.array)i.push(base+j)
  else for(let j=0;j<v.length/3;j++)i.push(base+j)
  g.dispose()
 }
 const P=(key,c,x,y,z,w,h,d,...r)=>add(c,piece(T,key,w,h,d),x,y,z,...r)
 const box=(c,x,y,z,w,h,d,...r)=>{
  const edge=Math.min(w,h,d)
  if(hd&&k>=110&&k<320&&edge>.018&&Math.max(w,h,d)<edge*22)return P('panel',c,x,y,z,w,h,d,...r)
  add(c,new T.BoxGeometry(w,h,d),x,y,z,...r)
 }
 const egg=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0,res=steps)=>add(c,new T.SphereGeometry(1,res,Math.max(5,Math.floor(res*.7))).scale(w,h,d),x,y,z,rx,ry,rz)
 function rod(c,A,B,r,end=r){
  const v=new T.Vector3(...B).sub(new T.Vector3(...A))
  const g=new T.CylinderGeometry(end,r,v.length(),k>=120&&hd?(r>.17?40:16):hd?12:7)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
  add(c,g,...A.map((x,i)=>(x+B[i])/2))
 }
 function curve(c,r,...points){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  add(c,new T.TubeGeometry(path,points.length*(hd?4:2),r,hd?8:5,false))
 }
 const dark='211d20',milk='fff4dc',eye='101215',pink='e59285'
 let scale=[1,1,1]
 if(k===454){
  const arms=3+b%4,R=6+a+b*.4,w=b>=4?7.6:4.8,outer=R+w,L=11+a*.9,pi=Math.PI
  const ring=(c,r,h,y)=>add(c,new T.CylinderGeometry(r,r,h,96),0,y,0)
  if(!islandOnly)ring('535b64',outer,.2,.1)
  ring('bdbfb8',R,.42,.21)
  ring('ba8562',R-.22,.44,.22)
  ring('739953',R-1.2,.54,.27)
  const count=arms*10
  for(let j=0;j<count;j++){
   const ang=j*2*pi/count
   function mark(c,r,y,d,width,height){
    box(c,r*Math.sin(ang),y,r*Math.cos(ang),d,height,width,0,ang)
   }
   if(!islandOnly&&b>=4&&j%2===0)mark('fffce7',R+w/2,.218,3*(R+w/2)/count,.13,.025)
   if(!islandOnly&&j%10>=4&&j%10<=6)mark('d7d9d3',outer-.14,.32,6.3*outer/count,.28,.25)
   if(j%5===0)egg(['477343','386453','89b54a'][j%3],(R-2)*Math.sin(ang),.73,(R-2)*Math.cos(ang),.69,.6,.69)
   if(islandOnly||j%10)continue
   const road=6.4+.22*(a%4),end=outer+L
   mark('535b64',outer+L/2-.6,.096,road,L+1.2,.192)
   mark('ffc84d',outer+L/2,.209,.13,L,.014)
   for(let i=-4;i<=4;i++){
    const x=i*.63,r=outer+4
    box('fffdec',r*Math.sin(ang)+x*Math.cos(ang),.21,r*Math.cos(ang)-x*Math.sin(ang),.33,.025,2.3,0,ang)
   }
   mark('f9f5de',outer+2,.206,road,.12,.02)
   mark('c7cec9',outer+L*.72,.35,.58,L*.36,.31)
   mark('efb83a',outer+L*.61,.89,.22,.22,.85)
  }
  if(b%3===0){
   ring('b9bfc2',R*.42,.8,.4);ring('56afc8',R*.39,.08,.81)
   rod('d6f3fa',[0,.84,0],[0,2.3,0],.19,.065)
  }else{
   rod('7e553b',[0,.52,0],[0,3,0],.35,.18)
   egg('387856',0,3.3,0,2,1.95,2)
   egg('6fa34f',.58,4.25,.22,1.38,1.34,1.38)
  }
 }else if(k===453||k===455||k===456){
  // Ten families, each with independent length, deflection and road cross-section.
  const kind=Math.floor((n-1)/10),v=(n-1)%10,pi=Math.PI
  const length=k>453?68+kind*6+v*3:[44,44,58,58,76,76,96,96,88,110][kind]+v*3.5
  const count=hd?120:52,lanes=kind>=8?4:2,lane=3.15+.08*(v%4)
  const edge=lanes*lane/2+.65,dir=kind%2?1:-1
  const angle=k>453?(.09+v*.027+kind*.012):([24,24,62,62,40,40,126,126,52,32][kind]+v*(kind===6||kind===7?4:2.5))*pi/180
  const samples=[]
  function bearing(t){
   if(kind===4||kind===5||kind===8)return dir*angle*Math.sin(pi*t)**2
   if(kind===9)return angle*Math.sin(2*pi*t)
   return dir*angle*(t-.5)
  }
  let x=0,z=0
  for(let j=0;j<=count;j++){
   const t=j/count,yaw=bearing(t)
   if(j){const mid=bearing((j-.5)/count);x+=length/count*Math.sin(mid);z+=length/count*Math.cos(mid)}
   samples.push({x,z,yaw})
  }
  const mid=samples[count/2]
  function at(t,w,h){
   const f=t*count,i=Math.min(count-1,Math.floor(f)),q=f-i,A=samples[i],B=samples[i+1],yaw=bearing(t)
   return [A.x+(B.x-A.x)*q-mid.x+w*Math.cos(yaw),h+(k===455?5+v*.5:0),A.z+(B.z-A.z)*q-mid.z-w*Math.sin(yaw)]
  }
  function ribbon(c,l,r,y,h,start=0,end=1){
   const g=new T.BufferGeometry(),pos=[],idx=[],N=Math.max(1,Math.ceil((end-start)*count))
   for(let i=0;i<=N;i++){
    const t=start+(end-start)*i/N
    pos.push(...at(t,l,y),...at(t,l,h),...at(t,r,h),...at(t,r,y))
    const j=i*4
    if(i)for(let a=0;a<4;a++){
     const b=(a+1)%4
     idx.push(j-4+a,j+a,j+b,j-4+a,j+b,j-4+b)
    }
   }
   const j=4*N
   idx.push(0,1,2,0,2,3,j,j+2,j+1,j,j+3,j+2)
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();add(c,g)
  }
  ribbon('535b64',-edge,edge,0,.21)
  for(const s of sides){
   ribbon('f5f3e9',s*(edge-.32)-.075,s*(edge-.32)+.075,.21,.223)
   function margin(c,l,r,y,h){ribbon(c,s>0?l:-r,s>0?r:-l,y,h)}
   if(k===455){
    margin('b5bcbf',edge-.05,edge+.45,-.45,1.05)
    margin('f4bc45',edge-.065,edge+.46,.84,.94)
    margin('52687a',edge*.53,edge*.53+.52,-1.12,-.4)
    for(let u=3;u<length;u+=7){
     const t=u/length
     box('fff4c6',...at(t,s*(edge-.07),.65),.05,.18,.33,0,bearing(t))
    }
   }else if(k===456){
    const height=5+v*.12
    margin('abb7bb',edge,edge+.52,0,height+.65)
    margin('d3d7d1',edge-.04,edge,1.44,height)
    margin(['328982','3282ae','c67639'][kind%3],edge-.06,edge,1.18,1.43)
    margin('bdc0be',edge-.62,edge,.21,.42)
    margin('515e65',edge*.65-.18,edge*.65+.18,height-.11,height)
    for(let u=2;u<length;u+=6){
     const t=u/length
     box('fff9cb',...at(t,s*edge*.65,height-.15),.29,.09,2.7,0,bearing(t))
     box('ffbd3d',...at(t,s*(edge-.07),.78),.15,.19,.37,0,bearing(t))
    }
   }else if(kind<6||kind===8){
    margin('c4c7c9',edge,edge+.24,0,.37)
    margin('b89c86',edge+.24,edge+2.12,0,.34)
    margin('efbc4b',edge+.69,edge+.96,.34,.352)
    if(hd)for(let u=1;u<length;u+=1.5)box('927e6e',...at(u/length,s*(edge+1.18),.344),1.86,.006,.03,0,bearing(u/length))
   }else{
    margin('949e80',edge,edge+1.1,0,.19)
    margin('a4afb6',edge+.55,edge+.67,.77,.96)
    for(let u=1;u<length;u+=3){
     const t=u/length
     box('636f7b',...at(t,s*(edge+.61),.56),.11,.76,.11,0,bearing(t))
     box('ffbc3d',...at(t,s*(edge+.61),1),.15,.08,.13,0,bearing(t))
    }
   }
   ribbon(paint||'f7b536',s*.135-.06,s*.135+.06,.21,.225)
   if(lanes===4)for(let u=1;u<length;u+=7)ribbon('fffaf0',s*lane-.08,s*lane+.08,.21,.224,u/length,Math.min(1,(u+3.4)/length))
  }
  if(k===455){
   ribbon('a8b2bb',-edge,edge,-.45,0)
   const H=5+v*.5,spans=3+kind%3
   for(let i=0;i<spans;i++){
    const t=(i+.5)/spans,yaw=bearing(t)
    box('a1acb4',...at(t,0,-1.42),edge*1.55,.62,2.1,0,yaw)
    for(const s of (kind%2?sides:[0])){
     const [x,,z]=at(t,s*edge*.39,0)
     rod('b8bfc0',[x,0,z],[x,H-1.7,z],.83,1.02)
     box('848e96',x,.24,z,2.3,.48,2.3,0,yaw)
    }
   }
  }else if(k===456){
   const H=5+v*.12
   ribbon('7e898f',-edge,edge,H,H+.65)
   for(const t of [0,1]){
    const yaw=bearing(t)
    box('b3b9ba',...at(t,0,H+.4),2*edge+2,.92,1.3,0,yaw)
    for(const s of sides){
     box('a2acb4',...at(t,s*(edge+.49),H/2),1,H,1.28,0,yaw)
     for(let i=0;i<7;i++)box(i%2?'f9bb31':'253035',...at(t,s*(edge+.34),.25+i*.43),.67,.43,1.32,0,yaw)
    }
   }
  }
 }else if(k===452){
  const v=(n-1)%25,autumn=v%2===0,rural=n<=25
  const earth='9e7346',reed='bfa568',stone='b8b6a8',pole='a3a299',ink='343c43'
  box('799447',0,-.2,0,76,.4,60)
  // Village lane, expansion joints, runoff channel and entrance bridges
  box(stone,0,.04,0,76,.08,4.4)
  box('496962',0,.024,2.77,76,.05,1)
  for(const z of [2.27,3.3])box('a7a59a',0,.09,z,76,.18,.15)
  for(let i=-36;i<38;i+=4)box('8d897d',i,.085,0,.026,.012,4.4)
  for(const x of [-20,18])box('d7d2be',x,.12,2.8,4,.12,1.5)
  function lot(id,num,x,z,w,d){
   const model=sculpt({k:id,n:num,hd:false}),bounds=new T.Box3().setFromObject(model)
   const mid=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3())
   const s=Math.min(w/size.x,d/size.z)
   for(const m of model.children){
    add(m.material.color.getHexString(),m.geometry.translate(-mid.x,-bounds.min.y,-mid.z).scale(s,s,s),x,.02,z)
    m.material.dispose()
   }
  }
  const start=rural?1:251
  lot(435+v%6,start+v*7,-25,-13.5,23,21)
  lot(rural?436+v%4:428+v%7,start+v*9+2,-2,-13,21,20)
  lot(v%4===2?449:448,n,23,-15.4,26,25)
  for(let j=0;j<2;j++){
   const x=j?18:-19
   box(earth,x,.09,16.3,36,.18,24)
   box(j?'84653e':autumn?'bca646':'80a753',x,.2,16.3,35,.13,23)
   for(let a=0;a<26;a++){
    const X=x+(a-12.5)*1.31
    if(!j){
     box(autumn?'d7b849':'9ac44d',X,.46,16.3,1.04,.44,22.5)
     for(let b=0;b<3;b++)box(autumn?'edcf66':'c0d956',X+.16*(b-1),.69,16.3,.085,.15,22.2)
    }else{
     box('a68254',X,.39,16.3,1.09,.29,22.6)
     box('46703c',X,.62,16.3,.81,.46,22.3)
     for(let b=0;b<(hd?17:7);b++)add(b%2?'6c993c':'88ac51',new T.DodecahedronGeometry(.61),X,.83,6+b*(hd?1.29:3.4))
    }
   }
  }
  for(let i=0;i<4;i++){
   const x=-36+24*i
   rod(pole,[x,0,3.8],[x,9,3.8],.21,.14)
   box(ink,x,8.5,3.8,.17,.15,2.6)
   for(const z of [2.8,3.8,4.8]){
    rod('e5ede1',[x,8.5,z],[x,8.93,z],.1)
    if(i<3)curve(ink,.033,[x,8.93,z],[x+12,8.18,z],[x+24,8.93,z])
   }
   if(i===1)add('838e93',new T.CylinderGeometry(.42,.4,1.16,12),x,7.3,4.34)
  }
  for(let j=0;j<16;j++){
   const x=-36+j*3,z=-27+rand()*2,r=1.6+rand()
   rod(earth,[x,0,z],[x,3,z],.25)
   add(['557941','375f39','769846'][j%3],new T.DodecahedronGeometry(r,1),x,3.3+rand(),z)
  }
 }else if(k>=428&&k<452){

  const {PI,sin,cos,min,max,hypot}=Math
  const kind=k-428,site=kind>=20,half=site?25:250,urban=n>half,t=(n-1)%half
  const plan=t%10,style=Math.floor(t/10)%5,size=Math.floor(t/50)
  const steel='63727a',iron='283940',ivory='f5efdb',wood='996542',glass='39677d',slate='445564',honey='d6a169',soil='916747',silver='b9c5c6'
  const form=new T.BoxGeometry(),p=form.attributes.position.array,q=form.attributes.normal.array
  function B(c,x,y,z,w,h,d,turn=0,tilt=0){
   let group=bins.get(c)
   if(!group)bins.set(c,group={p:[],q:[],i:[]})
   const base=group.p.length/3,cs=cos(turn),sn=sin(turn),ct=cos(tilt),st=sin(tilt)
   for(let i=0;i<p.length;i+=3){
    const a=p[i]*w,b=p[i+1]*h,u=p[i+2]*d,r=a*ct-b*st
    group.p.push(x+r*cs+u*sn,y+b*ct+a*st,z+u*cs-r*sn)
    const m=q[i]*ct-q[i+1]*st
    group.q.push(m*cs+q[i+2]*sn,q[i+1]*ct+q[i]*st,q[i+2]*cs-m*sn)
   }
   for(const i of form.index.array)group.i.push(base+i)
  }

  function bush(x,y,z,r,i=0){
   add(['548240','799e42','35674a','91ae53'][i%4],new T.DodecahedronGeometry(r).scale(1,.88,.92),x,y,z,0,i,0)
  }
  function treeAt(x,z,h){
   rod('654736',[x,0,z],[x,h*.73,z],h*.04,h*.023)
   for(let i=0;i<5;i++){
    const X=x+h*.17*cos(2.4*i),Z=z+h*.17*sin(2.4*i)
    rod(wood,[x,h*.35,z],[X,h*.68,Z],.045,.021)
    bush(X,h*(.61+i*.06),Z,h*.234,i)
   }
  }
  function pane(x,y,z,w,h,s=0){
   function trim(c,a,b,r,A,H,D){
    B(c,x+(s?s*r:a),y+b,z+(s?-s*a:r),A,H,D,s*PI/2)
   }
   trim(iron,0,0,.06,w,h,.13)
   trim(glass,0,0,.137,w-.125,h-.134,.025)
   trim('74a1ae',0,h*.321,.155,w-.15,h*.21,.016)
   trim(iron,0,0,.17,.059,h,.043)
   trim(ivory,0,-h*.5,.108,w+.164,.077,.289)
   if(hd&&w>2)for(const a of [-1,1])trim(steel,a*w*.31,0,.173,.045,h,.037)
  }
  function gable(x,y,z,w,d,r,c,m){
   P('peak',m,x,y+r/2,z,w,r,d)
   for(const s of sides){
    const a=-s*Math.atan2(r,w/2),len=hypot(w/2,r)+.39
    B(c,x+s*w/4,y+r*.5,z,len,.184,d+.78,0,a)
    if(hd)for(let i=0;i<=Math.floor(d/.55);i++)B(iron,x+s*w/4,y+r*.5+.106,z-d/2+i*.55,len,.026,.038,0,a)
   }
   B(iron,x,y+r+.077,z,.2,.135,d+.78)
  }
  function beds(x,z,w,d){
   for(let j=0;j<3;j++){
    const X=x+(j-1)*w/3
    B(soil,X,.154,z,w*.28,.245,d)
    for(let i=0;i<7;i++)bush(X,.333,z+(i-3)*d/7,min(w*.125,.26),i+j)
   }
  }
  if(!site){
   const farm=kind>=7&&kind<13,villa=kind>=13
   const W=(villa?12.5:farm?9.7:8.8)+size*.83+(kind%7)*.394+(urban?0:.95)
   const D=(villa?9.4:7.15)+kind*.103+style*.31+size*.276
   const F=D/2,wide=[0,.42,.44,.57,.35,.46,.28,.56,.39,.52][plan]*W
   const X=-wide/2,L=X-W/2,R=X+W/2
   const garden=urban?5.3:farm?9.6:7.35,edge=L*-1+(urban?1.5:2.5),front=F+garden
   const floors=villa?3+(kind+size)%3:farm?1+Number(kind===10||kind===12):1+Number(kind!==0&&kind!==5)+Number(kind===6)
   const pilot=villa&&kind!==15&&kind!==19,base=pilot?2.85:.31,step=villa?2.94:3.14
   const tile=paint||['e5dfd1','b27256','eae4d6','aa9883','d0d3cc','955743','ebd0a4'][(kind+style)%7]
   const roofColor=[slate,'7c4637','46585e','366885','6d6d61'][(kind+style)%5]
   const accent=[wood,'744735','475059','9c6748','716e61'][style]
   const roof=(style+kind)%5
   let gate=X
   B('796d58',0,-.208,(garden-1.89)/2,edge*2,.396,D+garden+1.89)
   B(villa?'a4a9a6':'8aa450',0,.008,(garden-1.89)/2,edge*2,.04,D+garden+1.89)
   B('d0c9bb',0,.04,front-.34,edge*2,.088,.72)
   function terrace(x,y,z,w,d){
    B('bcb9aa',x,y,z,w,.185,d)
    for(const s of sides){
     B(iron,x+s*w*.49,y+.58,z,.054,1.05,d)
     B(steel,x,y+(s>0?1.112:.223),z+d*.49,w,.065,.081)
    }
    for(let i=0;i<=Math.ceil(w/.31);i++)B(iron,x-w/2+i*w/Math.ceil(w/.31),y+.64,z+d*.49,.033,.95,.046)
   }
   function wing(x,z,w,d,count,main){
    const f=z+d/2
    if(pilot){
     for(const s of sides)for(let j=0;j<3;j++){
      const u=x+(j-1)*(w-.58)/2
      B('b7b4a8',u,base/2,z+s*(d/2-.48),.41,base,.41)
      B(iron,u,.55,z+s*(d/2-.48),.435,1.08,.435)
      for(let l=0;l<2;l++)B('e6b137',u,.42+l*.42,z+s*(d/2-.48),.458,.16,.458)
     }
     B(tile,x,base/2,z-d*.31,w*.55,base,d*.38)
     B(iron,x,1.3,z-d*.11,1.85,2.6,.18)
     for(let j=0;j<=Math.floor(w/2.71);j++)B(ivory,x-w/2+j*2.71,.04,f-1.75,.085,.022,4.9)
    }else B('92887c',x,.16,z,w+.24,.32,d+.22)
    let A=w,C=x,Q=d,Z=z
    for(let l=0;l<count;l++){
     const y=base+l*step
     if(l===count-1&&l>0&&(plan===4||kind===14||kind===5||kind===17||plan===9)){
      A*=.74;C+=w*.13;Q-=1.23;Z-=.615
      terrace(x,y,f-.52,w,1.3)
     }
     const face=Z+Q/2
     B(l===1&&kind%3===1?accent:tile,C,y+step/2,Z,A,step,Q)
     B(l%2?'d6cdbf':ivory,C,y+.08,Z,A+.188,.145,Q+.2)
     const m=max(2,Math.round(A/(villa?3.41:3.94))),span=A/m
     if(hd){
      const lines=(style===1||kind===1||kind===13)?16:5
      for(let i=1;i<lines;i++)B(lines===16?'967766':'a19e95',C,y+i*step/lines,face+.006,A,.016,.019)
      for(let j=0;j<Math.floor(A/1.6);j++)B('9f998f',C-A/2+1.6*j,y+1.6,face+.006,.017,step-.17,.022)
     }
     for(let j=0;j<m;j++){
      const u=C-A/2+span*(j+.5)
      if(!pilot&&main&&!l&&j===Math.floor((m-1)/2)){
       gate=u
       B(iron,u,y+1.19,face+.092,1.58,2.38,.2)
       B(wood,u,y+1.16,face+.21,1.33,2.22,.082)
       for(let i=-3;i<=3;i++)B('654630',u+i*.16,y+1.15,face+.26,.018,2.15,.024)
       B(silver,u+.44,y+1.2,face+.32,.055,.52,.062)
       B(iron,u,y+2.56,face+.73,2.43,.146,1.78)
       B('ffdf9e',u,y+2.46,face+1.34,1.31,.054,.048)
       for(let i=0;i<3;i++)B('c7bfaf',u,.3-i*.11,face+.34+i*.3,2.27,.134,.47)
       if(!villa)for(let i=0;i<7;i++)B('d3ccbb',u,.065,face+1.41+i*(garden-2.4)/6,1.17,.09,.49)
      }else{
       const tall=!l&&!villa
       pane(u,y+(tall?1.42:1.61),face,span*(farm?.76:.666),tall?2.34:1.65)
       if(!l&&farm)B(wood,u,.45,face+.72,span-.09,.29,1.41)
       if(l>0&&(villa||kind%3===2)&&(j+l+plan)%2===0&&face===f)terrace(u,y,face+.488,span*.89,1.12)
       if((style===3||kind===2)&&hd)for(let b=0;b<5;b++)B(wood,u-span*.38+b*.125,y+1.63,face+.27,.072,2.32,.112)
      }
      B('527683',u,y+1.66,Z-Q/2-.068,span*.56,1.39,.14)
     }
     for(const s of sides){
      for(let j=-1;j<=1;j++)pane(C+s*A/2,y+1.67,Z+j*Q*.29,Q*.18,1.47,s)
      B(steel,C+s*(A/2+.106),y+step/2,Z-Q*.46,.136,step,.144)
     }
    }
    const H=base+count*step
    if(roof===0||villa&&roof!==3){
     B('838985',C,H+.07,Z,A+.29,.17,Q+.29)
     for(const s of sides){
      B(tile,C,H+.41,Z+s*Q/2,A+.2,.68,.18)
      B(tile,C+s*A/2,H+.41,Z,.18,.68,Q)
      B(iron,C,H+.76,Z+s*Q/2,A+.3,.063,.25)
     }
     if(main){
      B(tile,C-A*.24,H+1.23,Z-Q*.16,A*.29,2.44,Q*.41)
      B(iron,C-A*.24,H+2.51,Z-Q*.16,A*.31,.18,Q*.44)
      B(steel,C-A*.24,H+1.21,Z+Q*.052,1.17,2.15,.085)
      if(villa)for(let j=0;j<3;j++){
       B('cccac0',C+A*.29,H+.56,Z-1.5+j*1.36,1.42,.85,.81)
       for(let i=-2;i<3;i++)B(steel,C+A*.29,H+.56+i*.116,Z-1.08+j*1.36,1.25,.041,.042)
      }
     }
    }else if(roof===1){
     P('hip',roofColor,C,H+A*.108,Z,A+.88,A*.215,Q+.92)
     B(iron,C,H+.216*A,Z,A*.55,.13,.21)
    }else{
     const count=roof===4&&A>8?2:1
     for(let j=0;j<count;j++)gable(C-A/2+(j+.5)*A/count,H,Z,A/count,Q,(roof===2?.27:.174)*A/count,roofColor,tile)
    }
   }
   wing(X,0,W,D,floors,true)
   if(wide){
    const d=D*[1,.64,1.11,.81,.9,1.04,.63,.85,.69,1.01][plan]
    const z=(d-D)/2+([1,3,6,7].includes(plan)?1.86:0)
    wing(R+wide/2+.12,z,wide-.24,d,plan===5||plan===8?floors:max(1,floors-1),false)
   }
   if(farm){
    for(let i=0;i<13;i++)B(wood,gate+1.54+i*.225,.428,F+.71,.214,.18,1.71)
    for(let i=0;i<2;i++)B(wood,gate+1.48+i*2.89,1.57,F+1.41,.144,2.65,.144)
    B(roofColor,gate+2.93,2.85,F+.82,3.3,.147,1.79)
    if(kind===11)for(let j=0;j<3;j++){
     const x=gate+1.81+j*1.32,z=front-2.68
     treeAt(x,z,2.12)
     for(let b=0;b<6;b++)egg('d66134',x+.71*cos(b),1.57+.21*sin(2*b),z+.69*sin(b),.116,.132,.113,0,0,0,7)
    }
    if(kind===12)beds(gate+2.13,front-2.93,2.01,2.05)
   }
   if(!villa&&!farm){
    const x=gate+2.5
    for(let j=0;j<12;j++)B(wood,x,.213,F+.23+j*.19,3.17,.31,.181)
    for(let j=0;j<6;j++){
     const u=x-1.1+j*.46
     bush(u,.236,front-1.61,.261,j)
     for(let b=0;b<3;b++)egg(j%2?'f78a7c':'ffdf85',u+.14*cos(2*b),.45,front-1.61+.13*sin(2*b),.087,.094,.086,0,0,0,6)
    }
    if(kind===4||kind===5||kind===2){
     for(const s of sides)for(const b of sides)B(wood,x+s*1.5,1.51,F+1.29+b*.99,.137,2.99,.144)
     for(let j=-5;j<=5;j++)B(accent,x+j*.316,3.03,F+1.29,.174,.131,2.49)
    }
   }
   if(villa){
    if(pilot){
     B(iron,X,1.36,F,1.92,2.72,.32)
     B(steel,X,1.35,F+.176,1.6,2.41,.083)
     for(const s of sides)B(glass,X+.376*s,1.36,F+.23,.69,2.24,.061)
     B(iron,X,2.68,F+.54,2.69,.13,1.53)
     B('ffdf9e',X,2.6,F+1.24,2.04,.042,.066)
    }
    for(let j=0;j<Math.floor((edge*2-2)/2.72);j++){
     const u=1-edge+j*2.72
     B(ivory,u,.052,front-3.19,.087,.035,4.85)
     B(iron,u+1.27,.12,front-5.09,1.51,.185,.16)
    }
   }else{
    if(farm){
     beds(L+1.43,front-2.78,2.5,3.22)
     for(let j=0;j<3;j++){
      const x=R+wide-1.03-j*.68
      egg('684736',x,.476,front-1.53,.34,.444,.34,0,0,0,10)
      rod('4d382d',[x,.78,front-1.53],[x,.9,front-1.53],.28)
     }
    }else for(let j=0;j<4;j++)bush(L+.55+j*.59,.43,front-1.29,.44,j)
    for(const s of sides){
     B('b9ac94',s*(edge-.14),.48,garden/2,.208,.94,D+garden-.55)
     B(iron,s*(edge-.14),.97,garden/2,.25,.062,D+garden-.51)
     const length=edge-s*gate-1.14,center=s*(edge-length/2)
     B(tile,center,.34,front-.82,length,.68,.22)
     B(iron,center,.71,front-.82,length+.03,.071,.26)
     const post=gate+s*1.16
     B(accent,post,.66,front-.82,.34,1.32,.4)
     B('ffdf9e',post,1.4,front-.82,.23,.2,.27)
     B(iron,post,1.54,front-.82,.36,.084,.39)
     for(let j=0;j<Math.floor(length/.29);j++)B(wood,s*(edge-.16-.29*j),.94,front-.82,.067,.45,.092)
     B(wood,center,1.19,front-.82,length,.067,.105)
    }
   }
   treeAt(edge-1.41,front-(villa?1.79:3.19),villa?3.94:3.1)
   if(!urban)treeAt(-edge+1,-F+.4,4.25)
  }else{
   const j=t%5,row=Math.floor(t/5),D=15+row*2.33+urban*1.24,W=8.2+j*.64
   const units=1+j%3,span=kind===20?(W+1)*units:W*1.7
   const F=D/2
   B(kind===23?'9a856c':'839b50',0,-.15,2,span+5,.3,D+8)
   B('bba888',0,.026,F+3.75,span+5,.074,3.93)
   for(let j=0;j<4;j++)bush(-span/2-1.54,.43,F-1.26*j,.57,j)
   if(kind===20){
    for(let j=0;j<units;j++){
     const x=(j-(units-1)*.5)*(W+1)
     for(const s of sides)beds(x+s*W*.29,F+1.09,1.94,1.37)
    }
    add('438da1',new T.CylinderGeometry(.84,.87,1.67,16),span/2+1.03,.86,F+.74)
    add(iron,new T.CylinderGeometry(.88,.88,.12,16),span/2+1.03,1.74,F+.74)
    for(let i=0;i<units;i++){
     const x=(i-(units-1)*.5)*(W+1),h=1.21+.224*row,r=W/2
     const shell=new T.CylinderGeometry(r,r,D,28,1,true,-PI/2,PI).rotateX(-PI/2).scale(1,.67,1)
     add('b8e1dd',shell,x,h,0)
     for(const s of sides)B('9dc7bd',x+s*r,h/2,0,.077,h,D)
     for(let u=0;u<=Math.ceil(D/1.6);u++){
      const z=-F+D*u/Math.ceil(D/1.6)
      for(const s of sides)B(steel,x+s*r,h/2,z,.084,h,.075)
      add('eff4ed',new T.TorusGeometry(r,.056,5,24,PI).scale(1,.67,1),x,h,z)
     }
     for(const s of sides){
      B('b0d4ca',x,h/2,F*s,W,h,.093)
      add('cae4db',new T.CircleGeometry(r,24,0,PI).scale(1,.67,1),x,h,F*s)
      for(let b=-2;b<=2;b++)B(steel,x+b*r*.34,(h+.67*r*Math.sqrt(1-(b*.34)**2))/2,F*s,.09,h+.67*r*Math.sqrt(1-(b*.34)**2),.135)
      B(steel,x,1.19,F*s,2.33,2.38,.2)
      B('749a9b',x,1.17,(F+.11)*s,2.04,2.16,.05)
      B(ivory,x,1.16,(F+.17)*s,.08,2.19,.075)
     }
    }
   }else if(kind===23){
    const levels=1+row,ht=levels*3.27,w=span*.83
    for(let l=0;l<=levels;l++){
     const y=l*3.27
     B('9fa4a4',0,y,0,w+.4,.32,D+.4)
     for(let a=0;a<=3;a++)for(let b=0;b<=3;b++){
      const x=(a/3-.5)*w,z=(b/3-.5)*D
      if(l<levels)B('bcbab4',x,y+1.69,z,.48,3.24,.48)
      else for(const s of sides)B('74584a',x+s*.12,y+.68,z,.046,1.24,.048)
     }
     if(l)for(const s of sides){
      B('ef9829',0,y+.87,s*(F+.19),w,.072,.074)
      for(let a=0;a<=8;a++)B('c18534',(a/8-.5)*w,y+.54,s*(F+.19),.055,1.06,.055)
     }
    }
    const x=-span/2-1,H=ht+6
    for(const s of sides)for(const u of sides)B('efaa21',x+s*.47,H/2,u*.47,.151,H,.151)
    for(let i=0;i<H-1;i++)for(const s of sides)B('efaa21',x,i+.55,s*.46,1.39,.11,.094,0,(i%2?1:-1)*.8)
    B('efaa21',x+span*.33,H,0,span*1.13,.59,.89)
    B('515962',x-span*.155,H-.31,0,1.66,1.19,1.28)
    B(glass,x+.61,H-.89,.42,1.61,1.57,1.24)
    for(const s of sides)rod(iron,[x,H+2.13,0],[x+(s<0?-.17:.86)*span,H+.24,0],.046)
    B('efaa21',x,H+1,0,.2,2.34,.2)
    B(iron,x+span*.72,H-1.99,0,.044,4,.044)
    B('efaa21',x+span*.72,H-4,0,.43,.56,.37)
    for(let i=-3;i<=3;i++){
     const u=i*.71
     add('e57a2c',new T.ConeGeometry(.24,.84,8),u,.49,F+3.28)
     add(ivory,new T.CylinderGeometry(.103,.143,.135,8),u,.51,F+3.28)
     B(iron,u,.124,F+3.28,.48,.112,.48)
    }
    for(const s of sides)B('53859a',s*span*.36,1,F+2.24,span*.36,2,.14)
    for(let u=0;u<6;u++)B('bb8a50',span*.31,.11+u*.21,F+4,3,.19,1)
   }else{
    const barn=kind===21,w=span*.72,h=3.61+row*.39
    B('bdb7a7',0,.14,0,w,.28,D)
    if(barn){
     B('9d7950',0,1.12,-F,w,2.22,.14)
     for(const s of sides)for(let i=0;i<=8;i++){
      const z=(i/8-.5)*D
      B(steel,s*w/2,h/2,z,.18,h,.18)
      if(i<8)for(let u=0;u<3;u++)B(silver,s*w/2,.51+u*.43,z+D/16,.074,.074,D/8)
     }
     for(let i=0;i<=6;i++)B(wood,(i/6-.5)*w,h/2,F,.14,h,.17)
     for(let i=0;i<3;i++)B(wood,0,.6+i*.43,F,w,.113,.123)
     for(let u=0;u<5;u++)add('e9bc5c',new T.CylinderGeometry(.67,.67,1.16,14).rotateZ(PI/2),-w*.42+1.21*u,.88,F-1.47)
     B('986f4d',0,.65,0,1.28,.84,D-.35)
    }else{
     B('deded4',0,h/2,0,w,h,D)
     B(steel,0,1.56,F+.1,3.66,3.09,.24)
     for(let j=0;j<14;j++)B(silver,0,.24+.199*j,F+.26,3.57,.159,.061)
     for(const s of sides){
      pane(s*w*.32,2.24,F,1.65,1.35)
      for(let u=-1;u<2;u++)pane(s*w/2,2.14,D*.29*u,2.11,1.46,s)
     }
     beds(-w/2-1.59,0,2.23,D*.81)
    }
    gable(0,h,0,w,D,1.54+.13*j,barn?'984632':'48738a',ivory)
    const x=w/2+1.83
    for(let i=0;i<1+j%3;i++){
     const z=-F+2+i*3
     add(silver,new T.CylinderGeometry(1.24,1.24,5.36,20),x,2.88,z)
     add(steel,new T.ConeGeometry(1.26,.86,20),x,5.98,z)
     for(let u=0;u<4;u++)add(iron,new T.CylinderGeometry(1.27,1.27,.08,20),x,1.1+u*1.33,z)
    }
   }
  }
  form.dispose()
 }else if(k>=408&&k<428){

  const kind=k-408,warehouse=kind>=10,trade=kind%10,district=n>250?1:0,t=(n-1)%250
  const plan=t%10,roof=Math.floor(t/10)%5,grade=Math.floor(t/50)
  const {PI,sin,cos,min,max,hypot}=Math
  const metal='334450',steel='8e9fa7',white='eef0e6',glass='39677d',yellow='f4ae17',light='ffdf9e'
  const tint=paint||['286788','176f77','b7643c','495c78','bf862a','358370','545989','a14b41','407697','596868'][trade]
  const skin=['c2cdd1','d0d4d0','d7d4cd','93a3ab','d6d9d8'][(grade+trade)%5]
  const form=new T.BoxGeometry(),p=form.attributes.position.array,q=form.attributes.normal.array
  function B(c,x,y,z,w,h,d,turn=0,tilt=0){
   let group=bins.get(c)
   if(!group)bins.set(c,group={p:[],q:[],i:[]})
   const base=group.p.length/3,cs=cos(turn),sn=sin(turn),ct=cos(tilt),st=sin(tilt)
   for(let i=0;i<p.length;i+=3){
    const a=p[i]*w,b=p[i+1]*h,u=p[i+2]*d,r=a*ct-b*st
    group.p.push(x+r*cs+u*sn,y+b*ct+a*st,z+u*cs-r*sn)
    const m=q[i]*ct-q[i+1]*st
    group.q.push(m*cs+q[i+2]*sn,q[i+1]*ct+q[i]*st,q[i+2]*cs-m*sn)
   }
   for(const i of form.index.array)group.i.push(base+i)
  }
  const W=(warehouse?31:23)+trade*1.37+grade*2.45+district*1.8
  const D=(district?19:25)+grade*2.13+trade*.72+plan*.41
  const H=(warehouse?9.5:7.1)+grade*1.13+roof*.39+trade*.086
  const F=D/2,office=(district?3:2)+grade%2
  const extra=[0,.42,.5,.33,.56,.45,.32,.6,.39,.52][plan]*W
  const cx=-extra/2,L=cx-W/2,R=cx+W/2
  const siteW=W+extra+6,yard=warehouse?19:14,front=F+yard
  const flat=plan===0?1:plan===6?3:2
  const dock=warehouse?1.13:.14
  B('6a7174',0,-.22,yard/2,siteW,.42,D+yard+5)
  B('bec0b8',0,.018,front+.45,siteW,.084,1.14)
  B('4f5a60',0,.016,front+1.83,siteW,.06,1.34)
  for(let j=0;j<siteW/3-1;j++)B(white,1.7-siteW/2+j*3,.056,front+1.85,1.61,.018,.085)
  function pane(x,y,z,w,h,side=0){
   const frame=(c,dx,dy,dz,a,b,d)=>B(c,x+(side?side*dz:dx),y+dy,z+(side?-side*dx:dz),a,b,d,side*PI/2)
   frame(metal,0,0,.054,w,h,.12)
   frame(glass,0,0,.126,w-.17,h-.17,.04)
   frame('80adbc',0,h*.28,.155,w-.19,h*.19,.023)
   frame(steel,0,0,.179,.065,h,.06)
   if(hd)frame(white,0,-h/2,.17,w+.1,.08,.33)
  }
  function hall(x,z,w,d,h,count,main){
   const f=z+d/2,r=x+w/2,l=x-w/2
   B(skin,x,h/2,z,w,h,d)
   B('8b9190',x,dock/2,z,w+.21,dock,d+.26)
   B(tint,x,h-.72,z,w+.23,.89,d+.25)
   B(metal,x,h-.12,z,w+.44,.28,d+.46)
   const bays=max(2,Math.floor(w/5.6))
   for(const s of sides){
    for(let j=0;j<=Math.floor(d/1.28);j++)B('8b9ba2',x+s*(w/2+.017),h*.46,z-d/2+j*1.28,.058,h*.91,.048)
    for(let j=0;j<Math.floor(d/4);j++){
     const Z=z-d/2+2+j*4
     pane(x+s*w/2,h-2.31,Z,3.48,1.24,s)
     if(!warehouse&&h>8)pane(x+s*w/2,2.53,Z,3.33,1.55,s)
    }
    for(let j=0;j<=bays;j++){
     const X=l+w*j/bays
     B(steel,X,h*.47,z+s*(d/2+.133),.126,h*.95,.235)
     if(j<bays&&s===1)pane(X+w/bays*.5,h-2.21,z+d/2,w/bays*.68,1.23)
     if(j<bays&&s===-1)B(glass,X+w/bays*.5,h-2.21,z-d/2-.07,w/bays*.67,1.13,.15)
    }
    for(let j=0;j<3;j++){
     const Z=z+(j-1)*d*.47
     B(white,x+s*(w/2+.22),h*.5,Z,.18,h,.18)
     B(metal,x+s*(w/2+.23),.67,Z,.24,1.34,.24)
    }
   }
   if(hd)for(let j=1;j<h-1.2;j++)B('8396a1',x,j,f+.025,w,.034,.062)
   const doors=main?min(bays,warehouse?3+(trade+grade)%5:1+(trade+grade)%3):1
   const span=w/doors
   for(let j=0;j<doors;j++){
    const X=x+(j+.5)*span-w/2
    const dw=min(span-.84,warehouse?3.53:4.74),dh=min(4.4,h-3.25-dock)
    B(metal,X,dock+dh/2,f+.22,dw+.51,dh+.43,.49)
    B('a5b0b5',X,dock+dh/2,f+.49,dw,dh,.094)
    for(let u=1;u<14;u++)B('73858f',X,dock+dh*u/14,f+.55,dw,.045,.039)
    B(tint,X,dock+dh+.29,f+.283,dw+.56,.39,.66)
    if(warehouse){
     B('515b61',X,.53,f+1.01,dw+.69,1.1,1.96)
     B('8b9394',X,1.12,f+1.12,dw+.71,.13,2.22)
     for(const s of sides)B(metal,X+s*(dw/2+.13),dock+dh*.5,f+.61,.32,dh,.63)
    }
    for(const s of sides){
     const u=X+s*(dw/2+.27)
     B(yellow,u,.61,f+2.48,.17,1.26,.17)
     B(metal,u,.87,f+2.48,.18,.23,.18)
     if(main)B('eae7d3',u,.013,f+6.94,.082,.022,8.64)
    }
    for(let u=-1;u<=1;u++)B('405963',X+u*dw*.263,dock+dh*.65,f+.578,dw*.213,.48,.04)
    if(main&&j===0){
     const Z=f+(warehouse?6:5.2),cab=warehouse?'e6e9e6':tint
     B(metal,X,.74,Z,2.33,.38,7.52)
     B(white,X,2.29,Z-.94,2.45,2.71,5.61)
     B(tint,X,1.44,Z-.94,2.49,.45,5.63)
     B(cab,X,1.65,Z+2.93,2.39,2.24,1.99)
     B(glass,X,2.23,Z+3,2.42,.84,1.91)
     B(metal,X,1.13,Z+3.94,1.42,.54,.1)
     B(steel,X,.65,Z+3.95,2.37,.23,.18)
     for(const s of sides){
      B(light,X+s*.95,1.11,Z+3.94,.34,.24,.13)
      B(metal,X+s*1.29,2.2,Z+3.78,.18,.39,.15)
      for(const dz of [-2.84,-1.77,2.92]){
       add('23282c',new T.CylinderGeometry(.49,.49,.38,16),X+s*1.08,.51,Z+dz,0,0,PI/2)
       add(steel,new T.CylinderGeometry(.27,.27,.043,12),X+s*1.28,.51,Z+dz,0,0,PI/2)
      }
      if(hd)for(let t=0;t<12;t++)B('c2ced0',X+s*1.23,2.72,Z-3.5+t*.46,.04,1.73,.04)
     }
    }
    if(main&&hd){
     B(light,X,dock+dh+.29,f+.632,1.04,.094,.07)
     const bits=[63,6,91,79,102,109,125,7,127,111][j+1]
     for(let b=0;b<7;b++)if(bits&(1<<b))B(white,X-.91+[0,.09,.09,0,-.09,-.09,0][b],dock+dh+.29+[.14,.07,-.07,-.14,-.07,.07,0][b],f+.628,b%3===0?.175:.026,b%3===0?.026:.133,.04)
    }
   }
   if(warehouse||plan%2){
    B(tint,x,h-2.98,f+1.97,w+.34,.22,4.27)
    for(let j=0;j<=bays;j++)B(metal,l+j*w/bays,h-3.17,f+1.9,.11,.18,4.06)
   }
   const run=w/count
   for(let j=0;j<count;j++){
    const X=l+run*(j+.5),rise=roof===4?0:run*[.16,.08,.19,.12,0][roof]
    if(roof!==1&&roof!==4){
     for(const sign of [-1,1]){
      const Z=z+sign*d*.28
      add(steel,new T.CylinderGeometry(.51,.6,1.3,14),X,h+rise+.38,Z)
      add(metal,new T.CylinderGeometry(.74,.74,.37,16),X,h+rise+1,Z)
      add('c5cdd1',new T.ConeGeometry(.94,.36,16),X,h+rise+1.36,Z)
      if(hd)for(let i=0;i<3;i++)add(steel,new T.CylinderGeometry(.77,.77,.038,16),X,h+rise+.86+i*.12,Z)
     }
    }
    if(roof===1||roof===4){
     B('94a6af',X,h+.14,z,run,.21,d+.4)
     for(let u=0;u<3;u++){
      const Z=z+(u-1)*d*.29
      if(roof===1)B('375c77',X,h+.36,Z,run*.77,.16,d*.22)
      else{
       B(steel,X,h+.59,Z,run*.49,.97,d*.12)
       B('89c9d3',X,h+1.14,Z,run*.52,.15,d*.14)
      }
     }
    }else{
     P('peak',skin,X,h+rise/2,z,run,rise,d)
     for(const s of sides){
      const angle=-s*Math.atan2(rise,run/2)
      B(roof===2?tint:'627988',X+s*run/4,h+rise/2+.09,z,hypot(run/2,rise)+.26,.2,d+.52,0,angle)
      if(hd)for(let l=1;l<12;l++)B('a0b2bb',X+s*run/4,h+rise/2+.205,z-d/2+l*d/12,hypot(run/2,rise),.052,.093,0,angle)
      if(roof===3)B('82b7c9',X+s*run/4,h+rise/2+.29,z,run*.17,.16,d*.8,0,angle)
     }
    }
   }
   if(main){
    const w0=min(13,w*.45)
    B('203b50',x,h-.71,f+.36,w0,1.58,.32)
    lettering(industryBits[k-408],B,x,h-.71,f+.56,w0-.58,1.49,white)
   }
  }
  hall(cx,0,W,D,H,flat,true)
  if(plan){
   const w=extra-.52,d=D*[1,.8,.63,.95,.92,.66,1,.87,.77,.96][plan]
   const x=R+extra/2,z=(d-D)/2+(plan===3||plan===7?3:0)
   if([1,3,5,8].includes(plan)){
    const h=office*3.58,f=z+d/2
    B('e2e2db',x,h/2,z,w,h,d)
    for(let i=0;i<office;i++){
     B(tint,x,3.58*i+3.44,z,w+.26,.27,d+.27)
     const bays=max(2,Math.floor(w/2.77))
     for(let u=0;u<bays;u++)pane(x-w/2+(u+.5)*w/bays,1.89+i*3.58,f,w/bays-.27,2.34)
     for(let j=0;j<Math.floor(d/3);j++)pane(x+w/2,1.86+i*3.58,z-d/2+1.6+3*j,2.44,2.02,1)
    }
    B(metal,x,1.44,f+.36,2.47,2.89,.41)
    for(const s of sides)B(glass,x+.53*s,1.41,f+.6,.97,2.68,.085)
    B(tint,x,3.04,f+1,4.86,.19,2.24)
    B('929fa6',x,h+.98,z-d*.21,w*.5,1.96,4.14)
   }else hall(x,z,w,d,H*(plan===7?1.27:.82),plan===4?2:1,false)
  }
  if(warehouse&&[2,3,8].includes(trade)){
   for(let j=0;j<4;j++){
    const Z=-D*.34+j*D*.21
    B(white,L-1.08,1.47,Z,1.97,2.93,3.65)
    for(const s of sides){
     add('536369',new T.CylinderGeometry(.74,.74,.12,16),L-2.09,1.71,Z+s*.86,0,0,PI/2)
     for(let u=-3;u<=3;u++)B(steel,L-2.17,1.71+u*.16,Z+s*.86,.066,.045,1.33)
    }
   }
  }
  const X=L-1.27
  if([0,2,6,8].includes(trade)&&!warehouse){
   for(let j=0;j<3;j++){
    const z=-D*.31+3.08*j
    add('cdd6d7',new T.CylinderGeometry(1.07,1.07,H*.84,18),X,H*.42,z)
    add(steel,new T.ConeGeometry(1.1,.84,18),X,H*.84+.42,z)
    for(const l of [.12,.48,.81])add(tint,new T.CylinderGeometry(1.1,1.1,.18,18),X,H*l,z)
   }
  }
  for(let j=0;j<(warehouse?4:2);j++){
   const z=F+2.17+j*2.46
   B('a7b5b8',X,.12,z,1.8,.24,1.86)
   for(let u=0;u<=j%3;u++)B(j%2?'b6834f':'cb9a64',X,.78+1.14*u,z,1.67,1.1,1.73)
   for(const s of sides)B('efdcac',X+s*.42,.81+.57*(j%3),z+.886,.087,1.11*(1+j%3),.037)
  }
  for(const s of sides){
   const x=s*(siteW/2-.28)
   for(let j=0;j<10;j++)B(steel,x,.92,-F-1+j*(D+yard)/9,.13,1.84,.13)
   for(const h of [.37,1,1.7])B('8e9995',x,h,yard/2-1,.11,.083,D+yard)
  }
  for(let j=0;j<9;j++)B(white,R+extra-2.52,.017,front-2.84+j*.32,3.77,.027,.19)
  form.dispose()
 }else if(k>=385&&k<408){

  const id=k-388,{sin,cos,PI,abs,exp,max,min}=Math,v=n-1
  const sea=['277e9a','159caa','357fa8','537896','226f80'][v],ivory='fff1cc',wood='956044'
  const greens=['38794c','629949','94b84e','d48c36','316e5b']
  const stones=['70665e','97847a','625963','b38f72']
  const ground=['82aa53','9bbe5b','749843','b79b4b','608857'][v]
  function pine(x,y,z,h,broad=false){
   rod('654733',[x,y-.08,z],[x,y+h*.84,z],h*.056,h*.03)
   if(broad){
    for(let j=0;j<4;j++){
     const dx=.21*h*cos(j*2.4),dz=.21*h*sin(j*2.4)
     rod(wood,[x,y+h*.35,z],[x+dx,y+h*.65,z+dz],h*.033)
     add(greens[(j+v)%4],new T.DodecahedronGeometry(h*.28,0),x+dx,y+h*(.68+.07*j),z+dz)
    }
   }else for(let j=0;j<3;j++)add(['205749','2b7655','549354'][j],new T.ConeGeometry(h*(.31-j*.065),h*.47,8),x,y+h*(.44+.17*j),z)
  }
  function rock(x,y,z,w,h,c){
   const g=new T.DodecahedronGeometry(1,0),p=g.attributes.position
   const slope=.35*rand()
   for(let j=0;j<p.count;j++){
    const u=p.getX(j),t=p.getY(j)
    p.setXYZ(j,w*(u+t*slope),h*(t+.13*u),w*p.getZ(j)*.84)
   }
   g.computeVertexNormals()
   add(c||stones[Math.floor(rand()*4)],g,x,y,z,0,rand()*6)
  }
  function grid(c,points,idx){
   if(!idx.length)return
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(idx);g.computeVertexNormals();add(c,g)
  }
  function jetty(ax,az,bx,bz,y,rails=true,width=.8){
   const dist=Math.hypot(bx-ax,bz-az),count=Math.ceil(dist/.27),a=Math.atan2(bx-ax,bz-az)
   for(let i=0;i<count;i++){
    const t=(i+.5)/count
    box(i%2?'bc8754':'d6a579',ax+t*(bx-ax),y,az+t*(bz-az),width,.12,dist/count-.012,0,a)
   }
   for(const s of sides){
    const dx=s*cos(a)*width*.44,dz=-s*sin(a)*width*.44
    if(rails)rod(wood,[ax+dx,y+.42,az+dz],[bx+dx,y+.42,bz+dz],.037)
    for(let j=0;j<=Math.ceil(dist);j++){
     const t=j/Math.ceil(dist)
     box(wood,ax+dx+(bx-ax)*t,(y+(rails?.42:0))/2,az+dz+(bz-az)*t,.093,y+(rails?.42:0),.093)
    }
   }
  }
  if(id<0){
   const grape=id===-1,rice=id===-3
   box('835b3b',0,-.29,0,12,.58,10)
   box(rice?['79b4af','63988b','a49848'][v]:'a57349',0,.016,0,11.8,.05,9.8)
   for(const s of sides){
    box('92a64d',s*5.75,.08,0,.5,.18,10)
    box('8ca451',0,.08,s*4.77,11.6,.18,.46)
   }
   box('c4a06b',0,.12,0,.8,.24,9.6)
   if(grape){
    for(const x of [-4.5,-1.65,1.65,4.5]){
     for(let j=-4;j<=4;j+=2){
      box('9e876c',x,1,j,.115,2,.115)
      box(wood,x,1.91,j,1.57,.1,.1)
     }
     for(const t of [-.67,0,.67])rod('665955',[x+t,1.93,-4],[x+t,1.93,4],.024)
     for(let j=0;j<8;j++){
      const z=j-3.5
      curve('6a4833',.054,[x,0,z],[x+.15,1,z],[x,1.68,z],[x+.55,1.91,z])
      for(const s of sides){
       rod(wood,[x,1.61,z],[x+s*.65,1.91,z],.038)
       for(let t=0;t<3;t++)add(t%2?'50883b':'7eae41',new T.DodecahedronGeometry(.52).scale(1,.55,1.31),x+s*t*.31,2+rand()*.14,z,0,rand(),0)
       if(v)for(let b=0;b<10;b++){
        const r=b===9?0:.14-b*.008
        egg(v===1?'a8c846':b%2?'502468':'763b88',x+s*.62+r*cos(b*2.4),1.76-b*.048,z+r*sin(b*2.4),.113,.123,.113,0,0,0,6)
       }
      }
     }
    }
   }else{
    const count=hd?10:7
    const pts=[],idx=[]
    for(const s of sides)for(let i=0;i<count;i++){
     const x=s*(.78+4.49*i/(count-1))
     if(!rice)box('92603b',x,.065,0,.38,.12,8.63)
     for(let j=0;j<16;j++){
      const z=-4.1+j*.54,h=(.45+.34*v)*(.88+rand()*.25)
      for(let t=0;t<7;t++){
       const a=t*2.4+j,dx=.27*cos(a),dz=.27*sin(a),p=pts.length/3
       pts.push(x,.04,z,x+dx*.4-.049,h*.73,z+dz*.4,x+dx,h*.91,z+dz,x+dx*.4+.049,h*.73,z+dz)
       idx.push(p,p+1,p+2,p,p+2,p+3)
      }
      if(v){
       const c=v===2?'e8ae36':'cad453'
       rod('a19e35',[x,.06,z],[x,h,z],.019)
       if(rice){
        rod(c,[x,h,z],[x+.21,h+.13,z],.023)
        for(let b=0;b<4;b++)egg(b%2?c:'efd269',x+.16+.054*b,h+.13-.025*b*b,z,.05,.091,.052,0,0,.64,6)
       }else{
        egg(c,x,h+.13,z,.071,.24,.076,0,0,.12,6)
        for(const u of sides)rod(ivory,[x,h+.22,z],[x+u*.064,h+.51,z],.013,.002)
       }
      }
     }
    }
    grid(['69a942','7fac38','c2ad38'][v],pts,idx)
   }
  }else{
   const hill=id>=17,tidal=[4,9,11,12].includes(id),coast=id<10,wet=[8,10,11,12,13,14].includes(id)
   const phase=v*1.37+id*.72,off=(v-2)*.52
   const bump=(x,z,a,b,w,d)=>exp(-(((x-a)/w)**2+((z-b)/d)**2))
   function land(x,z){
    const wave=.26*cos(x*.63+v*z*.28)+.38*sin(x*1.31+phase)+.24*cos(z*1.72-x)+.15*sin(x*3+z)
    if(hill){
     const a=id===17?3.8:id===18?5.2:3.1
     return .38+a*bump(x,z,off,-1,3.4,3.7)+2.4*bump(x,z,-4,off,2.2,3)+2*bump(x,z,4,-3,2.5,2.4)+wave*.52
    }
    if(id===9)return .31+.09*x-.93*exp(-((x+2*sin(z+phase))**2)/2.4)+wave*.24
    if(id===8)return .19*(abs(z-.39*x+off)-3.8)+wave*.29
    if(id===13)return .24*(x+1.15*sin(z+phase)-1.6)+wave*.28
    if(id===5)return .25*(max(-x-3,-z-3)+.7*wave)+.2*bump(x,z,4,0,2,2)
    if(id===0)return .45*bump(x,z,0,0,5,2.8)-.31+wave*.16
    if(id===1)return .96*bump(x,z,0,-5.4,3.68,2.54)-.5+wave*.17
    if(id===6||id===7)return (id===6?2.9:4)*bump(x,z,off,-1,3.5,2.3)+1.6*bump(x,z,-3,2,2,1.88)-.73+wave*.51
    if(id===16||id===10||id===4||id===9){
     const axis=sin(z*(id===16?.56:.8)+phase)*1.73
     return min(.62,(abs(x-axis)-(id===16?1.8:1.2+v*.14))*.39)+wave*.39
    }
    if(id===15||id===14)return .21*(Math.hypot(x*1.06,z*1.32)-4.95)+wave*.31+.73*bump(x,z,-2,0,1,1.3)
    if(id===11||id===12)return .18+.17*z+.55*wave+(id===11?2.25:.91)*bump(x,z,-2+off,0,2.7,2)
    return .29*(-z-1+off+wave*1.8)+.72*bump(x,z,-4,0,2.4,2)
   }
   box(sea,0,-.46,0,14.012,.88,12.012)
   const batches=new Map(),N=hd?52:28
   function face(c,A,B,C){
    if(!batches.has(c))batches.set(c,[])
    batches.get(c).push(...A,...B,...C)
   }
   const pt=(i,j)=>{const x=14*i/N-7,z=12*j/N-6;return [x, max(-.84,land(x,z)),z]}
   for(let i=0;i<N;i++)for(let j=0;j<N;j++){
    const A=pt(i,j),B=pt(i,j+1),C=pt(i+1,j+1),D=pt(i+1,j)
    const h=(A[1]+B[1]+C[1]+D[1])/4
    const col=h<.07?'d6c39e':tidal&&h<.61?'ad9376':h<.32&&coast?'e7cd92':h>3.75?'91877a':ground
    face(col,A,B,C);face(col,A,C,D)
    for(const [edge,U,V] of [[!i,A,B],[j===N-1,B,C],[i===N-1,C,D],[!j,D,A]])if(edge){
     const E=[U[0],-.89,U[2]],F=[V[0],-.89,V[2]]
     face('937355',U,E,F);face('937355',U,F,V)
    }
   }
   for(const [c,pts] of batches)grid(c,pts,Array.from({length:pts.length/3},(_,i)=>i))
   for(let j=0;j<95;j++){
    const x=rand()*13-6.5,z=rand()*11.4-5.7,y=land(x,z)
    if(y<-.13){
     if(j%2===0)egg(j%4?'89d2d3':'60b7be',x,-.016,z,.14+rand()*.34,.015,.038,0,0,0,6)
    }else if(y>.22&&id!==0&&id!==12){
     if((wet||tidal)&&y<.84){
      for(let m=0;m<6;m++){
       const X=x+.18*cos(m),Z=z+.18*sin(m),Y=land(X,Z),h=.32+rand()*.47
       rod(m%2?'b59e40':'838c39',[X,Y-.05,Z],[X+.09,Y+h,Z],.026,.013)
       if(m%2)egg('f0d48e',X+.1,Y+h,Z,.044,.15,.044,0,0,-.31,6)
      }
     }else if((hill||j%2===0)&&abs(x-off)>.68)pine(x,y,z,.69+rand()*1.13,id===15||id===19||id===16)
    }
   }
   if(id===0||id===7||id===12){
    const count=id===0?3:id===7?9:13
    for(let j=0;j<count;j++){
     const x=id===0?(j-1)*2.9:rand()*10-5,z=id===7?rand()*2:rand()*2-1
     const h=id===0?[1.12,2.44,1.54][j]*(1+v*.055):id===7?1.21:.45
     rock(x,max(0,land(x,z))+h*.67,z,id===0?1.48:.85,h,id===7?'ab5340':id===12?'bb7954':'786358')
    }
   }
   if(id===2)for(let j=0;j<24;j++){
    const x=rand()*12-6,z=-3-rand()*2.6,y=land(x,z)
    if(y>.11)pine(x,y,z,1.3+rand())
   }
   if(id===10||id===9||id===14){
    for(let j=0;j<7;j++){
     const x=rand()*9-4.5,z=rand()*4-2,y=2.1+rand()
     for(const s of sides)rod('f8f4df',[x,y,z],[x+s*.32,y+.16,z-.11],.055,.009)
    }
   }
   if(id===11){
    const x=-2+off,y=land(x,0)
    rod(ivory,[x,y,0],[x,y+1.48,0],.33,.41)
    rod('345469',[x,y+1.48,0],[x,y+1.91,0],.71)
    rod(ivory,[x,y+1.92,0],[x,y+2,0],.86)
   }
   if(id===1){
    box('575f64',0,.12,0,1.38,.24,12)
    for(let j=-5;j<=5;j++){box('f7cc56',0,.25,j,.044,.023,.52);for(const s of sides)box(ivory,s*.65,.35,j,.086,.28,.086)}
   }
   if(id===3||id===5||id===8||id===13){
    const x=(id===13?-.8:-3)+off
    jetty(x,-4,x,3,.89);jetty(x,3,x+5,3,.89)
    if(id===3){
     rod(ivory,[x+5,.9,3],[x+5,2.9,3],.37,.25)
     rod('da4a37',[x+5,2.89,3],[x+5,3.36,3],.31)
     add('bd4834',new T.ConeGeometry(.48,.35,8),x+5,3.52,3)
    }
   }
   if([3,5,6,13,14].includes(id))for(let i=0;i<(id===5?5:2);i++){
    const x=-4+i*2+off,z=4.35+.41*sin(i+phase)
    if(land(x,z)>0)continue
    egg(ivory,x,.08,z,.67,.2,.29,0,0,0,10)
    rod(wood,[x,.1,z],[x,1.51,z],.026)
    grid(i%2?'ef7454':'fff9eb',[x,1.47,z,x,.42,z,x+.57,.42,z],[0,1,2])
   }
   if([2,4,9,10,11,12,15,16].includes(id)){
    const y=id===11||id===12?1.33:1.04
    if(id===9){jetty(3.7,-4,3.7,4,y)}else if(id===2||id===11||id===12){jetty(4.4,-3,4.4,2,y);jetty(4.4,2,1,3,y)}
    else {jetty(-5.6,off,1,off,y);jetty(1,off,4.6,off+2,y)}
   }
   if(id===15)for(let j=0;j<8;j++){
    const a=j*PI/4
    curve('b8f2fb',.035,[0,0,-2],[cos(a)*.45,1.57,-2+sin(a)*.45],[cos(a)*1.04,0,-2+sin(a)*1.04])
   }
   if(hill){
    for(let j=0;j<52;j++){
     const z=j*.109,x=off+1.63*sin(z*1.41+phase)
     box('dec294',x,land(x,z)+.045,z,.64,.131,.3)
    }
    for(let j=0;j<9;j++){
     const x=off+rand()*2-1,z=-1+rand()-.5
     rock(x,land(x,z),z,.52,.67)
    }
   }
  }
 }else if(k>=335&&k<385){

  const id=k-335,{cos,sin,PI,pow}=Math,tau=PI*2
  const leaf='39844a',lime='8cb943',stem='62923b',wood='724928',ivory='f6ebcb'
  scale=[.115,.115,.115]
  const ring=(a,r,y)=>[r*cos(a),y,r*sin(a)]
  // A curved blade with a raised midrib, tapered outline and rippled margin.
  function blade(c,o,a,len,rise,w,bow=.18,ripple=0){
   const pts=[],idx=[],mid=[],N=hd?14:8
   for(let i=0;i<=N;i++){
    const t=i/N,u=sin(t*PI),r=len*t,y=rise*t+bow*u
    const width=w*pow(Math.max(0,u),.71)*(1+ripple*sin(27*t))
    const x=o[0]+r*cos(a),z=o[2]+r*sin(a)
    mid.push([x,o[1]+y+.025*w*u,z])
    for(let j=-1;j<=1;j++)pts.push(x-j*width*sin(a),o[1]+y-j*j*width*.25,z+j*width*cos(a))
    if(i)for(let j=0;j<2;j++){const p=(i-1)*3+j;idx.push(p,p+1,p+3,p+3,p+1,p+4)}
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(idx);g.computeVertexNormals()
   add(c,g)
   if(hd&&w>.18)curve('b3cf65',.016,...mid.filter((_,i)=>i%2===0))
  }
  function crown(y,count,r,h,w,x=0,z=0){
   for(let j=0;j<count;j++)blade([leaf,lime,stem][j%3],[x,y,z],j*2.4+.6,r*(.7+.4*rand()),h*(.55+rand()*.65),w,.16)
  }
  // Sculpt longitudinal lobes, taper, stalk cavity and shoulder.
  function fruit(c,x,y,z,w,h,taper=0,lobes=0,dip=.12,depth=w){
   const g=new T.SphereGeometry(1,hd?48:24,hd?32:16),p=g.attributes.position
   for(let i=0;i<p.count;i++){
    const a=p.getX(i),b=p.getY(i),d=p.getZ(i)
    const r=(1+taper*b)*(1+(lobes?.075*cos(lobes*Math.atan2(d,a)):0))
    p.setXYZ(i,w*a*r,h*(b-dip*pow(Math.max(0,b),16)+dip*.45*pow(Math.max(0,-b),14)),depth*d*r)
   }
   g.computeVertexNormals();add(c,g,x,y,z)
  }
  if(id<6){
   const grain=['dfaa39','dca644','d59339','cf9653','a34825','e0ae34'][id]
   for(let j=0;j<7;j++){
    const a=j*2.4,x=.52*cos(a),z=.48*sin(a),h=2.55+rand()*1.17
    rod(stem,[x*.4,0,z*.4],[x,h,z],.034,.021)
    for(let i=0;i<3;i++)blade(i===0?leaf:lime,[x*.7,h*(.18+i*.21),z*.7],a+i*2.1,1.18,.56,.084,.48)
    const droop=id===0||id===3,steps=id===4?10:14
    let prev=[x,h,z]
    for(let i=0;i<steps;i++){
     const t=(i+1)/steps,r=droop?t*1.16:.29*t
     const X=x+r*cos(a),Z=z+r*sin(a),Y=h+(droop?1.29*t-1.64*t*t:t*1.23)
     rod('b29936',prev,[X,Y,Z],.02);prev=[X,Y,Z]
     const count=id>=4?6:id===1?3:2
     for(let b=0;b<count;b++){
      const ang=i*2.4+b*tau/count,spread=(id>=4?.16:.07)*(1-.41*t)
      const u=X+spread*cos(ang),v=Z+spread*sin(ang)
      const T=droop?Y-.13-rand()*(id===3?.41:.17):Y
      if(droop)rod('bb9d39',[X,Y,Z],[u,T,v],.011)
      egg((i+b)%5?grain:'f6cc6e',u,T,v,.059,id>=4?.072:.121,.056,0,ang,.32,7)
      if(id===1||id===2)rod('eec471',[u,T,v],[u+.14*cos(ang),T+(id===1?.63:.24),v+.14*sin(ang)],.011,.002)
     }
    }
   }
  }else if(id===6){
   egg('e9a132',0,0,0,.52,1.48,.52)
   for(let i=0;i<15;i++)for(let j=0;j<13;j++){
    const a=j*tau/13,y=(i-7)*.173,r=.52*Math.sqrt(1-(y/1.55)**2)
    egg(rand()>.44?'ffcc35':'f5b420',...ring(a,r,y),.132,.108,.128,0,0,0,8)
   }
   crown(-1.35,6,1.13,1.57,.43)
   for(let j=0;j<9;j++)curve('dfab47',.013,[0,1.32,0],[.23*rand(),1.77,.13],[.45*rand(),1.74,rand()*.22])
  }else if(id<=9){
   const peanut=id===9
   for(let j=-1;j<=1;j++){
    const x=.61*j,y=-.22*j*j
    if(peanut){
     fruit('c48847',x,y+.26,0,.31,.47,.1,7,0);fruit('dcaa6a',x,y-.32,0,.32,.49,-.1,7,0)
    }else{
     const count=id===7?3:6
     egg(id===7?'729e38':'46932e',x+.08,y,-.083,.246,1.16,.18)
     if(id===7)for(let b=-1;b<=1;b++)egg('8cb744',x+.085,y+.72*b,.02,.27,.426,.238)
     for(let i=0;i<count;i++)egg(id===7?'8eb53a':'7fc83d',x+.18*sin(i*PI/count),y+.86-i*1.76/(count-1),0,.224,.23,.217)
     curve('458630',.12,[x,1.2+y,-.1],[x+.18,y,-.1],[x-.06,y-1.16,-.1])
    }
    rod(stem,[x,y+(peanut?.66:1.04),0],[0,1.49,0],.045)
   }
   crown(1.48,4,.93,.27,.34)
  }else if(id===10||id===16){
   const grape=id===10
   for(let i=0;i<(grape?6:3);i++){
    const m=grape?Math.max(1,8-i):6-i
    for(let j=0;j<m;j++){
     const a=j*tau/m+i*2.4
     const [x,y,z]=ring(a,.092*(m-1),.82-.409*i)
     egg((grape?['612f89','492567','824793']:['374f8d','556ea1','304074'])[j%3],x,y,z,.283,.305,.283)
     if(!grape)egg('243454',x*1.48,y+.09,z*1.48,.086,.074,.086)
    }
   }
   rod(wood,[0,.51,0],[.13,1.53,0],.057)
   crown(1.44,4,1.19,.11,.45)
   curve(stem,.024,[.13,1.46,0],[.48,1.72,0],[.69,1.58,0],[.53,1.47,0],[.49,1.57,0])
  }else if(id===18){
   for(const s of sides){
    fruit('af1840',s*.61,0,0,.6,.57,.13,0,.22)
    curve(stem,.038,[s*.61,.43,0],[s*.34,1.28,0],[0,1.85,0])
   }
   crown(1.84,2,1,.18,.38)
  }else if(id<30){
   const [c,w,h,taper,lobes,dip]={
    11:['d42d30',1,.96,.16,5,.27],12:['d9aa52',1,.93,-.06,0,.22],
    13:['fa926b',.94,.93,-.1,2,.16],14:['ee741f',1,.76,.12,4,.14],
    15:['e43136',.75,1,.44,0,.08],17:['ff971f',1,.84,0,10,.12],
    19:['80345d',.77,.87,0,2,.13],20:['217545',1.18,1.29,0,0,.02],
    21:['9fbc68',1,1.04,0,0,.04],22:['fac71c',.77,1.14,0,9,.08],
    23:['ed7821',1.15,.82,0,10,.22],24:['357638',.29,1.51,0,6,.01],
    25:['8cb345',.51,1.34,-.13,8,.04],26:['512668',.59,1.2,-.27,0,.04],
    27:['e03e2d',1,.86,.05,6,.13],28:['d72720',.245,1.34,.64,0,0],29:['edaa1c',.72,.89,.13,4,.2]
   }[id]
   fruit(c,0,0,0,w,h,taper,lobes,dip)
   if(id===15||id===12||id===24||id===17)for(let j=0;j<115;j++){
    const a=j*2.4,b=j/65-.87,r=w*Math.sqrt(1-b*b)*(1+taper*b)
    egg(id===15?'ffd06d':id===12?'f2d88f':id===24?'86ae49':'ed8112',...ring(a,r,b*h),id===15?.029:.016,id===15?.047:.019,id===15?.029:.016,0,0,0,6)
   }
   if([20,21,22].includes(id)){
    const count=id===22?9:id===21?18:12
    for(let j=0;j<count;j++){
     const a=tau*(j+(id===22?.5:0))/count
     curve(id===20?'74a745':ivory,id===20?.057:id===21?.012:.033,...Array.from({length:19},(_,i)=>{
      const t=.19+i*.154
      return ring(a+(id===20?.029*sin(i*2):0),w*(id===22?.93:1)*sin(t),h*cos(t))
     }))
    }
    if(id===21)for(let j=-5;j<=5;j++)add(ivory,new T.TorusGeometry(w*Math.sqrt(1-(j/6)**2),.011,5,48),0,j*h/6,0,PI/2)
   }
   if(id===29)for(let i=0;i<4;i++)egg(c,...ring(i*PI/2,.38,0),.41,.84,.41)
   const tip=h*(1-dip)
   rod(id<14||id===19?wood:stem,[0,tip-.04,0],[.12,h+.27,0],id===23?.15:.065,.047)
   if([14,15,17,26,27,28,29].includes(id))crown(h*.96,6,w*.88,-.31,w*.18)
   else if(id<20)blade(leaf,[.08,h+.19,0],.1,.89,.12,.29,.21)
  }else if(id<=39){
   if(id===30||id===31||id===34||id===35){
    const h=[1.44,1.26,0,0,.84,.87][id-30],w=id===30?.42:id===31?.61:.79
    fruit(['ef731d','f5f2de','','','9e2551','dc9b46'][id-30],0,0,0,w,h,id===30?.75:id===35?-.19:.29,id===35?12:0,.035)
    for(let i=-2;i<=2;i++)rod('d4b87d',[0,-h+.07,0],[i*.073,-h-.17-rand()*.29,.1*rand()],.019,.002)
    crown(h*.91,9,id===35?.38:.94,id===35?.51:1.29,id===30?.11:.27)
   }else if(id===36){
    for(let j=0;j<9;j++)fruit(j%2?ivory:'f0ddc6',...ring(j*tau/9,.45,0),.31,.65,-.4,0,0)
    rod(ivory,[0,.15,0],[0,1.25,0],.38,.093)
   }else if(id===37){
    for(let i=-1;i<=1;i++){
     rod(ivory,[i*.23,-1.78,0],[i*.26,-.26,0],.129,.109)
     for(let j=-1;j<=1;j++)rod(j?leaf:stem,[i*.26,-.32,0],[i*.59+j*.21,1.54+rand()*.63,j*.26],.084,.027)
    }
   }else if(id===39){
    for(const s of sides){
     add('cba575',new T.CylinderGeometry(.6,.6,1.34,32),s*.72,0,0,PI/2)
     egg(ivory,s*.72,0,.672,.6,.6,.018)
     for(let j=0;j<8;j++)egg('927153',s*.72+.38*cos(j*PI/4),.38*sin(j*PI/4),.69,.093,.093,.012)
    }
   }else{
    for(let i=-1;i<=1;i++){
     const x=i*.78,y=i===0?.43:-.37
     egg(id===32?'a94b57':id===33?'c99859':'c09257',x,y,0,.55,id===32?1.02:.68,.55,.2,0,i*.55)
     if(id===38)for(let j=0;j<2+i;j++)egg('e1b477',x+.31*j,y+.38*j,.2*j,.34,.39,.34)
     else for(let j=0;j<8;j++)egg('88552d',x+.35*cos(j*2.4),y+.34*sin(j*2.4),.42,.04,.025,.027)
    }
   }
  }else if(id===45||id===46){
   rod('93b955',[0,-1,0],[0,.27,0],.22,.31)
   crown(-.81,7,1.02,.85,.31)
   for(let i=0;i<23;i++){
    const r=.81*Math.sqrt(i/23),[x,y,z]=ring(i*2.4,r,.81-.62*r)
    rod('7fa141',[0,-.37,0],[x,y,z],.11)
    egg(id===45?'287143':ivory,x,y,z,.34,.33,.34)
    for(let j=0;j<15;j++)egg(id===45?j%2?'387937':'528d38':'fff6dc',x+.24*cos(j*2.4),y+rand()*.23,z+.24*sin(j*2.4),.104,.133,.104,0,0,0,7)
   }
  }else if(id===47||id===48||id===49){
   for(let j=0;j<13;j++){
    const [x,,z]=ring(2.4*j,.44*Math.sqrt(j/13),0),h=1.19+rand()*.55
    if(id===48)blade(j%2?leaf:lime,[x,-1.57,z],j*2.4,.86,3.2,.09)
    else{
     rod(id===49?'a2c75c':'87aa41',[x,-1.47,z],[x*1.61,h,z*1.61],.12,.085)
     if(id===49)crown(h,4,.42,.36,.17,x*1.61,z*1.61)
     else for(let i=0;i<8;i++)egg('567b39',x*1.61+.06*cos(i*2.4),h+i*.046,z*1.61+.06*sin(i*2.4),.082,.14,.071,0,0,0,8)
    }
   }
  }else{
   const head=id<=42
   if(head)egg(id===40?'d5dc81':id===41?'98be64':'aacc51',0,.68,0,.71,id===40?1.29:.85,.71)
   for(let j=0;j<(head?24:12);j++){
    const a=j*2.4,r=.29+(j%6)*.091,h=id===40?2.58:id===41?1.24:id===42?1.21:1.64
    const base=ring(a,r*.44,-.54)
    const origin=ring(a,r,head?.08:.49)
    rod(id===40?ivory:'97bb55',base,origin,head?.113:.043,.056)
    blade((id===44?['225537','397143','2a633c']:id===43?['176c43','39834d','448b59']:['659739','83ad42','acd45e'])[j%3],origin,a,id===41?.75:head?.42:r*1.42,h*(.56+rand()*.39),id===44?.48:.39,.23,id===42?.32:id===44?.11:.052)
   }
  }
 }else if(k>=330&&k<335){

  const {sin,cos,PI,abs}=Math,variant=(n-1)%5
  const rockColors=['6e7980 959d9f 4f5963','958173 b9a593 73655e','505566 797f91 373f4c','b37d5a dba67e 885543','828477 a6ac9b 585f57'][variant].split(' ')
  const blue=['167fa3','0b8893','287aa4','278f89','166c93'][n%5],foam='e0ffff',aqua='59c9cb'
  const grass=['769f49','94b857','709d55','b69750','729b6c'][variant]
  function rock(x,y,z,w,h,d,i=0){
   const g=new T.IcosahedronGeometry(1,hd&&w>.55?2:1),p=g.attributes.position
   const phase=rand()*6,exponent=.5+rand()*.45
   const shape=a=>Math.sign(a)*abs(a)**exponent
   for(let j=0;j<p.count;j++){
    const u=p.getX(j),v=p.getY(j),t=p.getZ(j)
    const r=1+.105*sin(3*u+phase)*cos(4*v-2*t)+.05*sin(6*t+phase)
    p.setXYZ(j,w*(shape(u)*r+.14*v*sin(phase)),h*Math.max(-.76,shape(v)*r+.12*u),d*shape(t)*r)
   }
   g.computeVertexNormals()
   add(rockColors[i%3],g,x,y,z,0,phase,0)
  }
  function tuft(x,y,z,s){
   for(let j=0;j<(hd?9:5);j++){
    const a=j*2.4,r=s*(.12+rand()*.46),h=s*(.47+rand()*.65)
    rod(['aaca5e','558641','759542'][j%3],[x,y,z],[x+r*cos(a),y+h,z+r*sin(a)],s*.068,.002)
   }
  }
  function pine(x,y,z,h){
   rod('765341',[x,y,z],[x,y+h*.8,z],h*.052,h*.02)
   for(let j=0;j<4;j++)add(['205749','29715b','398361','579759'][j],new T.ConeGeometry(h*(.26-.04*j),h*.4,9),x,y+h*(.38+j*.145),z,0,j,0)
  }
  if(k===333||k===334){
   const island=k===334
   const count=[1,2,4,6,9][variant],high=.8+(n%4)*.47
   if(island){
    add(blue,new T.CylinderGeometry(5,4.8,.54,64),0,-.27,0)
    for(let i=0;i<3;i++)add(i===0?foam:aqua,new T.TorusGeometry(3.1+i*.48,.035,5,64).scale(1,.86,1),0,.018,0,PI/2)
    for(let i=0;i<18;i++)rock(2.9*cos(i*2.4),.02,2.3*sin(i*2.4),.24+rand()*.42,.21+rand()*.49,.5,i)
   }
   for(let j=0;j<count;j++){
    const a=j*2.4+n,r=j?1.1+1.39*j/count:0
    const h=(j?.48+rand()*.4:1)*high*(island?1.55:1)
    const x=r*cos(a),z=r*sin(a)*.78,w=j?.68+rand()*.53:1.83
    rock(x,h*.745,z,w,h,w*.77,j)
    if(island||n%3===1){
     egg(grass,x,h*1.63,z,w*.68,h*.18,w*.53,0,0,.08,10)
     if(island&&j<3)pine(x,h*1.7,z,1.3+rand()*1.3)
     else tuft(x,h*1.74,z,.57)
    }
   }
   for(let j=0;j<12;j++){
    const t=j*2.4,r=.09+rand()*.27
    rock(1.9*cos(t),r*.75,1.57*sin(t),r,r,r*.81,j)
   }
  }else{
   const falls=k===332,gorge=k===331,phase=n*.83,H=2.7+variant*.83
   const center=z=>(falls?.49:gorge?1.06:1.52)*sin(z*(.36+.063*variant)+phase)
   const width=z=>(falls?1.95+1.15*Math.tanh(z+1):gorge?1.34:2.08)+.31*cos(z*.91+phase)
   const height=z=>falls?H*(1-Math.tanh((z+1.5)*4))*.5:gorge?.16*(6-z)+.11*sin(z*1.6):.033*(6-z)
   const ridge=z=>falls?.55:gorge?1.2+.7*cos(z+phase):.32
   // Sweep contiguous cross sections down the channel, including the cut ends.
   const rows=[],N=hd?80:44
   for(let j=0;j<=N;j++){
    const z=12*j/N-6,x=center(z),w=width(z),y=height(z)
    function bank(s){
     const e=x+s*w,b=y+ridge(z)+.12*sin(z*2+s)
     return [[e,y,z],[e+s*.36,y+.16,z],[e+s*.78,b,z],[s*5.6,b+.11,z],[s*5.6,-.85,z]]
    }
    rows.push([...bank(-1).reverse(),[x-w*.79,y+.006,z],[x+w*.79,y+.006,z],...bank(1)])
   }
   function patch(c,points,idx){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));g.setIndex(idx);g.computeVertexNormals();add(c,g)
   }
   const colors=['90775c',grass,'98b962','ddc69b',aqua,blue,aqua,'ddc69b','98b962',grass,'90775c','675545']
   for(let i=0;i<12;i++){
    const pts=[],idx=[]
    for(let j=0;j<=N;j++){
     pts.push(rows[j][i],rows[j][(i+1)%12])
     if(j){const a=j*2;idx.push(a-2,a,a-1,a-1,a,a+1)}
    }
    patch(colors[i],pts,idx)
   }
   for(const j of [0,N]){
    const pts=rows[j].slice(0,11),idx=[]
    for(const [x,y,z] of rows[j].slice(0,11))pts.push([x,-.85,z])
    for(let i=1;i<10;i++)idx.push(i,i+11,i+1,i+1,i+11,i+12)
    patch('90775c',pts,j?idx:idx.reverse())
   }
   for(const s of sides)for(let j=0;j<22;j++){
    const z=-5.65+j*.53,x=center(z),y=height(z),w=width(z)
    const r=.16+rand()*(gorge?.69:.39)
    rock(x+s*(w+.13),y+.09,z,r,r*(gorge?1.38:.73),r*.8,j)
    const b=y+ridge(z)+.12*sin(z*2+s)
    if(j%2===0)tuft(x+s*(w+.84),b-.05,z,.41+rand()*.45)
    if((j+n)%5===0&&(!falls||z< -2.4))pine(s*4.76,b,z,1.25+rand()*2.31)
    if((falls&&z<-.65)||gorge){
     const h=falls?1.2+rand()*.71:1+rand()*1.55
     rock(s*4.22,b-.21,z,1.23,h,1.09,j%3)
    }
   }
   for(let i=0;i<(hd?46:22);i++){
    const z=rand()*10.9-5.7,u=rand()*1.84-.92
    const pts=[0,.19,.39,.61].map(t=>[center(z+t)+u*width(z+t),height(z+t)+.032,z+t])
    curve(i%3?aqua:foam,.015+rand()*.019,...pts)
   }
   if(falls){
    for(let j=0;j<23;j++){
     const u=(j-11)/12
     const pts=Array.from({length:17},(_,i)=>{
      const z=-2.35+i*.1
      return [center(z)+width(z)*u,height(z)+.06,z+.04+rand()*.06]
     })
     curve(j%3===0?foam:'88e2ea',.039+rand()*.038,...pts)
     egg(foam,center(-.75)+u*2.6,.12,-.74+rand()*.52,.37,.12+rand()*.26,.38,0,0,0,8)
    }
   }else for(let j=0;j<5;j++){
    const z=-4+rand()*8
    rock(center(z)+width(z)*(.86-rand()*1.72),height(z),z,.36,.14+rand()*.33,.45,j)
   }
  }
 }else if(k===4&&n>50){

  // Index is independent of palette: 20 plans × 10 elevations × 5 crowns.
  const v=n-51,plan=v%20,style=Math.floor(v/20)%10,roof=Math.floor(v/200)
  const primary=Object.values(paints)[(v*7+Math.floor(v/24)*3)%24]
  const tone=paint||primary,ink='263746',fog='f3efe5',steel='a9b2b4',clear='82b7c9'
  const mix=(a,b,t)=>new T.Color('#'+a).lerp(new T.Color('#'+b),t).getHexString()
  const wall=mix(tone,fog,.51+.07*(style%4)),shadow=mix(tone,ink,.57)
  const trim=mix(tone,'e9d7b2',.28),glass='39677d'
  const F=f||[15,21,10,14,12,18,16,12,16,21,17,13,15,23,11,20,14,12,19,18][plan]+style%4
  const levels=t=>Math.max(1,Math.round(F*t))
  // x,z, width, depth, fraction of maximum height, rotation in degrees.
  const plans=[
   [[0,0,28,12,1]],
   [[-9,0,14,13,1],[9,0,14,13,.83]],
   [[0,-7,30,10,1],[-10,5,10,14,.73],[10,5,10,14,.73]],
   [[-7,-4,21,11,1],[9,2,11,23,.68]],
   [[-10,0,10,12,.44],[0,0,10,12,.72],[10,0,10,12,1]],
   [[0,0,15,15,1],[-12,1,9,10,.62],[12,1,9,10,.62]],
   [[-10,0,15,12,1,-23],[10,0,15,12,1,23]],
   [[-12,3,10,13,.7,-26],[0,-1,12,12,1],[12,3,10,13,.7,26]],
   [[0,-7,28,12,.76],[0,5,12,12,1]],
   [[0,0,16,16,1,45]],
   [[-11,-4,13,12,.76],[5,1,15,13,1]],
   [[-12,0,10,14,1],[0,0,10,14,.64],[12,0,10,14,.84]],
   [[0,0,12,12,1],[-11,0,10,10,.79],[11,0,10,10,.79],[0,11,10,10,.53],[0,-11,10,10,.53]],
   [[-10,0,14,14,1],[10,0,14,14,1]],
   [[-9,-7,18,11,.55],[9,-7,18,11,1],[-9,7,18,11,.85],[9,7,18,11,.43]],
   [[0,0,20,13,1],[-13,0,6,9,.84],[13,0,6,9,.84]],
   [[-12,1,10,12,.63,-12],[0,0,12,14,1],[12,-1,10,12,.63,-12]],
   [[-12,-5,11,12,1],[0,0,13,12,.8],[12,5,11,12,.6]],
   [[-10,4,12,11,.84],[10,4,12,11,1],[0,-10,13,11,.66]],
   [[-9,-3,14,14,.83,-15],[9,3,14,14,1,15]]
  ]
  // Reuse one unit box. Bake the rotated panels directly into each material batch.
  const unit=new T.BoxGeometry(),pos=unit.attributes.position.array,nrm=unit.attributes.normal.array
  let X=0,Z=0,angle=0,cs=1,sn=0
  const pivot=(x,z,t)=>{X=x;Z=z;angle=t;cs=Math.cos(t);sn=Math.sin(t)}
  function B(c,x,y,z,w,h,d){
   let batch=bins.get(c)
   if(!batch)bins.set(c,batch={p:[],q:[],i:[]})
   const {p,q,i}=batch,start=p.length/3
   for(let j=0;j<pos.length;j+=3){
    const u=x+pos[j]*w,t=z+pos[j+2]*d
    p.push(X+u*cs+t*sn,y+pos[j+1]*h,Z+t*cs-u*sn)
    q.push(nrm[j]*cs+nrm[j+2]*sn,nrm[j+1],nrm[j+2]*cs-nrm[j]*sn)
   }
   for(const index of unit.index.array)i.push(start+index)
  }
  function part(key,c,x,y,z,w,h,d){
   P(key,c,X+x*cs+z*sn,y,Z+z*cs-x*sn,w,h,d,0,angle)
  }
  let edge=0,front=0
  for(const [x,z,w,d,t,deg=0] of plans[plan]){
   pivot(x,z,deg*Math.PI/180)
   edge=Math.max(edge,Math.abs(x)+(Math.abs(cs)*w+Math.abs(sn)*d)/2)
   front=Math.max(front,Math.abs(z)+(Math.abs(cs)*d+Math.abs(sn)*w)/2)
   const floors=levels(t),H=3.1*floors,D=d/2,W=w/2
   const bays=Math.max(2,Math.round(w/3.7)),bw=w/bays
   B(wall,0,H/2,0,w,H,d)
   B(shadow,0,1.49,0,w+.23,2.98,d+.22)
   for(const side of sides){
    const end=side*(W+.13)
    B(tone,end,H/2,-d*.18,.31,H,d*.43)
    B(shadow,end,H/2,d*.24,.29,H,d*.22)
    for(let j=0;j<floors;j++){
     const y=3.1*j+1.55
     B(j%4===0?clear:glass,end+side*.17,y,d*.24,.09,1.89,d*.17)
     B(j%5===1?trim:fog,end+side*.19,y+1.33,0,.16,.19,d+.17)
    }
   }
   for(const side of sides){
    const z=side*D
    for(let b=0;b<bays;b++){
     const u=(b+.5)*bw-W
     const frame=style===1||style===5&&b%2===0||style===7&&b===0
     if(frame)B(tone,u,H/2,z+side*.16,bw-.08,H,.35)
     for(let j=0;j<floors;j++){
      const y=3.1*j+1.59
      const alt=(j+b)%2
      const rail=balcony||[true,b%2===0,alt===0,j%3===0,b===0||b===bays-1,alt===1,j%2===0,b%3===1,(b+Math.floor(j/2))%3!==0,j%4!==0][style]
      const offset=frame?.38:.17
      B((j*11+b*5+v)%19===0?'ffdf9e':alt?glass:'49798e',u,y,z+side*offset,bw-.52,2.19,.14)
      if(hd){
       B(steel,u,y,z+side*(offset+.08),.071,2.23,.064)
       B(clear,u,y+.799,z+side*(offset+.08),bw-.51,.42,.047)
      }
      if(j&&rail){
       const depth=style===8?1.72:style===3?1.53:1.09
       B(style===6?tone:fog,u,y-1.54,z+side*depth*.5,bw-.039,.156,depth+.28)
       B(style%3===0?clear:style===8?trim:tone,u,y-.978,z+side*(depth+.091),bw-.096,1,.088)
       if(hd)B(ink,u,y-.463,z+side*(depth+.091),bw-.076,.066,.127)
      }
     }
    }
    for(let b=0;b<=bays;b++){
     const rib=style===4||style===1||style===9&&b%2===0
     B(b%3===0?tone:fog,b*bw-W,H/2,z+side*.32,rib?.323:.161,H,rib?1.14:.72)
    }
    if([3,6,9].includes(style))for(let j=1;j<floors;j+=style===6?2:3)
     B(style===9?shadow:tone,0,3.1*j,z+side*.74,w+.69,.37,1.68)
   }
   if(style===7||style===5)for(const s of sides)
    B(tone,s*(W-.52),H/2,D+.79,1.08,H+1.2,1.8)
   // Street entrance, canopy and rooftop equipment.
   B(ink,0,1.43,D+.49,4.17,2.86,.86)
   for(const s of sides){
    B(clear,s*.794,1.37,D+.956,1.45,2.57,.09)
    B(fog,s*1.89,1.394,D+1.71,.226,2.785,.23)
   }
   B(tone,0,2.904,D+1.093,4.61,.25,2.3)
   B('ffdf9e',0,2.76,D+1.925,3.76,.09,.118)
   B(fog,0,H+.16,0,w+.87,.32,d+.88)
   B(shadow,0,H+.36,0,w,.11,d)
   if(roof===0){
    part('panel',tone,0,H+1.52,-.34,w*.58,2.25,d*.61)
    B(fog,0,H+2.68,-.34,w*.62,.216,d*.66)
   }else if(roof===1){
    part('hip',shadow,0,H+2,0,w+1.34,3.22,d+1.35)
    B(tone,0,H+3.63,0,w*.556,.32,d*.12)
   }else if(roof===2){
    for(let u=-1;u<=1;u++)part('peak',u===0?tone:shadow,u*w/3,H+1.78,0,w/3,2.79,d+.51)
   }else if(roof===3){
    for(const a of sides)for(const b of sides)B(tone,a*W*.87,H+1.96,b*D*.83,.52,3.22,.54)
    B(tone,0,H+3.61,0,w+.79,.47,d+.74)
    B(fog,0,H+3.86,0,w+.32,.09,d+.29)
    part('panel',glass,0,H+1.72,0,w*.61,2.74,d*.68)
   }else{
    for(let j=0;j<3;j++)B(j===1?tone:wall,0,H+1.09+j*1.39,0,w*(.81-j*.18),1.4,d*(.78-j*.17))
   }
   if(solar){
    const y=H+[2.84,3.84,3.21,3.93,4.6][roof]
    for(let j=-1;j<=1;j++)B('183f68',j*w*.15,y,0,w*.14,.158,1.26)
   }
  }
  pivot(0,0,0)
  if(plan===13&&F>=4){
   const y=levels(.72)*3.1
   B(ink,0,y,0,6.5,3.14,5)
   for(const s of sides)B(clear,0,y,s*2.51,6.5,2.54,.093)
   B(tone,0,y+1.6,0,6.77,.23,5.43)
  }
  part('panel','c7c5bb',0,-.208,0,2*edge+6,.416,2*front+7.2)
  for(const s of sides){
   B('79966e',s*(edge*.5+1.48),.085,front+2.53,edge-1.98,.17,1.44)
   if(hd)for(let j=0;j<5;j++)egg(j%2?'65915e':'487759',s*(2.92+j*(edge-2.55)/5),.566,front+2.55,.67,.76,.55,0,0,0,9)
  }
  unit.dispose()
 }else if(k>=320&&k<330){

  // Toy figures. Metres are design dimensions, including the shoes.
  const role=k-320,kid=role<2,senior=role===3,formal=role===4||role===5
  const skin=['ffccaa','efb48c','c68560','ffd8bb','975c42'][(a+role)%5]
  const hair=senior?'bdbbc1':['402a29','292435','78422e','4e3230'][(a+role)%4]
  const navy='283954',gold='ffc454',white='fff9ed',sole='e6e4dc'
  const accent=paint||['ec685d','3877b8','25998f','916aa2','34537d','56bcbc','41886e','df5936','f0a037','397fa9'][role]
  const coat=role===5||role===6?white:accent
  const pants=b%2?'384760':role===7?'453d50':'354f71'
  const h=(kid?.95+role*.30:1.56)+b*.021,unit=h/1.69
  scale=[unit,unit,unit]
  const H=1.39,glasses=senior||a%4===2,cap=role>=6&&role<=8
  const headSize=kid?1.17-role*.065:senior?1.04:1+(a%3)*.021
  const width=senior?1.09:role===7?1.12:kid?.96:1+.025*(b%4)
  const lift=(headSize-1)*.25,headY=H+lift
  const joints=root.userData.joints={}
  function attach(name,parent,x,y,z){
   joint=name
   joints[name]={parent,p:[x*unit,y*unit,z*unit]}
  }
  attach('Body',null,0,.56,0)
  root.userData.face=[0,headY*unit,.09*unit,.34*unit*headSize]
  root.userData.figure={unit,width,H,headSize,lift}
  function star(x,y,z,r){
   const shape=new T.Shape()
   for(let i=0;i<10;i++){
    const t=i*Math.PI/5,d=i%2?.51*r:r
    shape[i?'lineTo':'moveTo'](d*Math.sin(t),d*Math.cos(t))
   }
   shape.closePath()
   add(gold,new T.ExtrudeGeometry(shape,{depth:.006,bevelSize:.002,bevelThickness:.002,bevelSegments:2}),x,y,z)
  }
  function ring(c,x,y,z,r,t,rx=0){
   add(c,new T.TorusGeometry(r,t,hd?9:5,hd?36:18),x,y,z,rx)
  }
  // Rounded jacket with a tailored profile
  function fabric(c,profile,depth){
   const g=new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),hd?36:18)
   add(c,g.scale(1,1,depth))
  }
  fabric(coat,[[0,.54],[.136,.54],[.178,.56],[.186,.59],[.178,.78],[.195,.91],[.17,.986],[.104,1.02],[0,1.025]],.77)
  rod(skin,[0,.97,0],[0,1.2,0],.091)
  ring(accent,0,1.033,0,.102,.037,Math.PI/2)
  if(formal||role===6){
   egg(role===4?white:accent,0,.919,.135,.058,.082,.012)
   for(const s of sides)egg(coat,s*.073,.936,.14,.032,.078,.014,0,0,-s*.46)
   if(role===4){egg('b83f54',0,.9,.157,.022,.077,.011);egg('b83f54',0,.97,.157,.026,.023,.014)}
   for(let j=0;j<3;j++)egg(navy,0,.775-j*.079,.142,.011,.011,.007)
   box(white,.105,.845,.13,.084,.058,.012)
   box(accent,.105,.86,.138,.08,.015,.004)
   box(navy,.105,.835,.138,.047,.005,.004)
  }else{
   box(white,0,.778,.141,.009,.428,.009)
   egg(gold,0,.936,.153,.014,.024,.008)
   for(const s of sides)curve(white,.005,[s*.142,.717,.095],[s*.11,.68,.114],[s*.075,.649,.132])
  }
  if(hd){
   for(const s of sides){
    curve(coat,.004,[s*.166,.604,.064],[s*.171,.734,.048],[s*.179,.906,.05])
    for(let i=0;i<9;i++)box(sole,s*.012,.597+i*.028,.138,.003,.013,.013)
   }

  }
  if(hd){
   const edging=formal?navy:role===7||role===8?'fadc65':'e8dfce'
   for(const d of sides){
    P('soft',formal?coat:edging,d*.099,.675,.121,.113,.117,.031,0,d*.39,0)
    P('panel',navy,d*.099,.721,.139,.104,.019,.013,0,d*.39,0)
    if(formal||role===6)P('tuft',role===4?'415375':'e3e5ea',d*.081,.91,.136,.087,.217,.028,0,0,-d*.38)
    if(role===7||role===8)P('panel',gold,d*.106,.864,.12,.051,.274,.034,0,d*.39,0)
   }
   if(kid||role===9){
    P('soft',navy,0,.836,-.245,.391,.426,.175)
    P('soft',accent,0,.752,-.337,.33,.199,.086)
    P('panel',gold,0,.8,-.381,.296,.02,.011)
    for(const d of sides)P('soft',white,d*.121,.882,-.336,.03,.092,.022)
   }
  }
  if(role===5){
   for(const s of sides)curve(navy,.009,[s*.09,1.04,.04],[s*.13,.94,.131],[s*.112,.78,.162],[0,.746,.16])
   egg(navy,0,.746,.169,.044,.044,.017);egg(sole,0,.746,.185,.032,.032,.008)
  }
  if(role===7||role===8)add(gold,new T.CylinderGeometry(.181,.182,.046,32).scale(1,1,.78),0,.733,0)
  if(role===9||role===2){
   ring(gold,0,1.032,0,.123,.043,Math.PI/2)
   egg(gold,-.115,.913,.155,.052,.136,.026,0,0,-.28)
  }
  if(role===0||role===2||role===9){
   star(.092,.863,.13,.042)
   if(role===0){
    ring('389ab1',0,1.021,0,.129,.041,Math.PI/2)
    egg('389ab1',-.112,.914,.14,.046,.138,.03,0,0,-.23)
    egg('8de7d8',-.132,.82,.151,.046,.018,.03,0,0,-.23)
   }
  }
  if(role===1){
   for(const s of sides)egg(gold,s*.034,.967,.154,.039,.026,.014,0,0,s*.27)
   egg(navy,0,.966,.164,.015,.018,.014)
  }
  if(kid||role===9){
   egg(accent,0,.796,-.181,.203,.235,.106)
   egg(gold,0,.742,-.254,.16,.113,.054)
   for(const s of sides)curve(navy,.024,[s*.13,.94,-.18],[s*.14,1,.02],[s*.145,.83,.102],[s*.173,.68,0],[s*.14,.68,-.17])
  }
  for(const s of sides){
   const x=s*.096,z=0
   const side=s<0?'R':'L'
   attach('Hip'+side,'Body',x*width,.56,0)
   const knee=[x*1.08,.34,z*.57+.018]
   rod(pants,[x,.588,0],knee,.094,.078);egg(pants,...knee,.078,.078,.078)
   attach('Knee'+side,'Hip'+side,x*1.08*width,.34,.018)
   rod(pants,knee,[x*1.14,.118,z],.078,.067)
   rod(white,[x*1.14,.102,z],[x*1.14,.157,z],.069)
   attach("Foot"+side,"Knee"+side,x*1.14*width,.104,0)
   if(hd){
    P('soft',navy,x*1.14,.031,.043,.186,.053,.285)
    for(let j=0;j<4;j++)P('soft',white,x*1.14,.045,.107+j*.018,.168-j*.012,.021,.026)
   }
   egg(sole,x*1.14,.033,z+.036,.092,.033,.149)
   egg(formal?navy:accent,x*1.14,.079,z+.033,.09,.068,.142)
   for(let j=0;j<3;j++)egg(white,x*1.14,.143-j*.007,z+.059+j*.022,.04,.005,.006)
   attach('Shoulder'+side,'Body',s*.184*width,.913,0)
   const elbow=[s*.255,.721,0],wrist=[s*.275,.535,.06]
   egg(coat,s*.184,.913,0,.086,.087,.086)
   rod(coat,[s*.184,.913,0],elbow,.086,.07);egg(coat,...elbow,.07,.07,.07)
   attach('Elbow'+side,'Shoulder'+side,s*.255*width,.721,0)
   rod(coat,elbow,wrist,.07,.059)
   egg(formal?white:navy,...wrist,.061,.035,.061)
   if(role===7||role===8)egg(gold,s*.269,.603,.039,.067,.023,.068)
   const u=wrist[0],y=.469
   egg(skin,u,y,.06,.054,.071,.046)
   egg(skin,u-s*.041,y+.005,.09,.024,.043,.023,0,0,-s*.41)
   for(let j=-1;j<=2;j++)egg(skin,u+(j-.5)*.023,y-.045+Math.abs(j-.5)*.009,.063,.015,.049,.023,0,0,(j-.5)*.09)
  }
  attach('Head','Body',0,1.115,0)
  // Face
  egg(skin,0,H,0,.283,.275,.256,0,0,0,hd?48:24)
  egg(hair,0,H+.058,-.062,.296,.251,.246,0,0,0,hd?40:20)
  for(const s of sides){
   egg(skin,s*.277,H-.026,0,.049,.068,.045)
   egg(pink,s*.294,H-.026,.035,.021,.036,.011)
   egg(hair,s*.25,H+.084,.076,.04,.123,.079,0,0,s*.18)
   attach(s<0?'EyeR':'EyeL','Head',s*.105*headSize,headY-.021*headSize,.238*headSize)
   egg('fff8e9',s*.105,H-.021,.236,.045,.058,.021,0,s*.4)
   egg('593729',s*.104,H-.021,.247,.038,.052,.022,0,s*.4)
   egg(eye,s*.102,H-.014,.255,.032,.043,.02,0,s*.4)
   egg('ffffff',s*.102-.011,H+.003,.275,.011,.012,.006)
   egg('fff6d6',s*.102+.012,H-.034,.273,.005,.005,.004)
   joint='Head'
   egg(pink,s*.158,H-.077,.201,.042,.018,.008,0,s*.61)
   curve(hair,.009,[s*.069,H+.058,.243],[s*.103,H+.072,.232],[s*.14,H+.06,.215])
   if(glasses){
    ring(navy,s*.105,H-.023,.266,.078,.008)
    rod(navy,[s*.18,H-.018,.266],[s*.274,H+.008,0],.007)
   }
   if(!cap&&(a%3===1||role===0)){
    egg(hair,s*.252,H+.143,-.127,.114,.119,.115)
    egg(accent,s*.246,H+.139,-.04,.078,.047,.052)
    star(s*.264,H+.151,.025,.039)
   }
  }
  if(!cap&&[1,5,9].includes(role)){
   egg(hair,0,H-.033,-.175,.282,.286,.132)
   for(const s of sides)egg(hair,s*.245,H-.078,-.08,.06,.16,.095,0,0,s*.08)
   if(role!==1){
    egg(accent,0,H+.053,-.275,.09,.086,.08)
    egg(hair,0,H-.084,-.33,.112,.19,.094,-.26)
   }
  }
  if(senior)for(const s of sides)curve('ba8068',.003,[s*.17,H-.05,.198],[s*.189,H-.058,.18],[s*.194,H-.063,.172])
  if(glasses)rod(navy,[-.028,H-.011,.266],[.028,H-.011,.266],.007)
  egg(skin,0,H-.06,.252,.024,.018,.017)
  if(!kid&&!(a%2))curve('873e41',.007,[-.048,H-.106,.235],[0,H-.125,.231],[.048,H-.106,.235])
  if(kid||a%2){
   egg('833940',0,H-.118,.232,.043,.027,.009,.4)
   egg('f28b8c',0,H-.131,.228,.028,.012,.009,.4)
  }
  for(let j=-2;j<=2;j++){
   const tilt=(role%3-1)*.6
   egg(hair,j*.085,H+.195+.018*Math.sin(j+a+role),.168-.016*j*j,.082,.103,.069,0,0,tilt-j*.13)
   if(hd&&!cap)egg(senior?'e4e1d9':'835b45',j*.085,H+.215+.018*Math.sin(j+a+role),.234-.016*j*j,.012,.021,.004,0,0,tilt-j*.13)
  }
  if(hd&&!cap){
   for(let j=-4;j<=4;j++){
    const u=j/4,t=Math.sqrt(1-u*u*.74)
    P('tuft',j%3?hair:senior?'d4d2c9':'513735',u*.215,H+.166+.03*t,.214*t,.106,.19+.065*t,.067,Math.PI-.13,.2*u,-.37+.25*u)
   }
  }
  if(cap){
   egg(role===6?white:accent,0,H+.216,0,.322,.16,.301)
   egg(role===6?white:accent,0,H+.17,.069,.346,.026,.34)
   if(role===6)for(let j=-1;j<=1;j++)egg(white,j*.14,H+.349,0,.16,.133,.21)
   else {
    ring(navy,0,H+.192,0,.305,.018,Math.PI/2)
    egg(navy,0,H+.255,.299,.055,.057,.014)
    star(0,H+.255,.317,.038)
    for(const s of [-1,0,1])egg(accent,s*.079,H+.325,0,.026,.06,.181)
   }
  }
 }else if(k<10){
  const floors=f||[5,3,4,4,12,3,6,2,9,7][k]+a
  const bays=[9,7,7,11,5,7,9,5,7,7][k]+2*Math.floor(b/2)
  const W=bays*3.45,D=10+a*.36+k*.28,H=3.4*floors,Z=D/2
  const stone=['e3e1d7','d3cbc1','f0f1ed','b36a4f','f1eee5','d6b98d','f1f2eb','bca391','dfd2bb','b5c2cc'][k]
  const trim=paint||['356381','526578','028c98','754233','61748e','9f6339','178b99','b14832','a77840','39506c'][k]
  const metal='36434e',silver='a9b2b4',glass='39677d',clear='82b7c9',light='ffdf9e'
  const curtain=[2,9].includes(k),atrium=[0,1,5,6,8].includes(k)
  box(stone,0,H/2,0,W,H,D)
  box(metal,0,.16,0,W+.5,.32,D+.5)
  box(trim,0,H+.12,0,W+.68,.28,D+.68)
  box(silver,0,H+.29,0,W,.08,D)
  for(const d of sides){
   box(stone,0,H+.52,d*(Z-.05),W,.48,.16)
   box(stone,d*(W/2-.05),H+.52,0,.16,.48,D)
  }
  for(let i=0;i<floors;i++){
   const y=i*3.4+1.78
   for(const d of sides){
    const width=curtain?3.39:k===8?1.88:k===3?3.07:2.74,height=curtain?3.25:k===8?2.56:2.07
    for(let j=0;j<bays;j++){
     const x=(j-(bays-1)/2)*3.45
     if(!x&&!i&&d===1)continue
     box(metal,x,y,d*(Z+.045),width+.12,height+.14,.17)
     box(rand()<.08?light:rand()<.5?glass:'49798e',x,y,d*(Z+.136),width,height,.04)
     box(silver,x,y,d*(Z+.19),.07,height,.09)
     if(hd){
      box(clear,x,y+height*.36,d*(Z+.17),width,.21*height,.024)
      box(metal,x,y+height*.25,d*(Z+.212),width,.055,.07)
      box(stone,x,y-height/2-.09,d*(Z+.22),width+.29,.105,.49)
     }
     if(k===7&&i===0)box(j%2?trim:milk,x,2.89,d*(Z+.51),3.42,.16,1.14,d*.31)
    }
    box(curtain?metal:stone,0,y+1.54,d*(Z+.14),W+.35,.23,.44)
    if((k===4||balcony)&&i){
     box(stone,0,y-1.68,d*(Z+.65),W+.28,.18,1.68)
     box(clear,0,y-1.1,d*(Z+1.42),W,.91,.07)
     box(metal,0,y-.61,d*(Z+1.42),W+.08,.07,.1)
     for(let j=0;j<=bays;j++)box(silver,j*3.45-W/2,y-1.09,d*(Z+1.42),.07,1,.09)
    }
    for(let j=-1;j<=1;j++){
     box(metal,d*(W/2+.055),y,j*3.05,.18,2.2,2.6)
     box(glass,d*(W/2+.16),y,j*3.05,.06,2.03,2.45)
     box(silver,d*(W/2+.21),y,j*3.05,.08,2.07,.075)
    }
   }
  }
  for(const d of sides){
   for(let j=0;j<=bays;j++)if(curtain||j%2===0||k===5)
    box(k===5?trim:stone,j*3.45-W/2,H/2,d*(Z+.32),k===5?.38:.19,H,k===5?1.07:.52)
   box(trim,d*(W/2+.1),H/2,-D*.415,.34,H,1.5)
  }
  if(atrium&&floors>1){
   const h=H-2.83
   box(glass,0,3.35+h/2,Z+.95,6.32,h,1.84)
   for(let j=-3;j<=3;j++)box(silver,j,3.35+h/2,Z+1.91,.09,h,.14)
   for(let j=1;j<=floors;j++)box(metal,0,j*3.4,Z+1.94,6.45,.11,.13)
   box(trim,0,H+.65,Z+1,7,.4,2.56)
  }
  // Projecting portico, steps, door leaves, lights and pulls.
  const E=Z+2
  box(metal,0,1.65,Z+1,5.9,3.2,2.12)
  for(let l=0;l<3;l++)box(stone,0,.08+l*.15,E+1.28-l*.26,7-l*.16,.16,3.28-l*.5)
  for(const d of sides){
   box(glass,d*2,1.78,E+.11,1.53,2.57,.12)
   box(clear,d*.59,1.78,E+.14,1.12,2.59,.11)
   box(silver,d*.14,1.68,E+.25,.05,.82,.1)
   rod(k===0?stone:metal,[d*3,.36,E+1.8],[d*3,3.4,E+1.8],k===0?.26:.135)
   box(light,d*1.8,3.12,E+1.22,1.18,.06,.27)
  }
  box(trim,0,3.36,E,8,.44,5.25)
  box(silver,0,3.61,E,8.25,.09,5.38)
  if(hd){
   // Continuous drip edge, inset soffit, entry lights and handrails.
   box(metal,0,3.114,E+.86,7.85,.056,3.38)
   for(let j=-9;j<=9;j++)box(j%4?'bf956c':light,j*.39,3.066,E+1.04,.296,.056,2.94)
   for(const s of sides){
    for(const z of [1.05,2.69])rod(silver,[s*3.24,.1,E+z],[s*3.24,1.57-z*.19,E+z],.039)
    rod(metal,[s*3.24,1.399,E+.9],[s*3.24,1.029,E+2.85],.052)
    for(let i=0;i<7;i++)box(metal,s*W*.5,H+.01-i*.24,-D*.415,.43,.072,1.58)
    for(let i=0;i<floors;i++)for(let j=-1;j<=1;j++){
     box(silver,s*(W/2+.31),i*3.4+2.87,j*3.05,.72,.09,2.77)
     box(clear,s*(W/2+.2),i*3.4+2.54,j*3.05,.028,.46,2.41)
    }
   }
   for(let j=0;j<8;j++)box(metal,-W*.28,H+.64+j*.18,.53,3.51,.08,.09)
   for(let j=0;j<3;j++){
    const x=W*.17+j*1.63,z=-Z*.58
    box(silver,x,H+.81,z,1.48,.94,1.47)
    rod(metal,[x,H+1.28,z],[x,H+1.34,z],.59)
    for(let r=-3;r<=3;r++)box(silver,x+r*.143,H+1.35,z,.041,.033,1.11)
   }
  }
  box(stone,-W*.28,H+1.32,-1.1,4.1,2.1,3.2)
  box(trim,-W*.28,H+2.43,-1.1,4.4,.2,3.42)
  for(let j=0;j<3;j++){
   const x=W*.1+j*1.82
   box(silver,x,H+.85,-2,1.54,1,1.72)
   rod(metal,[x,H+1.35,-2],[x,H+1.46,-2],.59)
   for(let l=-2;l<=2;l++)box(silver,x,H+1.47,-2+l*.18,.89,.03,.043)
  }
  if(solar&&(!hd||![3,5,7,8].includes(k))||k===2)for(let j=-3;j<=3;j++)for(let l=0;l<2;l++){
   box(metal,j*2,H+.89,1.42+l*1.8,2,.13,1.76,.29)
   box('183f68',j*2,H+.985,1.42+l*1.8,1.91,.09,1.67,.29)
  }
  if(k===6){
   box(stone,0,H,Z+2.04,4,4,.29)
   for(const r of [0,1.57])box('d53737',0,H,Z+2.25,.86,3.21,.18,0,0,r)
  }
  if(k===3){
   box(stone,0,H+.32,Z,4.7,4.8,1.3)
   rod(metal,[0,H+.32,Z+.65],[0,H+.32,Z+.88],1.7)
   rod(milk,[0,H+.32,Z+.89],[0,H+.32,Z+.94],1.55)
   for(let i=0;i<12;i++)egg(metal,1.32*Math.cos(i*Math.PI/6),H+.32+1.32*Math.sin(i*Math.PI/6),Z+.96,.07,.07,.04)
   for(const [x,y] of [[-.67,.54],[1,.57]])rod(metal,[0,H+.32,Z+1],[x,H+.32+y,Z+1],.075)
  }
  if(k<2){
   rod(silver,[0,H+.8,1],[0,H+4.9,1],.057)
   box(trim,.99,H+4.22,1,2,1.23,.062)
  }
  // Stepped massing, arcades and a separate street frontage for each use.
  if(hd){
   const ivory='f7edda',bronze='ac784c',slate='263d51',sky='699dad',copper='ac5839'
   const top=H+.8
   const roof=(c,x,y,z,w,h,d)=>{
    P('hip',c,x,y+h/2,z,w,h,d)
    P('panel',metal,x,y+h,z,w*.55,.16,d*.116)
   }
   function pavilion(x,z,w,d,F,finish,style){
    const t=F*3.4
    P('panel',finish,x,t/2,z,w,t,d)
    for(let j=0;j<F;j++){
     const y=1.8+j*3.4
     for(const side of sides){
      const front=z+side*d/2
      box(metal,x,y,front,w-.54,2.51,.21)
      box(j%3?glass:sky,x,y,front+side*.123,w-.77,2.27,.068)
      for(let i=-2;i<=2;i++)box(style?bronze:silver,x+i*(w-.74)/5,y,front+side*.22,.112,2.52,.24)
      box(ivory,x,y-1.28,front,w+.22,.16,.78)
      const end=x+side*w/2
      box(glass,end,y,z,.11,2.22,d-1)
      for(let l=-2;l<=2;l++)box(silver,end+side*.11,y,z+l*(d-1)/5,.19,2.25,.1)
     }
    }
    P('panel',trim,x,t+.1,z,w+.72,.41,d+.62)
    if(style)roof(slate,x,t+.29,z,w+1.07,1.59,d+.97)
   }
   if(solar&&[3,5,7,8].includes(k)){
    const y=top+[0,0,0,2.72,0,3.16,0,2.26,3.91][k]
    for(let j=-3;j<=3;j++){
     box(metal,j*2,y,-.2,1.98,.16,2.22,.12)
     box('183f68',j*2,y+.092,-.2,1.89,.07,2.14,.12)
     for(const d of sides)box(silver,j*2+d*.72,y-.49,-.2,.077,1,.077)
    }
   }
   const sidewalk=Z+3.16
   P('panel','c3bfb3',0,-.14,.7,W+4,.28,D+10.1)
   for(const s of sides){
    const X=s*(W*.25+2.22),w=W*.5-4.93
    P('panel','a8a39b',X,.21,sidewalk,w,.43,1.29)
    P('soft','425f48',X,.59,sidewalk,w-.23,.53,1.09)
    for(let l=0;l<8;l++){
     const x=X+(l-3.5)*w/8
     egg(l%3?'698855':'80a35f',x,.78,sidewalk,w/12,.29+.14*Math.sin(l*3+k),.48,0,0,0,9)
    }
    for(let l=0;l<2;l++){
     const x=s*(4.25+l*(W/2-4.4))
     P('column',slate,x,1.26,sidewalk+1, .22,2.52,.22)
     P('soft',light,x,2.79,sidewalk+1,.35,.6,.35)
     P('panel',metal,x,3.12,sidewalk+1,.46,.11,.46)
    }
   }
   for(let j=-3;j<=3;j++)box('928c81',j,.003,Z+5.29,.025,.012,.81)
   if(k===0&&floors>1){
    for(const s of sides)pavilion(s*W*.42,.74,7.28,D+2.46,Math.max(1,Math.ceil(floors*.72)),stone,true)
    const t=Math.max(3.2,H-3.67)
    for(const i of [-3,-2,-1,1,2,3])P('column',ivory,i*1.44,3.64+t/2,Z+2.18,.79,t,.86)
    P('panel',ivory,0,H+.51,Z+.75,11.1,1.01,5.21)
    P('peak',stone,0,H+2.48,Z+.89,11.79,3.04,5.68)
    P('peak',trim,0,H+2.32,Z+3.79,9.77,2.24,.17)
    rod('efbf58',[0,H+2.06,Z+3.85],[0,H+2.06,Z+4.08],.63)
    for(const s of sides)box(slate,s*2.98,H+2.55,Z+.95,6.94,.21,6.18,0,0,-s*.47)
   }else if(k===0||k===1){
    pavilion(-W*.42,.4,7.6,D+3.5,f?floors:floors+1,trim,false)
    for(let i=0;i<4;i++)box(bronze,W*.48-i*.52,H/2,Z+.52,.2,H+1,.95)
    P('panel',trim,W*.155,top,0,W*.73,.54,D+2.3)
   }else if(k===2||k===9){
    pavilion(W*.37,-.71,W*.33,D+1.96,f?floors:floors+(k===2?1:3),slate,false)
    const m=W*.32
    for(let i=0;i<9;i++)box(k===2?'33c5c0':bronze,-W*.46+i*m/9,H/2,Z+.58,.18,H+1.26,1.1,0,.33)
    const bands=k===2?2:3
    for(let i=1;i<=floors;i+=bands)P('panel',k===2?ivory:silver,-W*.15,3.4*i,0,W*.77,.34,D+2.19)
   }else if(k===3){
    for(const s of sides){
     roof('514959',s*W*.29,top,0,W*.435,2.43,D+1.36)
     for(let i=1;i<=3;i++)P('arch',ivory,s*(i+1)*3.45,1.77,Z+.43,3.36,3.31,.64)
    }
    roof(copper,0,H+2.68,Z,5.65,1.81,2.5)
   }else if(k===4){
    for(const s of sides){
     P('panel',trim,s*(W/2-.34),H/2,Z+.7,.8,H+.58,2.03)
     for(let j=1;j<floors;j++)for(let i=0;i<4;i++)box(metal,s*(1.67+i*1.62),3.4*j+.69,Z+1.484,.038,1.09,.066)
    }
    P('panel',trim,0,H+1,0,W*.34,2.65,D*.74)
   }else if(k===5){
    for(let i=0;i<5;i++)P('peak',i%2?bronze:trim,(i-2)*W/5,top+1.35,0,W/5,2.85,D+.55)
    for(let i=0;i<bays;i++){
     const x=(i-(bays-1)/2)*3.45
     if(Math.abs(x)>4)P('arch',ivory,x,H/2,Z+.64,3.41,H,.92)
    }
   }else if(k===6){
    pavilion(-W*.41,.9,7.02,D+1.66,Math.max(1,floors-2),'deebe9',false)
    for(let i=1;i<floors;i+=2)box(trim,0,i*3.4,Z+.51,W,.33,.87)
    P('panel',ivory,W*.32,3.49,Z+2.16,7.67,.51,5.21)
    for(const s of sides)P('column',trim,W*.32+s*3.4,1.7,Z+4.46,.32,3.4,.32)
    P('panel','bd3b39',W*.32,3.52,Z+4.8,6.71,.32,.11)
   }else if(k===7){
    for(let i=0;i<bays;i++){
     const x=(i-(bays-1)/2)*3.45
     P('peak',i%2?copper:slate,x,top+.86,0,3.43,1.93,D+.85)
     if(Math.abs(x)>3)P('column',ivory,x+Math.sign(x)*1.54,1.43,Z+.89,.28,2.86,.28)
    }
   }else if(k===8){
    roof(slate,0,top,0,W+1.61,3.64,D+1.2)
    for(const s of sides)for(let j=0;j<3;j++)P('column',bronze,s*(4+j*3.45),H/2,Z+.44,.55,H,.61)
    P('arch',bronze,0,H*.52,Z+2,7.5,H,.61)
   }
  }

 }else if(k>=220&&k<320&&n>100){
  const id=k-220,sector=Math.floor(id/10),unit=id%10,district=n>=156?1:0
  const t=(n-101)%55,plan=t%11,style=Math.floor(t/11),auto=sector===4,fuel=id===40||id===49
  const dining=sector>0&&sector<4,care=sector===7,market=sector===0
  const brick=['a76145','bca083','885444','926653','b28b72'][style]
  const wall=['dfd8cc','b4b9b8','f1ede1','c5b8a2','e5e0d4'][(sector+style+district)%5]
  const accent=paint||['126850','73412b','a33725','9d332e','225a85','236878','9b6335','117e82','34447a','213e67'][sector]
  const metal='39434a',light='e7e4da',silver='9ba5a5',wood='ae7442',amber='ffdf9e',glass='39677d'
  const {sin,cos,PI,max,min}=Math
  // Every tenant has a frontage and servicing depth. Two district ranges share a 55-slot index.
  const W=(district?13:11)+unit*.54+(sector%3)*.68+(auto?4:0)+style*.27
  const D=(district?10:8)+sector*.41+style*.37+(auto?2:0)
  const floors=auto?1+Number(district&&plan%3!==1):district?3+(plan+style+sector)%4:1+(plan+style+(sector>6?1:0))%3
  const podium=auto?4.95:4.23,story=3.31,H=podium+(floors-1)*story
  const form=new T.BoxGeometry(),p=form.attributes.position.array,q=form.attributes.normal.array
  function B(c,x,y,z,w,h,d,turn=0,tilt=0){
   let group=bins.get(c)
   if(!group)bins.set(c,group={p:[],q:[],i:[]})
   const base=group.p.length/3,cs=cos(turn),sn=sin(turn),ct=cos(tilt),st=sin(tilt)
   for(let i=0;i<p.length;i+=3){
    const a=p[i]*w,b=p[i+1]*h,u=p[i+2]*d,r=a*ct-b*st
    group.p.push(x+r*cs+u*sn,y+b*ct+a*st,z+u*cs-r*sn)
    const m=q[i]*ct-q[i+1]*st
    group.q.push(m*cs+q[i+2]*sn,q[i+1]*ct+q[i]*st,q[i+2]*cs-m*sn)
   }
   for(const i of form.index.array)group.i.push(base+i)
  }
  function sign(x,y,z,w,h){
   const bits=atob(signs[id]),cols=bits.length/3,step=min(h/26,w/cols)
   for(let j=0;j<24;j++){
    let start=-1
    for(let i=0;i<=cols;i++){
     const on=i<cols&&(bits.charCodeAt(j*cols/8+(i>>3))&(128>>(i%8)))
     if(on&&start<0)start=i
     if(!on&&start>=0){
      B('fff9e8',x+(start+i-cols)*step/2,y+(11.5-j)*step,z,(i-start)*step,step*1.01,.032)
      start=-1
     }
    }
   }
  }
  const wing=[1,2,3,5,8,9].includes(plan),ext=wing?W*(plan===8?.66:plan===5?.56:.42):0
  const left=-W/2-ext/2,right=left+W,cx=(left+right)/2,outer=right+ext
  const F=D/2,front=F+([2,5].includes(plan)?D*.36:0)
  const wide=!district||auto,park=wide?6.2:0,width=outer-left+2.4
  const rear=-F-(plan===4?D*.43:0),end=front+4.3+park
  B('716c62',0,-.22,(end+rear-1)/2,width,.43,end-rear+1)
  B('c3beb3',0,.012,(front+3.22+rear-1)/2,width,.04,front+4.22-rear)
  B('576064',0,.016,(front+3.22+end)/2,width,.05,end-front-3.22)
  for(let j=0;j<Math.floor(width/.9);j++)B('a7a39c',-width/2+j*.9,.037,front+1.61,.023,.01,3.19)
  B('e8e4d9',0,.084,front+3.14,width,.13,.17)
  B('d8ad49',0,.053,front+2.67,width,.046,.28)
  if(wide)for(let j=0;j<Math.floor(width/2.65);j++){
   const x=-width/2+.35+j*2.65
   B(light,x,.051,front+6.14,.078,.023,5.15)
   if(j+1<Math.floor(width/2.65)){
    B(metal,x+1.31,.13,front+4.44,1.56,.19,.17)
    for(const s of sides)B('efb332',x+1.31+s*.49,.232,front+4.44,.27,.023,.18)
   }
  }
  // One commercial bay. Glazing is recessed inside the frame, with a transom and metal sill.
  function windowBay(x,y,z,w,h,side=0,shade=0){
   const a=side*PI/2
   const frame=(c,X,Y,Z,W,H,D)=>B(c,x+(side?Z*side:X),y+Y,z+(side?-X*side:Z),W,H,D,a)
   frame(metal,0,0,.041,w,h,.11)
   frame(shade%5===1?'547887':shade%7===2?'71909a':glass,0,0,.104,w-.16,h-.15,.04)
   frame(silver,0,h*.264,.14,w-.1,.061,.05)
   if(hd){
    if(district&&y>4){
     frame('aec6cb',0,-h*.294,.17,w-.16,.071,.07)
     for(const s of sides)frame('b1bdbd',s*w*.24,-h*.38,.17,.052,h*.17,.072)
    }
    frame('8eafb6',0,h*.355,.135,w-.17,h*.115,.017)
    if(w>1.9)frame(metal,0,0,.15,.061,h-.1,.068)
    frame(light,0,-h*.5,.115,w+.08,.081,.24)
   }
  }
  function roof(x,z,w,d,h,main){
   B('73797a',x,h+.074,z,w+.24,.15,d+.24)
   for(const s of sides){
    B(wall,x,h+.32,z+s*(d/2-.05),w,.46,.13)
    B(wall,x+s*(w/2-.05),h+.32,z,.13,.46,d)
    B(metal,x,h+.57,z+s*(d/2-.05),w+.1,.065,.22)
   }
   if(!main)return
   if((plan===4||style===2)&&!district){
    const rise=w*.179
    P('peak',brick,x,h+.62+rise/2,z,w,rise,d)
    for(const s of sides)B('49535b',x+s*w*.25,h+.64+rise*.5,z,Math.hypot(w*.5,rise)+.5,.19,d+.6,0,-s*Math.atan2(rise,w*.5))
   }else{
    B(wall,x-w*.24,h+1.13,z-d*.21,w*.27,2.19,d*.37)
    B(metal,x-w*.24,h+2.27,z-d*.21,w*.29,.19,d*.39)
    B(silver,x-w*.24,h+1,z-d*.021,1.06,1.84,.09)
    for(let j=0;j<2+style%3;j++){
     const X=x+w*.24,Z=z-d*.31+j*1.35
     B('c8cccb',X,h+.58,Z,1.49,.86,1.02)
     if(hd){
      add('434d51',new T.CylinderGeometry(.38,.38,.054,14),X,h+1.02,Z)
      for(let l=-2;l<=2;l++)B(silver,X,h+.58+l*.11,Z+.52,1.23,.043,.035)
     }
    }
    if(plan===7||style===4)for(let j=0;j<5;j++)B('214962',x-w*.3+j*w*.14,h+.54,z+d*.3,w*.131,.14,1.84)
   }
  }
  function block(x,z,w,d,count,main){
   const f=z+d/2,l=x-w/2,r=x+w/2,base=main?wall:brick
   B(base,x,podium/2,z,w,podium,d)
   const bays=max(3,Math.round(w/(district?2.36:2.68)))
   const span=w/bays,door=main?[0,1,bays-1,Math.floor(bays/2),bays-2][style]:0
   for(let j=0;j<bays;j++){
    const X=l+span*(j+.5)
    if(j===door){
     B(metal,X,1.49,f+.093,span-.12,2.91,.19)
     for(const s of sides){
      B('284852',X+s*span*.219,1.51,f+.209,span*.419,2.7,.072)
      B(silver,X+s*.125,1.34,f+.32,.046,.69,.059)
     }
     B('777974',X,.09,f+.46,span,.16,.83)
    }else if(auto&&!fuel&&j%3!==2){
     B(metal,X,1.78,f+.08,span-.14,3.51,.19)
     for(let l=0;l<14;l++)B(l===8?glass:silver,X,.22+.243*l,f+.197,span-.31,.219,.079)
    }else{
     windowBay(X,1.62,f,span-.21,2.67,0,j)
     if(hd){
      B('ffe0a8',X,2.76,f+.18,span-.47,.055,.09)
      B(metal,X,.47,f+.17,span-.21,.067,.106)
     }
    }
    B(style===0?brick:metal,X-span*.5,.5*podium,f+.18,.174,podium,.41)
   }
   const sy=podium-.67
   B(main?accent:metal,x,sy,f+.28,w-.11,1.12,.42)
   B(silver,x,sy+.607,f+.32,w+.15,.098,.68)
   if(main)sign(x,sy,f+.52,w*.83,1.06)
   else {
    lettering(signs[(id+11)%100],B,x,sy,f+.53,w-.46,.91,'f8e7bb')
    if(district&&!auto)B('90435c',x,2.92,f+.81,w-.07,.17,1.6)
   }
   if(hd&&main){
    // Projecting illuminated trade sign on a bracket. Split the glyphs into a vertical stack.
    const sx=l+.73,sz=f+1.78
    for(const h of [sy+.26,sy+1.49])B(metal,sx,h,f+1,.1,.112,1.76)
    B(metal,sx,sy+.84,sz,1.19,3.12,.35)
    B(district?'253f50':accent,sx,sy+.84,sz+.196,1.08,3,.058)
    lettering(signs[id],B,sx,sy+.84,sz+.244,.94,2.88,light,true)
    // Canopy lamps, tiled entry threshold and shop-window transom decals.
    for(let j=0;j<bays;j++){
     const u=l+(j+.5)*span
     B(metal,u,sy+.63,f+.77,.076,.068,.61)
     if(!district&&j%2===0)egg('ffebae',u,sy+.71,f+1.02,.164,.164,.164,0,0,0,9)
     else B(metal,u,sy+.58,f+1.05,.41,.135,.25)
     B(amber,u,sy+.499,f+1.05,.34,.052,.19)
     if(j!==door&&!auto){
      B('9cc6d0',u,1.13,f+.204,span-.38,.12,.02)
      if(j%2===0){
       B('e8dfc9',u+.18,2.04,f+.223,.51,.82,.03)
       B(accent,u+.18,2.26,f+.25,.43,.22,.025)
       for(let b=0;b<3;b++)B(metal,u+.18,2.05-b*.09,f+.25,.36,.036,.019)
      }
     }
    }
    if(!district&&market){
     const px=x+(style===0?1:-1)*w*.29
     B(silver,px,1.08,f+1.76,.071,2.16,.071)
     for(let j=0;j<8;j++){
      const g=new T.ConeGeometry(1.26,.54,1,1,true,j*PI/4,PI/4)
      add(j%2?'f8e5b3':id%2?'d74a37':'2d8962',g,px,2.27,f+1.76)
     }
    }
   }
   if(dining||market||plan===6){
    const gap=w/(bays*3)
    for(let j=0;j<bays*3;j++){
     const X=l+(j+.5)*gap
     B(j%2?accent:light,X,2.94,f+.8,gap-.007,.112,1.53)
     B(j%2?accent:light,X,2.78,f+1.53,gap-.007,.29,.084)
    }
   }
   if(care&&main){
    B('f1f5ed',r+.14,3.82,f+.64,1.06,1.06,.28)
    B('119073',r+.14,3.82,f+.804,.27,.81,.08);B('119073',r+.14,3.82,f+.81,.81,.27,.08)
   }
   if(main&&plan===6)for(let j=0;j<=bays;j++)B(wood,l+span*j,1.44,f+1.39,.14,2.86,.14)
   let X=x,Z=z,A=w,Dp=d
   for(let level=1;level<count;level++){
    const y=podium+(level-1)*story
    if(plan===3&&level===1){A*=.76;X-=w*.12}
    if(plan===7&&level<=3){Dp-=1.12;Z-=.56}
    if(plan===10&&level===count-1){A*=.69;Dp*=.77}
    if(plan===8&&level===1){A*=.64;X+=w*.18}
    const face=Z+Dp/2
    B(district&&level<=2?'465463':style===2?brick:base,X,y+story/2,Z,A,story,Dp)
    B(style===1?metal:light,X,y+.084,Z,A+.34,.17,Dp+.38)
    if(hd){
     const seam=district&&level<=2?'334250':'818687'
     for(let u=0;u<4;u++)B(seam,X,y+.46+u*.78,face+.014,A,.031,.029)
     for(let i=1;i<Math.floor(A/1.32);i++)B(seam,X-A/2+i*1.32,y+1.71,face+.012,.023,3.17,.035)
     for(const s of sides){
      for(let j=1;j<Math.floor(Dp/1.22);j++)B(seam,X+s*(A/2+.016),y+1.71,Z-Dp/2+j*1.22,.035,3.13,.026)
      for(let j=0;j<3;j++)B(seam,X+s*(A/2+.011),y+.42+j*1.22,Z,.032,.029,Dp)
     }
     if(main&&level<=2&&style!==2&&plan!==7){
      const idx=(id+level*17)%100
      B(district?'444f57':level===1?'b33c29':'205576',X,y+.25,face+.257,A*.76,.82,.21)
      lettering(signs[idx],B,X,y+.25,face+.39,A*.69,.77,light)
     }
    }
    const m=max(2,Math.round(A/(style===4?1.72:2.94))),a=A/m
    for(let b=0;b<m;b++){
     const u=X-A/2+a*(b+.5)
     windowBay(u,y+1.77,face,a-(style===1?.1:.48),style===1?2.97:2.06,0,b+level)
     if(style===3||style===4||plan===9)B(style===3?wood:light,u-a*.5,y+1.68,face+.23,.134,3.32,.59)
     if(style===0&&hd)B('657777',u,y+2.92,face+.32,a-.31,.122,.74)
     B('55707c',u,y+1.69,Z-Dp/2-.033,a-.79,1.64,.098)
    }
    if((plan===7||style===2)&&main){
     B(metal,X,y+.08,face+.58,A,.15,1.25)
     B('6e99a3',X,y+.57,face+1.16,A,.91,.058)
     B(silver,X,y+1.06,face+1.16,A,.065,.12)
     for(let b=0;b<=m;b++)B(metal,X-A/2+b*a,y+.58,face+1.16,.051,1.05,.08)
    }
    for(const s of sides){
     const num=max(2,Math.floor(Dp/3.2))
     for(let j=0;j<num;j++)windowBay(X+s*A/2,y+1.72,Z-Dp/2+(j+.5)*Dp/num,Dp/num*.62,1.85,s,j+level)
    }
   }
   for(const s of sides)for(let j=-1;j<=1;j++)windowBay(x+s*w/2,1.63,z+j*d*.3,d*.23,2.41,s,j+2)
   roof(X,Z,A,Dp,podium+(count-1)*story,main)
   if(main&&hd&&count>1){
    for(let j=0;j<min(3,count-1);j++){
     const Y=podium+j*story+1.61
     if(plan!==3&&plan!==7&&plan!==8&&plan!==10){
      B(metal,r-.43,Y,f+.22,.91,1.58,.26)
      B(j%2?'f6e8cf':accent,r-.43,Y,f+.366,.84,1.51,.063)
      for(let u=-2;u<=2;u++)B(j%2?accent:light,r-.43,Y+.24*u,f+.403,.48,.061,.026)
     }
    }
   }
   if(main&&hd){
    if(style===2||plan===4){
     for(let i=0;i<19;i++)for(const s of sides)B('8a5c47',x+s*(w/2+.025),.32+.194*i,z-d*.412,.06,.019,d*.166)
    }
    for(let i=0;i<2;i++){
     const Z=z-d*.32+i*1.29
     B('c7ceca',r+.29,.62,Z,.53,1.07,1.09)
     add('59666c',new T.CylinderGeometry(.38,.38,.055,16),r+.57,.63,Z,0,0,PI/2)
     for(let l=-3;l<=3;l++)B(silver,r+.61,.62+l*.093,Z,.036,.017,.72)
    }
    for(const s of sides){
     const u=x+s*(w/2-.23)
     B(silver,u,podium*.49,z-d*.5-.094,.12,podium,.13)
     for(let j=0;j<3;j++)B(metal,u,1+j*1.26,z-d*.5-.112,.17,.098,.23)
    }
    if(plan===9||district){
     const x0=l+.38
     B(accent,x0,4.12,f+1.03,.26,2.12,1.21)
     for(let j=-2;j<=2;j++)B(light,x0+.15,4.12+j*.33,f+1.04,.06,.14,.62)
    }
   }
  }
  block(cx,0,W,D,floors,true)
  if(wing){
   const depth=D*([2,5].includes(plan)?1.36:plan===1?.64:plan===8?.76:.9)
   const count=plan===9?floors+2:plan===5?floors:plan===1?1:max(1,floors-1)
   block(right+ext/2,(depth-D)/2,ext,depth,count,false)
  }
  if(plan===4)B(brick,cx,H*.38,-D*.71,W*.69,H*.76,D*.45)
  if(plan===10){
   const top=H+.19
   for(const s of sides)for(const u of sides)B(metal,cx+s*W*.23,top+1.19,D*(.18+u*.13),.16,2.48,.16)
   for(let j=-5;j<=5;j++)B(wood,cx+W*j*.05,top+2.48,D*.18,.21,.19,D*.37)
  }
  if(plan===0||plan===10){
   for(const s of sides)B(metal,cx+s*W*.46,1.58,F+1.88,.19,3.13,.19)
   B(metal,cx,3.13,F+1,W*.99,.168,2.23)
   B(amber,cx,3.071,F+2.13,W*.95,.073,.072)
  }
  if(fuel){
   for(const s of sides){
    B(metal,cx+s*W*.22,2.34,front+5,.42,4.59,.43)
    B(light,cx+s*W*.22,1.04,front+5.47,1.05,1.98,.58)
    B(glass,cx+s*W*.22,1.49,front+5.78,.76,.43,.09)
   }
   B(accent,cx,4.67,front+5,W*.83,.38,4.78)
   B(light,cx,4.46,front+5,W*.82,.14,4.68)
  }else if(dining||market){
   for(let j=0;j<2;j++){
    const x=cx+(style===0?1:-1)*(W*.29-j*1.64)
    if(dining){
     B(wood,x,.84,F+1.93,.82,.084,.82);B(metal,x,.43,F+1.93,.1,.83,.1)
     for(const s of sides)B(wood,x+s*.57,.31,F+1.93,.38,.52,.4)
    }else{
     B(wood,x,.43,F+1.13,1.37,.79,.79)
     for(let l=-2;l<=2;l++)egg(j?'df743d':'76a247',x+l*.23,.91,F+1.15,.143,.155,.19,0,0,0,7)
    }
   }
  }
  for(const s of sides){
   const x=s*(width/2-.54)
   B('847361',x,.37,front+1,.81,.73,1.44)
   for(let j=-1;j<=1;j++)add(j?'548343':'3a7049',new T.DodecahedronGeometry(.45),x,1.02,front+1+j*.43)
  }
  form.dispose()
 }else if(k>=220){
  storefront(k-220,{P,B:box,E:egg,R:rod,C:curve,add,hd,paint})
  scale=[.91+.02*a,.91+.02*b,.91+.02*a]
 }else if(k>=120){
  streetFixture(k-120,{box,egg,rod,curve,add,hd,paint})
  scale=[.91+.02*a,.91+.02*b,.91+.02*a]
 }else if(k>=110){
  // Modular surfaces. Separate aggregate, vegetation, joints and markings for GLB/STL.
  const paved=k>=116,earth=k<=112,stone=['c2b8aa','baab9b','aaa69e','c7c4bb','b18b75']
  scale=[.88+.026*a,1,.88+.026*b]
  const base=earth?'815435':paved?'44484e':'766d66'
  box(base,0,-.067,0,2,.134,2)
  if(earth||paved){
   for(let i=0;i<(hd?890:176);i++){
    const x=rand()*1.96-.98,z=rand()*1.96-.98,r=(.004+rand()**3*.023)*(earth?1.46:.63)
    const palette=earth?['745034','91623d','a9754c','b58e69','60432f']:['3c3f44','54575b','35393f','67696c']
    egg(palette[i%palette.length],x,0,z,r,r*.38,r*.73,0,rand()*6,0,5)
   }
  }
  if(hd&&earth){
   for(let j=0;j<47;j++){
    const size=.012+rand()*.061
    P('soft',j%2?'886045':'b3936b',rand()*1.9-.95,.006,rand()*1.9-.95,size,.57*size,size*1.22,rand()*.41,rand()*6)
   }
  }
  if(hd&&paved)for(let i=0;i<36;i++)
   P('panel','6a6c71',rand()*1.88-.94,.002,rand()*1.88-.94,.026,.005,.019,0,rand()*6)

  if(k===111){
   box('557333',0,.006,0,2,.018,2)
   for(let i=0;i<(hd?3200:750);i++){
    const x=rand()*1.97-.985,z=rand()*1.97-.985,h=.044+rand()*.128
    const c=['729438','879e45','526c2a','98b74d','477035'][i%5]
    box(c,x,h*.45,z,.015,h,.005,rand()-.5,rand()*6,rand()-.5)
   }
  }
  if(k===112)for(let i=0;i<(hd?123:48);i++){
   const x=rand()*1.7-.85,z=rand()*1.7-.85,t=rand()*6.28,l=.067+rand()*.087,h=.024+rand()*.04
   const c=['c47227','87431d','aeac31','df9a27','b44c23','667431'][i%6]
   const at=(u,v)=>[x+l*(u*Math.cos(t)-v*Math.sin(t)),h+l*(u*u*.139+Math.abs(v)*.16),z+l*(u*Math.sin(t)+v*Math.cos(t))]
   const pos=[],idx=[]
   for(let j=0;j<=8;j++){
    const u=j/4-1,w=.43*(1-u*u)
    for(const v of [-w,0,w])pos.push(...at(u,v))
    if(j<8)for(let m=j*3;m<j*3+2;m++)idx.push(m,m+1,m+3,m+3,m+1,m+4)
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();add(c,g)
   if(hd)curve('e3b659',.002,at(-1.26,0),at(-.5,0),at(0,0),at(.66,0))
  }
  if(k===113||k===114){
   for(let i=0;i<10;i++)for(let j=0;j<5+i%2;j++){
    const half=i%2&&(j===0||j===5),x=i%2?Math.max(-.9,Math.min(.9,j*.4-1)):j*.4-.8
    const c=stone[(i%4===0?4:Math.floor(rand()*4))]
    box(c,x,.03,i*.2-.9,half?.193:.393,.06,.193)
    box(c,x,.061,i*.2-.9,half?.184:.384,.004,.184)
   }
   if(k===114)for(let j=0;j<5;j++){
    const z=j*.4-.8
    box('edab21',0,.072,z,.396,.02,.396)
    if(j<3)for(let m=-1;m<=1;m++)box('ffca3c',m*.116,.095,z,.058,.026,.346)
    else for(let m=-2;m<=2;m++)for(let f=-2;f<=2;f++)egg('ffca3c',m*.074,.081,z+f*.074,.024,.022,.024)
   }
  }
  if(k===115)for(let j=0;j<4;j++){
   box(stone[j],0,.12,j*.5-.75,.35,.24,.495)
   box('bcbab2',-.59,.06,j*.5-.75,.812,.12,.494)
   box('52555a',.59,.02,j*.5-.75,.82,.04,.498)
  }
  if(hd&&k>=116){
   // Aggregate clusters in the wearing course, clear of painted lines.
   for(let i=0;i<420;i++){
    const x=rand()*1.97-.985,z=rand()*1.97-.985
    if(k===119&&Math.abs(x)<.45&&Math.abs(z)<.7)continue
    box(['51565c','3b3e43','626566'][i%3],x,.001,z,.009+rand()*.018,.003,.006,0,rand()*6)
   }
  }
  if(k===117){
   for(const d of sides)box('ffc443',d*.083,.01,0,.111,.012,2)
   for(const d of sides)box('faf6ea',d*.81,.01,0,.093,.013,1.13)
  }
  if(k===118)for(let j=0;j<5;j++)box('faf6ea',j*.4-.8,.01,0,.216,.012,1.65)
  if(k===119){
   box('232729',0,.012,0,.83,.024,1.28)
   for(const d of sides){
    box('7c8081',d*.404,.042,0,.065,.057,1.36)
    box('7c8081',0,.042,d*.65,.85,.057,.061)
    box('545b60',0,.032,d*.24,.77,.027,.042)
   }
   for(let j=-5;j<=5;j++)box('646c71',j*.068,.052,0,.029,.037,1.26)
  }
 }else{
  // SIA mascots. Design dimensions preserve the collection's relative scale.
  // The four-legged poses keep a shoulder, wrist, hip and hock on each side.
  const id=k-40, is=(...ids)=>ids.includes(k),pi=Math.PI
  const base='e4a65b 95a3b9 fff5eb 995e40 fff7e8 f27932 f6b348 ff9639 ffadab fff2d9 fff9ee b9673e f7bd55 90a5c8 d99054 f8f4ec a58bae 95a1b1 253c5a 68a99a ffda56 b97a50 71b881 83cf67 c8773f'.split(' ')[id]
  const colorways={
   40:'e4a65b c58855 d6ae81 e2ac72 a76a47',41:'95a3b9 e9ad6a b5a9a7 ccc1ab 84809c',
   42:'fff5eb f3ddc9 fee2ed ddd7eb f1f2ff',43:'995e40 87543a b46c45 714738 996653',
   51:'b9673e 97503a d69855 945737 8d6862',59:'68a99a efce8b 488971 75adc1 87ba93'
  }
  const selected=colorways[k]?.split(' ')[b%5]
  const coat=paint||selected||new T.Color('#'+base).offsetHSL((b%5)*.003,0,b*.003).getHexString(),ink='302236',cream='fff1cf',white='fffdf6',rose='ff998f',blush='ffa099',wine='6d3540',brown='633932',gold='ffc143',black='313041'
  const shade=(x,v)=>new T.Color('#'+x).multiplyScalar(v).getHexString()
  const deep=shade(coat,.62),pale=shade(coat,1.22)
  const hoof=k>=48&&k<=55&&k!==53,heavy=is(53,56,57),bird=k>=58&&k<=61
  const factor=[.242,.188,.135,.69,.61,.238,.57,.59,.439,.39,.69,.72,1.05,1,.53,.65,.807,.80,.349,.207,.075,.212,.16,.068,.124][id]*(.91+a*.02)
  const bulge=.955+b*.01
  scale=[factor*bulge,factor,factor*(2-bulge)]
  const oval=(c,x,y,z,w,h,d,rz=0,rx=0,ry=0,res=hd?28:14)=>egg(c,x,y,z,w,h,d,rx,ry,rz,res)
  const spot=(c,x,y,z,w,h=w,d=w)=>oval(c,x,y,z,w,h,d,0,0,0,hd?14:9)
  // Tapered curved shapes. Hermite frame follows the centreline so paws, tips and tails join smoothly.
  function sweep(c,points){
   const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
   const count=(points.length-1)*(hd?8:4),segments=hd?16:9
   const g=new T.TubeGeometry(path,count,1,segments,false),pos=g.attributes.position
   for(let j=0;j<=count;j++){
    const u=j/count,q=path.getUtoTmapping(u)*(points.length-1),l=Math.min(Math.floor(q),points.length-2)
    const r=T.MathUtils.lerp(points[l][3],points[l+1][3],q-l),center=path.getPointAt(u)
    for(let n=j*(segments+1);n<(j+1)*(segments+1);n++){
     const v=new T.Vector3().fromBufferAttribute(pos,n).sub(center).multiplyScalar(r).add(center)
     pos.setXYZ(n,v.x,v.y,v.z)
    }
   }
   g.computeVertexNormals();add(c,g)
   for(const [x,y,z,r] of [points[0],points.at(-1)])spot(c,x,y,z,r)
  }
  // UV patches hug the base skin, even at the edge of the silhouette.
  function patch(c,rows,cols,fn){
   const p=[],idx=[]
   for(let j=0;j<=rows;j++)for(let l=0;l<=cols;l++){
    p.push(...fn(j/rows,l/cols));const t=j*(cols+1)+l,b=t+cols+1
    if(j<rows&&l<cols)idx.push(t,b,t+1,t+1,b,b+1)
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();add(c,g)
  }
  const leg=[.42,.4,.29,.43,.4,.5,.46,.48,.39,.45,.57,.66,.96,.578,.73,.68,.548,.536,0,0,0,0,0,0,.28][id]
  const r=heavy?.74:is(43,44,49)?.651:is(42,64)?.464:hoof?.522:.511
  const len=heavy?1.05:is(42,64)?.598:is(43,44)?.784:.861
  let Y=leg+1.11+(heavy?.141:0),Z=len*.911,R=heavy?.934:is(43,44,46)?.878:hoof?.704:.767
  if(k===52)Y=3.51,Z=1.09
  if(is(51,54,55))Y+=.332
  if(bird)Y=k===59?1.435:1.592,Z=k===59?.43:.09,R=k===61?.895:.816
  if(k===62)Y=.716,Z=.909,R=.585
  if(k===63)Y=.784,Z=.294,R=.888
  if(k===64)Y=1.53,Z=.305
  R*=.996+.007*(a%4)
  const H=R*(is(56,57,63)?.74:bird?.91:.884),D=R*(is(51,55,52)?.994:.863)
  root.userData.face=[0,Y*factor,Z*scale[2],R*factor*(k===46?1.53:1.19)]
  root.userData.dimensions={mode:'character',source:'SIA 캐릭터 설정 비율'}
  const skull=(c=coat)=>oval(c,0,Y,Z,R,H,D,0,0,0,hd?48:22)
  const F=(c,x,y,z,w,h,d,rz=0,rx=0,ry=0)=>oval(c,R*x,Y+H*y,Z+D*z,w*R,h*H,d*D,rz,rx,ry)
  const front=(x,y)=>Math.sqrt(Math.max(0,1-x*x-y*y))
  function facePatch(c,x,y,w,h,tilt=0,raise=.014){
   patch(c,hd?22:12,5,(u,v)=>{
    const t=u*pi*2,a=w*Math.sin(t)*v,b=h*Math.cos(t)*v
    const X=x+a*Math.cos(tilt)-b*Math.sin(tilt),B=y+b*Math.cos(tilt)+a*Math.sin(tilt)
    return [X*R,Y+B*H,Z+(front(X,B)+raise)*D]
   })
  }
  function eyes(x=.385,y=.039,s=1,push=0){
   for(const d of sides){
    const z=front(x,y)+.021+push,angle=d*.31
    F(ink,d*x,y,z,.127*s,.174*s,.076*s,0,0,angle)
    F(is(41,63)?'37646a':'684044',d*x,y-.042*s,z+.028*s,.107*s,.12*s,.059*s,0,0,angle)
    F(eye,d*x,y+.024*s,z+.043*s,.103*s,.133*s,.049*s,0,0,angle)
    F('ffffff',d*x-.033*s,y+.094*s,z+(.087+d*.009)*s,.038*s,.044*s,.024*s)
    F('fff5df',d*x+.045*s,y-.063*s,z+(.074-d*.012)*s,.018*s,.021*s,.014*s)
   }
  }
  function ears(kind,c=coat){
   for(const d of sides){
    if(kind==='round'){
     F(c,d*.719,.72,-.039,.304,.35,.279)
     F(is(44,46)?'95635a':'ea9483',d*.739,.725,.123,.198,.227,.113)
    }else if(kind==='long'){
     const t=-d*(.18+.025*(b%4))
     F(c,d*.425,1.38,-.131,.233,.937,.212,t)
     F('ffa8ac',d*.445,1.42,.001,.142,.715,.095,t)
    }else if(kind==='flop'){
     F(c,d*.908,.042,.024,.33,.768,.36,d*.171,-.171)
     F(shade(c,1.17),d*1.027,.154,.295,.102,.367,.049,d*.182)
    }else if(kind==='leaf'){
     F(c,d*.93,.583,-.08,.224,.51,.213,-d*1.076)
     F('f2a89a',d*1.007,.625,.064,.124,.348,.089,-d*1.076)
    }else{
     const h=k===45?1.518:1.318
     for(const inner of [false,true]){
      const y=inner?.721:.526,z=inner?.205:-.079,w=inner?.193:.344
      const g=new T.SphereGeometry(1,hd?28:14,hd?18:10),p=g.attributes.position
      for(let i=0;i<p.count;i++){
       const u=(p.getY(i)+1)/2,v=(1-.78*u)
       p.setXYZ(i,R*(d*(.561+.158*u)+p.getX(i)*w*v*1.28),Y+H*(y+(h-y-(inner?.165:0))*u),Z+D*(z+p.getZ(i)*(inner?.088:.409)*v-.11*u))
      }
      g.computeVertexNormals();add(inner?'f79692':c,g)
     }
    }
   }
  }
  function muzzle(c=cream,nose=ink){
   for(const d of sides){
    F(c,d*.13,-.225,.951,.219,.209,.162)
    curve(wine,R*.014,[0,Y-H*.225,Z+D*1.084],[d*.083*R,Y-H*.293,Z+D*1.106],[d*.186*R,Y-H*.257,Z+D*1.111])
   }
   F(nose,0,-.14,1.103,.113,.079,.071)
   F('ffdfc6',-.026,-.111,1.166,.031,.015,.013)
  }
  function faceStripe(c,d,x0,x1,y0,y1,width){
   patch(c,12,4,(u,v)=>{
    const y=y0+(y1-y0)*u,x=d*(x0+(x1-x0)*u+Math.sin(pi*u)*.03)+(v-.5)*width*(1-.96*u)
    return [R*x,Y+H*y,Z+D*(front(x,y)+.016)]
   })
  }
  const cheek=()=>{for(const d of sides)facePatch(blush,d*(k===44?.666:.628),k===44?-.323:-.209,.116,.061,d*.13,.029)}
  if(bird){
   const duck=k===59,owl=k===61,peng=k===58
   oval(coat,0,.786,0,.637,.686,duck?.844:.571)
   oval(owl?'f5d6a7':cream,0,.751,duck?.336:.216,.507,.57,duck?.601:.411)
   for(const d of sides){
    oval(peng?coat:deep,d*.566,.782,-.105,.169,.485,.311,d*.287,duck?1.151:-.28)
    for(let i=0;i<3;i++)oval(i===1?coat:deep,d*(.62+.039*i),.721,-.26+i*.148,.083,.302,.105,d*.259,duck?1.1:-.25)
    oval('f59934',d*.268,.119,.127,.223,.119,.287)
    for(let l=-1;l<=1;l++)oval('ffb645',d*.268+l*.113,.096,.327,.09,.084,.145)
   }
   if(duck)oval(coat,0,.905,-.664,.332,.181,.521,0,.45)
   skull()
   for(const d of sides){
    if(owl||peng)facePatch(cream,d*.328,-.091,.47,.703,-d*.277)
    if(owl){
     F(deep,d*.65,.772,-.024,.213,.431,.24,-d*.731)
     facePatch('d18b48',d*.354,.018,.318,.414,0,.034)
     facePatch('fcd881',d*.354,.018,.292,.371,0,.05)
    }
   }
   eyes(owl?.354:.384,.014,owl?1.44:1.04,owl?.051:.012)
   if(!owl)cheek()
   F('dd6722',0,-.292,.993,duck?.342:.174,.081,duck?.356:.149)
   F('ffad28',0,-.201,1.015,duck?.369:.203,.124,duck?.374:.201)
   if(duck)for(const d of sides)F('af541d',d*.088,-.107,1.22,.022,.014,.042)
   if(k===60)for(let j=-1;j<=1;j++)F('f6ac2b',j*.126,1.017,0,.099,j?.193:.269,.106,-j*.49,-.42)
   if(owl)for(let j=-1;j<=1;j++)for(let i=0;i<2;i++){
    const x=j*.18,h=.516+i*.153,z=.216+.411*Math.sqrt(1-(x/.507)**2-((h-.741)/.57)**2)
    curve('ad693e',.016,[x-.053,h+.039,z],[x,h,z+.017],[x+.053,h+.039,z])
   }
  }else if(is(62,63)){
   const frog=k===63
   oval(coat,0,.377,0,.646,.36,.742)
   oval('ffe7a5',0,.311,.117,.627,.273,.656)
   if(!frog){
    patch('714931',48,28,(u,v)=>{
     const a=u*pi*2,t=v*pi
     return [.818*Math.cos(a)*Math.sin(t),.456+(v<.5?.621:.318)*Math.cos(t),-.169+.978*Math.sin(a)*Math.sin(t)]
    })
    const shell=(a,t,r)=>[.818*r*Math.cos(a)*Math.sin(t),.456+.621*r*Math.cos(t),-.169+.978*r*Math.sin(a)*Math.sin(t)]
    for(let i=0;i<3;i++)for(let j=0,N=[1,7,11][i];j<N;j++){
     patch(['b88437','82a94a','538958'][(i+j%2)%3],16,9,(u,v)=>shell(2*pi*(j+u*.97+i*.19)/N,i*.51+.491*v,1.028+.061*Math.sin(pi*u)*Math.sin(pi*v)))
    }
    curve('f0c362',.051,...Array.from({length:41},(_,i)=>shell(pi*i/20,1.57,1)))
   }
   for(const d of sides){
    if(frog)oval(deep,d*.611,.319,-.221,.307,.313,.555,-d*.31)
    for(const f of sides){
     const x=d*(frog&&f===1?.408:.633),z=f*(frog?.396:.52)
     oval(coat,x,.221,z,.232,.221,.263)
     for(let j=-1;j<=1;j++)oval('b4dc73',x+j*.121,.073,z+.163,.085,.064,.15,-j*.24)
    }
   }
   skull()
   if(frog)for(const d of sides){
    F(coat,d*.564,.698,.231,.352,.493,.383)
    F(cream,d*.564,.72,.48,.255,.354,.19)
   }
   if(frog)eyes(.564,.721,1.16,.241)
   else eyes()
   cheek()
   for(const d of sides)F(deep,d*.076,.017,1,.027,.036,.014)
   curve('513f2e',R*.019,...Array.from({length:17},(_,j)=>{
    const x=(j-8)*.05,y=-.301+.71*x*x
    return [x*R,Y+y*H,Z+D*(front(x,y)+.026)]
   }))
  }else{
   const y=leg+r*.836,horse=is(51,55),panda=k===44,zebra=k===55,bunny=k===42,squirrel=k===64
   const feet=hoof?brown:panda?black:k===45?'623733':is(40,41,42,64)?cream:coat
   const w=heavy?.244:hoof?.146:squirrel?.147:.185
   const torso=(u,t,q=1)=>[r*Math.cos(t)*Math.cos(u)*q,y+r*Math.sin(t)*Math.cos(u)*q,len*Math.sin(u)*q]
   if(squirrel){
    sweep(deep,[[0,.47,-.35,.162],[.19,.795,-.994,.322],[.327,1.421,-1.171,.428],[.337,1.853,-.868,.364],[.259,1.81,-.555,.204],[.293,1.631,-.523,.079]])
    sweep('f3b867',[[.355,.623,-1.039,.096],[.688,1.385,-1.209,.1],[.664,1.811,-.91,.084],[.433,1.867,-.53,.041]])
    oval(coat,0,.731,-.04,.494,.656,.445)
    oval(cream,0,.69,.174,.403,.528,.283)
    for(const d of sides){
     oval(coat,d*.35,.347,-.137,.231,.314,.34)
     oval(feet,d*.285,.118,.088,.191,.118,.322)
     oval(coat,d*.323,.775,.277,.14,.246,.149,-d*.615,.53)
    }
    oval('ac6631',0,.629,.482,.185,.211,.176)
    oval('63412f',0,.752,.489,.201,.091,.191)
    rod(brown,[0,.79,.489],[.042,.89,.508],.026)
   }else{
    oval(coat,0,y,0,r,r,len,0,0,0,hd?44:20)
    if(!heavy&&!zebra)oval(cream,0,y-.128,len*.392,r*.759,r*.827,len*.702)
    for(const d of sides)for(const f of sides){
     const x=d*r*.612,z=f*len*.554,fore=f>0
     const pawX=d*r*.661,pawZ=z+(fore?.034:-.011)
     const limb=panda||k===45&&!fore?feet:coat
     oval(limb,x,y-.106,z,w*1.31,r*.631,w*1.393,0,fore?.082:-.27)
     sweep(limb,[[x,y-.141,z,w*1.14],[x,leg*.79+.147,z+(fore?-.022:.079),w],[pawX,leg*.47+.063,pawZ-(fore?.012:.052),w*.839],[pawX,.144,pawZ,Math.min(.137,w*.848)]])
     if(hoof){
      rod(feet,[pawX,.022,pawZ+.026],[pawX,.184,pawZ],w*1.032,w*.894)
      oval(feet,pawX,.065,pawZ+.054,w*1.079,.065,w*1.247)
      if(is(48,50))curve(ink,.009,[pawX,.022,pawZ+.237],[pawX,.074,pawZ+.234],[pawX,.122,pawZ+.178])
     }else{
      oval(feet,pawX,.144,pawZ+.044,w*1.077,.144,w*(bunny&&!fore?1.819:1.327))
      if(heavy||hd)for(let j=-1;j<=1;j++)oval(heavy?'ede1cf':feet,pawX+j*w*.541,.089,pawZ+w*(bunny&&!fore?1.578:1.091)-Math.abs(j)*.019,w*.328,.078,w*.445)
     }
    }
    if(is(41,47,55))for(let i=-3;i<=3;i++){
     const u=i*.318
     for(const d of sides)patch(k===41?'54627b':black,17,4,(v,l)=>torso(u+.083*Math.sin(v*6+i)+(l-.5)*(zebra?.209:.174)*(1-.955*v),pi/2+d*v*(zebra?2.25:1.58),1.016))
    }
    if(is(50,52,54))for(const d of sides)for(let i=0;i<13;i++){
     const u=-.975+i%5*.453,t=.013+Math.floor(i/5)*.552+(i%2)*.094
     if(k===50&&i%3!==0)continue
     const rad=k===50?.362:k===52?.183:.084
     patch(k===50?black:k===54?cream:'ae612f',18,4,(v,l)=>{
      const a=2*pi*v,b=rad*l*(1+.118*Math.cos(5*a))
      return torso(u+b*.76*Math.cos(a),d===1?t+b*Math.sin(a):pi-t-b*Math.sin(a),1.02)
     })
    }
    if(k===49)for(let i=0;i<7;i++)for(let j=0;j<7;j++){
     const [x,h,z]=torso((i-3)*.378,(j-1)*.676)
     oval(j%2?coat:cream,x,h,z,.224,.213,.229)
    }
    if(panda)oval(black,0,y+.015,.31,r*1.025,r*.968,.384)
    if(k===52||horse||k===54){
     sweep(coat,[[0,y,.392,.389],[0,y+.315,.536,.345],[0,Y-.194,Z-.173,k===52?.232:.309],[0,Y,Z,.28]])
     if(k===52)for(let j=0;j<6;j++){
      const t=j/6
      for(const d of sides)oval('a86232',d*(.329-.112*t),y+.427+t*1.629,.559+.393*t,.032,.11,.089,.04,-.43)
      oval(brown,0,y+.422+t*1.594,.223+t*.488,.086,.191,.108)
     }
     if(k===52)for(const d of sides)for(let i=0;i<3;i++)facePatch('bb7136',d*(.71+i*.061),.36-i*.214,.059,.085)
    if(horse)for(let j=0;j<6;j++)oval(zebra?ink:'542c25',0,y+.225+.13*j,.186+.049*j,.144,.196,.206,0,.34)
    }
    if(k===45){
     sweep(coat,[[0,y,-len*.67,.109],[.275,y+.234,-1.127,.296],[.536,y+.576,-1.437,.358],[.667,y+.78,-1.536,.237]])
     sweep(cream,[[.654,y+.783,-1.536,.239],[.711,y+.952,-1.561,.156],[.702,y+1.16,-1.532,.015]])
    }else if(is(41,47,40)){
     const h=k===40?.752:1.084
     const path=t=>[.651*Math.sin(t*2),y+.044+h*t*t,-len*.74-.55*Math.sin(t*2.113)]
     sweep(coat,Array.from({length:9},(_,j)=>[...path(j/8),.095+.029*Math.sin(j*pi/8)]))
     if(k===40)sweep(cream,[[...path(.61),.132],[...path(.821),.125],[...path(1),.104]])
     else for(let j=0;j<3;j++)sweep(k===41?'54627b':black,[[...path(.592+.141*j),.132],[...path(.645+.141*j),.127]])
    }else if(k===48){
     curve(deep,.039,...Array.from({length:21},(_,j)=>[.094*Math.sin(j*.55),y+.144+.102*Math.cos(j*.55),-.81-.014*j]))
    }else if(bunny||is(43,44,49))oval(bunny?white:coat,0,y+.076,-len,.211,.203,.207)
    else{
     const tailTip=[.239,y*.484,-len-.131]
     sweep(coat,[[0,y+.202,-len*.784,.077],[.167,y-.031,-len-.077,.052],[...tailTip,.033]])
     oval(horse||k===50||k===52?brown:deep,...tailTip,horse?.14:.093,horse?.306:.144,horse?.131:.096,.23)
    }
   }
   if(k===46){
    F('9c4424',0,0,-.317,1.272,1.413,.769)
    for(let j=0;j<15;j++){
     const t=j*pi*2/15
     F(j%3?'b35326':'c5692b',Math.sin(t)*1.041,Math.cos(t)*1.137,-.162,.333,.406,.398,-t)
    }
   }
   skull()
   if(is(43,44,46,47))ears('round',panda?black:k===47?brown:coat)
   if(is(41,45,64))ears('point',k===45?'9d4527':coat)
   if(bunny)ears('long')
   if(k===40||k===49)ears('flop',k===40?'a95c31':'bb8667')
   if(is(50,52,54))ears('leaf',k===50?black:coat)
   if(k===40){
    facePatch('b16131',-.387,.17,.324,.429,-.29)
    facePatch(cream,0,.352,.123,.58)
   }
   if(panda)for(const d of sides)facePatch(black,d*.424,.004,.275,.415,d*.505)
   if(k===45)for(const d of sides)facePatch(cream,d*.466,-.382,.427,.304,d*.561)
   if(k===41||k===47||zebra){
    const color=k===41?'54627b':black
    for(const d of sides){
     faceStripe(color,d,.255,.147,.85,.448,.152)
     for(let j=0;j<2;j++)faceStripe(color,d,.862,.573,j*.218-.066,j*.156-.152,.124)
    }
    faceStripe(color,1,0,0,.937,.371,.151)
   }
   if(k===49){
    F('d5a47b',0,-.063,.653,.783,.793,.429)
    for(let j=-2;j<=2;j++)F(coat,j*.272,.747-.038*j*j,.573,.244,.291,.239)
   }
   if(is(51,55,48,56,57))for(const d of sides){
    if(horse){
     F(coat,d*.516,.927,-.08,.189,.503,.173,-d*.309)
     F('f69f9a',d*.525,.996,.016,.096,.308,.103,-d*.309)
    }else if(k===48){
     F(deep,d*.72,.707,-.064,.268,.397,.22,-d*.688)
     F('ee8281',d*.753,.763,.072,.164,.254,.113,-d*.688)
    }else{
     F(coat,d*.656,.793,-.16,.192,.293,.165,-d*.41)
     F('e9949e',d*.682,.832,-.044,.103,.171,.065,-d*.41)
    }
   }
   if(horse||k===54){
    if(!zebra)facePatch(cream,0,.241,.143,.577)
    for(let i=-1;i<=1;i++)F(zebra?black:brown,i*.182,.863-i*.061,.332,.184,.369,.246,-.57)
   }
   if(k===53)for(const d of sides){
    F(coat,d*.956,.008,-.164,.635,.901,.278,-d*.177)
    F('e69eae',d*1.067,.019,.011,.429,.664,.135,-d*.17)
    F(cream,d*.283,-.516,.922,.078,.201,.141,-d*.334)
   }
   if(is(50,52,54))for(const d of sides){
    const A=(x,y,z=0)=>[d*x*R,Y+y*H,Z+z*D]
    if(k===50)sweep('ffcf83',[[...A(.485,.729),.118],[...A(.656,.919),.081],[...A(.636,1.126),.018]])
    if(k===52){
     rod(coat,A(.37,.8),A(.414,1.223),.079,.064)
     spot(brown,...A(.414,1.223),.124)
    }
    if(k===54){
     sweep(brown,[[...A(.431,.784),.077],[...A(.617,1.176),.072],[...A(.643,1.594),.044]])
     sweep(brown,[[...A(.583,1.105),.066],[...A(.949,1.262),.059],[...A(1.003,1.454),.036]])
     sweep(brown,[[...A(.643,1.278),.053],[...A(.442,1.455),.034]])
    }
   }
   eyes(k===56?.461:.385,k===56?.143:.054,panda?1.122:1,k===49?.128:panda?.019:0)
   if(!is(53,56,57,49)&&!horse)cheek()
   if(k===53){
    const X=R
    sweep(coat,[[0,Y-.08,Z+.684*X,.196],[0,Y-.317,Z+.928*X,.179],[0,Y-.572,Z+1.11*X,.152],[.11,Y-.669,Z+1.338*X,.131],[.177,Y-.58,Z+1.438*X,.128]])
    spot(deep,.177,Y-.512,Z+1.541*X,.087,.063,.058)
    for(let j=0;j<3;j++)F(deep,0,-.244-j*.128,1.211+j*.106,.113,.014,.015)
   }else if(is(48,50,51,52,55,56,57)){
    const c=k===48?'ff777f':k===50?'ffb4b1':horse?(zebra?black:'ecad80'):k===52?'ffdd9c':pale
    const m=k===48?.373:k===56?.77:horse?.549:.542
    F(c,0,-.323,.92,m,k===48?.266:.38,.334)
    for(const d of sides)F(zebra?'b2a6aa':'674043',d*m*.39,-.283,1.218,m*.113,.073,.048,-d*.211)
    if(k===56)for(const d of sides)F(white,d*.332,-.671,1.013,.083,.133,.099)
    if(k===57){
     sweep('fff0cb',[[0,Y-.145,Z+D*1.102,.162],[0,Y+.006,Z+D*1.23,.119],[0,Y+.358,Z+D*1.412,.016]])
    }
    if(!zebra)curve(wine,.012,[R*-.142,Y-H*.46,Z+D*1.206],[0,Y-H*.52,Z+D*1.21],[R*.142,Y-H*.46,Z+D*1.206])
   }else{
    muzzle(k===49?'ffe3c0':cream,is(41,42)?'c56465':ink)
    if(k===40)F('f87b7d',0,-.432,1.012,.102,.127,.056)
    if(is(41,47,64))for(const d of sides)for(let i=0;i<2;i++){
     const start=[d*R*.251,Y-H*(.206+.094*i),Z+D*1.064]
     curve('714b44',.008,start,[d*R*.531,start[1]-.027*i,Z+D*.957],[d*R*.808,start[1]+.039-.121*i,Z+D*.879])
    }
   }
  }
 }
 if(k>=40&&k<65){
  let floor=Infinity
  for(const {p} of bins.values())for(let i=1;i<p.length;i+=3)floor=Math.min(floor,p[i])
  for(const {p} of bins.values())for(let i=1;i<p.length;i+=3)p[i]-=floor
  root.userData.face[1]-=floor*scale[1]
 }
 for(const [key,{p,q,i}] of bins){
  const [c,part]=key.split(':')
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(q,3))
  g.setIndex(i)
  if(part){
   const {width,H,headSize,lift}=root.userData.figure
   if(/^(Head|Eye)/.test(part))g.translate(0,-H,0).scale(headSize,headSize,headSize).translate(0,H+lift,0)
   else g.scale(width,1,1)
  }
  g.scale(...scale)
  const window=['39677d','49798e','82b7c9','183f68'].includes(c)
  const m=new T.MeshStandardMaterial({color:'#'+c,side:T.DoubleSide,metalness:window?.48:c==='36434e'?.65:.025,roughness:window?.115:c===eye?.14:.79})
  if(k>=40&&k<65){
   m.roughness=c===eye||c==='302236'?.21:.55
   m.metalness=0
  }
  if(c==='ffdf9e')m.emissive.setHex(0x563914)
  const mesh=new T.Mesh(g,m)
  if(part)mesh.userData.joint=part
  mesh.name=m.name='#'+c
  root.add(mesh)
 }
 return root
}

// Branch points are in metres. A separate leaf seed keeps the branches identical in both modes.
function tree(k,n,paint,hd){
 const root=new T.Group(),bins=new Map(),pi=Math.PI,tau=pi*2
 const pine=k===65,fir=k===66,cedar=k===67,conifer=k<=67,palm=k===73,willow=k===74,birch=k===75,bamboo=k===77
 const fruit=k===71||k===72,blossom=k===70
 const a=(n-1)%10,b=Math.floor((n-1)/10)
 const H=[7.3,10,13,10,6.1,5.4,3.9,3.1,9.6,7.2,11,10,6.8][k-65]*(.8+.043*a)
 const seed=initial=>()=>((initial=Math.imul(initial,1664525)+1013904223>>>0)/4294967296)
 const rand=seed(317*k+n*7381),leaf=seed(8191*k+n*71)
 const V=(...v)=>new T.Vector3(...v)
 const shift=(p,t,r,h)=>V(p.x+Math.cos(t)*r,p.y+h,p.z+Math.sin(t)*r)
 const bark=birch?'e1ddd0':bamboo?'608438':pine?'915331':palm?'ac7448':'745039'
 const base=paint||['336f42','24584b','295a35','edbf2f','c33c19','ffaac3','58912d','357a31','38883c','82a83a','7fa73c','537e31','4d892b'][k-65]
 const colors=[.41,.68,1,1.39,1.81].map(m=>{
  const c=new T.Color('#'+base).multiplyScalar(m)
  if(m>1){c.r+=.033*(m-1);c.g+=.019*(m-1)}
  return c.getHexString()
 })
 function batch(c){
  if(!bins.has(c))bins.set(c,{v:[],i:[]})
  return bins.get(c)
 }
 function strip(c,vertices,indices){
  const {v,i}=batch(c),start=v.length/3
  for(const p of vertices)v.push(p.x,p.y,p.z)
  for(const j of indices)i.push(start+j)
 }
 // Tapered woody limbs, with fluting around older bark.
 function limb(A,B,r,R,c=bark){
  const Y=B.clone().sub(A).normalize(),X=V(0,0,1).cross(Y)
  if(X.lengthSq()<.01)X.set(1,0,0).cross(Y)
  X.normalize()
  const Z=Y.clone().cross(X),steps=r>.1?12:hd?7:5,vs=[],ix=[]
  for(let j=0;j<steps;j++){
   const t=tau*j/steps,p=X.clone().multiplyScalar(Math.cos(t)).addScaledVector(Z,Math.sin(t))
   if(r>.09&&j%2)p.multiplyScalar(.89)
   vs.push(A.clone().addScaledVector(p,r),B.clone().addScaledVector(p,R))
   const u=j*2,w=(u+2)%(steps*2)
   ix.push(u,w,u+1,w,w+1,u+1)
   if(j>0&&j<steps-1)ix.push(0,w,u,1,u+1,w+1)
  }
  strip(c,vs,ix)
 }
 function bead(c,p,r,h=r){
  const g=new T.SphereGeometry(1,hd?8:5,hd?6:4).scale(r,h,r).translate(p.x,p.y,p.z)
  const o=batch(c),start=o.v.length/3
  for(const x of g.attributes.position.array)o.v.push(x)
  for(const i of g.index.array)o.i.push(start+i)
  g.dispose()
 }
 // Folded leaves and tapered fans catch light from either side.
 function blade(c,p,t,len,w,h){
  const end=shift(p,t,len,h),mid=shift(p,t,len*.49,h*.57+len*.074)
  const left=shift(mid,t+pi/2,w,-w*.37),right=shift(mid,t-pi/2,w,-w*.37)
  if(hd&&len>.075&&!conifer){
   const l=shift(end,t+pi*.73,w*.68,-len*.024),r=shift(end,t-pi*.73,w*.68,-len*.024)
   strip(c,[p,left,mid,right,end,l,r],[0,1,2,2,1,5,2,5,4,0,2,3,2,4,6,2,6,3])
   return
  }
  strip(c,[p,left,mid,right,end],[0,1,2,2,1,4,0,2,3,2,4,3])
 }
 function tuft(p,r,tier){
  const flat=pine?.49:conifer?.68:willow?.7:.92
  // Uneven interior leaf whorls under a more porous outer canopy.
  for(let j=0;j<(hd?8:5);j++){
   const t=j*2.4+leaf(),L=r*(.57+.48*leaf())
   blade(colors[tier],shift(p,t,-.13*r,-r*.19),t,L,r*.44,r*flat*(.12+leaf()*.57))
  }
  const count=hd?(pine?53:conifer?22:32):(pine?21:conifer?9:14)
  for(let j=0;j<count;j++){
   const t=leaf()*tau,q=leaf()*.98,w=r*Math.sqrt(1-q*q)
   const pt=shift(p,t,w*.64,(q-.28)*flat*r*.85)
   const tone=Math.max(0,Math.min(4,tier+Math.floor(q*2+leaf()*.98-.72)))
   const L=r*(.34+.53*leaf()),angle=t+leaf()-.5
   if(conifer){
    const tip=shift(pt,angle,L,flat*r*(q-.13))
    const flank=shift(pt,angle,L*.43,flat*r*(q-.18)*.53)
    const width=r*(hd?.16:.25)
    const l=shift(flank,angle+pi/2,width,0),s=shift(flank,angle-pi/2,width,0)
    strip(colors[tone],[pt,l,tip,s,shift(l,angle+.27,L*.44,r*.14),shift(s,angle-.23,L*.41,r*.17),flank],[0,1,6,0,6,3,1,4,6,6,2,3,1,2,6,6,5,3])
   }else{
    blade(colors[tone],pt,angle,L,L*(blossom?.48:.33),r*(q-.43))
    if(hd&&k===69)blade(colors[tone],pt,angle+.77,L*.8,L*.2,r*(q-.4))
   }
  }
 }
 const wind=(rand()-.5)*.75,lean=(pine?.155:palm?.09:.037)*(b%2?1:-1)
 function axis(t){
  const sway=pine?.059:birch?.014:.008
  return V(H*(lean*t+sway*(Math.sin(t*8+wind)-Math.sin(wind))),H*t,H*(.036*Math.sin(t*5)*t))
 }
 const R=H*(pine?.038:fruit?.034:palm?.022:birch?.014:.026)
 if(!bamboo){
  for(let j=0;j<9;j++){
   const angle=j*2.4+rand()
   limb(V(0,R*.58,0),shift(V(),angle,R*(1.4+rand()*1.15),.013),R*.57,.014)
  }
  const rings=palm?36:20
  const radius=t=>R*(palm?1-.2*t:1-.93*t)*(t===0?1.61:1)
  for(let j=0;j<rings;j++){
   const u=j/rings,v=(j+1)/rings
   limb(axis(u),axis(v),radius(u)*1.045,radius(v))
   if(palm)limb(axis(u),axis(u+.005),radius(u)*1.08,radius(u)*1.08,'716d64')
   if(birch&&j<16){
    const p=axis(v),t=rand()*tau
    limb(shift(p,t,R*(1-v),0),shift(p,t+.82,R*(1-v),.035),.031,.017,'413932')
   }
  }
 }
 if(bamboo){
  for(let m=0;m<8;m++){
   const t=m*2.4,h=H*(1-rand()*.37),p=shift(V(),t,rand()*.86,0)
   const node=j=>shift(p,t,(j/15)**2*h*.164,j*h/15)
   for(let j=0;j<15;j++){
    const r=.052-j*.0018
    limb(node(j),node(j+1),r,r-.0018)
    limb(node(j),node(j+.075),r*1.19,r*1.22,'aac061')
    if(j<6)continue
    const angle=t+j*2.4,end=shift(node(j),angle,.34+rand()*.49,.39)
    limb(node(j),end,.021,.004)
    for(let l=0;l<13;l++)blade(colors[l%4],end,angle+leaf()*3-1.5,.23+leaf()*.43,.052,leaf()*.61-.34)
   }
  }
 }else if(palm){
  const tip=axis(1)
  for(let j=0;j<22;j++){
   const t=j*2.4,d=j/22,len=H*(.36-.15*d)
   let prev=tip
   for(let i=1;i<=14;i++){
    const u=i/14,p=shift(tip,t,len*u,len*(u*(.85+d)-1.31*u*u))
    limb(prev,p,.058*(1-u)+.009,.054*(1-u)+.005,colors[1])
    for(const side of [-1,1])blade(colors[1+j%3],p,t+side*.94,len*(.12+.19*Math.sin(u*pi)),len*.042,-len*(.08+.11*u))
    prev=p
   }
   if(j<7)bead('8a6535',shift(tip,t,R*1.36,-R*1.13),R*.56,R*.72)
  }
 }else if(conifer){
  const count=pine?15:fir?37:43
  for(let j=0;j<count;j++){
   const u=j/count,t=(pine?.29:.125)+u*(pine?.691:.866)
   const angle=j*2.4+wind+rand()*.47,L=H*(pine?.343:fir?.244:.163)*(1-u*.84)*(.76+rand()*.38)
   const p=axis(t),q=shift(p,angle-.19,L*.47,L*(pine?.21:-.13))
   const end=shift(q,angle+.12,L*.55,L*(pine?.123:.094))
   const r=R*(1-u*.79)*(pine?.46:.29)
   limb(p,q,r,r*.62);limb(q,end,r*.64,r*.14)
   const forks=pine?8:6
   for(let l=0;l<forks;l++){
    const v=l/forks,B=l<3?p.clone().lerp(q,.47+v):q.clone().lerp(end,v)
    const dir=angle+(l%2?1:-1)*(1.2-v*.56)
    const tip=shift(B,dir,L*(.18+rand()*.25),L*(.063+rand()*.148))
    limb(B,tip,r*.323,.006)
    const size=H*(pine?.102:fir?.061:.052)*(1-u*.64)*(.76+.46*rand())
    tuft(tip,size,Math.min(3,Math.floor(1.2+u*1.42+rand())))
    if(pine){
     const branch=shift(tip,dir+1.33,size*.76,size*.37)
     limb(tip,branch,.014,.004)
     tuft(branch,size*.77,1+l%3)
    }
   }
   tuft(end,H*(pine?.108:.064)*(1-u*.62),2)
  }
  tuft(axis(1),H*(pine?.077:.035),3)
 }else{
  const count=birch?22:17
  for(let j=0;j<count;j++){
   const u=j/count,t=.23+.707*u,angle=j*2.4+rand()*.72
   const L=H*(birch?.15:fruit?.42:willow?.39:k===68?.245:.366)*Math.sqrt(1-u)*(.77+.39*rand())
   const p=axis(t),q=shift(p,angle,L*.52,H*(1-u)*.217)
   const tip=shift(q,angle+.26,L*.49,H*(1-u)*(willow?-.012:.113))
   const r=R*(1-u*.72)*.49
   limb(p,q,r,r*.62);limb(q,tip,r*.66,r*.25)
   for(let l=0;l<8;l++){
    const dir=angle+2.4*l,v=rand()
    const base=l<3?q.clone().lerp(p,v*.43):tip.clone().lerp(q,v*.7)
    const radius=H*(birch?.071:fruit?.111:.094)*(.81+rand()*.36)*(1-u*.37)
    const end=shift(base,dir,radius*(.7+rand()*.91),radius*(.27+rand()*1.24))
    limb(base,end,r*.36,.009)
    tuft(end,radius,Math.min(3,Math.floor(1+u*1.31+rand()*1.17)))
    tuft(shift(end,dir+.7,radius*.72,radius*.33),radius*.81,2+l%2)
    if(fruit&&rand()<.59)bead(k===71?'da2924':'ff8612',shift(end,angle,radius*.52,-radius*.29),H*.02)
    if(willow&&l>=4)for(let j=0;j<3;j++){
     let start=end
     const length=Math.min(end.y*.92,H*(.16+.38*rand()))
     for(let m=1;m<=10;m++){
      const pos=shift(end,dir+j,length*(.086*Math.sin(m*.35)+.045),-length*m/10)
      limb(start,pos,.009,.006,colors[1])
      blade(colors[j+1],pos,dir+m*2.4,.11,.039,-.32)
      start=pos
     }
    }
   }
  }
  tuft(axis(1),H*.078,3)
 }
 for(const [c,{v,i}] of bins){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3))
  geo.setIndex(i);geo.computeVertexNormals()
  const mat=new T.MeshStandardMaterial({color:'#'+c,side:T.DoubleSide,roughness:.84})
  const mesh=new T.Mesh(geo,mat)
  mesh.name=mat.name='#'+c
  root.add(mesh)
 }
 return root
}

// Herbaceous plants. All coordinates are relative to stem height until final assembly.
function botanical(k,n,paint,hd){
 const root=new T.Group(),bins=new Map()
 const pi=Math.PI,tau=2*pi,golden=pi*(3-Math.sqrt(5))
 const a=(n-1)%10,b=Math.floor((n-1)/10)
 const height=[1.48,1.57,.405,.585,.213,.84,.78,.54,.237,.558,.95,.465][k-78]*(.83+.037*a)
 let seed=10301*k+919*n
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const V=(...args)=>new T.Vector3(...args),Y=V(0,1,0),O=V()
 const add=(p,v,l)=>p.clone().addScaledVector(v,l)
 const polar=(p,t,r,h=0)=>V(p.x+r*Math.cos(t),p.y+h,p.z+r*Math.sin(t))
 const axis=(t,h)=>V(Math.cos(t),h,Math.sin(t)).normalize()
 const green=['245431','427835','639641','8cab52'],stem='315c32',rib='9cbc72'
 const main=paint||['436f51','ffba08','f94453','ce1639','ffd217','e44c84','839bed','fb86a7','fffdf2','8555c5','215f4a','548531'][k-78]
 const tint=(c,m,l=0)=>new T.Color('#'+c).multiplyScalar(m).lerp(new T.Color(0xfff5e7),l).getHexString()
 const palette=[tint(main,.49),tint(main,.77),main,tint(main,1,.19),tint(main,1,.44)]
 function batch(c){
  if(!bins.has(c))bins.set(c,{v:[],i:[]})
  return bins.get(c)
 }
 // Indexed grids with a controllable outline and midrib.
 function grid(c,rows,cols,point,skip){
  const {v,i}=batch(c),start=v.length/3
  for(let j=0;j<=rows;j++)for(let l=0;l<=cols;l++){
   const p=point(j/rows,l/cols)
   v.push(p.x,p.y,p.z)
   if(j===rows||l===cols||skip?.(j,l))continue
   const q=start+j*(cols+1)+l,r=q+cols+1
   i.push(q,r,q+1,q+1,r,r+1)
  }
 }
 function frame(normal){
  const x=V(0,0,1).cross(normal)
  if(x.lengthSq()<.001)x.set(1,0,0).cross(normal)
  x.normalize()
  const z=normal.clone().cross(x)
  return t=>x.clone().multiplyScalar(Math.cos(t)).addScaledVector(z,Math.sin(t))
 }
 function stalk(c,A,B,r,s=r,steps=hd?8:5){
  const delta=B.clone().sub(A)
  if(delta.lengthSq()<1e-12)return
  const circle=frame(delta.clone().normalize())
  grid(c,1,steps,(u,v)=>add(add(A,delta,u),circle(tau*v),r+(s-r)*u))
 }
 function arc(c,r,s,steps,point){
  let p=point(0)
  for(let j=1;j<=steps;j++){
   const q=point(j/steps)
   stalk(c,p,q,(r+(s-r)*(j-1)/steps)*1.04,r+(s-r)*j/steps)
   p=q
  }
 }
 function bead(c,p,w,h=w,d=w,res=hd?8:5){
  grid(c,Math.max(4,Math.floor(res*.66)),res,(u,v)=>{
   const t=pi*(u-.5),f=Math.cos(t)
   return V(p.x+w*f*Math.cos(tau*v),p.y+h*Math.sin(t),p.z+d*f*Math.sin(tau*v))
  })
 }
 function leaf(p,t,L,W,lift,bend,c,style='plain'){
  const dir=axis(t,0),side=axis(t+pi/2,0)
  const center=u=>add(add(p,dir,u*L),Y,u*lift+Math.sin(pi*u)*bend)
  const detailed=style==='split',lobed=style==='tooth'
  const rows=detailed?(hd?36:24):lobed?24:hd?10:6,cols=detailed?12:hd?6:4
  function point(u,v){
   const f=2*v-1
   let w=W*Math.pow(Math.sin(u*pi),style==='heart'||detailed?.55:.82)*(1.24-.52*u)
   if(lobed)w*=.41+.64*((Math.round(u*24)%4)/3)
   if(style==='serrated')w*=1-.12*(Math.round(u*rows)%2)
   const p=center(u)
   p.addScaledVector(side,w*f)
   p.y+=w*(.17*Math.abs(f)-.27*f*f+.057*Math.sin(10*u+f*2))
   if(detailed||style==='heart')p.addScaledVector(dir,-W*.72*Math.abs(f)*(1-u)**3*Math.sin(Math.min(1,u*4)*pi/2))
   if(lobed)p.addScaledVector(dir,-w*.32*Math.abs(f))
   return p
  }
  grid(c,rows,cols,point,detailed?(j,l)=>{
   const f=Math.abs(l-5.5),u=j/rows,phase=(j+Math.round(f*.61)+(l<6?1:0))%(rows/6)
   return u>.13&&u<.93&&((f>=2.5&&phase===0)||(hd&&f===1.5&&phase===3&&u<.7))
  }:null)
  if(hd&&W>.025||detailed){
   arc(rib,W*.026,.00045,7,center)
   if(W>.035)for(let j=1;j<=7;j++)for(const d of [-1,1]){
    const u=.09+j*.102
    stalk(rib,center(u),point(u+.093,.5+d*(detailed?.12:.38)),W*.008,.00035,4)
   }
  }
  return center(1)
 }
 // The corolla is built around a local axis so individual flowers can nod in different directions.
 function flower(p,normal){
  const circle=frame(normal)
  function petal(c,t,base,L,W,h,curl,style='round',small=false){
   const dir=circle(t),side=circle(t+pi/2)
   const rows=small?4:hd?11:6,cols=small?4:hd?8:4
   grid(c,rows,cols,(u,v)=>{
    const f=2*v-1
    const shape=style==='point'?.86:style==='rose'?.37:.57
    const w=W*(.015+Math.sin(pi*u)**shape)*(.65+.64*u)
    const edge=style==='cosmos'?Math.cos(6*pi*v)*L*.045*u**5:0
    const spread=.88+b*.024
    const len=base+L*u*spread+edge+(style==='rose'?.28*W*Math.sin(pi*u)-W*.21*f*f:0)
    const rise=h*u+curl*u*u+W*(.22*f*f+.035*Math.sin(4*pi*v)*u)
    const q=add(add(p,dir,len),side,w*f)
    if(style==='rose')q.addScaledVector(side,W*.45*(u-.3))
    return q.addScaledVector(normal,rise)
   })
  }
  function ring(count,c,base,L,W,h,curl,phase=0,style='round',small=false){
   for(let j=0;j<count;j++){
    const t=tau*j/count+phase
    petal(Array.isArray(c)?c[j%c.length]:c,t,base,L*(.96+.08*random()),W,h+L*(random()-.5)*.095,curl,style,small)
   }
  }
  function heart(radius,depth,col,count,pollen){
   grid(col,hd?8:5,hd?26:14,(u,v)=>add(add(p,normal,depth*Math.sqrt(1-u*u)),circle(tau*v),radius*u))
   const N=hd?count:Math.ceil(count*.35)
   for(let j=0;j<N;j++){
    const r=Math.sqrt((j+.35)/N)
    const q=add(add(p,circle(golden*j),radius*r),normal,depth*Math.sqrt(1-r*r))
    bead(pollen[j%pollen.length],q,radius*.89/Math.sqrt(N),radius*.89/Math.sqrt(N),radius*.89/Math.sqrt(N),5)
   }
  }
  return {ring,heart,circle}
 }
 const facing=1.05+.28*(random()-.5)
 if(k===78){
  // Fluted cactus columns and radial clusters of spines.
  const column=(p,H,r,angle)=>{
   const grooves=10+b%4
   const core=u=>polar(p,angle,r*.52*u*u,H*u)
   const radius=u=>r*(.9+.1*Math.sin(pi*u))*Math.sqrt(Math.max(0,1-Math.max(0,(u-1)*H/r+1)**2))
   grid(main,hd?36:18,grooves*(hd?6:4),(u,v)=>polar(core(u),tau*v,radius(u)*(.91+.09*Math.cos(tau*v*grooves))))
   for(let j=0;j<grooves;j++)for(let l=1;l<=(hd?12:7);l++){
    const u=(l+(j%2)*.37)/(hd?14:9),t=tau*j/grooves
    const q=polar(core(u),t,radius(u))
    bead('ebd5a7',q,r*.043,r*.06,r*.043,5)
    if(hd)for(const d of [-1,0,1])stalk('e4c496',q,polar(q,t+d*.56,r*.14,r*(.068+d*.092)),r*.014,.0001,4)
   }
   return core(1)
  }
  const tip=column(O,1,.124,2.61)
  for(const d of [-1,1]){
   const t=d<0?2.8:-.34,h=d<0?.31:.51
   const p=polar(O,t,.281,h+.084)
   // A single swept elbow keeps the ridges joined at the bend.
   grid(main,hd?19:10,hd?60:30,(u,v)=>{
    const f=pi*u/2,g=tau*v
    const q=polar(O,t,.281*Math.sin(f),h+.084*u**3)
    const slope=Math.atan2(.252*u*u,.281*pi*.5*Math.cos(f))
    const r=(.091-.017*u)*(.93+.07*Math.cos(10*g))
    return polar(polar(q,t+pi/2,r*Math.sin(g)),t,-r*Math.cos(g)*Math.sin(slope),r*Math.cos(g)*Math.cos(slope))
   })
   column(p,d<0?.39:.313,.079,t)
  }
  for(let j=0;j<3;j++){
   const p=polar(tip,j*2.1,.053,-.016),f=flower(p,axis(j*2.1,1.3))
   f.ring(11,['ff8362','dc355a'],0,.06,.021,.075,-.047)
   f.ring(8,'ffe17d',0,.036,.013,.05,-.009,.29)
  }
 }else if(k===88){
  for(let i=0;i<9;i++){
   const t=golden*i+.28*b,H=.86-.067*i+random()*.056,L=.438+random()*.153
   const path=u=>polar(O,t,(.12+.033*i)*u*u,H*u)
   arc(stem,.021,.009,9,path)
   leaf(path(1),t,L,L*.61,.15-.060*i,.139,palette[1+i%3],'split')
  }
 }else if(k===89){
  for(let i=0;i<11;i++){
   const t=i*golden+b*.14,L=.32+.092*i,H=1-.063*i
   const path=u=>polar(O,t,L*u**1.55,H*u+.32*Math.sin(pi*u))
   arc('65914a',.014,.002,hd?17:10,path)
   const pairs=hd?18:12
   for(let j=0;j<pairs;j++){
    const u=.14+.84*j/pairs,w=(.25+.033*random())*Math.sin(pi*u)**.71
    for(const d of [-1,1])leaf(path(u),t+d*1.19,w,w*.186,w*(.54-u*.75),.024,palette[1+(j+i)%3],hd?'serrated':'plain')
   }
  }
  for(let l=0;l<2;l++){
   const t=2+l*2.2,p=polar(O,t,.18,.72)
   stalk('65914a',O,p,.018,.01)
   arc(palette[2],.013,.005,23,u=>polar(p,t,.074*(1-u)*Math.sin(9*u),.074-.074*(1-u)*Math.cos(9*u)))
  }
 }else if(k===85){
  for(let i=0;i<5;i++){
   const t=golden*i+.17*b,p=polar(O,t,.37+random()*.42,.045+random()*.133),r=.35+.16*random()
   stalk(stem,O,p,.011,.008)
   grid(green[i%3],hd?9:5,hd?56:24,(u,v)=>polar(p,v*6.11,r*u,.093*u*u+.025*u*Math.sin(11*tau*v)))
   if(hd)for(let j=0;j<15;j++)arc(rib,.003,.0007,7,u=>polar(p,j*.41,r*u,.093*u*u+.025*u*Math.sin(11*j*.41)))
  }
  const p=V(.09+.01*b,.821,-.04)
  stalk('65914a',O,p,.018,.012)
  const f=flower(p,axis(facing,3.6))
  for(let j=0;j<4;j++)f.ring(12-j,[palette[2],palette[3],palette[4]],.017,.34-.059*j,.099-j*.009,.035+.054*j,.058,.39*j,'point')
  f.heart(.074,.074,'ffd343',72,['ffb221','fff0a5'])
 }else if(k===87){
  for(let i=0;i<17;i++){
   const t=i*golden+.21*b,h=.68+.32*random(),path=u=>polar(O,t,(.05+i*.022)*u**1.7,h*u)
   arc('65914a',.007,.0035,7,path)
   for(let j=1;j<=6;j++)for(const d of [-1,1])leaf(path(j*.082),t+d*1.26,.107,.014,.124,.031,'65914a')
   const tiers=hd?9:6
   for(let j=0;j<tiers;j++)for(let l=0;l<5;l++){
    const dir=t+l*tau/5+j*golden,p=path(.74+.26*j/tiers),w=.029-.013*j/tiers
    const q=polar(p,dir,w,.028)
    stalk(palette[0],p,q,w*.39,w*.53,5)
    bead(palette[1+(l+j)%3],q,w*.56,w*.78,w*.56,5)
    if(hd)bead(palette[4],polar(q,dir,.008,.01),.006,.007,.006,5)
   }
  }
 }else{
  const count=k===84?3:k===83||k===86?5:k===82?3:1
  for(let i=0;i<count;i++){
   const dir=golden*i+.28*b
   const h=(k===79?.86:k===80?.78:k===84?.747:.87)*(i?1-.076*i-.069*random():1)
   const reach=i?.218+random()*.23:.035+random()*.069
   const path=u=>polar(O,dir,reach*(.64*u+.36*u*u)+.034*Math.sin(u*pi),h*u)
   const R=k===79?.016:k===84?.024:k===83?.005:.009
   arc(stem,R,R*.58,hd?12:7,path)
   const p=path(1)
   const tilt=k===79?.33:k===80?4:k===81?1.28:k===82?1.53:1.15
   const normal=axis(i?facing+.93*Math.sin(dir):facing,tilt+.23*random())
   const {ring,heart,circle}=flower(p,normal)
   if(k===82){
    if(!i)for(let j=0;j<13;j++)leaf(O,j*golden,.419+.29*random(),.097,.17*random(),.093,green[j%3],'tooth')
    for(let j=0;j<4;j++)ring(32-j*4,[palette[1+j%3],palette[2]],.01,.159-j*.027,.013,.037+j*.019,-.024,.13*j,'point',true)
    heart(.042,.079,main,51,['ffdb26','ffe67b'])
   }else if(k===80){
    for(let j=0;j<5;j++)leaf(path(.015+.067*j),dir+golden*j,.327-.036*j,.074,.48+.075*random(),.114,green[1+j%2])
    ring(3,[palette[1],palette[2]],.004,.132,.156,.28,-.043,0,'rose')
    ring(3,[palette[2],palette[3]],.004,.086,.133,.299,-.036,pi/3,'rose')
    heart(.036,.086,'eaae11',12,['382519'])
   }else if(k===84){
    for(let j=0;j<8;j++)leaf(path(.138+j*.065),dir+j*golden,.334,.14,.035,.115,green[j%3],'serrated')
    const N=hd?94:47
    for(let j=0;j<N;j++){
     const t=j*golden,y=1-1.41*j/N,d=V(Math.cos(t)*Math.sqrt(1-y*y),y,Math.sin(t)*Math.sqrt(1-y*y))
     const q=add(p,d,.206+.014*random()),w=hd?.054:.075
     stalk(green[1],p,q,.004,.002,4)
     const floret=flower(q,d)
     floret.ring(4,[palette[1+j%4],palette[2+j%3]],0,w,w*.57,.018,.004,t,'round',true)
     bead('fff6c4',add(q,d,.009),.007,.007,.007,5)
    }
   }else if(k===81){
    for(let j=0;j<5;j++){
     const t=j*golden,base=path(.145+j*.124),tip=polar(base,t,.174,.082)
     stalk(stem,base,tip,.004,.0025)
     leaf(tip,t,.125,.05,.029,.018,green[1],'serrated')
     for(const d of [-1,1])for(let l=1;l<3;l++)leaf(base.clone().lerp(tip,l/3),t+d*1.04,.111,.042,.042,.026,green[1+l%2],'serrated')
     const thorn=path(.106+j*.129)
     stalk('795139',thorn,polar(thorn,t+.79,.024,-.018),.007,.0003)
    }
    ring(6,green[1],0,.112,.022,.03,-.057,0,'point')
    for(let j=0;j<6;j++){
     const r=1-j/6
     ring(8-j,palette[Math.max(0,3-Math.floor(j*.66))],.006,.154*r,.088*r+.018,.24-.012*j,-.157+.029*j,j*.49,'rose')
    }
   }else{
    for(let j=0;j<(k===79?8:5);j++){
     const t=j*golden+dir,base=path(.11+j*.087)
     if(k===83){
      const tip=leaf(base,t,.177,.009,.12,.025,green[1])
      for(let l=1;l<=4;l++)for(const d of [-1,1])leaf(base.clone().lerp(tip,.18*l),t+d,.074,.006,.06,.014,green[2])
     }else if(k===79){
      const tip=polar(base,t,.083,.045)
      stalk(stem,base,tip,.006,.004)
      leaf(tip,t,.224,.105,-.046,.084,green[j%3],'heart')
     }else leaf(base,t,.15,.034,.044,.068,green[j%3])
    }
    if(k===79){
     ring(14,green[1],.02,.171,.03,.03,-.074,0,'point')
     ring(27,[palette[2],palette[3]],.082,.143,.025,.029,-.061,.075,'point')
     ring(25,[palette[1],palette[2]],.079,.117,.024,.047,-.036,0,'point')
     heart(.111,.041,'552511',hd?341:161,['492311','6a3716','90521b','a96819'])
    }else if(k===83){
     ring(8,[palette[2],palette[3]],.014,.132,.045,.012,.022,0,'cosmos')
     heart(.026,.023,'efa50d',48,['ffcc30','ec8d00'])
    }else{
     ring(22,[main,palette[3]],.025,.123,.016,.019,-.026)
     ring(18,[main,palette[4]],.023,.105,.017,.036,-.026,.19)
     heart(.041,.031,'ffb316',74,['ffdc36','df8916'])
    }
   }
  }
 }
 for(const [c,{v,i}] of bins){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(i);g.computeVertexNormals()
  g.scale(height,height,height)
  const m=new T.MeshStandardMaterial({color:'#'+c,side:T.DoubleSide,roughness:.77})
  const mesh=new T.Mesh(g,m);mesh.name=m.name='#'+c;root.add(mesh)
 }
 return root
}

// Reusable street furnishings, metres, front at +Z. Part colours share mesh buckets.
function streetFixture(i,{box:B,egg:E,rod:R,curve:C,add,hd}){
 const S=[-1,1],pi=Math.PI,tau=pi*2
 const metal='687886',silver='afb9bc',dark='2b3742',black='172027',chalk='f1f0e6',stone='aca89f',glass='6295a5',wood='ac693b',red='da4030',orange='f17a25',gold='ffca3b',blue='2566ac',green='228474',light='ffdf9e',ink='36434e'
 const pole=(x,h,z=0,r=.044,c=metal,y=0,r2=r)=>R(c,[x,y,z],[x,y+h,z],r,r2)
 const slab=(w,d,h=.1,c=stone,x=0,y=0,z=0)=>B(c,x,y+h/2,z,w,h,d)
 const rim=(r,y,c=metal,t=.015,x=0,z=0)=>add(c,new T.TorusGeometry(r,t,hd?8:5,hd?48:20),x,y,z,pi/2)
 const ring=(n,r,fn)=>{for(let j=0;j<n;j++)fn(Math.sin(tau*j/n)*r,Math.cos(tau*j/n)*r,tau*j/n,j)}
 function post(x,h,z=0,c=metal,r=.047){
  pole(x,h,z,r,c);pole(x,.14,z,r*1.6,dark);pole(x,.026,z,r*1.92,silver,.115)
  if(hd){
   add(silver,piece(T,'column',r*3.08,.261,r*3.08),x,.133,z)
   for(const d of S)for(const f of S)pole(x+d*r,.043,z+f*r,.015,ink,.033)
  }
 }
 function panel(x,y,z,w,h,c=blue){
  B(dark,x,y,z,w+.056,h+.052,.079)
  if(hd&&w>.17&&h>.16)for(const s of S)for(const t of S)
   R(silver,[x+s*(w/2-.032),y+t*(h/2-.032),z+.052],[x+s*(w/2-.032),y+t*(h/2-.032),z+.067],.012)
  B(c,x,y,z+.041,w,h,.025)
 }
 const slats=(x,y,z,w,n=5,c=ink,step=.055)=>{for(let j=0;j<n;j++)B(c,x,y+j*step,z,w,.018,.021)}
 function cabinet(w,h,c=metal,d=.52){
  slab(w+.09,d+.07,.105,ink);slab(w,d,h-.1,c,0,.1);slab(w+.06,d+.05,.046,silver,0,h)
  for(const s of S){
   B(c,s*w*.241,h*.53,d/2+.019,w*.469,h-.19,.031)
   B(dark,s*.044,h*.51,d/2+.047,.023,.132,.039)
   slats(s*w*.24,.2,d/2+.044,w*.313,3)
   for(const u of [.25,.83])B(ink,s*w*.474,h*u,d/2+.027,.032,.09,.021)
  }
  B(ink,0,h*.54,d/2+.028,.014,h-.19,.018)
 }
 function canopy(w,h,d,c,legs=4){
  for(const s of S)for(const f of legs===2?[-1]:S)post(s*(w/2-.14),h,f*(d/2-.13),ink,.058)
  slab(w,d,.108,c,0,h);slab(w+.04,d+.055,.044,ink,0,h-.038)
 }
 function rails(w,h,c,n){
  for(let j=0;j<=n;j++)post(w*(j/n-.5),h,0,c,.055)
  for(const y of [.21,h-.057])R(c,[-w/2,y,0],[w/2,y,0],.042)
 }
 if(hd){
  const cap=(c,x,y,z,w,h,d,a=0)=>add(c,piece(T,'soft',w,h,d),x,y,z,0,a)
  if(i===7)for(let j=-4;j<=4;j++)cap(metal,0,.332,j*.241,.97,.043,.043)
  if(i===12)for(const x of S)for(const z of S)cap(stone,x*1.65,.15,z*1.65,.63,.34,.63)
  if(i===17)for(const d of S)ring(8,.36,(u,v,t)=>cap(silver,d*.41,.51+u,v,.026,.042,.042))
  if(i===23)for(const x of [-.48,0,.48])cap(ink,x,.788,0,.189,.064,.189)
  if(i===28||i===93)ring(4,i===28?.111:.165,(x,z)=>cap(silver,x,i===28?.062:.069,z,.019,.012,.019))
  if(i===39)for(let j=-2;j<=2;j++)cap('c9bfa9',j*.74,.18+.025*Math.cos(j),j%2*.232,.456,.048,.44,j*.4)
  if(i===61||i===62)for(const j of i===61?[0]:[-1,0,1]){
   cap(ink,j*.637,.609,.307,.31,.247,.049)
   for(let t=0;t<3;t++)cap(chalk,j*.637,.665-t*.058,.335,.163-t*.022,.026,.013)
  }
  if(i===66)add(ink,piece(T,'column',.47,.77,.47),0,.39,0)
  if(i===70)ring(8,.188,(x,z)=>cap(silver,x,.116,z,.041,.047,.041))
  if(i===74)for(let j=0;j<3;j++)for(let n=0;n<4-j;n++)cap('a18b6d',(n-(3-j)/2)*.489,.111+j*.18,.286,.29,.019,.076)
  if(i===81)ring(3,.692,(x,z,a)=>cap(metal,x,.059,z,.191,.136,.192,a))
  if(i===82)ring(18,.464,(x,z,a)=>add('cd8f58',piece(T,'tuft',.095,.204,.04),x,.438,z,.29,a))
  if(i===87||i===88)ring(32,i===87?1.458:2.01,(x,z,a,j)=>cap(j%2?'d7cabc':'c5b7a4',x,.239,z,i===87?.28:.384,.133,.213,a))
  if(i===96)for(let j=-2;j<=2;j++)cap(ink,j*.23,1.204+.239*Math.cos(j),0,.143,.072,.143)
 }
 if(i<10){
  if(i<4){
   const r=[.42,.37,.28,.19][i],c=[ink,metal,green,gold][i]
   pole(0,.072,0,r,black);pole(0,.021,0,r*.935,metal,.071)
   rim(r*.942,.094,c,r*.034);rim(r*.337,.099,c,r*.026)
   if(hd)ring(12,r*.88,(x,z,t)=>add(silver,piece(T,'panel',.026,.013,.026),x,.106,z,0,t))
   ring(hd?28:16,r*.683,(x,z,a,j)=>B(c,x,.096,z,r*.066,.014,r*(j%2?.47:.59),0,a))
   if(i===0)for(let j=1;j<=3;j++)rim(r*(.38+j*.128),.101,ink,.008)
   if(i===1)for(const x of [-.07,0,.07])B(chalk,x,.107,0,.022,.023,.131)
   if(i===2)E(blue,0,.106,0,.051,.017,.077)
   if(i===3)B(gold,0,.106,0,.073,.028,.073)
   for(const d of S)B(black,d*r*.8,.105,0,.029,.012,r*.3)
  }else if(i===9){
   slab(1.17,.93,.18,stone);slab(.98,.77,.83,ink,0,.16)
   for(let j=0;j<9;j++)slab(1.08,.87,.041,silver,0,.22+j*.087)
   slab(1.17,.96,.1,metal,0,.98)
  }else{
   const w=i===7?.76:i===6?.45:1,l=i===7?2.2:i===5?.55:1
   slab(w,l,.083,black)
   for(const s of S)slab(.083,l,i===7?.35:.13,stone,s*(w/2-.04))
   if(i===4){
    slab(.84,.956,.046,metal,0,.082)
    for(let j=-4;j<=4;j++)for(let f=-3;f<=3;f++)B(ink,f*.105,.132,j*.094,.06,.014,.06,0,.785)
   }else if(i===8){
    for(const s of S)slab(.88,.1,.13,stone,0,0,s*.45)
    for(const s of S)for(let j=-3;j<=3;j++)B(metal,s===1?j*.105:0,.12,s===1?0:j*.105,s===1?.029:.82,.03,s===1?.82:.029)
   }else if(i===7)slab(.6,l,.017,glass,0,.102)
   else for(let j=-5;j<=5;j++)B(metal,i===5?j*.071:0,.114,i===5?0:j*.088,i===5?.036:w-.082,.049,i===5?l:.045)
  }
 }else if(i<20){
  if(i===10){
   pole(0,8,0,.179,stone,0,.109)
   for(const y of [6.46,7.54]){
    B(ink,0,y,0,2.35,.136,.153)
    for(const d of S)R(metal,[0,y-.75,0],[d*.88,y,0],.031)
    for(const x of [-1,-.57,.57,1]){
     pole(x,.37,0,.052,ink,y)
     for(let j=0;j<4;j++)pole(x,.035,0,.101,glass,y+.085+j*.07)
    }
   }
   for(let j=0;j<5;j++)pole(0,.115,0,.185,j%2?gold:ink,.8+j*.115)
   B(metal,.22,5.57,0,1.12,.09,.65)
   for(const x of [-.18,.57]){pole(x,.704,.24,.251,silver,5.6);pole(x,.06,.24,.28,metal,6.3)}
  }else if(i===11){
   slab(1.46,.96,.16,ink);slab(1.19,.8,1.13,glass,0,.16)
   for(let j=-6;j<=6;j++)B(metal,j*.09,.68,0,.028,.96,1.06)
   slab(1.45,1.07,.09,ink,0,1.29)
   for(const x of [-.43,0,.43])for(let j=0;j<5;j++)pole(x,.07,0,j%2?.063:.096,wood,1.38+j*.07)
  }else if(i===12){
   for(const d of S)for(const f of S){
    const pt=t=>[d*(1.65-1.41*t),12*t,f*(1.65-1.41*t)]
    R(metal,pt(0),pt(1),.067)
    for(let j=0;j<8;j++){
     const a=pt(j/8),b=pt((j+1)/8)
     R(metal,a,[-b[0],b[1],b[2]],.035);R(metal,a,[b[0],b[1],-b[2]],.035)
    }
   }
   for(const y of [7,9,11])for(const s of S){
    R(metal,[0,y,0],[s*2.65,y,0],.065);R(metal,[0,y+.8,0],[s*2.65,y,0],.052)
    pole(s*2.48,.79,0,.104,glass,y-.79)
   }
  }else if(i===13||i===14){
   cabinet(i===13?1.39:.78,i===13?1.28:1.68,i===13?green:silver)
   if(i===13)B(gold,-.325,.91,.315,.18,.023,.18,pi/2,0,.785)
   else slats(0,1.26,.308,.63,4)
  }else if(i===15){
   post(0,6,0,silver,.11)
   ring(3,.43,(x,z,a)=>{R(metal,[0,5,0],[x,5,z],.074);B(chalk,x,5.34,z,.34,1.67,.16,0,a)})
   E(red,0,6.24,0,.08,.13,.08)
  }else if(i===16){
   canopy(1.03,2.19,1.01,red)
   B(glass,0,1.1,-.4,.81,2.12,.036)
   for(const d of S)B(glass,d*.389,1.12,0,.034,2.08,.81)
   B(green,0,1.29,-.204,.412,.62,.32);B(ink,-.13,1.29,0,.081,.393,.09)
   C(black,.015,[-.13,1.14,0],[-.12,.76,.082],[.06,.74,.08],[.091,1.05,0])
  }else if(i===17){
   R(black,[-.36,.51,0],[.36,.51,0],.38)
   for(const d of S){
    R(wood,[d*.35,.51,0],[d*.407,.51,0],.51)
    R(ink,[d*.409,.51,0],[d*.424,.51,0],.093)
   }
   for(let j=-5;j<=5;j++)add(ink,new T.TorusGeometry(.38,.024,6,32),j*.061,.51,0,0,pi/2)
  }else if(i===18){slab(.16,.16,.67,stone);slab(.172,.172,.19,gold,0,.67);B(ink,0,.761,.091,.096,.031,.01)}
  else{
   post(0,1.39)
   for(let j=-2;j<=2;j++)for(let f=-3;f<=3;f++)B(blue,j*.344,1.44+f*.112,f*.225,.337,.029,.243,-.462)
   for(const d of S)R(silver,[0,.62,0],[d*.68,1.412,0],.039)
  }
 }else if(i<30){
  if(i===20){
   for(const x of [-1.44,0,1.44]){post(x,.81,0,metal,.076);B(gold,x,.711,.213,.101,.107,.023)}
   for(let j=0;j<8;j++)B(silver,0,.48+j*.042,.135+.037*Math.cos(j*pi/2),3.36,.065,.048,Math.sin(j*pi/2)*.7)
   for(const x of [-1.44,0,1.44])for(const y of [.516,.685])E(ink,x,y,.202,.021,.021,.015)
  }else if(i===21||i===29){
   const l=i===21?2.9:1.49
   slab(l,.63,.21,stone);slab(l,.292,.68,i===21?stone:orange,0,.188)
   for(const d of S)B(i===21?stone:chalk,0,.33,d*.201,l,.359,.152,-d*.41)
   for(let j=-2;j<=2;j++)B(i===21?gold:chalk,j*l/5,.701,.151,.154,.207,.016,0,0,-.36)
  }else if(i===22){
   for(const x of [-2,0,2])post(x,3.12,0,ink,.092)
   for(const x of [-1,1])for(let j=0;j<7;j++)B(j>3?glass:metal,x,.224+j*.44,0,1.94,.423,.109)
  }else if(i===23){
   for(const x of [-.48,0,.48]){pole(x,.79,0,.234,gold);for(const y of [.19,.52])pole(x,.103,0,.237,ink,y)}
  }else if(i===24){
   for(let j=-4;j<=4;j++)for(let f=-5;f<=5;f++)slab(.387,.134,.04+.096*Math.cos(f*.28),j%2?gold:dark,j*.391,0,f*.135)
  }else if(i===26){
   post(0,2.16,0,orange)
   R(orange,[0,2.16,0],[0,2.16,.13],.46);E(silver,0,2.16,.14,.421,.421,.078);B(orange,0,2.595,.161,.612,.058,.246)
  }else if(i===27){
   slab(.43,.43,.058,ink)
   pole(0,.69,0,.177,orange,.05,.032)
   for(const y of [.28,.47])pole(0,.088,0,.193-y*.21,chalk,y,.175-y*.21)
  }else if(i===25){
   slab(.121,.091,.97,chalk);B(dark,0,.812,.052,.124,.236,.018);E(gold,0,.813,.07,.044,.062,.018)
  }else{
   pole(0,.058,0,.152,ink);pole(0,.81,0,.063,orange);for(const y of [.45,.58,.71])pole(0,.067,0,.065,chalk,y)
  }
 }else if(i<40){
  if(i===30){
   post(0,.86,0,ink,.103);pole(0,.084,0,.106,gold,.67);E(silver,0,.86,0,.105,.039,.105)
  }else if(i===31||i===36){
   rails(3,1.12,i===31?green:blue,2)
   if(i===31)for(let j=-8;j<=8;j++)B(metal,j*.161,.62,0,.025,.82,.025)
   else for(const d of S)for(const f of S)R(silver,[d*.06,.62+f*.4,0],[d*1.44,.62-f*.4,0],.032)
  }else if(i===32){
   post(0,2.94,0,dark,.084);pole(0,.739,0,2.02,green,2.33,.071)
   ring(12,2,(x,z)=>R(chalk,[0,3.079,0],[x,2.331,z],.022))
  }else if(i===33||i===34){
   post(0,i===33?2.51:1.31,0,ink,.082)
   if(i===33){
    R(metal,[0,2.38,.05],[0,2.38,.38],.077,.224);R(ink,[0,2.38,.38],[0,2.38,.391],.198)
    E(silver,0,2.38,.396,.059,.059,.072)
   }else{
    B(gold,0,1.043,.107,.235,.342,.153);E(blue,0,1.045,.187,.083,.083,.025)
   }
  }else if(i===35){
   slab(2.51,.164,.068,ink)
   for(let j=-9;j<=9;j++)B('47deb1',j*.128,.073,0,.111,.019,.107)
  }else if(i===37){
   B(stone,0,.298,0,1.8,.143,3.08,-.15)
   for(const d of S){
    for(let j=-1;j<=1;j++)pole(d*.842,1.154+j*.213,j*1.428,.035,metal)
    R(silver,[d*.842,.941,-1.428],[d*.842,1.367,1.428],.039)
   }
  }else if(i===38){
   for(const d of S){
    for(const f of S)post(d*4,3.24,f*.66,stone,.195)
    B(blue,0,3.12,d*.9,9,.38,.104)
    R(metal,[-4.5,4.25,d*.9],[4.5,4.25,d*.9],.052)
    for(let j=-14;j<=14;j++)pole(j*.32,1,d*.9,.031,metal,3.28)
    for(let j=0;j<16;j++)slab(.344,1.81,.204,stone,d*(4.663+j*.34),3.095-j*.205)
    R(metal,[d*4.5,4.25,0],[d*9.76,1,0],.046)
   }
   slab(9,1.82,.307,stone,0,2.99)
  }else for(let j=-2;j<=2;j++)pole(j*.74,.18+.025*Math.cos(j),j%2*.232,.304,stone)
 }else if(i<50){
  if(i===49){
   E(stone,0,.015,0,.71,.163,1.63)
   post(0,1.1);R(blue,[0,1.22,0],[0,1.22,.062],.351)
   B(chalk,0,1.212,.068,.085,.43,.022,0,0,.785)
   for(const d of S)B(chalk,.077+d*.064,1.085+d*.063,.078,d>0?.21:.044,d>0?.044:.21,.022)
  }else if(i===48){
   for(const d of S)post(d*2,3.5)
   panel(0,3.49,0,4.6,1.25,black)
   for(let j=-8;j<=8;j++)for(let f=-2;f<=2;f++)if((j+f+15)%4)B(j<0?gold:green,j*.24,3.5+f*.19,.069,.163,.102,.024)
  }else{
   post(0,2.16)
   if(i===40||i===41){
    for(const [z,r,c] of [[.05,.448,chalk],[.074,.419,red]])add(c,new T.CylinderGeometry(r,r,.032,i===40?8:36),0,2.16,z,pi/2)
    if(i===41)B(chalk,0,2.16,.095,.639,.137,.019)
    else{
     const glyphs=['111100111001111','111010010010010','111101101101111','111101111100100']
     glyphs.forEach((bits,j)=>[...bits].forEach((bit,f)=>{if(+bit)B(chalk,(j-1.5)*.152+(f%3-1)*.037,2.16+(2-Math.floor(f/3))*.042,.101,.038,.043,.015)}))
    }
   }else if(i===42){
    panel(0,2.18,.053,1.02,.41);B(chalk,-.05,2.18,.118,.692,.079,.018)
    for(const d of S)B(chalk,.261,2.18+d*.071,.119,.247,.075,.018,0,0,-d*.68)
   }else if(i===43){
    panel(0,2.17,.051,.735,.753)
    B(chalk,-.123,2.17,.12,.093,.52,.02)
    for(const d of S)B(chalk,0,2.29+d*.099,.12,.251,.071,.02)
    B(chalk,.119,2.29,.12,.084,.22,.02)
   }else if(i===44||i===45){
    for(const [z,r,c] of [[.046,.587,i===44?blue:red],[.07,.477,i===44?chalk:gold]])add(c,new T.CylinderGeometry(r,r,.03,3),0,2.11,z,-pi/2)
    E(ink,0,2.29,.1,.057,.057,.018);B(ink,0,2.16,.1,.08,.176,.022,0,0,-.32)
    for(const d of S)R(ink,[0,2.1,.103],[d*.117,1.992,.103],.024)
    if(i===45)R(ink,[-.081,2.21,.11],[.244,1.96,.11],.014)
    else for(let j=-2;j<=2;j++)B(ink,j*.116,1.942,.101,.078,.029,.023)
   }else if(i===46){
    for(let j=0;j<3;j++){
     const d=j===1?-1:1
     B(wood,d*.557,2.23-j*.264,0,1.16,.219,.072)
     B(wood,d*1.132,2.23-j*.264,0,.152,.152,.072,0,0,.785)
     B(chalk,d*.606,2.23-j*.264,.041,.76,.026,.015)
    }
   }else{
    panel(.717,2.16,0,1.56,.381,blue)
    slats(.72,2.104,.065,1.12,2,chalk,.114)
   }
  }
 }else if(i<60){
  if(i===50||i===58||i===56){
   const w=i===56?4.56:3.31
   canopy(w,2.49,1.65,i===50?gold:i===56?green:blue)
   B(glass,0,1.33,-.714,w-.29,2.19,.049)
   if(i===56){
    for(let j=-3;j<=3;j++)C(silver,.034,[j*.563-.17,0,.529],[j*.563-.17,.546,0],[j*.563+.17,.546,0],[j*.563+.17,0,.529])
   }else{
    slab(2.16,.441,.092,wood,0,.481,-.22)
    for(const d of S)post(d*.87,.48,-.22)
    if(i===50)for(let j=-6;j<=6;j++)B(black,j*.217,2.548,.842,.12,.108,.029)
    else panel(.96,1.57,-.641,.872,1.21,chalk)
   }
  }else if(i===51){
   post(0,2.66,0,green,.069);R(green,[0,2.61,0],[0,2.61,.131],.352)
   panel(0,1.61,.06,.54,1.067,chalk);slats(0,1.28,.129,.411,9,blue,.08)
  }else if(i===52||i===59){
   post(0,2.29)
   if(i===52){
    panel(0,2.18,.06,1.21,.777,black)
    for(let j=0;j<3;j++){B(gold,-.142,2.421-j*.239,.129,.699,.071,.017);B(green,.386,2.421-j*.239,.129,.202,.071,.017)}
   }else{panel(0,2.21,0,.783,.35,ink);for(const d of S)E(d>0?red:green,d*.191,2.21,.072,.124,.124,.047)}
  }else if(i===54){
   slab(1.54,.194,.129,ink)
   for(const d of S)B(gold,d*.475,.092,0,.235,.085,.203)
  }else if(i===57){
   rails(2.6,.793,ink,2)
   for(let j=-3;j<=3;j++){B(green,j*.337,.702,.101,.192,.112,.146);B(ink,j*.337,.051,.291,.13,.097,.633)}
  }else{
   const ev=i===55
   cabinet(.682,1.64,ev?chalk:blue)
   panel(0,1.178,.311,.526,.412,ink)
   B(glass,0,1.192,.374,.413,.274,.012)
   if(ev){
    for(const d of S)C(black,.028,[d*.33,1.41,0],[d*.58,.522,0],[d*.448,.269,.172],[d*.263,.888,.376])
    B(green,0,1.566,.278,.687,.086,.039)
   }else{B(black,0,.793,.33,.367,.074,.07);slats(0,.571,.324,.242,3,chalk)}
  }
 }else if(i<70){
  if(i===60){
   post(0,.77,0,ink,.091);slab(.594,.469,.761,red,0,.68)
   E(red,0,1.419,0,.301,.138,.239);B(black,0,1.311,.241,.419,.065,.014);B(chalk,0,1.08,.241,.246,.139,.012)
  }else if(i===61||i===62){
   for(const j of i===61?[0]:[-1,0,1]){
    const x=j*.637
    pole(x,.886,0,.29,i===61?metal:[blue,green,gold][j+1],0,.302)
    pole(x,.086,0,.32,ink,.882);pole(x,.009,0,.239,black,.968)
    for(const d of S)pole(x+d*.282,.236,0,.023,silver,.915)
    E(ink,x,1.159,0,.353,.078,.347)
    if(i===61)ring(18,.299,(u,v,a)=>B(wood,u,.463,v,.069,.732,.023,0,a))
   }
  }else if(i===63){
   cabinet(1.22,1.59,green,.85);B(ink,0,1.218,.463,.963,.397,.136);B(green,0,1.332,.562,.94,.256,.179,-.33)
  }else if(i===64){
   slab(2.37,.573,2.03,ink)
   for(let j=-2;j<=2;j++)for(let f=0;f<5;f++){
    B(j===0&&f===3?black:f===4?blue:chalk,j*.466,.215+f*.4,.307,.449,.387,.064)
    B(metal,j*.466+.161,.215+f*.4,.345,.051,.024,.016)
   }
  }else if(i===65){
   canopy(3.61,2.62,2.43,green)
   slab(3.31,2.17,2.61,stone)
   for(const d of S){
    B(ink,d*.812,1.07,1.095,.997,2.14,.077)
    B(d<0?blue:red,d*.812,1.059,1.147,.894,2.062,.041)
    E(chalk,d*.812,1.71,1.18,.065,.065,.029);B(chalk,d*.812,1.494,1.18,.124,.25,.022)
    B(silver,d*.812+.314,1,1.186,.128,.038,.051)
   }
  }else if(i===66){
   pole(0,.877,0,.152,silver);E(metal,0,.876,0,.391,.129,.391);rim(.352,.929,silver,.034)
   C(silver,.028,[0,.933,-.284],[0,1.191,-.277],[0,1.183,0],[0,1.123,0])
  }else if(i===67){
   post(0,2.543,0,green,.087)
   R(ink,[0,2.71,-.108],[0,2.71,.118],.603);R(chalk,[0,2.71,.119],[0,2.71,.123],.535)
   ring(12,.469,(x,y,a)=>B(ink,x,2.71+y,.131,.031,.075,.018,0,0,-a))
   R(ink,[0,2.71,.143],[-.23,2.898,.143],.02);R(ink,[0,2.71,.143],[.323,2.981,.143],.015)
  }else{
   for(const d of S)post(d*1.09,2.181,0,i===68?wood:ink)
   panel(0,1.464,0,2.138,1.337,i===68?green:chalk)
   if(i===68){
    slab(2.57,.339,.093,wood,0,2.18)
    for(let j=-1;j<=1;j++){B(chalk,j*.638,1.458,.066,.574,.942,.019);slats(j*.638,1.248,.084,.45,6,ink,.092)}
   }else{
    E('8bac67',-.34,1.59,.079,.588,.388,.013)
    C(glass,.047,[-1,1.048,.096],[-.232,1.19,.096],[.43,1.804,.096],[1,1.692,.096])
    for(let j=0;j<4;j++)E(red,-.849+j*.43,1.49+.214*Math.cos(j),.119,.054,.054,.022)
   }
  }
 }else if(i<80){
  if(i===70){
   pole(0,.888,0,.154,red);pole(0,.107,0,.224,ink);pole(0,.072,0,.204,red,.813)
   E(red,0,.888,0,.183,.141,.181);pole(0,.102,0,.063,metal,1)
   for(const d of S){
    R(red,[0,.566,0],[d*.314,.566,0],.105);R(silver,[d*.268,.566,0],[d*.311,.566,0],.133)
    C(ink,.011,[d*.281,.461,0],[d*.219,.302,.079],[d*.14,.464,.084])
   }
  }else if(i===71){
   cabinet(.567,.915,red,.416);panel(0,.546,.269,.431,.561,glass)
   B(chalk,0,.55,.335,.069,.29,.03);B(chalk,0,.55,.336,.29,.069,.03)
  }else if(i===72){
   post(0,1.832,0,gold,.076);B(gold,0,1.32,0,.305,.586,.27)
   E(red,0,1.232,.153,.078,.078,.049);slats(0,1.402,.152,.186,3,ink,.044);E(red,0,1.895,0,.112,.169,.112)
  }else if(i===73){
   slab(1.16,.69,.783,orange);B(gold,0,.827,0,1.238,.11,.79,.08)
   B(ink,0,.687,.36,.245,.057,.072)
  }else if(i===74){
   for(let j=0;j<3;j++)for(let f=0;f<4-j;f++)E((j+f)%2?'c6a478':'d5bb8a',(f-(3-j)/2)*.489,.105+j*.18,0,.314,.134,.32,0,j*.096)
  }else if(i===75||i===78){
   const h=i===75?1.16:2.47
   for(const d of S){post(d*.921,h);slab(.259,.706,.081,ink,d*.921)}
   if(i===78){
    slab(1.83,.076,h,metal)
    for(let j=-7;j<=7;j++)B(silver,j*.114,1.22,.057,.041,2.44,.042)
   }
   for(const y of i===75?[.54,.947]:[1.28]){
    B(chalk,0,y,.084,2.128,.263,.074)
    for(let j=-4;j<=4;j++)B(i===75?orange:gold,j*.225,y,.126,.104,.284,.012,0,0,-.45)
   }
  }else if(i===76){
   cabinet(1.121,.829,gold,.768);post(0,3.41);B(ink,0,3.21,0,1.434,.077,.082)
   for(const x of [-.555,-.188,.188,.555])panel(x,3.438,0,.269,.287,light)
  }else if(i===77){
   for(const d of S)for(const f of S)post(d*1.02,3.34,f*.583,silver)
   for(const d of S)for(const f of S)R(metal,[-f,.13,d*.58],[f,2.31,d*.58],.024)
   for(const h of [1.18,2.32,3.29])slab(2.15,1.238,.065,h===3.29?metal:wood,0,h)
  }else{
   cabinet(1.39,1.351,blue,.715)
   for(const d of S){pole(d*.78,1.719,0,.024,wood);B(ink,d*.78,.097,0,.143,.19,.293)}
  }
 }else if(i<90){
  if(i===80){
   ring(32,.585,(x,z,a)=>B(ink,x,.048,z,.054,.081,.63,0,a))
   for(const r of [.271,.456,.71,.89])rim(r,.079,metal,.022)
  }else if(i===81){
   ring(3,.692,(x,z)=>R(wood,[x,0,z],[x*.128,1.56,z*.128],.057));rim(.138,1.51,ink,.047)
  }else if(i===82||i===83){
   if(i===82){pole(0,.643,0,.341,wood,0,.532);rim(.521,.621,'ca8855',.046);pole(0,.012,0,.483,'644732',.64)}
   else{
    for(let j=0;j<5;j++)slab(1.623,.753,.104,wood,0,.122*j)
    for(const d of S)for(const f of S)B(ink,d*.728,.31,f*.369,.082,.635,.071)
   }
   ring(24,i===82?.32:.645,(x,z,a,j)=>{
    z*=i===82?1:.399
    E(j%2?'528447':'718e34',x,.692,z,.153,.221,.119,0,a,.58)
    E([red,gold,chalk][j%3],x,.834+.07*Math.sin(j),z,.068,.064,.068)
   })
  }else if(i===84){
   for(let j=0;j<5;j++)for(let l=0;l<6;l++)B([stone,'8c8882','bbb5a6'][(l+j*2)%3],(l-2.5)*.413+j%2*.148,.109+j*.209,0,.406,.205,.47)
   slab(2.769,.553,.124,metal,.074,1.05)
  }else if(i===85){
   for(const d of S){
    for(const f of S)post(d*1.56,2.38,f*1.064,wood,.095)
    B(wood,0,2.36,d*1.064,3.731,.19,.145)
   }
   for(let j=-6;j<=6;j++)B(wood,j*.284,2.53,0,.113,.204,2.792)
  }else if(i===86){
   for(let j=-2;j<=2;j++)slab(1.92,.159,.059,wood,0,.791,j*.166)
   for(const d of S){
    slab(1.92,.291,.079,wood,0,.443,d*.72)
    B(ink,d*.651,.412,0,.097,.091,1.66)
    for(const f of S)R(ink,[d*.651,0,f*.661],[d*.651,.805,-f*.104],.054)
   }
  }else if(i===87||i===88){
   const r=i===87?1.519:2.068
   pole(0,.174,0,r,stone);pole(0,.022,0,r-.125,'4c9fb9',.175)
   rim(r-.057,.194,stone,.091)
   if(i===87){
    pole(0,1.093,0,.263,stone,.192,.13);E(stone,0,1.26,0,.613,.194,.613)
    ring(12,1.128,(x,z)=>C('8ed8e3',.022,[0,1.424,0],[x*.501,1.553,z*.501],[x,.183,z]))
   }else ring(18,1.432,(x,z,a,j)=>E(j%2?green:'608548',x,.206,z,.213,.023,.137,0,a))
  }else{
   for(let j=-8;j<=8;j++)slab(1.785,.166,.086,wood,0,.13,j*.177)
   for(const d of S)slab(.121,3,.151,ink,d*.663)
  }
 }else{
  const h=[3.4,6,1.02,.07,.24,4.7,.85,2.7,3.24,.17][i-90]
  if(i===93){pole(0,.064,0,.184,metal);pole(0,.017,0,.139,light,.064);rim(.142,.081,ink,.012)}
  else if(i===94){slab(.632,.477,.058,metal);B(ink,0,.339,0,.587,.416,.152,-.51);B(light,0,.389,.085,.523,.343,.034,-.51)}
  else if(i===99){
   slab(1.326,.444,.079,metal)
   for(const z of [-.103,.103])R(light,[-.593,.118,z],[.593,.118,z],.067)
  }else if(i===96){
   for(let j=-2;j<=2;j++){pole(j*.23,h+.239*Math.cos(j),0,.076,ink);pole(j*.23,.35,0,.071,light,h+.239*Math.cos(j))}
  }else{
   post(0,h,0,i===98?wood:ink,i===91?.112:.071)
   if(i===90||i===91||i===95){
    for(const d of i===91?S:[1]){
     C(ink,.053,[0,h-.737,0],[d*.287,h-.201,0],[d*1.26,h,0])
     E(ink,d*1.269,h,0,.436,.091,.21);E(light,d*1.269,h-.064,0,.381,.066,.178)
    }
    if(i===95)B(blue,0,h+.178,0,1.164,.065,.828,-.426)
   }else if(i===97){
    for(const x of [-.521,0,.521]){
     C(ink,.026,[0,h-.35,0],[x,h+.177,0],[x,h,0]);E(light,x,h-.182,0,.172,.204,.172)
    }
   }else{
    pole(0,.431,0,.192,light,h,.236)
    ring(6,.212,(x,z)=>pole(x,.465,z,.017,ink,h))
    pole(0,.236,0,i===98?.426:.301,ink,h+.429,.051)
    if(i===98)E(gold,0,h+.693,0,.054,.085,.054)
   }
  }
 }
}
// Packed 1-bit Korean shop signs, rasterized with Noto Sans CJK KR Bold.
const industryBits=["AAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAHAAAAAAAAAAAHAB//AADgAAAHAB//AB//AAAHAB//AAHwAAAHAB//AB//AH/3AAADAAH4AD/nAAADAAADAH/3AAADAAe8AD/nAAADAAADAAcHAAADAD8fgADnAAAHAAAHAAcH4AAHADwHgADnAAHHAAHHAAeH4AAHAADgAAHHAAHHAAHHAA+HAH//wADgAAHH4AHBAAHBAB3HAH//wH//wAHH4AHAAAHAADz3AAAAAH//wAOHAH//wH//wHj3AAAAAAAAAAeHAH//wH//wHAnAB//AAAAAA8HAAAAAAAAACAHAB//AB//AB4HAAP4AAP4AAP4ABwDAB//AHwHAA/+AA/+AA/+ABwDAAADAHgHAB4PAB4PAA4PABwDAAADACAHABwDABwDABwDAB//AAADAAAHABwDABwDABwDAB//AAADAAAHAB4PAB4PAA4PAAAAAAADAAAHAA/+AA/+AA/+AAAAAAAAAAAHAAP4AAP4AAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAHAAAAAAAAAAAAAAAHAAAHAB//AAcHABwDAD//gB//AAAHAH/3AB//AAcHABwDAD//gB//AH/3AH/3ABwAAAcHAB//AAcMAAADAH/3AAcHABwAAH/3AB//AAcMAAADAAcHAAcHABwAAH/3ABwDAAcMAAAHAAcH4AcHAB//AAcHABwDAAcMAAHHAAeH4AcH4B//AAcHAB//AB//gAHHAA+HAAeH4ADgAAcHAB//AB//gAHBAB3HAA+HAADgAAcH4AAAAAAAAAHAADz3AA3HAH//wA+H4AAAAH//wH//wHj3AB3nAH//wA+HAH//wH//wH//wHAnADj3AAAAAB3HAH//wADgAAAAACAHAPh3AAP4AB3nAADgAADgAAP4AAP4AHA3AA/+AHj3AADgAB//AA/+AA/+ACAHAB4PAHB3AADgAB//AB4PAA4PAAAHABwHACAnAADgABwDABwDABwDAAAHABwHAAAHAADgABwDABwDABwDAAAHAB4PAAAHAADgAB//AB4PAA4PAAAHAA/+AAAHAADgAB//AA/+AA/+AAAAAAP4AAAHAAAAAAAAAAP4AAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAAAAAAAAAADgAAHAAAAAAAAAAAAAAAHAAADgAAHABwDAD//gB//AAAHAH/zgH/3ABwDAD//gB//AH/3AH/zgH/3AB//AAcMAAADAH/3AAcDgAcHAB//AAcMAAADAAcHAAcDgAcHABwDAAcMAAAHAAcH4AefgAcHABwDAAcMAAHHAAeH4AefgAcH4B//AB//gAHHAA+HAA/DgAeH4B//AB//gAHBAB3HAB3jgA+HAAAAAAAAAAHAADz3AHzzgA3HAAAAAH//wH//wHj3AHhzgB3nAH//wH//wH//wHAnACADgDj3AH//wADgAAAAACAHAAADgPh3AADgAADgAAP4AAP4AA4DgHA3AADgAB//AA/+AA/+AA4AACAHAADgAB//AB4PAA4PAA4AAAAHAADgABwDABwDABwDAA4AAAAHAADgABwDABwDABwDAA//wAAHAADgAB//AB4PAA4PAA//wAAHAADgAB//AA/+AA/+AAAAAAAAAAAAAAAAAAP4AAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAAAAAAAAAADgAADgAADgAABwAAAAAAHAAADgD/jgAADgAAdwB//AAAHAH/zgD/jgAADgAAdwB//AH/3AH/zgDhjgD/jgD+dwAADAH/3AAcDgDhjgD/jgD+dwAADAAcHAAcDgDhjgADjgAOdwAAHAAcH4AefgDhjgADjgAP9wAHHAAeH4A+fgD/jgADjgAP9wAHHAA+HAA/DgD/jgADDgAMdwAHBAB3HABzzgAADgAHDgAcdwAHAADz3AHjzgAAAAAHDgAcdwH//wHj3AHAzgA//gAODgA79wH//wHAnAAADgA//gAcDgB79wAAAACAHAAH8AAADgA8DgDwdwAP4AAP4AAf/AA//gD4DgHgdwA/+AA/+AA8HgA//gHgDgHAdwB4PAA4PAA4DgA4AADADgAAdwBwDABwDAA4DgA4AAAADgAAdwBwDABwDAA8HgA//gAADgAAdwB4PAA4PAAf/AA//gAADgAAdwA/+AA/+AAH8AAAAAAADgAABwAP4AAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAADgAAAAAAAAAAHAAcDgD//gB//AAAHAAcDgD//gB//AH/3AAcDgAcMAAADAH/3AAcDgAcMAAADAAcHAAeDgAcMAAAHAAcH4AeDgAcMAAHHAAeH4A/DgB//gAHHAA+HAB/jgB//gAHBAB3HADz7gAAAAAHAADz3AHhzgH//wH//wHj3ADAzgH//wH//wHAnAAADgADgAAAAACAHAAAAAADgAAP4AAP4AA//gB//AA/+AA/+AA//gB//AB4PAA4PAAADgBwDABwDABwDAAADgBwDABwDABwDAAADgB//AB4PAA4PAAADgB//AA/+AA/+AAADgAAAAAP4AAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAAAAAAAAAAHAAAZwAAAAAAHAAAAAAAHAAAZwB//AAAHAD//gH/3AH/ZwB//AH/3AD//gH/3AH/ZwAADAH/3AAcMAAcHAA4ZwAADAAcHAAcMAAcH4A4ZwAAHAAcH4AcMAAeH4A4ZwAHHAAeH4AcMAA+HAA4fwAHHAA+HAAcMAB3HAA8fwAHBAB3HAAcMADz3AA8ZwAHAADz3AD//gHj3AB+ZwH//wHj3AD//gHAnABuZwH//wHAnAADgACAHADn5wAAAACAHAADgAAP4APHZwAP4AAP4AADgAA/+AHBZwA/+AA/+AADgAA4PACAZwB4PAA4PAH//wBwDAAAZwBwDABwDAH//wBwDAAAZwBwDABwDAAAAAA4PAAAZwB4PAA4PAAAAAA/+AAABwA/+AA/+AAAAAAP4AAAAAAP4AAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAADgAAAAAAHAD//gAAHAADgAAADgB//AAAHAD//gD/nAADgAD/jgB//AH/3AAcMAD/nAADgAD/jgAADAH/3AAcMAADnAADwADgDgAADAAcHAAcMAADnAAHwADgDgAAHAAcH4B//gADnAAO4AD/jgAHHAAeH4B//gADnAAe8AD/jgAHHAA+HAAAAAD/n4B8fADgDgAHBAB3HAH//wD/n4H4PwDgbgAHAADz3AH//wDAHADgDgD/7gH//wHj3AAAAADAHACAAAD/7gH//wHAnAB//ADAHAAAAAAADgAAAACAHAB//ADB3AAAAAAAAAAP4AAP4AAADAD/3AAAAAA//gA/+AA/+AB//AD/nAH//wA//gB4PAA4PAB//AAAHAH//wAADgBwDABwDABwAAAAHAAAAAAADgBwDABwDABwAAAAHAAAAAAADgB4PAA4PAB//gAAHAAAAAAADgA/+AA/+AB//gAAHAAAAAAADgAP4AAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAAHAAAAAAAAAAAHAAAHAB//AB//AAAHAAAHAB//AB//AH/3AD/nAAADAAADAH/3AD/nAAADAAADAAcHAADnAAADAAAHAAcH4ADnAAAHAAHHAAeH4AHHAAAHAAHHAA+HAAHH4AAHAAHBAB3HAAHH4H//wAHAADz3AAOHAH//wH//wHj3AAeHAADgAH//wHAnAA8HAADgAAAAACAHAB4HAADgAAP4AAP4AHwHAADgAA/+AA/+AHgHAADgAB4PAA4PACAHAADgABwDABwDAAAHAADgABwDABwDAAAHAADgAB4PAA4PAAAHAADgAA/+AA/+AAAHAAAAAAP4AAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAADgAABwAAAAAAHAAADgAAdwB//AAAHAB/DgA4dwB//AH/3AD/jgA4dwAADAH/3ADjjgA4dwAADAAcHAHBzgA4dwAAHAAcH4HBzgA8dwAHHAAeH4HBzgB8dwAHHAA+HAHBjgDvdwAHBAB3HAD3jgHnfwAHAADz3AB/DgHDfwH//wHj3AA+DgA4dwH//wHAnAAADgA4dwAAAACAHAAADgA4dwAP4AAP4AA4DgH/dwA/+AA/+AA4AAH/dwB4PAA4PAA4AAAAdwBwDABwDAA4AAAAdwBwDABwDAA//wAAdwB4PAA4PAA//wAAdwA/+AA/+AAAAAAABwAP4AAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAAAAAADgAAAAAAHAAAAAD/jgB//AAAHAD//gD/jgB//AH/3AD//gADjgAADAH/3AADgAD/jgAADAAcHAADgAD/jgAAHAAcH4AHwADgDgAHHAAeH4AH4ADgLgAHHAA+HAAO8AD/7gAHBAB3HAA8fAD/7gAHAADz3AD4PwAADgH//wHj3ADjjgA4DgH//wHAnAADgAA4DgAAAACAHAADgAA//gAP4AAP4AADgAA//gA/+AA/+AADgAA4DgB4PAA4PAH//wA4DgBwDABwDAH//wA//gBwDABwDAAAAAA//gB4PAA4PAAAAAAAAAA/+AA/+AAAAAAAAAAP4AAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAB//AB//AAcHAAAAAB//AB//AAcHAB//gBwHAAADAH/3AB//gBwHAAADAH/3AAADgB//AB//AAcHAAADgB//AB//AAcH4AADgAAAABwAAAeH4AADgAAAABwAAA/HAAADgH//wB//gB3nAAHDgH//wB//gHj3AAHDAADgAAAAAHA3AAHDAB//AAAAAAAHAAHHAB//AH//wAP4AAHHAAADAH//wA/+AAHAAB//AAcMAA4PAAHAAB//AAcMABwDAH//wBwAAAcMABwDAH//wBwAAAcMAA4PAAAAAB//gAcMAA/+AAAAAB//gAcMAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAAAAAABgAABwAADgAADgAADgAAZgAAZwAADgAADgDgDgH+ZgHOZwD/jgD/jgDgDgH+ZgHOZwD/jgD/jgDg/gHAZgHOZwDgDgDjjgDg/gHAZgHOZwDgDgDjjgDgDgH+fgHOZwDgDgDjjgDgDgH+fgH+ZwDgDgDjjgDgzgHAZgH+fwD/fgDjjgD/zgHDZgHOfwD/fgDjjgD/zgH/ZgHOZwDgDgDjjgAADgH/ZgHOZwDgDgDjjgAAAAAAZgHOZwDgDgDjjgA//gAAAAHOZwDgDgDjjgA//gA//gH+ZwD/zgD/jgAADgA//gH+ZwD/zgD/jgA//gAABgAAZwAADgAADgA//gAABgAAZwAADgAADgA4AAAABgAAZwAADgAADgA//wAABgAAZwAADgAADgA//wAABgAABwAADgAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAADgAAAAAcAAAAAAAADgAP4AAcHAAAAAH/zgA/+AAcHAB//gH/zgB4PAH/3AB//gAcDgBwDgH/3AAADgAcDgBwDgAcHAAADgAcDgB4HAAcH4AADgAcfgA//AAeH4AADgAefgAf8AA/HAAADgA+DgADgAB3nAAHDgA/DgADgAHj3AAHDAB3DgH//wHA3AAHDADzjgH//wAAHAAHHAHh7gAAAAAP4AAHHAHAzgBwAAA/+AAHAACADgBwAAA4PAAHAAAADgBwAABwDAH//wAADgBwAABwDAH//wAADgB//AA4PAAAAAAADgB//AA/+AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAAAABwAAAAHAAAAAAcAAAAAABwAAAAHAB//AAcHAAAAABwAAAcHAB//AAcHAB//gBwAAAcHABwHAH/3AB//gBwAAAcHABwHAH/3AAADgB//gAcHAB//AAcHAAADgB//gAcHAB//AAcH4AADgADgAA+H4AAAAAeH4AADgADgAA/H4AAAAA/HAAADgH//wB3nAH//wB3nAAHDgH//wHz3AH//wHj3AAHDAAAAAHh3AADgAHA3AAHDAAP4ACAHAB//AAAHAAHHAA/+AAAHAB//AAP4AAHHAB4PAAwHAAADAA/+AAHAABwHAAwAAB//AA4PAAHAABwHAAwAAB//ABwDAH//wB4PAAwAABwAABwDAH//wA/+AA//gBwAAA4PAAAAAAP4AA//gB//gA/+AAAAAAAAAAAAAB//gAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAAAAAAAAAABgAADgAP4AB//AAAdgAADgA/+AB//AA4dgD/jgB4PABwAAA4dgD/jgBwHAB//AA4dgDgDgBgDgB//AA59gDgDgBwDgBwAAA59gDgDgB4PABwAAA8dgDgDgA/+AB//gB8dgD/fgAf8AB//gDudgD/fgAAAAADgAHndgDgDgAAAAH//wHGdgDgDgH//wH//wCAdgDgDgH//wAAAAAAdgDgDgAcMAAP8AA4dgD/zgAcMAA//AA4BgD/zgAcMABwHAA4AAAADgAcMABwDAA4AAAADgAcMABwHAA//wAADgAcMAA//AA//wAADgAcMAAP8AAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAADAAAAAAcAAAAAAAcDAB//AAcHAAAAAAcDAB//AAcHAB//gH/zABwHAH/3AB//gH/zABwHAH/3AAADgAADAB//AAcHAAADgA+DAB//AAcH4AADgB/jAAAAAAeH4AADgDjjAAAAAA/HAAADgDhj4H//wB3nAAHDgDhj4H//wHj3AAHDAB/jAADgAHA3AAHDAA/DAB//AAAHAAHHAAcDAB//AAP4AAHHAAcLAAADAA/+AAHAAH/7AB//AA4PAAHAAH/7AB//ABwDAH//wAADABwAABwDAH//wAADABwAAA4PAAAAAAADAB//gA/+AAAAAAADAB//gAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAABwDAD//gAcHAAAAABwDAD//gAcHAB//gB//AAcMAH/3AB//gB//AAcMAH/3AAADgBwDAAcMAAcHAAADgBwDAAcMAAcH4AADgB//AB//gAeH4AADgB//AB//gA/HAAADgAAAAAAAAB3nAAHDgAAAAH//wHj3AAHDAH//wH//wHA3AAHDAH//wADgAAAHAAHHAADgAADgAAP4AAHHAADgAB//AA/+AAHAAADgAB//AA4PAAHAAADgABwDABwDAH//wADgABwDABwDAH//wADgAB//AA4PAAAAAADgAB//AA/+AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAADgAAAAAAAAAABgAADgAP4AAAHAAADgB//AB//AAAdgAADgA/+AD/nAB/DgB//AB//AA4dgD/jgB4PAD/nAD/jgBwHAAADAA4dgD/jgBwDgADnADjjgBwHAAADAA4dgDgDgBwDgADnAHBzgB//AB//AA59gDgDgB4HAADnAHBzgB//AB//AA59gDgDgA//AADnAHBzgAAAABwAAA8dgDgDgAf8AD/n4HBjgAAAABwAAB8dgD/fgADgAD/n4D3jgH//wB//gDudgD/fgADgADAHAB/DgH//wB//gHndgDgDgH//wDAHAA+DgADgAAAAAHGdgDgDgH//wDAHAAADgB//AAAAACAdgDgDgAAAADB3AAADgB//AH//wAAdgDgDgBwAAD/3AA4DgAADAH//wA4dgD/zgBwAAD/nAA4AAB//AAcMAA4BgD/zgBwAAAAHAA4AAB//AAcMAA4AAAADgBwAAAAHAA4AABwAAAcMAA4AAAADgB//AAAHAA//wBwAAAcMAA//wAADgB//AAAHAA//wB//gAcMAA//wAADgAAAAAAHAAAAAB//gAcMAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAABgAADgAcDgD//gB//AB//AAAdgAADgAcDgD//gB//AB//AA4dgD/jgAcDgAcMABwHAAADAA4dgD/jgAcDgAcMABwHAAADAA4dgDgDgAeDgAcMAB//AB//AA59gDgDgAeDgAcMAB//AB//AA59gDgDgA/DgB//gAAAABwAAA8dgDgDgB/jgB//gAAAABwAAB8dgD/fgDz7gAAAAH//wB//gDudgD/fgHhzgH//wH//wB//gHndgDgDgDAzgH//wADgAAAAAHGdgDgDgAADgADgAB//AAAAACAdgDgDgAAAAADgAB//AH//wAAdgDgDgA//gB//AAADAH//wA4dgD/zgA//gB//AB//AAcMAA4BgD/zgAADgBwDAB//AAcMAA4AAAADgAADgBwDABwAAAcMAA4AAAADgAADgB//ABwAAAcMAA//wAADgAADgB//AB//gAcMAA//wAADgAADgAAAAB//gAcMAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAcHAAAAAAAAAAABgAADgBwHAAcHAB//AB//AAAdgAADgBwHAH/3AB//AB//AA4dgD/jgB//AH/3ABwHAAADAA4dgD/jgB//AAAHABwHAAADAA4dgDgDgBwHAA+HAB//AB//AA59gDgDgBwHAB/n4B//AB//AA59gDgDgB//ADjn4AAAABwAAA8dgDgDgB//ADBnAAAAABwAAB8dgD/fgADgADjnAH//wB//gDudgD/fgADgAB/nAH//wB//gHndgDgDgH//wA+HAADgAAAAAHGdgDgDgH//wAAHAB//AAAAACAdgDgDgAAAABwHAB//AH//wAAdgDgDgB//ABwHAAADAH//wA4dgD/zgB//AB//AB//AAcMAA4BgD/zgAADAB//AB//AAcMAA4AAAADgAADABwHABwAAAcMAA4AAAADgAADAB//ABwAAAcMAA//wAADgAADAB//AB//gAcMAA//wAADgAADAAAAAB//gAcMAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"]
function lettering(data,B,x,y,z,width,height,c,vertical=false){
 const bits=atob(data),cols=bits.length/3
 const size=vertical?minCell():0
 function minCell(){return Math.min(width/25,height/cols)}
 const step=vertical?size:Math.min(width/cols,height/25)
 for(let j=0;j<24;j++){
  let start=-1
  for(let i=0;i<=cols;i++){
   const on=i<cols&&(bits.charCodeAt(j*cols/8+(i>>3))&(128>>(i%8)))
   if(start>=0&&(!on||vertical&&i%24===0)){
    const offset=vertical?Math.floor(start/24)*24:0
    B(c,x+((start+i)/2-offset-(vertical?12:cols/2))*step,y+((vertical?cols/2-offset:12)-j-.5)*step,z,(i-start)*step,step*1.02,.038)
    start=-1
   }
   if(on&&start<0)start=i
  }
 }
}
const signs=[
 'AAAAAAAAAAAAAADwAAPAAA8Af/jwDwPD/88Af/jwP8PD/88Af/vwf+PD/88AHOPw8PPAOA8AHOPw4HPAPH8AHODw4HPAfH8AHODw4HPAfn8AHOPw4HPA/w8AHOPwcPPB548AHP/wf+PHx88Af/zwP8PHgc8Af/zwDwPDAI8Af/DwAAPAAAAAAADwAAPAf/8ABwDx//vAf/8ABwDx//vAf/8ABwAB/8PAcA8ABwAAAAPAcA8AB//wAAPAcA8AB//wAAPAf/8AB//wAAPAf/8AAAAAAAPAf/8A',
 'AAAAAAAAAAAAAAAAAHgAAAPAABwAA5wAAHgB//PAABwP+5wAAHgB//PD/xwP+5wAAHgB//PD/xwP+5wAAPwAccPD/xwAc5wAAf4AccPDhxwAc5wAA88AccPDhxwf/5wAD8fAccPDhxwf/5wAPwPwcd/Dhx/Y/5wAPgHwcd/Dhx/B45wAEAAgcd/Dhx/Dw5wAAAAAccPDhxwPg5wAf//4ccPDhxwfA5wAf//4ccPDhxwMABwAf//4cdPDhxwIBxwAA4eB//PD/xwADwAAA4eB//PD/xwAD4AAA4eB+APAABwAH4AAA4eAAAPAABwAPeAAA4eAAAPAABwA+fgAA4eAAAPAABwD8P4AA4eAAAPAABwD4DwAA4eAAAPAABwBAAQA',
 'AAAAAAAAAAAAAAAAAAHADAOAABwAA5wAAAHAf4OAABwAA5wAP/nA/8OD/xwP+5wAP/nA4eOD/xwP+5wAP/nB4OOD/xwP+5wAADnBwOOABxwAc5wAADnB4OOABxwAc5wAADnA4eOABxwAc5wAADnA/8OADx+Af5wABzn4f4OADh+A/5wABzn4DAOAHh+A/5wABzn4AAAAPBwB45wABxnAH/+APBwDw5wABwHAH/+AeBwHg5wABwHAAAOB8BwPg5wAf/3AAAOD4BwfA5wAf/3AH/+HwBwcA5wAf/HAH/+DgBwIA5wAAAHAHAACABwAA5wAAAHAHAAAABwAA5wAAAHAH//AABwAA5wAAAHAH//AABwAA5wAAAHAH//AABwAABwA',
 'AAAAAAAAAAAAAADwB/gAAA8AP/zwH/4D/88AP/zwPz8D/88AP/zweAeD/88AA4DwcAOAOA8AA8fweAeAPH8AB8fwPz8AfH8AB+fwH/4Afn8AD+DwB/gA/w8AHvjwAAAB548APnzx///nx88AfDzx///ngc8AMAjx///jAI8AAADwDhwAAAAAAP8ADhwAf/8AA//Af/+Af/8AB+Pgf/+Af/8ADwDwf/+AcA8ADwDwAAeAcA8AB4HgAAeAcA8AB//gAAeAf/8AAf+AAAeAf/8AAAAAAAeAf/8A',
 'AAAAAAAAAAAAAAAAAHgAAAcAAA4AAHAAAHgADgcAAA4f/3AAAHgADgcAPA4f/3AAAHgADgcAPA4f/3AAAPwADgcAPA4A4HAAAf4ADgcAPA4A4H4AA88AHwfgPA4B8H4AH4fgHwfgPA4B8H4APwPwP4fgPA4D+HAAHADwe8cAPA4HvnAAAAAA+fcAfg4Pn3AAAAAB8PcAfg4fDnAAf//4wGcA9w4OAnAAf//4AAcB544IAHAAf//4AAcD4+4Af4AAAHgAOAcHwe4B/+AAAHgAOAADgM4D//AAAHgAOAACAA4DgHgAAHgAOAAAAA4DgHgAAHgAP/+AAA4DwHAAAHgAP/+AAA4B//AAAHgAP/+AAA4A/8AAAHgAAAAAAAAAAAAA',
 'AAAAAAAAAAAAAAAABw5wAAAAABwAA5wABw5wAeAAABwAA5wABw5wAeAD/xwP+5wAf+5wAeAD/xwP+5wAf+5wAeAD/xwP+5wAf+5wA+AABxwAc5wABw5wA/AABxwAc5wABw5wB/gABxwAc5wABw/wDzwADx+Af5wABw/wPh8ADh+A/5wADw/w/A/AHh+A/5wAD45w+AfAPBwB45wAH45wYeGAPBwDw5wAHc5wAeAAeBwHg5wAPe5wAeAB8BwPg5wAeP5wAeAD4BwfA5wAcG5wAeAHwBwcA5wAIC5x///jgBwIA5wAAA5x///iABwAA5wAAA5x///gABwAA5wAAA5wAAAAABwAA5wAAA5wAAAAABwAA5wAAABwAAAAABwAABwA',
 'AAAAAAAAAAAAAAAAAAHADgcAABwAA5wAOHHADgcAABwAA5wAOHHADgcD/xwP+5wAOHHA//cD/xwP+5wAOHHA//cD/xwP+5wAP/HADgcABxwAc5wAP/H4DgfgBxwAc5wAOHH4HwfgBxwAc5wAOHH4HwfgDx+Af5wAOHHAP4cADh+A/5wAP/HAe+cAHh+A/5wAP/HB8fcAPBwB45wAP/HB4OcAPBwDw5wAAAHAwCcAeBwHg5wAAAHAAAcB8BwPg5wADgHAOAcD4BwfA5wADgHAOAcHwBwcA5wADgAAOAADgBwIA5wADgAAOAACABwAA5wAD//gP/+AABwAA5wAD//gP/+AABwAA5wAD//gP/+AABwAA5wAAAAAAAAAABwAABwA',
 'AAAAAAAAAAAADjjgAAcAAOcADjjgAAcAAOcADjjg/8cD/ucADjjg/8cD/ucAHnj4/8cD/ucAHnj4AccAHOcAP3z4AccAHOcAP/7gAccAHOcAe+/gA8fgH+cAc8bgA4fgP+cAIYbgB4fgP+cAAADgDwcAeOcAAAAADwcA8OcAD//gHgcB4OcAD//gfAcD4OcAAADg+AcHwOcAD//h8AcHAOcAD//g4AcCAOcADgAAgAcAAOcADgAAAAcAAOcAD//wAAcAAOcAD//wAAcAAOcAD//wAAcAAAcA',
 'AAAAAAAAAAAAAAAAAAAAAADwAAcAAA4H//gAAPAAP/jw/8cAOA4H//g//PAAP/jw/8cAOA4H//g//PAAP/jw/8cAOA4A4cA//PAAAHDwAccAPA4A4cADgPAAAHDwA8fgPA4A4cADx/AAAPfwA4fgfA4H//gHx/AAAOfwB4fgfg4H//gH5/AAAefwDwcA7w4H//gP8PAAB8DwPgcD584AAAAeePAAD4Dw/AcHw84f//58fPAAfwDx+AcDgc4f//54HPAAPADx4AcCAA4f//4wCPAAMADwgAAAAAAAHgAAAAAAAADwD/wA//4AHgAH//AABwDwH/8A//4H//gH//AABwAAPA8A//4H//gH//AABwAAOAeAAA4H//gHAPAABwAAOAeAAA4HADgHAPAAB//wPA8AAA4HADgHAPAAB//wH/8AAA4H//gH//AAB//wD/wAAA4H//gH//AAAAAAAAAAAA4H//gH//AA',
 'AAAAAAAAAAAAAAAAAAAAADAAAAOB4AAAA5wAAcAAA/8AAAOB4AAAA5x//cAAD//A/+OB4AAP85x//cAAHwPA/+OB4AAP85x//cAAHgHg/+OB4AAP85wDgcAAHADgAeOB//4Oc5wDgfgAHgHgAcOB//4Oc5wHwfgAHwPAAcOB//4Oc5wHwfgAD//AAcOAB4AOc/wP4cAAA/8AA8OAB4AOc/we+cAAAHAAA4OH//+Oc/w+fcAAAAAAB4OH//+Oc5x8OcAAf//4DwOH//+Oc5w4CcAAf//4HgOAAAAOc5wgAcAAf//4PgOAH+AOc5wB/gAAA4cA/AOAf/gP85wH/4AAA4cB8AOA/PwP85wP/8AAA4cA4AOB4B4AA5wOAeAAA4cAgAOB4B4AA5wOAeAAA4cAAAOB8DwAA5wPAcAAA4cAAAOA//wAA5wH/8AAA4cAAAOAP/AAA5wD/wAAA4cAAAOAAAAAABwAAAAA',
 'AAAAAAAAAAHAAB3AAAHAAB3AP/HB/53AP/HB/53AP/HB/53AAHHA5x3AAHHA5x3AAHHA5x3Af/H4533Af+H4533AcOH4533AAeHA5x3AA8HA5x3AB4HA5x3AD4HA513AHwHB/93AfgHB/93AeAHB8B3AMAHAAB3AAAHAAB3AAAHAAB3AAAHAAB3AAAHAAAHA',
 'AAAAAAAAAAAAAAAAAA5wAAOAAA8AADgAAA5wHgOAAA8P/jgAOc5wP4OD/w8P/jgAOc5wf8OD/w8P/jgAOc5wccOD/w8AHjgAOc5w4eOABw8AHjgAOc5w4OOABw8AHjgAP85w4OOABw8AHjgAP/5w4OOH//8P/jgAP/5w4OOH/v8P/jgAOf5w4OOGHv8P/jgAOc5w4OOAHA8OADgAOc5w4OOAPA8OADgAOc5w4eOAeA8OADgAP85wccOA8A8OAbgAP85wf8OB8A8P/7gAP85wP4OHwA8P/7gAAA5wHgOHgA8P8DgAAA5wAAODAA8AADgAAA5wAAOAAA8AADgAAA5wAAOAAA8AADgAAA5wAAOAAA8AADgAAABwAAOAAA8AADgA',
 'AAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAADgAAPAAAAAAHAAB3AAP/jgAAPB//4AAHAAB3AAP/jg//PB//4P/HB/53AAP/jg//PB//4P/HB/53AAOADg//PB4AAP/HB/53AAOADgDgPB4AAAHHA5x3AAOADgDgPB4AAAHHA5x3AAOADgDx/B//wAHHA5x3AAOADgDx/B//wf/H4533AAOADgHx/B4AAf+H4533AAOADgHwPB4AAcOH4533AAOADgH4PB//4AeHA5x3AAOADgO8PB//4A8HA5x3AAOADgecPB//4B4HA5x3AAP/7g8fPAAAAD4HA513AAP/7h8PvAAAAHwHB/93AAP/zh4HPAAAAfgHB/93AAAADgwCPH//+eAHB8B3AAAADgAAPH//+MAHAAB3AAAADgAAPH//+AAHAAB3AAAADgAAPAAAAAAHAAB3AAAADgAAPAAAAAAHAAB3AA',
 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAOAAAAAAAAAAOAABwAA5wAAB4HAHgOAB4AH//g/8OAABwAA5wAAH8HAP4OAB4AH//g/8OD/xwP+5wAAH+HAf8OAB4AH//g/8OD/xwP+5wAAPPHAccOAB4AAADgAcOD/xwP+5wAAOHHA4eOAB4AAADgAcOABxwAc5wAAcHHA4OOAD8AAADg/8OABxwAc5wAAcDnA4OOAH+AAADg/8OABxwAc5wAAcDn84OOAPPAH//g4AOADx+Af5wAAcDn84OOAfPgH//g4BOADh+A/5wAAcDn84OOD+H8H8Dg//uAHh+A/5wAAcDnA4OOD4B8AADg//uAPBwB45wAAcHHA4OODwA4AAHg/gOAPBwDw5wAAOHHA4eOAAAAAAHAAAAAeBwHg5wAAPPHAccOAAAAAAHAAAAB8BwPg5wAAH+HAf8OAAAAAAHAH/+D4BwfA5wAAH8HAP4OAAAAAAAAH/+HwBwcA5wAAB4HAHgOH//+f//4HAODgBwIA5wAAAAHAAAOH//+f//4HAOCABwAA5wAAAAHAAAOH//+f//4HAOAABwAA5wAAAAHAAAOAAAAAAAAH/+AABwAA5wAAAAHAAAOAAAAAAAAH/+AABwAA5wAAAAHAAAOAAAAAAAAH/+AABwAABwAA',
 'AAAAAAAAAAAAAAAAAAAAAAPAABwAA5wAH//g4APAABwAA5wAH//g4APD/xwP+5wAH//g4APD/xwP+5wAHgAA4H/D/xwP+5wAHgAA4H/ABxwAc5wAHgAA4H/ABxwAc5wAHgAA4APABxwAc5wAHgAA4APADx+Af5wAHgAA//PADh+A/5wAH//g//PAHh+A/5wAH//g/8PAPBwB45wAH//gAAPAPBwDw5wAAHgAAPPAeBwHg5wAAHgAAPPB8BwPg5wAAHgAAPAD4BwfA5wAAHgAAPAHwBwcA5wAf//4AfgDgBwIA5wAf//4A/wCABwAA5wAf//4H5+AABwAA5wAAAAAPw/AABwAA5wAAAAAPAPAABwAA5wAAAAAAAAAABwAABwA',
 'AAAAAAAAAABwAAOAfvxw//OAfvxw//OAfvxw//OAcOBwDwOAcOPwDwOAcOPwH4OAcOPwH4OAcOBwP+OAcOBw+fuAfv5x8POAfv5w4DOAfPhwAAAAAAAAHAOAD//wHAOAD//wHAOAD//wH/+AAABwH/+AAABwHAOAAABwHAOAAABwH/+AAABwH/+AAABwH/+A',
 'AAAAAAAAAAAAAAAAAADwf/+AOBwAADgAP/zwf/+AOBwP/zgAP/zweAAD/9wP/zgAP/zweAAD/9wP/zgAA4Dwf/8D/9wA8DgAA4fwf/8AOB+A8DgAA8fweAAAPB+B+DgAB8fweAAAfB+B+DgAD+Dwf/+A/hwD/jgADvDwf/+B75wPn7gAPnzwAeAH59wfDzgAfDzwAeAHw9wOAzgAOBjx///jAJwAAAAAIADx///gABwBwDgAAADwAAAAA5wBwDgABwDwD/gAA4ABwDgABwAAP/4AB8AB//gABwAAPh8AD8AB//gABwAAeAeAH/ABwDgAB//weAeAfvwBwDgAB//wPB8B+H8B//gAB//wP/8A8B4B//gAAAAAB/gAgAIB//gA',
 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAAAAPAAH//gAeAD/88H//g//PAAH//gAeAD/88H//g//PAAH//gAeAD/88HgHg//PAAAHgAAeAAOA8HgHgDgPAAAPwAAeAAOH8HgHgDx/AAAf4AA/AAPH8H//gHx/AAA88AB/gAfH8H//gH5/AAP4fwDzwA/g8H//gP8PAAPwPwHz4A7w8AAAAeePAAHADg/h/D588AAAB8fPAAAAAA+AfHw88f//54HPAAf//48AODgY8f//4wCPAAf//4AAACAA8f//4AAAAAf//4AAAAAA8ADgAH//AAAHgAAAAAcA8ADgAH//AAAHgAAAAAcAAHDgAH//AAAHgB///gcAAHAAAHAPAAAHgB///gcAAHAAAHAPAAAHgB///gf/8H//gHAPAAAHgAAAAAf/8H//gH//AAAHgAAAAAf/8H//gH//AAAHgAAAAAAAAAAAAH//AA',
 'AAAAAAAAAAAAAAAAAAAAAHgAf/+AAA4AAHAADnAAAHgAf/+D/w4AAHAADnAAAHgAAAOD/w4P/HA/7nAAH//gAAOD/w4P/HA/7nAAH//gf/+ABw4P/HA/7nAAH//gf/+ABw4AHHABznAAAHgAAAeD/w4AHHABznAAAHgAA8cD/w4AHHABznAAAPwAA8ADgA4APH4B/nAAAf4B///jgA4AOH4D/nAAB8+B///j/+4AeH4D/nAAP4fwAAAD/+4A8HAHjnAAPgHwAAAD/84A8HAPDnAAEHggf/+AAA4B4HAeDnAAAHgAf/+AA84HwHA+DnAAAHgAAAeAA8APgHB8DnAAAHgAAAeAA8AfAHBwDnAAf//4f/+AB+AOAHAgDnAAf//4f/+AD/AIAHAADnAAf//4cAAAfnwAAHAADnAAAAAAf/+B/D8AAHAADnAAAAAAf/+A8B8AAHAADnAAAAAAAAAAgAAAAHAAAHAA',
 'AAAAAAAAAAAAAAAAAAAAAAAAAA8AADgAH//gAeAD/w8P/jgAH//gAeAD/w8P/jgAH//gAeAD/w8P/jgAAADgAeADgA8AHjgAAADgAeADgA8AHjgAH//gA/ADgA8AHjgAH//gB/gDgA8AHjgAH//gDzwD/38P/jgAHAAAHz4D/38P/jgAHAAA/h/D/38P/jgAH//g+AfDgA8OADgAH//g8AODgA8OADgAH//gAAADgA8OADgAAHgAAAADgA8OAbgAAHgAAAAD/48P/7gAAHgAAAAD/88P/7gAf//5///j+A8P8DgAf//5///gAA8AADgAf//5///gAA8AADgAAAAAAAAAAA8AADgAAAAAAAAAAA8AADgAAAAAAAAAAA8AADgA',
 'AAAAAAAAAAAAAf4AAAOAAA8AB/+ADgOD/88AD8/ADgOD/88AHgHgDgOD/88AHADgDwOAOA8AHgHgDwOAPH8AD8/AHwOAfH8AB/+AH4OAfn8AAf4AO8OA/w8AAAAA+fOB548AAAAB8POHx88Af//44HOHgc8Af//4gAODAI8AAAAAAAAAAAAAH//gP/+Af/8AH//gP/+Af/8AH//gP/+Af/8AHADgAAOAcA8AHADgAAOAcA8AHADgAAOAcA8AH//gAAOAf/8AH//gAAOAf/8AH//gAAOAf/8A',
 'AAAAAAAAAAAAA4HAAAOAAB4AA4HADgOD/x4Af/3ADgOD/x4Af/3ADgOD/x4Af/3ADwODgB4AAAHADwODgB+AD+HAHwODgB+AH/H4H4ODgB+APHn4O8ODgN4AODn4+fOD/94AODnB8POD/94APHnA4HOD+B4AH/HAgAOAAB4AD+HAAAAAAwAAAAHAP/+AP/AAAAHAP/+Af/wADgHAP/+A8DwADgAAAAOA4B4ADgAAAAOA4B4AD//gAAOA8DwAD//gAAOAf/wAD//gAAOAP/AAAAAAAAOAA4AA',
 'AAAAAAAAAAAADgHgAAOAAA4ADgHgDgOD/84ADgHgDgOD/84AD//gDgOD/84AD//gDwOAPA4ADgHgDwOAPA4ADgHgHwOAfg4ADgHgH4OAfg4AD//gO8OA/44AD//g+fOD5+4AAAAB8POHw84Af//44HODgM4Af//4gAOAAAAAf//4AAAAcA4AADgAP/+AcA4AADgAP/+AcA4AHDgAP/+Af/4AHDgAAAOAf/4AHAAAAAOAcA4AH//gAAOAcA4AH//gAAOAf/4AH//gAAOAf/4AAAAAAAOAf/4A',
 'AAAAAAAAAAAAH//gAAcAAA4AH//g4ccD/84AH//g4ccD/84AAADg4ccD/84AAADg/8fgPA4AAAHg/8fgPA4AAAHg4cfgfg4AAAHA4ccAfg4Af//44ccA/44Af//4/8cD5+4Af//4/8cHw84AAHgA/8cDgM4AAHgAAAAAAAAAAHgAOAcAcA4AH//gOAcAcA4AH//gOAcAcA4AH//gP/8Af/4AAADgP/8Af/4AAADgOAcAcA4AAADgOAcAcA4AAADgP/8Af/4AAADgP/8Af/4AAADgP/8Af/4A',
 'AAAAAAAAAAAAAADgAAcAAA4AP/jg4ccD/84AP/jg4ccD/84AP/Dg4ccD/84AAHDg/8fgPA4AAHDg/8fgPA4AAODg4cfgfg4AAeDg4ccAfg4AA8Dg4ccA/44AD4Dg/8cD5+4AfwDg/8cHw84APADg/8cDgM4AMADgAAAAAAAAAAAAOAcAcA4AB//gOAcAcA4AB//gOAcAcA4ABwDgP/8Af/4ABwDgP/8Af/4ABwDgOAcAcA4ABwDgOAcAcA4AB//gP/8Af/4AB//gP/8Af/4AB//gP/8Af/4A',
 'AAAAAAAAAAAAAAAAP/HAf/+AB4AAADgAP/HAf/+AB4AP/zgAP/HAf/+AB4AP/zgAAHHAAAOAB4AP/zgAAPH4AAOAD8AA8DgAf+H4AAeAH+AA8DgAf+H4AAeAPPAB+DgAA8HAAAcB+H4B+DgAB8HB///j8D8D/jgAP4HB///hwA8Pn7gAfgHB///gAAAfDzgAOAHAAeAAAAAOAzgAAAAAAeAH//+AAAAAD//AAeAH//+BwDgAD//Af/+H//+BwDgAAAHAf/+AB4ABwDgAD//Af/+AB4AB//gAD//AAAOAB4AB//gADgAAAAOAB4ABwDgADgAAAAOAB4ABwDgAD//gAAOAB4AB//gAD//gAAOAB4AB//gAAAAAAAOAB4AB//gA',
 'AAAAAAAAAAAAAAAAAHgAAAAAAAAAADgAAHgAP/+BwA4P/zgAAHgAP/+BwA4P/zgAAHgAP/+B//4P/zgAAPwAOAAB//4A8DgAA/8AOAAB//4A8DgAD8/AOAABwA4B+DgAP4fwOAABwA4B+DgAHgHgP/+B//4D/jgAEAAgP/+B//4Pn7gAAAAAP/+B//4fDzgAf//4AAAAAAAOAzgAf//4AAAAAAAAAAAAf//5///n//+BwDgAADgB///n//+BwDgAADgB///n//+BwDgAHDgAAeAAB4AB//gAHAAAAeAAB4AB//gAHAAAAeAAB4ABwDgAH//gAeAAB4ABwDgAH//gAeAAB4AB//gAH//gAeAAB4AB//gAAAAAAeAAB4AB//gA',
 'AAAAAAAAAAAAAA5wAAPAAA4AOA5wAAPD/84AOA5w/8PD/84AOA5w///D/84AOA5w4f/APA4AOA/w4f/APA4AOA/w4cPAfg4AOA/w4cPAfg4AOA5w4f/A/44AP+5w4f/D5+4AP+5w///Hw84AP85w/8PDgM4AAA5w/8PAAAAAAAAAAAPAcA4AAf/AAAPAcA4AA//gHAPAcA4AB4DwHAAAf/4ABwBwHAAAf/4ABwBwHAAAcA4AB4DwH//AcA4AA//gH//Af/4AAf/AH//Af/4AAAAAAAAAf/4A',
 'AAAAAAAAAAAAAAAAAAOAAA4AH//g/+OD/84AH//g/+OD/84AH//g/+OD/84AAADgAcOAPA4AAADgAcOAPA4AAADgA8OAfg4AAADgA4OAfg4AAADgB4OA/44AAODgDwOD5+4AAODgPgOHw84AAODh/AODgM4AAOHg8AOAAAAAAOHgwAOAcA4AAOHAAPOAcA4AAOAAAPAAcA4AAOAAAPAAf/4Af//4AfgAf/4Af//4A/wAcA4Af//4D58AcA4AAAAAfw/Af/4AAAAAPAPAf/4AAAAAIAAAf/4A',
 'AAAAAAAAAAAAAAAAAAAAAAPAAAAAADwAH//g//PB//4P/zwAH//g//PB//4P/zwAAPgA//PB4B4P/zwAAPwADgPB4B4A4DwAA/8ADh/B4B4A8fwAD8/ADx/B//4B8fwAP4fwHx/B//4B+fwAPgHwP4PB//4D/DwAAAAAO8PAAAAHnjwAf//4+fPAAAAfHzwAf//58PPH//+eBzwAf//44GPH//+MAjwAAHgAgAPH//+AAAAAAHgAAAPAA4AB//wAH//gHAPAA4AB//wAH//gHAABw4AB//wAH//gHAABwAABwDwAAAHgHAABwAABwDwAAAHgH//B//4BwDwAAAHgH//B//4B//wAAAHgH//B//4B//wAAAHgAAAAAAAB//wA',
 'AAAAAAAAAAAAH//gAAOAAB4AH//gDgOD/x4AH//gDgOD/x4AAPwADgOD/x4AAPwADwODgB4AA/8ADwODgB+AP8/wHwODgB+APwPwH4ODgB+AHADgO8ODgN4AAAAA+fOD/94Af//58POD/94Af//44HOD+B4Af//4gAOAAB4AAHgAAAAAAwAAAHgAP/+AP/AAB/8AP/+Af/wAD//AP/+A8DwAHgHAAAOA4B4AHAHgAAOA4B4AHgHgAAOA8DwAD//AAAOAf/wAA/8AAAOAP/AAAAAAAAOAA4AA',
 'AAAAAAAAAAAAAwDgAAOAAB4AH+DgDgOD/x4AP/DgDgOD/x4AOHjgDgOD/x4AeDjgDwODgB4AcDjgDwODgB+AeDjgHwODgB+AOHjgH4ODgB+AP/DgO8ODgN4AH+Dg+fOD/94AAwDh8POD/94AAAAA4HOD+B4AB//ggAOAAB4AB//gAAAAAwAAAADgP/+AP/AAAADgP/+Af/wAB//gP/+A8DwAB//gAAOA4B4ABwAAAAOA4B4ABwAAAAOA8DwAB//wAAOAf/wAB//wAAOAP/AAB//wAAOAA4AA',
 'AAAAAAAAAAAAAHgAAAcAAA4AAHgA4ccD/84AAHgA4ccD/84AH//g4ccD/84AH//g/8fgPA4AH//g/8fgPA4AAHgA4cfgfg4AAHgA4ccAfg4AAPwA4ccA/44AAf4A/8cD5+4AB8+A/8cHw84AP4fw/8cDgM4APgHwAAAAAAAAEHggOAcAcA4AAHgAOAcAcA4AAHgAOAcAcA4AAHgAP/8Af/4Af//4P/8Af/4Af//4OAcAcA4Af//4OAcAcA4AAAAAP/8Af/4AAAAAP/8Af/4AAAAAP/8Af/4A',
 'AAAAAAAAAAAAAAAAAADgAAcAABwAA5wAAADgAAcAABwAA5wAf/zh//cD/xwP+5wAf/zh//cD/xwP+5wAf/zh//cD/xwP+5wAHnDgDgcABxwAc5wAHnDgDgcABxwAc5wAHnDgDgcABxwAc5wAHnDgDgfwDx+Af5wAHnDgHwfwDh+A/5wAHnDgHwfwHh+A/5wAHnDgH4cAPBwB45wAHnDgO4cAPBwDw5wAHnDgeccAeBwHg5wAHnbg8ecB8BwPg5wAf/7h8PcD4BwfA5wAf/7h4HcHwBwcA5wAfgDgwCcDgBwIA5wAAADgAAcCABwAA5wAAADgAAcAABwAA5wAAADgAAcAABwAA5wAAADgAAcAABwAA5wAAADgAAcAABwAABwA',
 'AAAAAAAAAAAAAAAABw5wAAPAAA8AADgABw5w4cPAAA8P/zgAf/5w4cPD/w8P/zgAf/5w4cPD/w8P/zgAAA5w4cPD/w8A8DgAD4/w4cPABw8A8DgAP8/w4cPABw8B+DgAOe/w/8PADw8B+DgAcO5w///ADv8D/jgAMO5w4f/ADv8Pn7gAOe5w4f/AHv8fDzgAP85w4cPAPA8OAzgAD45w4cPAPA8AAAAAAA5w4cPAeA8BwDgAAAAA/8PB8A8BwDgAB//w/8PD4A8BwDgAB//w/8PHwA8B//gABwBwAAPDAA8B//gABwBwAAPCAA8BwDgABwBwAAPAAA8BwDgAB//wAAPAAA8B//gAB//wAAPAAA8B//gAB//wAAPAAA8B//gA',
 'AAAAAAAAAAAAAAAAAAHAAAAAABwAADgAAAHAAeAD/xwP/zgAf/3AAeAD/xwP/zgAf/3AAeAD/xwP/zgAf/3AAeADgBwA8DgAHHHAAeADgBwA8DgAHHHAA/ADgBwB+DgAHHHAB/gDgBwB+DgAHHH8DzwD/x/D/jgAHHH8Hz4D/x/Pn7gAHHH8/h/D/x/fDzgAHHHA+AfDgBwOAzgAHHHA8AODgBwAAAAAHHHAAAADgBwBwDgAHHXAAAADgFwBwDgAf/3AAAAD/9wBwDgAf/3AAAAD/9wB//gAfgHB///j+BwB//gAAAHB///gABwBwDgAAAHB///gABwBwDgAAAHAAAAAABwB//gAAAHAAAAAABwB//gAAAHAAAAAABwB//gA',
 'AAAAAAAAAAAAA8DgAAOAAA4AA8Dg/+OD/84AA8Dg/+OD/84AP/zg/+OD/84AP/zgAeOAPA4AP/zgAcOAPA4AA8Dh/8OAfg4AA8Dg/8OAfg4AA8Dgw4OA/44AA8DgD4OD5+4AA8DgHwOHw84AB+DgfgODgM4AB+Dh+AOAAAAAD3Dg8AOAcA4AHnjgwAOAcA4APD7gHAOAcA4AfBzgHAOAf/4AMAzgHAAAf/4AAADgHAAAcA4AAADgHAAAcA4AAADgH//Af/4AAADgH//Af/4AAADgH//Af/4A',
 'AAAAAAAAAAAAAAAADjjgf/+AB4AAADgADjjgf/+AB4AP/zgADjjgf/+AB4AP/zgADjjgAAOAB4AP/zgAHnj4AAOAD8AA8DgAHnj4AAeAH+AA8DgAP3z4AAeAPPAB+DgAP/7gAAcB+H4B+DgAe+/h///j8D8D/jgAc8bh///hwA8Pn7gAIYbh///gAAAfDzgAAADgAeAAAAAOAzgAAAAAAeAH//+AAAAAD//gAeAH//+BwDgAD//gf/+H//+BwDgAAADgf/+AB4ABwDgAD//gf/+AB4AB//gAD//gAAOAB4AB//gADgAAAAOAB4ABwDgADgAAAAOAB4ABwDgAD//wAAOAB4AB//gAD//wAAOAB4AB//gAD//wAAOAB4AB//gA',
 'AAAAAAAAAAAAAAHAADnAAA4AAAHAADnD/84AP/HA/jnD/84AP/HA/jnD/84AP/HA/jnAPA4AAHHADjnAPA4AAHHADjnAfg4AAHHADvnAfg4Af/H4/vnA/44Af+H4/vnD5+4AcOH4/jnHw84AAeHA4DnDgM4AA8HA4DnAAAAAB4HA4DnAcA4AD4HA/7nAcA4AHwHA/7nAcA4AfgHA/7nAf/4AeAHAADnAf/4AMAHAADnAcA4AAAHAADnAcA4AAAHAADnAf/4AAAHAADnAf/4AAAHAAAHAf/4A',
 'AAAAAAAAAAAAAAAAAAAAAAAAAA5wAAAAGA8A8DgAAcAAOcAABw5wf/+A/w8A8DgAAcAAOcAABw5wf/+B/48A8Dg/8cD/ucAABw5wf/+Bw88P/zg/8cD/ucAABw5weAADwc8P/zg/8cD/ucAABw5weAADgc8P/zgAccAHOcAABw/weAADwc8A8DgAccAHOcAAD4/weAABw88A8DgAccAHOcAAD4/weAAB/48A8DgA8fgH+cAAHc5weAAA/w8A8DgA4fgP+cAAPf5wf/+AHA8A8DgB4fgP+cAAeP5wf/+AAG8B+DgDwcAeOcAAcG5wf/+H/+8B+DgDwcA8OcAAIA5wAAAH/88D3DgHgcB4OcAAAA5wAAAH/A8HnjgfAcD4OcAABw5wAAAAHA8PD7g+AcHwOcAABwBwAAAAHA8fBzh8AcHAOcAABwAB///gHA8MAzg4AcCAOcAABwAB///gHA8AADggAcAAOcAAB//x///gHA8AADgAAcAAOcAAB//wAAAAHA8AADgAAcAAOcAAB//wAAAAHA8AADgAAcAAOcAAAAAAAAAAAA8AADgAAcAAAcAA',
 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAH//gD/wAB4AAH//gP/8AB4AAH//gfA8AB4AAAHgAeAeAB4AAAPwAcAOAD4AAAf4AeAeAD8AAA88AfA8AH+AAP4fwP/8APPAAPwPwD/wA+HwAHADgAcAD8D8AAAAAAAAD4B8Af//5///hh4YAf//5///gB4AAf//5///gB4AAAHgADhwAB4AAAHgADhwAB4AAAHgADhwH//+AAHgADhwH//+AAHgADhwH//+AAHgADhwAAAAAAHgADhwAAAAA',
 'AAAAAAAAAAAAAA5wDgcAABwAAA5wDgcH/9wABw5wDgcH/9wABw5x/+cH/9wABw5x/+cAOBwABw5x/+cAOB+ABw5wDgcAfB+ABz5wDgcAfB+ABz5wDgfw/hwAD75wHgfx75wAD45wHwfz59wAD45wHwcHw5wAHc5wO4cDgJwAHc5we8cCABwAPO5w8ecAH+AAeP5x8fcAf/gAcG5x4OcA//wAIA5wwCcA4B4AAA5wAAcA4B4AAA5wAAcA8BwAAA5wAAcAf/wAAA5wAAcAP/AAAABwAAcAAAAA',
 'AAAAAAAAAAAAAADwAAOAAAAAP/zw4OOAB4AAP/zw4OOAB4AAP/zw4OOAB4AAA4Dw4OOAB4AAA8fw4OOAD4AAB8fw4OOAD8AAB+fw/+OAH+AAD+Dw/+OAPPAAHvjw4OOA+HwAPnzw4OOD8D8AfDzw4OOD4B8AMAjw4OOBh4YAAADw4OOAB4AAAP8A4OOAB4AAA//A/+OAB4AAB+Pg/+OAB4AADwDw/+OH//+ADwDwAAOH//+AB4HgAAOH//+AB//gAAOAAAAAAf+AAAOAAAAAAAAAAAOAAAAA',
 'AAAAAAAAAAAAAAAAAAHAAAOAAA8AADwAP/HAHgOAeA8P/zwAP/HAP4OA/A8P/zwAP/HAf8OB/g8P/zwAOAHAccODzw8A4DwAOAHA4eODhw8A8fwAOAHA4OODhw8B8fwAOAHA4OOHg48B+fwAP/H84OOHA/8D/DwAP/H84OOHA/8HnjwAP/H84OOHA/8fHzwAOAHA4OOHA48eBzwAOAHA4OODhw8MAjwAOAHA4eODhw8AAAAAOAXAccODzw8B//wAP/3Af8OB/g8B//wAP/3AP4OA/A8B//wAP4HAHgOAeA8BwDwAAAHAAAOAAA8BwDwAAAHAAAOAAA8BwDwAAAHAAAOAAA8B//wAAAHAAAOAAA8B//wAAAHAAAOAAA8B//wA',
 'AAAAAAAAAAAAAAAAAAAAA4HAAAcAAA8AADgAAcAAA4HA/8cD/88AADh//cAAA4HA/8cD/88A8Dh//cAAf/nA/8fj/88A8Dh//cAAf/nAAcfgOA8A8DgDgcAAf/nAAcfgOH8A8DgDgfgAA4HA/8cAPH8A8DgHwfgAA4HA/8fgfH8A8DgHwfgAA4H84Afg/g8A8DgP4cAAB4H84Bfg7w8A8Dge+cAAB8H8//cD588B+Dg+fcAAB8HA//cHw88B+Dh8OcAADuHA/gcDgY8D3Dg4CcAAHvHAAAcCAA8HnjggAcAAPHnAB/gAAA8Pj7gB/gAAfH3AH/4AcA8fB7gH/4AAeDnAPx8AcAAOAzgP/8AAMAnAOAeAcAAIADgOAeAAAAHAOAeAcAAAADgOAeAAAAHAPAcAf/8AADgPAcAAAAHAH/8Af/8AADgH/8AAAAHAD/wAf/8AADgD/wAAAAHAAAAAAAAAAAAAAAAA',
 'AAAAAAAAAAAAAAAAAAAAAA5wAAPAABwAA5wAAPAAAA5w/8PAABwBw5w/8PAAP85w/8PD/xwBw5w/8PAAP85w/8PD/xwBw5w/8PAAAc5w4APD/xwBw5w4APAAAf5w4APABxwBz5w4APAAP/5w4APABxwBz5w4APAAP/5w4APABxwD75w4APAAOA5w/9/H/x+D45w/9/AAOA5w/9/H/h+Hc5w/9/AAOA5w/9/HDh+Pe5w/9/AAP+5w4APAHhweO5w4APAAP+5w4APAPBwcG5w4APAAPg5w4APAeBwIA5w4APAAAA5w4APA+BwAA5w4APAABw5w/+PB8BwBw5w/+PAABwBw//PH4BwBwBw//PAABwAA/gPHgBwBwAA/gPAABwAAAAPDABwBwAAAAPAAB//wAAPAABwB//wAAPAAB//wAAPAABwB//wAAPAAB//wAAPAABwB//wAAPAAAAAAAAPAABwAAAAAAPAA',
 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAADgADnAABwAAAf4Af/+DhxwB4DgADnH/9wAAB/+Af/+DhxwD+Dg/znH/9wAAD//Af/+DhxwH/Dg/znH/9wAAHgHgeAADhxwHHDg/znAOBwAAHADgeAADhxwOHjg5znAOB+AAHADgf/8DhxwODjg5znAfB+AAHADgf/8D/xwODjg5znAfB+AAHADgeAAD/x/ODjg5z/A/hwAAHgHgeAADhx/ODjg5z/B75wAADwPAeAADhx/ODjg5z/D59wAAB/+Af/+DhxwODjg5znHw5wAAA/8Af/+DhxwODjg5znDgJwAAAHgAf/+DhxwOHjg5znCABwAAAHgAAeADhxwHHDg5znAH+AAAAHgAAeAD/xwH/Dg/znAf/gAAAHgAAeAD/xwD+Dg/znA//wAAf//5///j/xwB4DgADnA4B4AAf//5///gABwAADgADnA4B4AAf//5///gABwAADgADnA8BwAAAAAAAAAAABwAADgADnAf/wAAAAAAAAAAABwAADgADnAP/AAAAAAAAAAAABwAADgAAHAAAAAA',
 'AAAAAAAAAAAAAAAAAAAAAAHAAAPAAA8AA5wAAcAAAAHA//PAAA8AA5x//cAAf/3A//PD/w8P85x//cAAf/3A//PD/w8P85x//cAAf/3ADgPD/w8P85wDgcAAA4HADh/ABw8Oc5wDgfgAA4HADx/ABw8Oc5wHwfgAA4HAHx/ADw8Oc5wHwfgAA4H8P4PADv8Oc/wP4cAAB8H8O8PADv8Oc/we+cAAB8H8+fPAHv8Oc/w+fcAAB+HB8PPAPA8Oc5x8OcAADuHA4GPAPA8Oc5w4CcAAHnHAgAPAeA8Oc5wgAcAAPHnAAAPB8A8Oc5wB/gAAfD3AHAPD4A8P85wH/4AAeB3AHAAHwA8P85wP/8AAMAnAHAADAA8AA5wOAeAAAAHAHAACAA8AA5wOAeAAAAHAH//AAA8AA5wPAcAAAAHAH//AAA8AA5wH/8AAAAHAH//AAA8AA5wD/wAAAAHAAAAAAA8AABwAAAAA',
 'AAAAAAAAAAAAAAAAAADwAAPAAA4AAAAAP/jw//PDg44AHgAAP/Dw//PDg44AHgAAP//w//PDg44AHgAAAH/wDgPDg44AHgAAAP/wDx/Dg44APgAAAPDwHx/Dg44APwAAAeDwH5/D/44Af4AAA9/wP4PD/44A88AAD5/we+PDg44D4fAAPx/w+fPDg44PwPwAPgDx8PPDg44PgHwAOADwwCPDg44GHhgAAP8AAAPDg44AHgAAA//AA/wDg44AHgAAB+fgD/8D/44AHgAABwDgH4+D/44AHgAABwBwPAPD/44f//4ABwDwPAPAAA4f//4AB4HgHgeAAA4f//4AA//gH/+AAA4AAAAAAf+AB/4AAA4AAAAAAAAAAAAAAA4AAAAA',
 'AAAAAAAAAAAAAAAAAAAAAHgAAAAAB4AAADwAAAAAAHgAAeAAB4AP/zwAeAAAAHgAAeAB//4P/zwAeAAAAHgAAeAB//4P/zwAeAAAAPwAAeAAB4AA4DwAeAAAAf4AA+AAD8AA4fwA+AAAA88AA/AAH+AA8fwA/AAAH4fgB/gB/P4B8fwB/gAAPwPwDzwD+H8D+DwDzwAAHADwPh8BwA4DvDwPh8AAAAAA/A/AAAAPnzw/A/AAAAAA+AfH//+fDzw+AfAAf//4YeGH//+OBjwYeGAAf//4AeAH//+IADwAeAAAf//4AeAAB4AAADwAeAAAAHgAAeAAP+ABwDwAeAAAAHgAAeAA//gBwAAAeAAAAHgB///g8DwBwAB///gAAHgB///h4B4BwAB///gAAHgB///h4B4B//x///gAAHgAAAAA8HwB//wAAAAAAHgAAAAAf/gB//wAAAAAAHgAAAAAP+AAAAAAAAAA',
 'AAAAAAAAAAAAAA5wAAcAAAAAAA5w/8cAB4AABw5w/8cAB4AABw5w/8cAB4AABw5w4AcAB4AABw5w4AfgD4AABw5w/8fgD8AABz5w/8fgH+AABz5w4AcAPPAAD75w4AcA+HwAD45w//cD8D8AD45w//cD4B8AHc5w/AcBh4YAHc5wAAAAB4AAPO5wP/8AB4AAeP5wP/8AB4AAcG5wP/8AB4AAIA5wAAcH//+AAA5wAAcH//+AAA5wAAcH//+AAA5wAAcAAAAAAA5wAAcAAAAAAABwAAcAAAAA',
 'AAAAAAAAAAAAAADgAAAAAAAAAADgB/gAOA4AP/jgH/4AOA4AP/jgPx8AOA4AP/jgeAeAPA4AODjgcAOAPA4AODjgeAeAfA4AODjgPj+Afg4AODjgP/8B7w4AODjgH/wD584AODjgHhwHw84AODjgHhwDgY4AODjh///iAA4AODjh///gAAAAODjgAAAAf/4AP/jgAAAAf/4AP/jgD/wAAA4AP/jgP/8Af/4AAADgeAeAf/4AAADgcAeAcAAAAADgeAeAcAAAAADgP/8Af/8AAADgH/wAf/8A',
 'AAAAAAAAAAAAAADgAAcAAAAAB4Dg4ccAB4AAD+Dg4ccAB4AAH/Dg4ccAB4AAHHDg/8fgB4AAOHjg/8fgD4AAODjg4cfgD8AAODjg4ccAH+AAODjg/8cAPPAAODjg/8cA+HwAODjgAAcD8D8AODjgAAAD4B8AODjgP/8Bh4YAOHjgP/8AB4AAHHDgAAcAB4AAH/DgAAcAB4AAD+DgP/8AB4AAB4DgP/8H//+AAADgOAAH//+AAADgOAAH//+AAADgP/+AAAAAAADgP/+AAAAAAADgP/+AAAAA',
 'AAAAAAAAAAAAAAHAAAPAAA8AB8HA/+PD/88AH+HA/8PD/88AP/HA///D/88AOHnAAf/AOA8AeDnAA//APH8AcDn4A8PAfH8AcDn4B4PAfn8AeDn4D3/A/w8AOHnAPn/B548AP/HA/H/Hx88AH+HA+APHgc8AB4HA4APDAI8AAAHAA/wAAAAAAAHAD/8Af/8ADgHAH5+Af/8ADgAAHAOAf/8ADgAAHAHAcA8ADgAAHAPAcA8AD//gHgeAcA8AD//gD/+Af/8AD//gB/4Af/8AAAAAAAAAf/8A',
 'AAAAAAAAAAAAAAHAAAOAAB4AA4HA//OD/54AA4HA//OD/54AA4HA//OD/54AA4HADwOAA54AA4HADwOAA54AA4HADwOAc5+AA4HADwOAc5+AB8H8H4OAc5+AB8H8P8OAcB4AB8H8efOAcN4ADuHB8POH/94ADvHA4HOH//4AHnHAgAOHgB4APH3AAAOAAB4AeD3AHAOA4B4AcBnAHAAA4B4AIAHAHAAA4AAAAAHAHAAA4AAAAAHAH//A//4AAAHAH//A//4AAAHAH//A//4AAAHAAAAAAAAA',
 'AAAAAAAAAAAAAAAAf/+AABwAHADgf/+AOBwAHADgf/+AOBwAH//geAAAOBwAH//geAAAOBwAH//geAAAOBwAHADgf/+AfB+AHADgf/+AfB+AH//gf/+A/h+AH//gAeAB7xwAH//h///j59wAAAAB///nw9wAAAAB///jAZwAf//4AAAAABwAf//4B/gAABwAf//4H/4A4BwAAHgAPx8A4AAAAHgAeAeA4AAAAHgAeAeA4AAAAHgAeA8A//4AAHgAP/8A//4AAHgAD/wA//4AAHgAAAAAAAAA',
 'AAAAAAAAAAAAAADwHDnAABwAB4DwHDnAOBwAD8Dx//nAOBwAH+Dx//nAOBwAPP/wADnAOBwAOH/wPj/AOBwAOH/w/z/AOBwAcDjw57/AOBwAcDjww7nAfB/AcDjxw7nAfB/AcDjw47nAfB/AcD/w/znA7hwAOH/wfjnA7xwAOH/wADnB5xwAPPDwAAADx9wAH+DwB/8Hg9wAD8DwD/+HAZwAB4DwHgPCABwAAADwHAHAABwAAADwHgPAABwAAADwD/+AABwAAADwB/8AABwAAADwAAAAABwA',
 'AAAAAAAAAAAAAwDwAAPAAA4AH+DwDwPD/84AP//wDwPD/84AOH/wDwPD/84AeDjwDwPAPA4AcDjwDwPAPA4AcDjwH4PAfg4AOH/wH8PAfg4AP//wffPA/44AH+Dx+PvD5+4AD4Dw8HPHw84AAAAAxxPDgM4AB//wBwPAAAAAB//wBwPAcA4AAADwBwPAcA4AAADx//vAcA4AB//x//vAf/4AB//x/8PAf/4ABwAAAAPAcA4ABwAAAAPAcA4AB//wAAPAf/4AB//wAAPAf/4AB//wAAPAf/4A',
 'AAAAAAAAAAAAAHgAAAPAAA4AAHgADgPD/84AAHgADgPD/84AAHgADgPD/84AAPwADj/APA4AAf4ADz/APA4AA88AHz/Afg4AH4fgHwPAfg4APwPwP4PA/44AHADwe8PD5+4AAAAA+fPHw84AAAAB8PPDgM4Af//44GPAAAAAf//4gAPAcA4Af//4AAPAcA4AAHgAHAPAcA4AAHgAHAAAf/4AAHgAHAAAf/4AAHgAHAAAcA4AAHgAH//AcA4AAHgAH//Af/4AAHgAH//Af/4AAHgAAAAAf/4A',
 'AAAAAAAAH9/gAAOAH9/g//OAH5/g//OAA4Dg//OAA4DgDwOAA4DgDwOAA7jgH4OAB7ngH4OAADgAP+OAf//4+fuAf//58POAf//44DOAAHgAAAAAAHgAHAOAH//gHAOAH//gHAOAAHgAH/+AAHgAH/+AAPwAHAOAB/+AHAOAH8/gH/+AHwPgH/+AAABAH/+A',
 'AAAAAAAAAADwAAPAA4Dw//PAA4Dw//PAA4Dw//PAA4DwDgPAA4DwDx/AA4DwHx/AA8/wH5/AA8/wP8PAB8/weePAB8Dx8fPAB+Dx4HPADuDwwCPAHnDwAAAAPHzwH//AfDzwH//AeBzwH//AMAjwHAPAAADwHAPAAADwHAPAAADwH//AAADwH//AAADwH//A',
 'AAAAAAAAAAAAAAAAAAAAAA8AH//gf/+D/88AH//gf/+D/88AHgHgf/+D/88AHgHgAAOAOA8AHgHgAAOAPH8AH//gAAeAfH8AH//gAAeAfn8AH//gAAcA/w8AAAAAAAcB548AAAAAAAcHx88Af//5///ngc8Af//5///jAI8Af//5///gAAAAADgAAeAAf/8AADgAAeAAf/8AHDgAAeAAf/8AHAAAAeAAcA8AHAAAAeAAcA8AH//gAeAAcA8AH//gAeAAf/8AH//gAeAAf/8AAAAAAeAAf/8A',
 'AAAAAAAAAAAAAAHgAAAAAA8AD+Hgf/+D/88AH/Hgf/+D/88APHngf/+D/88AODngAAOAOA8AODngAAOAPH8AODngAAeAfH8AHvn4AAeAfn8AH/H4AAcA/w8AB8H4AAcB548AA4HgAAcHx88Af/3h///ngc8Af/3h///jAI8Af/Hh///gAAAAAAHgAeAAf/8AAAHgAeAAf/8ADgHgAeAAf/8ADgAAAeAAcA8ADgAAAeAAcA8AD//gAeAAcA8AD//gAeAAf/8AD//gAeAAf/8AAAAAAeAAf/8A',
 'AAAAAAAAAAAAAAAAAADwf/+AAOcAAHAAA8Dwf/+AAOcf/3AAD/Dwf/+D/Ocf/3AAH/jwAAOD/Ocf/3AAPDzwAAOD/OcA4HAAOBzwf/+DnOcA4H4AOBzwf/+DnOcB8H4AOBzweAADnOcB8H4AOBzweAADnP8D+HAAHDzwf/+DnP8HvnAAH/jwf/+DnP8Pn3AAD/Dwf/+DnOcfDnAAA8DwAAADnOcOAnAAAADx///jnOcIAHAAAADx///jnOcAf4AAf/7x///j/OcB/+AAf/7wDhwD/OcD//AAf/DwDhwAAOcDgHgAAADwDhwAAOcDgHgAAADwDhwAAOcDwHAAAADwDhwAAOcB//AAAADwDhwAAOcA/8AAAADwDhwAAAcAAAAA',
 'AAAAAAAAAAAAAAAAAADgAAcAABwAA5wAA4Dg4ccAABwAA5wAA4Dg4ccD/xwP+5wAA4Dg4ccD/xwP+5wAA8Dg/8fj/xwP+5wAA8Dg/8fgBxwAc5wAB8Dg4cfgBxwAc5wAB+Dg4ccABxwAc5wAD/Dg/8cADx+Af5wAHnjg/8cADh+A/5wAfHzgAAcAHh+A/5wAeBzgAAAAPBwB45wAMAjgP/8APBwDw5wAAADgP/8AeBwHg5wAAADgAAcB8BwPg5wABwDgAAcD4BwfA5wABwAAP/8HwBwcA5wABwAAP/8DgBwIA5wABwAAOAACABwAA5wAB//wOAAAABwAA5wAB//wP/+AABwAA5wAB//wP/+AABwAA5wAAAAAP/+AABwAABwA',
 'AAAAAAAAAAAAAAHADgeAAA8Af/nADgeD/88Af/nB//eD/88Af/nB//eD/88AA4H5//eAOA8AB8H4AAeAPH8AB8H4P4eAfH8AD+HAf8eAfn8AHvHA8eeA/w8AfH3A4Ofh548AfD3A4Ofnx88AcBnAcefngc8AIAAAf8eDAI8ADgHAP4eAAAAADgHADgeAf/8ADgHADgeAf/8AD//B//eAf/8AD//B//+AcA8ADgHB/8eAcA8ADgHAAAeAcA8AD//AAAeAf/8AD//AAAeAf/8AD//AAAeAf/8A',
 'AAAAAAAAAAAAAAAAAAHAAAAAAOcAAHAAAAHAf/+AAOcf/3AAP/HAf/+D/Ocf/3AAP/HAf/+D/Ocf/3AAP/HAAAOD/OcA4HAAAHHAAAODnOcA4H4AAHHAAAeDnOcB8H4AAHHAAAeDnOcB8H4AAPH4AAcDnP8D+HAAAOH4AAcDnP8HvnAAAeH4AAcDnP8Pn3AAA8HB///jnOcfDnAAA8HB///jnOcOAnAAB4HB///jnOcIAHAAHwHAAeADnOcAf4AAPgHAAeAD/OcB/+AAfAHAAeAD/OcD//AAOAHAAeAAAOcDgHgAIAHAAeAAAOcDgHgAAAHAAeAAAOcDwHAAAAHAAeAAAOcB//AAAAHAAeAAAOcA/8AAAAHAAeAAAAcAAAAA',
 'AAAAAAAAAAAAAAAAAAAAAADwAAcAAHcH//gAAPAAP/zwAAcAAHcH//g//PAAP/zx//cH/ncH//g//PAAP/zx//cH/ncA4cA//PAAA4Dx//cH/ncA4cADgPAAA4fwDgcAcHcA4cADx/AAA8fwDgcAcHcH//gHx/AAB8fwDgcAc/cH//gH5/AAD+DwDgfwc/cH//gP8PAADvDwHwfw8/cAAAAeePAAPnzwHwfw+Hcf//58fPAAfDzwH4cA+Hcf//54HPAAOBjwO4cB3Hcf//4wCPAAIADweccB3HcAHgAAAAAAAADw8ecD3ncAHgAH//AABwDx8PcHj3cH//gH//AABwAB4HcHBncH//gH//AABwAAwCcCAncH//gHAPAABwAAAAcAAHcHADgHAPAAB//wAAcAAHcHADgHAPAAB//wAAcAAHcH//gH//AAB//wAAcAAHcH//gH//AAAAAAAAcAAAcH//gH//AA',
 'AAAAAAAAAAAAAAHAAAOAAA8AD8HAAAOD/88AH+HA/+OD/88AP/HA/+OD/88AeHnA/+OAOA8AcDn4AeOAPH8AcDn4AcOAfH8AcDn4AcOAfn8AeHnAAcOA/w8AP/HAA8OB548AH+HAA4OHx88AB8HAB4OHgc8AAAHADwODAI8AAAAAHgOAAAAAD//APgOAf/8AD//A/AOAf/8AD//B8AOAf/8AAAHA4AOAcA8AAAHAgAOAcA8AAAHAAAOAcA8AAAHAAAOAf/8AAAHAAAOAf/8AAAHAAAOAf/8A',
 'AAAAAAAAAAAAAAAAAAAAA4HgAAcB//4AAHAADnAAA4Hh//cB//4AAHAADnAAf/3h//cB//4P/HA/7nAAf/3h//cAOHAP/HA/7nAAf/3gDgcAOHAP/HA/7nAAAAHgDgfgOHAAHHABznAAD+HgHwfh//4AHHABznAAH/HgHwfh//4AHHABznAAPHngP4cB//4APH4B/nAAODn4e+cAAAAAOH4D/nAAODn4+fcH//+AeH4D/nAAHHn58OcH//+A8HAHjnAAH/Hg4CcH//+A8HAPDnAAD+HggAcAB4AB4HAeDnAAA4HgB/gAB4AHwHA+DnAAA4HgH/4B//4PgHB8DnAAf/3gP/8B//4fAHBwDnAAf//gOAeB//4OAHAgDnAAf/HgOAeBwA4IAHAADnAAAAHgPAcBwA4AAHAADnAAAAHgH/8B//4AAHAADnAAAAHgD/wB//4AAHAADnAAAAHgAAAB//4AAHAAAHAA',
 'AAAAAAAAAAHAf/+AD8HAf/+AH+H4f/+AP/H4AAOAeHn4AAOAcDnAAAeAcDnAAAeAcDn4AAcAeHn5///gP/H5///gH+HB///gB8HAAeAAAAHAAeAAAAAAAeAAD//Af/+AD//Af/+AD//Af/+AAAHAAAOAAAHAAAOAAAHAAAOAAAHAAAOAAAHAAAOAAAHAAAOA',
 'AAAAAAAAA8DgAAcAA8DgAAcAA8Dg/+cAP/zg/+cAP/zg/+cAP/zgAOcAA8DgAOcAA8DgAOcAA8DgAOcAA8DgHOfgA8DgHOfgB+DgHOfgB+DgHGcAD3DgHAcAHnjgHAcAPD7h//cAfBzh//cAMAzh/8cAAADgAAcAAADgAAcAAADgAAcAAADgAAcAAADgAAcA',
 'AAAAAAAAAAAAA4HAAAPAAA8AA4HADwPA/w8Af/3AP8PB/48Af/3Af+PBw48Af/3A8PPDwc8AAAHA4HPBw48AD+HA4HPB/48AH/H44HPA/w8APHn44HPAAA8AODn4cPPAAO8AODnAf+PH/+8APHnAP8PH/+8AH/HADwPH3A8AD+HAAAPAHA8AAAHAAAPAHP8AAAHB//vA/P8ADgHB//vA4A8ADgAB/8PA4AAADgAAAAPA4AAAD//gAAPA//8AD//gAAPA//8AD//gAAPA//8AAAAAAAPAAAAA',
 'AAAAAAAAAAAAAAAAH//gAAAAAA8AADwAH//gf/+Dhw8D/DwAH//gf/+Dhw8H/jwAHgAAeAeDh/8HDjwAHgAAeAeD//8PBzwAHgAAf/+D//8HDjwAH//gf/+Dhw8H/jwAH//gAAADhw8D/DwAH//gAAADh/8AADwAAHgB///j//8AA7wAf//5///j//8f/7wAf//5///j/w8f/7wAf//4AeAAAA8fcDwAAAAAf/+AAA8AcDwAAf4Af/+AD/AAc/wAB/+AAAeAP/wD8/wAD8fAAAeAfn4DgDwAHgHgf/+A8A8DgAAAHgHgf/+A8A8DgAAAHgPAcAAAeB4D//wAD//Af/+Af/4D//wAA/8Af/+AH/gD//wAAAAAAAAAAAAAAAAA',
 'AAAAAAAAAAAAAAAAAA5wAAcAAA8AADwAAA5wAAcAPA8D/DwAOA5w/+cA/w8H/jwAOA5w/+cB/48HDjwAOA5w/+cDw88PBzwAOA5wAOcDgc8HDjwAOA5wAOcDgc8H/jwAOA5wAOcDgc8D/DwAOA/wAOcDgc8AADwAOA/wHOfhw88AA7wAOA/wHOfh/48f/7wAOA5wHOfg/w8f/7wAOA5wHGcAPA8fcDwAOA5wHAcAAA8AcDwAP+5wHAcAAA8Ac/wAP+5x//cH/+8D8/wAP+5x//cH/+8DgDwAAA5x/8cH/w8DgAAAAA5wAAcAAA8DgAAAAA5wAAcAAA8D//wAAA5wAAcAAA8D//wAAA5wAAcAAA8D//wAAABwAAcAAA8AAAAA',
 'AAAAAAAAAAAAAAAAAAAAAAAAAAcAABwAADwAAPAAAHgAHgcAABwA8DwP8PAAAHgAfwcD/5wD/Dwf+PAAAHgAf4cD/5wH/jwcOPAAAHgA88cD/5wPDzw8HPAAAPgA4ccAA5wOBzwcOPAAAPwBwccAA5wOBzwf+PAAAf4BwOcAA5wOBzwP8PAAA88BwOfwA5wOBzwAAPAAD4fBwOfwc5+HDzwADvAAPwPxwOfwc5+H/jx//vAAPgHxwOcAc5+D/Dx//vAAGHhhwccAcZwA8Dx9wPAAAHgA4ccAcBwAADwBwPAAAHgA88cAcBwAADwBz/AAAHgAf4cH/9wf/7wPz/AAAHgAfwcH/9wf/7wOAPAAf//4HgcH/xwf/DwOAAAAf//4AAcAABwAADwOAAAAf//4AAcAABwAADwP//AAAAAAAAcAABwAADwP//AAAAAAAAcAABwAADwP//AAAAAAAAcAABwAADwAAAAA',
 'AAAAAAAAAAAAAAAAAAHAAAcAAA8AADwAB8HAAAcAPA8D/DwAH+HA/+cA/w8H/jwAP/HA/+cB/48HDjwAOHnA/+cDw88PBzwAeDnAAOcDgc8HDjwAcDn4AOcDgc8H/jwAcDn4AOcDgc8D/DwAeDn4AOcDgc8AADwAOHnAHOfhw88AA7wAP/HAHOfh/48f/7wAH+HAHOfg/w8f/7wAB4HAHGcAPA8fcDwAAAHAHAcAAA8AcDwAAAHAHAcAAA8Ac/wADgHB//cH/+8D8/wADgAB//cH/+8DgDwADgAB/8cH/w8DgAAADgAAAAcAAA8DgAAAD//gAAcAAA8D//wAD//gAAcAAA8D//wAD//gAAcAAA8D//wAAAAAAAcAAA8AAAAA',
 'AAAAAAAAAAAAAAAAAAAADgeAAAAAAAAAAA5wDgeAAOcAADwAAA5x//eAcOcP/DwAf+5x//eAcOcP/DwAf+5wAAeAcOcP/DwAf+5wP4eAcOcOADwABw5wf8fgc+cOADwABw5w4Ofgc+cOADwABw5w8Ofg++cOADwABw/wf8eA+OcP/fwAD4/wH4eB3OcP/fwAD4/wDneD3ucP/fwAD45x//+HjucOADwAHc5x/8eHBucOADwAHe5wAAACAOcOADwAPP5wP/+AAOcOADwAeP5wP/+AcOcP/jwAcG5wAAeAcAcP/zwAIA5wP/+AcAAP4DwAAA5wP/+AcAAAADwAAA5wOAAAf/8AADwAAA5wP/+Af/8AADwAAA5wP/+Af/8AADwA',
 'AAAAAAAAAAAAAAAAAAAAAAAAAADwAAcAAA8AADgADnAAA8AAP/jw/8cD/w8P/zgHDnD/w8AAP/jw/8cD/w8P/zgHDnD/w8AAP/jw/8cD/w8P/zgHDnD/w8AAAHDwAccABw8A8DgHDnDgA8AAAHDwA8fgD38A8DgHPnDgA8AAAPfwA4fgDn8A8DgHPnDgA8AAAOfwB4fgHn8A8DgPvnDgA8AAAefwDwcAfA8B+DgPjnD/38AAB8DwPgcB+A8D/DgdznD/38AAD4Dw/AcH8A8Hnzg97nD/38AAfwDx+AcDwA8fDzh47nDgA8AAPADx4AcDAA8OBzhwbnDgA8AAMADwgAAAAAAIADggDnDgA8AAAADwD/wAf/8AADgADnDgA8AABwDwH/8Af/8BwDgHDnD/48AABwAAPA8AcA8BwAAHAHD/88AABwAAOAeAcA8BwAAHAAD+A8AABwAAOAeAcA8BwAAHAAAAA8AAB//wPA8AcA8B//wH//AAA8AAB//wH/8Af/8B//wH//AAA8AAB//wD/wAf/8B//wH//AAA8AAAAAAAAAAf/8AAAAAAAAAA8AA',
 'AAAAAAAAAAAAAAAAAAAAAADwAAAAAA4AADgAAPAAA8Dwf/+AAA4AADg//PAAD/Dwf/+D/44P/jg//PAAH/jwf/+D/44P/jg//PAAPDzwAAOD/44P/jgDgPAAOBzwAAOAB44AHjgDx/AAOBzwf/+ABw4AHDgHx/AAOBzwf/+ABw4AHDgH5/AAOBzwf/+ABw4AHDgP8PAAHDzwcAAADw4APDgeePAAH/jwcAAADg4AODh8fPAAD/Dwf/+AHg4AeDh4HPAAA8Dwf/+APA4A8DgwCPAAAADwf/+AeA4B4DgAAAAAAADwDhwA+A4D4DgH//AAf/7wDhwD8A4PwDgH//AAf/7wDhwHwA4fADgH//AAf/Dx///jgA4OADgHAPAAAADx///iAA4IADgHAPAAAADx///gAA4AADgHAPAAAADwAAAAAA4AADgH//AAAADwAAAAAA4AADgH//AAAADwAAAAAA4AADgH//AA',
 'AAAAAAAAAAAABwdwAAAAABwABwdwAeAH/9wAf+dwAeAH/9wAf+dwAeAH/9wAAAdwAeAAOBwAH59wAeAAOB+AP99wA/AAfB+AOP9wB/gAfB+AMOdwDzwA/hwAOedwHz4B75wAP8dw/h/D59wAD4dw+AfHw5wAAAAA8AODgJwAB//wAAACABwAB//wAAAAH+AAAABwAAAAf/gAAABwAAAA//wAB//x///g4B4AB//x///g4B4ABwAB///g8BwAB//4AAAAf/wAB//4AAAAP/AAAAAAAAAAAAAA',
 'AAAAAAAAAAAAAAAAAAcAAA8AA/8AAAcA/w8AB/+A/8cB/48ADwPA/8cBw48AHgHg/8cDwc8AHADgAccBw48AHADgAccB/48AHADgAccA/w8AHADgA8fgAA8AHgHgA4fgAO8AD8/AB4fn/+8AB/+ADwcH/+8AB/+ADwcH3A8AB4eAHgcAHA8AB4eAfAcAHP8AB4eA+AcA/P8AB4eB8AcA4A8Af//44AcA4AAAf//4gAcA4AAAf//4AAcA//8AAAAAAAcA//8AAAAAAAcA//8AAAAAAAcAAAAA',
 'AAAAAAAAAAAAAAAAAA5wAAHAAAAAAHAAAA5wf+HB//4f/3AAP+5wf+HB//4f/3AAP+5wf+HB//4f/3AAP+5wAOHB4AAA4HAAOA5wAOHB4AAA4H4AOA5wAOHB4AAB8H4AOA5wAOnB4AAB8H4AP8/x//nB4AAD+HAAP8/x//nB4AAHvnAAOA/x/wHB//4Pn3AAOA5wBwHB//4fDnAAOA5wBz/B//4OAnAAOA5wBz/AB4AIAHAAOA5wBwHAB4AAf4AAP+5wOAHAB4AB/+AAP+5wOAHAB4AD//AAP45wOAAH//+DgHgAAA5wOAAH//+DgHgAAA5wP//H//+DwHAAAA5wP//AAAAB//AAAA5wP//AAAAA/8AAAABwAAAAAAAAAAAA',
 'AAAAAAAAAAAAAAHgAAAAABwAP/Hgf/+H/9wAP/Hgf/+H/9wAP/Hgf/+H/9wAOAHgAAOAOBwAOAH4AAOAOB+AOAH4AAeAfB+AOAH4AAeAfB+AOA3gAAcA/hwAP/3gAAcB75wAP/3gAAcD59wAP4Hh///nw5wAAAHh///jgJwAADAB///iABwAA/8AAeAAH+AAB//AAeAAf/gADwPAAeAA//wADgHgAeAA4B4ADgHgAeAA4B4ADwPAAeAA8BwAB//AAeAAf/wAA/8AAeAAP/AAADgAAeAAAAAA',
 'AAAAAAAAAAAADgHgAAOAABwADgHg/8OH/9wAD//g/8OH/9wAD//g/8OH/9wADgHgAcOAOBwAD//gAcOAOB+AD//g/8OAfB+AAHgA/8OAfB+AAHgA4AOA/hwAf//44BOB75wAf//4//uD59wAf//4//uHw5wAAAAA/gODgJwAH//gAAOCABwAH//gA/wAH+AAAAHgD/8Af/gAAAHgH9+A//wAH//gPAPA4B4AH//gPAPA4B4AHAAAHAeA8BwAH//gH/+Af/wAH//gB/4AP/AAAAAAAGAAAAAA',
 'AAAAAAAAAAAAAAHAAAAAABwAP/HAf/+H/9wAP/HAf/+H/9wAP/HAf/+H/9wAOAHAAAOAOBwAOAH4AAOAOB+AP/H4AAeAfB+AP/H4AAeAfB+AOAHAAAcA/hwAOAHAAAcB75wAP/3AAAcD59wAP/3B///nw5wAPwHB///jgJwAAAAB///iABwAD//AAeAAH+AAD//AAeAAf/gAD//AAeAA//wAAAHAAeAA4B4AAAHAAeAA4B4AAAHAAeAA8BwAAAHAAeAAf/wAAAHAAeAAP/AAAAHAAeAAAAAA',
 'AAAAAAAAAAAAAAAAAAAAA4DgADnB//4AAAAAAcAAA4DgADnB//4H//h//cAAA4Dg4DnB//4H//h//cAAA8Dg4DnAAB4H//h//cAAA8Dg4DnAAB4A4cADgcAAB8Dg4DnADx4A4cADgfgAB+Dg4DnADxwA4cAHwfgAHvDg4DnADwAA4cAHwfgAPnzg4D/ADwAA4cAP4cAAfDzg4D/H//+A4cAe+cAAOBjg4D/H//+A4cA+fcAAIADg4DnAAAAH//h8OcAAAAAA4DnAAAAH//g4CcAAB//g4DnB//4H//ggAcAAB//g/7nB//4AAAAB/gAAAADg/7nAAB4AAAAH/4AAB//g/7nB//4AAAAP/8AAB//gADnB//4f//4OAeAABwAAADnBwAAf//4OAeAABwAAADnBwAAf//4PAcAAB//wADnB//4AAAAH/8AAB//wADnB//4AAAAD/wAAB//wAAHAAAAAAAAAAAAA',
 'AAAAAAAAAAAAAAAAAADgAAAAABwAAdwAAADgf/+AABwAAdwAP/jgf/+D/xwf+dwAP/jgf/+D/xwf+dwAP/jgAeAD/xwf+dwAADjgAeAABxwOcdwAADjgAeAABxwOcdwAAHDgA/AABxwOcdwAf/DgB/gH/x+Od9wAP/DgDzwH/h+Od9wAPPDgPz8HDh+Od9wAAODg/g/AHhwOcdwAAeDg+AfAPBwOcdwAA8DgYACAeBwOcdwAB4DgAAAA+BwOddwAHwDgAAAB8Bwf/dwAPgDgAAAH4Bwf/dwAPADh///ngBwfAdwAMADh///jABwAAdwAAADh///gABwAAdwAAADgAAAAABwAAdwAAADgAAAAABwAAdwAAADgAAAAABwAABwA',
 'AAAAAAAAAAAAAAAAAAHADgeAABwAAdwAP/HADgeAABwAAdwAP/HB//eD/xwf+dwAP/HB//eD/xwf+dwAOHHB//eD/xwf+dwAOHHAAAeABxwOcdwAOHH4P4eABxwOcdwAOHH4f8eABxwOcdwAOHH48eeH/x+Od9wAOHHA4Ofn/h+Od9wAP/HA4OfnDh+Od9wAP/HAcefgHhwOcdwAP/HAf8eAPBwOcdwAAAHAP4eAeBwOcdwAAAHADgeA+BwOddwADgHADgeB8Bwf/dwADgAB//eH4Bwf/dwADgAB//+HgBwfAdwADgAB/8eDABwAAdwAD//gAAeAABwAAdwAD//gAAeAABwAAdwAD//gAAeAABwAAdwAAAAAAAeAABwAABwA',
 'AAAAAAAAAAAAAAAAAAAAAAAAADnAAA8AHgAAAcAAHAAAADnAfA8AHgB//cAAHAAA/znB/g8AHgB//cAAHAAA/znD//8APwB//cAAHAAA/znDh/8Af4ADgcAAHAAABznHg/8D8/ADgfgAHAAABznHA48P4fwHwfgAHAAABznHA48HgHgHwfgAHAAA/z/Hg/8AAAAP4cAAH//g/z/Dh/8AAAAe+cAAH//g/z/D//8f//4+fcAAH//g4DnB/g8f//58OcAAAHgA4DnAeA8AAAA4CcAAAHgA4DnAAA8HAHggAcAAAHgA4LnAAA8HAHgB/gAAAHgA/7nAcA8HAHgH/4AAAHgA/7nAcAAH//gP/8AAf//4/DnAcAAH//gOAeAAf//4ADnAcAAHAHgOAeAAf//4ADnAf/8HAHgPAcAAAAAAADnAf/8H//gH/8AAAAAAADnAf/8H//gD/wAAAAAAAAHAAAAH//gAAAAA',
 'AAAAAAAAADAAHDnAA/8AHDnAD//B//nAHwHh//nAHADgADnAHADgPj/AHwPg/z/AD//A57/AA/+Aw7nAAHABw7nAAAAA47nAf//4/znAf//4fjnAf//4ADnAAAAAAAAAHgAAB/8AHgAAD/+AHgAAHgPAHgAAHAHAH//gHgPAH//gD/+AH//gB/8AAAAAAAAA',
 'AAAAAAAAAAAAAAAAAAAAADAAAAPAHA8H//gf/+AAA/8B/+PAHA8H//gf/+AAD//B/+PD/88H//gf/+AAHwPB/+/D/88AADgAAOAAHgHgc4/AHA8AADgAAOAAHADgc4/APA8AAHgAAeAAHgHgc4PAPg8AAHgAAeAAHwPAc4PAfw8AAHAAAcAAD//Ac4/B9+8f//5///gAA/8Ac4/D488f//5///gAAHAAc//Bwc8f//5///gAAAAB//PAAA8AAAAAeAAAf//5//PAB+8AAAAAeAAAf//5/8PH/+8HgHgAeAAAf//4AAPH/88HgHgf/+AAAHgAHAPAHA8H//gf/+AAAHgAHAPAHA8H//gf/+AAAHgAHAAAHA8HgHgAAOAAAHgAHAAAHA8HgHgAAOAAAHgAH//AHA8HgHgAAOAAAHgAH//AHA8H//gAAOAAAHgAH//AHA8H//gAAOAAAHgAAAAAAA8H//gAAOAA',
 'AAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAADgAAAAAH//gD/wAH+AAADgAeAAAH//gP/8Af/gf/zgAeAAAAAHgfA8A//wf/zgAeAAAAAHgeAeB4B4f/zgAeAAAAAHgcAOBwA4HnDgAeAAAAPHAeAeBwA4HnDgA/AAAAPHAfA8BwA4HnDgB/gAAAPDAP/8BwA4HnDgDzwAAAPAAD/wB4B4HnDgHz4AAf//4AcAA8DwHnDg/h/AAf//4AAAAf/gHnDg+AfAAf//5///gP/AHnDg8AOAAAAAB///gB4AHnDgAAAAAAf4B///gB4AHnbgAAAAAD/+ADhwAB4Af/7gAAAAAD4fADhwAB4Af/7gAAAAAHAHgDhwH//+fgDh///gAHADgDhwH//+AADh///gAHgPADhwH//+AADh///gAD//ADhwAAAAAADgAAAAAA/8ADhwAAAAAADgAAAAAAAAADhwAAAAAADgAAAAA',
 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAPAAA4AAHAAB3AAAHgA/8PD/44AAHAAB3AAAHgA/8PD/44P/HB/53AAAHgA/8PD/44P/HB/53AAAHgA4APDgA4P/HB/53AAAHgA4APDgA4AHHA5x3AAAPwA4APDgA4AHHA5x3AAAf4A4APDgA4AHHA5x3AAA88A/9/DgA4f/H4533AAB8+A/9/DgA4f+H4533AAP4fw/9/DgA4cOH4533AAPgHw4APDgA4AeHA5x3AAPADg4APDgA4A8HA5x3AAAAAA4APDgA4B4HA5x3AAAAAA4APD/+4D4HA513AAAAAA/+PD/+4HwHB/93AAAAAA//PD/84fgHB/93AAf//4/gPAAA4eAHB8B3AAf//4AAPAAA4MAHAAB3AAf//4AAPAAA4AAHAAB3AAAAAAAAPAAA4AAHAAB3AAAAAAAAPAAA4AAHAAB3AA',
 'AAAAAAAAAAAAAAAAAADgAAAAOAAAAAAAAADgAeAAOBwAADwAP/jgAeAH/9wD/DwAP/jgA/AH/9wH/jwAP/jgB/gH/9wHDjwAODjgHz4AABwPBzwAODjg/h/AfB+HDjwAODjgeAeB/x+H/jwAODjgAACD75+D/DwAODjh///jg5wAADwAODjh///jg5wAA7wAODjh///jx5wf/7wAODjgAeAB/xwf/7wAODjgAeAA/hwfcDwAODjgf/+AABwAcDwAP/jgf/+AAAAAc/wAP/jgAAeA//wD8/wAP/jgAAeA//wDgDwAAADgf/+A//wDgAAAAADgf/+AABwDgAAAAADgcAAAABwD//wAAADgf/+AABwD//wAAADgf/+AABwD//wA',
 'AAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAf4AAAcAOBwAADwAB/+APwcH/9wD/DwAD8/Af4cH/9wH/jwAHgHg/8cH/9wHDjwAHADh4ecAABwPBzwAHgHhwOfgfB+HDjwAD8/BwOfh/x+H/jwAB/+BwOfj75+D/DwAAf4B4ecDg5wAADwAAAAA/8cDg5wAA7wAAAAAf4cDx5wf/7wAf//4HwcB/xwf/7wAf//4AAcA/hwfcDwAAAAAAAAAABwAcDwAH//gP/8AAAAAc/wAH//gP/8A//wD8/wAH//gP/8A//wDgDwAHADgAAcA//wDgAAAHADgAAcAABwDgAAAHADgAAcAABwD//wAH//gAAcAABwD//wAH//gAAcAABwD//wA',
 'AAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAADwAAPAOBwAADwAD8DwHgPH/9wD/DwAH//wPwPH/9wH/jwAP//wf4PH/9wHDjwAOH/w88PAABwPBzwAcDjw4cPAfB+HDjwAcDjw4cPB/x+H/jwAcDjx4OPD75+D/DwAOH/xwP/Dg5wAADwAP//xwP/Dg5wAA7wAH//xwP/Dx5wf/7wAB8DxwOPB/xwf/7wAAADw4cPA/hwfcDwAAAAA4cPAABwAcDwAAf+A88PAAAAAc/wAB//gf4PA//wD8/wAB4HgPwPA//wDgDwADwDwHgPA//wDgAAADwDwAAPAABwDgAAAB4HgAAPAABwD//wAB//gAAPAABwD//wAAf+AAAPAABwD//wA',
 'AAAAAAAAAAAAH//gAAPAOA4AH//gDgPAOA4AH//gDgPAOA4AHgAADgPAPA4AHgAADgPAPA4AHgAADgPAfA4AH//gDgPAfg4AH//gDz/B7w4AH//gDz/D584AAHgAHz/Hw84AAHgAHwPDgY4Af//4H4PCAA4Af//4O4PAAAAAf//4ecPAf/4AAAAA8fPAf/4AH//h8PPAAA4AH//h4HPAf/4AH//gwCPAf/4AAADgAAPAcAAAAADgAAPAcAAAAADgAAPAf/8AAADgAAPAf/8AAADgAAPAf/8A',
 'AAAAAAAAAAAAAADgAB3AAAAAB8DgHB3AB4AAH+DgHB3AB4AAP/DgHB3AB4AAOHjgHB3AB4AAeDjgHB3AD4AAcDjgPh3AD8AAcDjgPh3AH+AAeDjgd53APPAAPHjh99/A+HwAP/Dh45/D8D8AH+Dg3J/D4B8AB4DgHB3Bh4YAAADgHB3AB4AABwDgHB3AB4AABwDh/93AB4AABwAB/93AB4AABwAB/x3H//+ABwAAAB3H//+AB//wAB3H//+AB//wAB3AAAAAB//wAB3AAAAAAAAAAAHAAAAA',
 'AAAAAAAAAAAAAAcAH//g4ccAH//g4ccAAAHg4ccAAAHg/8cAAAHg/8fgAPHA4cfgAPHA4cfgAPDA4ccAAPAA4ccAf//4/8cAf//4/8cAf//4AAcAAAAAAAAAAf4AB/gAD/+AH/4AD4fAP/8AHAHgOAeAHADgOAeAHgPAPAcAD//AH/8AA/8AD/wAAAAAAAAA',
]
// Local shop kits. Lettering is geometry so GLB, STL and the live view agree.
function storefront(id,{P,B,E,R,C,add,hd,paint}){
 const group=Math.floor(id/10),j=id%10,S=[-1,1],pi=Math.PI
 const ivory='fff6df',milk='f6f7ee',coal='26313c',steel='83959d',wood='a56538',oak='dba565',amber='ffdf9e',glass='39677d',leaf='4e8957',red='dc4237'
 const accents=['18745f','86452f','993723','af343b','186997','236489','b96731','128077','4d429a','225285']
 const accent=paint||(j?['247e87','a94b43','b2622c','306b9b','8f5352','537644','305f6d','994773','6154a1','345847'][(id*7+group)%10]:accents[group])
 const dining=group>=1&&group<=3,auto=group===4,fuel=id===40||id===49,upper=group>=7&&j!==0||[44,45,60,66,67,90].includes(id)
 const w=fuel?12:auto?10.2:6.3+j%4*.83,d=auto?6:4.6+(j%3)*.53,h=4.2+(j%3)*.19,L=w/2,Z=d/2
 const wall=[milk,'f4dec2','d6b08e','eac4a1','c1c9ce','f2eedb','d7c7b0',milk,'b4bbca','d3d8d6'][group]
 const pole=(c,x,z,y,h,r,r2=r)=>R(c,[x,y,z],[x,y+h,z],r,r2)
 function planter(x,z,size=.38){
  pole(wood,x,z,.11,.49,size*.61,size)
  E(leaf,x,.77,z,size*1.09,.371,size)
  for(const f of S)E('80a955',x+size*.45*f,.92,z,size*.43,.244,size*.53)
 }
 function label(y,z,unit=.032){
  const bits=atob(signs[id]),cols=bits.length/3,p=Math.min(unit,(w-1.1)/cols)
  for(let v=0;v<24;v++){
   let start=-1
   for(let u=0;u<=cols;u++){
    const lit=u<cols&&(bits.charCodeAt(v*cols/8+(u>>3))&(128>>(u%8)))
    if(lit&&start===-1)start=u
    if(!lit&&start>=0){
     B(milk,(start+u-cols)*p/2,y+(11.5-v)*p,z,(u-start)*p,p*1.005,.027)
     start=-1
    }
   }
  }
 }
 function panes(x,y,z,width,height,count){
  B(coal,x,y,z,width+.09,height+.084,.104)
  const span=width/count
  for(let n=0;n<count;n++){
   const X=x-width/2+span*(n+.5)
   B(n%3===2?'47778a':glass,X,y,z+.061,span-.066,height-.062,.045)
   B('82b7c9',X,y+height*.319,z+.089,span-.079,.038,.021)
   if(hd)B('7096a2',X-span*.33,y,z+.088,.044,height*.77,.01,0,0,-.085)
  }
  B(steel,x,y-height/2,z+.067,width+.143,.107,.194)
 }
 const front=Z+.13
 B('bcb7ad',0,.056,fuel?3:.78,w+.61,.112,d+(fuel?7:2.24))
 B(wall,0,h/2,0,w,h,d)
 B(coal,0,.214,0,w+.055,.222,d+.06)
 B(coal,0,h,0,w+.261,.17,d+.299)
 for(const s of S){
  B(accent,s*(L-.126),h*.5,Z,.259,h,.218)
  for(let f=0;f<3;f++){
   const z=(f-1)*d*.279
   B(coal,s*(L+.02),1.75,z,.094,1.78,d*.206)
   B(glass,s*(L+.072),1.75,z,.044,1.63,d*.177)
   B(steel,s*(L+.107),1.98,z,.032,.05,d*.189)
  }
 }
 const bay=auto&&[1,2,3,8].includes(j)
 const door=bay?L-1.29:[0,-1,1][j%3]*(L-1.4)
 if(bay){
  B(coal,-1,1.661,Z+.046,w-2.76,3.06,.136)
  for(let n=0;n<2;n++){
   const x=-1+(n-.5)*3.56
   B(steel,x,1.669,front,3.301,2.901,.073)
   for(let f=0;f<13;f++)B('abb6bc',x,.294+f*.216,front+.057,3.294,.038,.05)
   panes(x,2.126,front+.113,2.962,.447,4)
   if(j===1)for(const s of S)pole('267fba',x+s*1.31,front+.53,.11,2.428,.266)
  }
 }else if(!door){
  for(const s of S)panes(s*(L+.55)/2,1.591,Z+.043,L-1.365,2.34,2)
 }else panes(-Math.sign(door)*.99,1.591,Z+.043,w-2.76,2.34,3+j%2)
 panes(door,1.455,Z+.084,1.54,2.583,2)
 for(const s of S)B('dadbd0',door+s*.134,1.342,Z+.236,.041,.438,.062)
 B(accent,0,h-.663,Z+.102,w+.078,1.039,.29)
 if(hd){
  B(coal,0,h-.105,Z+.17,w+.15,.066,.49)
  B(amber,0,h-.15,Z+.286,w-.09,.028,.054)
  for(const s of S){
   B(steel,s*(L-.064),1.61,Z+.08,.108,3,.186)
   for(let l=0;l<5;l++)B(coal,s*(L+.02),.51+l*.527,0,.05,.027,d-.06)
  }
  B(coal,door,.14,Z+.445,1.61,.032,.61)
  for(let j=-6;j<=6;j++)B(steel,door+j*.116,.16,Z+.445,.023,.012,.56)
 }
 if(hd){
  const top=h+(upper?3.05:.34)
  if(group===1||group===3){
   const span=w*.33
   for(const s of S){
    P('arch',ivory,s*(L+.14),1.79,0,d*.72,2.37,.28,0,Math.PI/2,0)
    P('column',oak,s*(L-.15),1.56,Z+.36,.246,2.94,.246)
   }
   if(![11,15,16,31,32].includes(id)){
    P('peak',wall,0,h+.97,0,w+.16,1.95,d+.3)
    for(const s of S)B('94462f',s*w*.25,h+1,0,Math.hypot(w/2,2)+.44,.16,d+.72,0,0,-s*Math.atan2(2,w/2))
    P('arch',coal,0,h+.71,Z+.18,span*.57,1.14,.21)
    B(oak,0,h+.27,Z+.14,span*.69,.116,.31)
   }
  }else if(group===0){
   P('panel',accent,0,top+.22,.03,w+.42,.45,d+.48)
   for(const s of S)B(amber,0,top+.22,s*(Z+.25),w+.27,.09,.057)
  }else if(auto){
   for(const s of S){
    P('panel',coal,s*L,2.25,Z+.27,.51,4.5,.61)
    for(let i=0;i<3;i++)B(amber,s*L,3.55+i*.19,Z+.59,.36,.08,.066)
   }
  }else if(group===7||group===9){
   for(let i=0;i<4;i++)P('column',ivory,(i-1.5)*(w-.5)/3,1.56,Z+.51,.38,2.98,.4)
   P('peak',accent,0,top+.67,0,w+.31,1.43,d+.38)
   P('peak',ivory,0,top+.52,Z+.21,w*.82,1.026,.16)
  }else if(group===5||group===6||group===8){
   for(const s of S)for(let i=0;i<5;i++)B(i%2?oak:wood,s*(L+.18),top/2,-Z+i*.16,.29,top,.076)
   P('panel',coal,0,top+.09,0,w+.61,.16,d+.56)
  }
  if(!fuel)for(const s of S){
   const x=s*(L-.39)
   B(coal,x,2.44,Z+.34,.08,.09,.58)
   P('soft',amber,x,2.23,Z+.58,.22,.391,.22)
   P('hip',coal,x,2.48,Z+.58,.31,.158,.31)
  }
 }
 label(h-.666,Z+.27)
 if(hd){
  B(coal,0,h-.118,Z+.34,w+.16,.071,.67)
  B(amber,0,h-.19,Z+.61,w-.15,.043,.057)
  for(const s of S){
   for(let i=0;i<Math.floor(d/.82);i++)B('808681',s*(L+.018),h/2,-Z+.28+i*.82,.04,h-.15,.022)
   B(steel,s*(L-.11),1.52,Z+.221,.055,2.91,.064)
  }
  B(accent,L-.48,h-.36,Z+.91,.77,2.06,.25)
  for(const l of [h-.84,h+.25])B(coal,L-.48,l,Z+.45,.09,.08,.89)
  lettering(signs[id],(c,...v)=>add(c,new T.BoxGeometry(...v.slice(3)),...v.slice(0,3)),L-.48,h-.36,Z+1.06,.68,1.86,milk,true)
 }
 if(upper){
  B(wall,0,h+1.447,0,w,2.81,d)
  panes(0,h+1.473,Z+.047,w-.822,1.658,4+j%3)
  B(accent,0,h+2.874,0,w+.385,.247,d+.41)
  for(const s of S)for(const t of [-1,0,1])B(glass,s*(L+.022),h+1.51,t*1.328,.069,1.653,1.109)
 }else if(group===2||[11,15,16,21,31,32,59].includes(id)){
  for(const s of S){
   B(group===2?coal:wood,0,h+.463,s*Z*.54,w+.545,.224,Z*1.189,s*.344)
   for(let f=-7;f<=7;f++)B(group===2?steel:oak,f*w/15,h+.578,s*Z*.54,.07,.044,Z*1.18,s*.344)
  }
  B(wood,0,h+.4,0,w-.373,.786,.59)
 }else{
  for(const s of S)B(wall,s*(L-.069),h+.19,0,.128,.288,d)
  B(wall,0,h+.19,Z-.052,w,.288,.142)
   B(steel,group===1||group===3?0:L*.526,h+.386,-.671,1.36,.608,.89)
  for(let f=0;f<6;f++)B(coal,group===1||group===3?0:L*.526,h+.18+f*.083,-.211,1.187,.032,.027)
 }
 if(fuel){
  const z=Z+3.619
  B(milk,0,4.6,z,w+.32,.37,5.13)
  B(accent,0,4.737,z,w+.39,.658,5.18)
  for(const s of S){
   const x=s*3
   B(coal,x,.202,z,1.44,.19,3.72)
   B(steel,x,2.326,z,.411,4.533,.409)
   for(const f of S){
    B(milk,x,1.205,z+f,1.078,1.903,.656)
    B(accent,x,.617,z+f,1.111,.672,.682)
    B(coal,x,1.618,z+f+.342,.782,.478,.044)
    B(amber,x,1.672,z+f+.367,.497,.135,.016)
    for(const t of S)C(coal,.042,[x+t*.51,1.98,z+f],[x+t*.784,.707,z+f],[x+t*.613,.529,z+f+.196],[x+t*.485,1.377,z+f+.367])
   }
  }
  label(4.737,z+2.608,.023)
 }else if(!auto&&group!==7){
  const stripe=group===1||group===3||j===9
  for(let f=0;f<15;f++){
   const x=(f-7)*w/15,c=stripe&&f%2?ivory:accent
   B(c,x,2.902,Z+.671,w/15+.004,.088,1.182,.265)
   B(c,x,2.666,Z+1.231,w/15,.222,.069)
  }
 }
 if(dining){
  const x=door>0?-L+.998:L-.998,z=Z+1.033
  pole(coal,x,z,.118,.748,.056);pole(wood,x,z,.85,.077,.52)
  for(const s of S){
   pole(coal,x+s*.75,z,.126,.399,.046);pole(oak,x+s*.75,z,.509,.087,.262)
   B(wood,x+s*.947,.747,z,.065,.46,.422)
  }
  if(group===1){pole(ivory,x,z,.93,.22,.096,.132);pole(wood,x,z,1.151,.01,.113)}
  else E(ivory,x,.944,z,.258,.078,.26)
  planter(-Math.sign(x)*(L-.438),Z+.637)
  if(group===2)for(const s of S){
   const x=s*(L-.29)
   pole(coal,x,Z+.53,2.338,.532,.013);E(red,x,2.128,Z+.53,.185,.318,.184)
   for(const y of [1.884,2.362])pole(coal,x,Z+.53,y,.049,.139)
  }
 }else if(group===0||group===6||id===59){
  for(const s of S){
   const x=s*(L-.922)
   if(Math.abs(x-door)<1.36)continue
   B(wood,x,.515,Z+.67,1.437,.786,.721)
   for(let f=0;f<3;f++)B(oak,x,.291+f*.273,Z+1.039,1.44,.094,.03)
   for(let f=0;f<6;f++)for(let u=0;u<2;u++){
    const c=[red,'ecb737',leaf,'4c7798','e98449'][(f+j+u)%5],X=x+(f-2.5)*.215
    if(group===0&&j>0||id===59)E(c,X,.981,Z+.51+u*.298,.103,.119,.11)
    else B(c,X,1.078,Z+.51+u*.298,.174,.318+.075*(f%2),.193)
   }
  }
  if(!id)for(const s of S)B(s<0?'eca622':'68b7cd',0,3.568+s*.435,Z+.264,w,.067,.026)
 }else if(group===7){
  for(const s of S)B('35c48c',L-.793,h-.67,Z+.298,s<0?.747:.226,s>0?.747:.226,.081)
  planter(-L+.526,Z+.633)
 }else if(auto&&!fuel){
  if(j!==1)for(let f=0;f<3;f++)add(coal,new T.TorusGeometry(.329,.11,8,22),-L+.65,.24+f*.226,Z+.85,pi/2)
 }else{
  planter(door<0?L-.598:-L+.598,Z+.88)
  if(group===9)for(const s of S)B(steel,s*(L-.186),1.69,Z+.227,.244,3.108,.32)
  if(id===52)for(let f=0;f<8;f++)pole(f%2?red:milk,-L+.358,Z+.402,1.208+f*.163,.166,.133)
 }
 // Distinct street frontage displays and equipment.
 if(id===10||id===16||id===19){
  const x=-L+.634,z=Z+.62
  pole(wood,x,z,.11,.09,.378);pole(ivory,x,z,.192,.61,.248,.346)
  pole('542f25',x,z,.797,.012,.309)
  C(ivory,.045,[x-.27,.681,z],[x-.546,.601,z],[x-.48,.364,z],[x-.214,.325,z])
 }
 if(group===1&&j!==0&&j!==6&&j!==9){
  const x=door>0?-1.25:1.24
  for(let l=0;l<3;l++){
   B(oak,x,.621+l*.378,Z+.285,1.117,.057,.46)
   for(const s of S)E([oak,'e09987',ivory][l],x+s*.253,.726+l*.378,Z+.243,.206,.13,.148)
  }
 }
 if(id===46||id===47){
  for(const s of S){
   add(coal,new T.TorusGeometry(.421,.05,7,22),s*.744,.597,Z+.97)
   for(let f=0;f<6;f++)R(steel,[s*.744,.597,Z+.97],[s*.744+.42*Math.cos(f*1.047),.597+.42*Math.sin(f*1.047),Z+.97],.01)
   R(red,[s*.744,.597,Z+.97],[0,.515,Z+.97],.039)
   R(red,[s*.744,.597,Z+.97],[s*.438,1.255,Z+.97],.036)
  }
  R(red,[-.463,1.117,Z+.97],[.497,1.117,Z+.97],.043)
  R(red,[0,.515,Z+.97],[.497,1.117,Z+.97],.033)
  B(coal,-.438,1.273,Z+.97,.349,.074,.119)
 }
 if(group===8){
  const x=L-.857
  for(const s of S)R(steel,[x+s*.35,h-.66,Z+.325],[x+s*.35,h-.66,Z+.526],.151)
  R(ivory,[x-.47,h-.66,Z+.421],[x+.47,h-.66,Z+.421],.055)
 }
 if(group===9&&upper){
  for(const s of S)pole(steel,s*(L-.44),Z+.419,.124,2.972,.151)
  for(let t=0;t<3;t++)B('a6aba7',door,.149+t*.071,Z+1.012-t*.319,2.052,.069,.382)
 }
}

