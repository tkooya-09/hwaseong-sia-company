import * as T from '../src/game/three.module.js'
import {paints} from './models.js?v=hd2'
export const sculpted=k=>k<10||k>=40&&k<65
// Merge parts of the same surface in local coordinates for the viewer, exports and drive.
export function sculpt({k,n=1,color,hd=true,f,solar,balcony}){
 const bins=new Map(),root=new T.Group(),steps=hd?18:10
 const paint=paints[color],a=(n-1)%10,b=Math.floor((n-1)/10),sides=[-1,1]
 let seed=n*311+k
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function add(c,g,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  if(!bins.has(c))bins.set(c,{p:[],q:[],i:[]})
  const {p,q,i}=bins.get(c),base=p.length/3
  if(rx||ry||rz)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)))
  const v=g.attributes.position.array
  for(let l=0;l<v.length;l+=3)p.push(v[l]+x,v[l+1]+y,v[l+2]+z)
  for(const num of g.attributes.normal.array)q.push(num)
  for(const j of g.index.array)i.push(base+j)
  g.dispose()
 }
 const box=(c,x,y,z,w,h,d,...r)=>add(c,new T.BoxGeometry(w,h,d),x,y,z,...r)
 const egg=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0,res=steps)=>add(c,new T.SphereGeometry(1,res,Math.max(5,Math.floor(res*.7))).scale(w,h,d),x,y,z,rx,ry,rz)
 function rod(c,A,B,r,end=r){
  const v=new T.Vector3(...B).sub(new T.Vector3(...A))
  const g=new T.CylinderGeometry(end,r,v.length(),hd?12:7)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
  add(c,g,...A.map((x,i)=>(x+B[i])/2))
 }
 function curve(c,r,...points){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  add(c,new T.TubeGeometry(path,points.length*(hd?4:2),r,hd?8:5,false))
 }
 const dark='211d20',milk='fff4dc',eye='101215',pink='e59285'
 let scale=[1,1,1]
 if(k<10){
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
  box(stone,-W*.28,H+1.32,-1.1,4.1,2.1,3.2)
  box(trim,-W*.28,H+2.43,-1.1,4.4,.2,3.42)
  for(let j=0;j<3;j++){
   const x=W*.1+j*1.82
   box(silver,x,H+.85,-2,1.54,1,1.72)
   rod(metal,[x,H+1.35,-2],[x,H+1.46,-2],.59)
   for(let l=-2;l<=2;l++)box(silver,x,H+1.47,-2+l*.18,.89,.03,.043)
  }
  if(solar||k===2)for(let j=-3;j<=3;j++)for(let l=0;l<2;l++){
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
 }else{
  const ix=k-40
  const coat=paint||'bc7840 96948c eae1d4 714934 f7f2e2 cc6226 c78a45 e17b23 e9a095 ece7d7 f5efe3 885132 e9b65c 858992 b77b4b f9f6ea 83747a 86827e 212933 82523c f7d15a 88634a 64834c 6c9f37 a35129'.split(' ')[ix]
  const mark='54321f',horn='ede1bd',black='282526'
  const unit=[.29,.19,.17,.87,.74,.29,.69,.68,.52,.49,.78,.83,1.26,1.15,.72,.75,.91,.92,.39,.23,.076,.26,.21,.083,.137][ix]*(.91+a*.02)
  scale=[unit*(.95+b*.012),unit,unit*(1.05-b*.01)]
  const dot=(x,y,z,r)=>{
   egg(eye,x,y,z,r,r*1.11,r*.83)
   egg('ffffff',x-r*.24,y+r*.42,z+r*.73,r*.26,r*.26,r*.2,0,0,0,8)
  }
  if(k>=58&&k<=61){
   const duck=k===59,owl=k===61,chick=k===60
   const y=duck?1.43:1.74,z=duck?.72:.18
   egg(coat,0,.94,0,.56,duck?.51:.81,duck?.9:.54)
   egg(k===58?milk:chick?'ffe695':'c49665',0,.93,.25,.461,.65,.365)
   egg(duck?'18594c':coat,0,y,z,owl?.68:.48,owl?.56:.47,.485)
   if(duck)rod(milk,[0,1.13,.6],[0,1.2,.6],.365)
   for(const d of sides){
    egg(coat,d*.51,.97,-.08,.156,.62,.31,duck?1.26:-.17,0,d*.18)
    if(owl){
     egg(milk,d*.267,y,z+.358,.314,.342,.135)
     egg('edab33',d*.267,y,z+.471,.17,.17,.061)
     rod(coat,[d*.41,y+.28,z],[d*.64,y+.74,z],.2,.01)
    }
    dot(d*(owl?.267:.226),y+.024,z+(owl?.53:.407),owl?.112:.071)
    rod('dc8422',[d*.21,.1,0],[d*.21,.57,0],.058)
    for(let j=-1;j<=1;j++)rod('eb9024',[d*.21,.07,.02],[d*.21+j*.134,.045,.34],.074,.037)
    if(hd)for(let j=0;j<5;j++)egg(k===58?'354050':coat,d*.62,.77+j*.057,-.28+j*.09,.045,.32,.069,duck?1.29:-.2)
   }
   egg('eda332',0,y-.094,z+.545,duck?.244:.129,.089,duck?.35:.171,.24)
   egg('b95e17',0,y-.162,z+.515,duck?.218:.105,.058,duck?.32:.143,.23)
  }else if(k===62||k===63){
   const frog=k===63
   egg(coat,0,.51,0,.71,.47,.92)
   egg(frog?'d5df92':'dfa55e',0,.302,0,.677,.27,.87)
   egg(coat,0,.67,.82,frog?.675:.328,.329,.414)
   for(const d of sides){
    const x=d*(frog?.41:.194)
    egg(coat,x,.88,.98,.162,.17,.153)
    egg('e1ac39',x,.912,1.07,.117,.12,.086)
    dot(x,.916,1.133,.077)
    egg(coat,d*.625,.366,-.43,.264,.305,frog?.66:.34)
    for(const j of sides){
     rod(coat,[d*.48,.47,j*.4],[d*.76,.12,j*.69],.165,.104)
     for(let l=-1;l<=1;l++)rod(coat,[d*.76,.12,j*.69],[d*.93+l*.113,.064,j*.69+.207],.052,.028)
    }
   }
   curve(mark,.012,[-.28,.594,1.017],[0,.56,1.218],[.28,.594,1.017])
   if(!frog){
    egg('66442b',0,.54,-.09,.804,.628,1.04)
    for(let l=-2;l<=2;l++)for(let j=-2;j<=2;j++){
     const x=l*.295,z=j*.36,t=x*x/.64+z*z/1.08
     if(t<.94)egg((l+j)%2?'82603a':'91733e',x,.54+.628*Math.sqrt(1-t),z-.09,.186,.054,.23,z*.8,0,-x*1.26,8)
    }
   }
  }else{
   const giraffe=k===52,ele=k===53,deer=k===54,zebra=k===55,horse=k===51||zebra
   const hoof=k>=48&&k<=55&&!ele,heavy=ele||k===56||k===57
   const cat=[41,46,47].includes(k),small=[42,64].includes(k),panda=k===44
   const leg=[.85,.83,.48,.76,.59,.83,.86,.86,.54,.82,1.04,1.32,1.46,.88,1.23,1.26,.46,.62][ix]??.56
   const r=heavy?.747:small?.456:hoof?.485:k===43||panda?.637:.435
   const y=leg+r*.82,L=small?.673:heavy?1.18:1.01
   const head=heavy?.62:small?.39:hoof?.343:.43
   const Y=y+(giraffe?1.98:horse||deer?.908:small?.56:k===56?.083:.445)
   const Z=L+(giraffe?.45:horse||deer?.32:small?.015:.132)
   const snout=horse?.568:heavy?.612:hoof?.414:cat||small?.381:.368
   egg(coat,0,y,0,r,r*1.11,L)
   egg(coat,0,y+.035,L*.512,r*.924,r*1.09,L*.56)
   rod(coat,[0,y,L*.51],[0,Y,Z],r*.885,head*.705)
   egg(coat,0,Y,Z,head,head*.984,head*1.072)
   if(k===47||k===41){
    for(const d of sides){
     for(let j=0;j<3;j++){
      const v=.31-j*.087
      curve(black,.019,[d*.047,Y+v,Z+Math.sqrt(.43**2-v*v)*1.06],[d*.184,Y+v+.027,Z+Math.sqrt(.43**2-(v+.027)**2-.184**2)*1.067],[d*.277,Y+v+.049,Z+.113+j*.075])
     }
     curve(milk,.026,[d*.143,Y+.139,Z+.414],[d*.233,Y+.152,Z+.342],[d*.311,Y+.116,Z+.297])
     for(let j=0;j<3;j++)curve(black,.016,[d*.417,Y-.016-j*.056,Z+.048],[d*(.39-j*.018),Y-.036-j*.048,Z+.178],[d*(.32-j*.021),Y-.034-j*.038,Z+.287])
    }
   }
   if(hd&&!heavy&&k!==48){
    // Short tapered guard hairs around the back, flanks and cheeks.
    const vertices=[],indices=[]
    for(let i=0;i<2600;i++){
     const face=i<840,t=rand()*6.283,u=rand()*1.94-.97,w=Math.sqrt(1-u*u)
     if(face&&u>.67)continue
     const nx=w*Math.cos(t),ny=w*Math.sin(t)
     const x=nx*(face?head:r),h=(face?Y:y)+ny*(face?head*.984:r*1.11)
     const z=face?Z+head*1.072*u:L*u,len=(k===49||panda||k===64?.062:.034)*(.55+rand()*.66)
     const j=vertices.length/3
     vertices.push(x-.012*Math.sin(t),h+.012*Math.cos(t),z,x+.012*Math.sin(t),h-.012*Math.cos(t),z,x+nx*len,h+(ny-.66)*len,z+(u-.82)*len)
     indices.push(j,j+1,j+2)
    }
    const fur=new T.BufferGeometry()
    fur.setAttribute('position',new T.Float32BufferAttribute(vertices,3));fur.setIndex(indices);fur.computeVertexNormals()
    add(coat,fur)
   }
   if(k===46)for(let j=0;j<20;j++){
    const t=j*Math.PI/10
    egg(j%3?mark:'764322',.458*Math.cos(t),Y+.46*Math.sin(t),Z-.141,.208,.22,.315)
   }
   if(k===49)for(let j=0;j<58;j++){
    const t=rand()*6.28,q=rand()*1.75-.87,w=Math.sqrt(1-q*q)
    egg(coat,r*w*Math.cos(t),y+r*w*Math.sin(t),q,.169,.169,.183,0,0,0,8)
   }
   for(const d of sides){
    for(const l of sides){
     const x=d*r*.675,z=l*L*.626+.052*d
     const thick=heavy?.248:hoof?.116:small?.111:.146
     const c=panda?black:coat,foot=hoof?dark:k===45?black:c
     const knee=[x,leg*.51,z+(l<0?-.157:.029)],ankle=[x,.157,z+.014]
     egg(c,x,y-.16,z,thick*1.43,r*.94,thick*1.95)
     rod(c,[x,y-.137,z],knee,thick*1.28,thick*.84)
     egg(c,...knee,thick*.87,thick*.88,thick*.87)
     rod(k===45?foot:c,knee,ankle,thick*.784,thick*.677)
     egg(foot,x,.116,z+.094,thick*1.04,.117,thick*1.45)
     if(!hoof)for(let j=-1;j<=1;j++)egg(heavy?horn:foot,x+j*thick*.51,.075,z+thick*1.59,.04,.065,.061,0,0,0,8)
    }
    // Ear pinnae, inner ear, brow, iris, reflected pin light.
    const ear=panda?black:coat,ex=d*head*.734
    if(ele)egg(coat,d*.68,Y-.066,Z-.06,.481,.68,.17,0,d*.27,d*.23)
    else if(k===40)egg(mark,d*.394,Y-.006,Z+.084,.106,.35,.195,0,0,d*.18)
    else if([41,45,64].includes(k)){
     const top=[d*head*.959,Y+head*1.565,Z]
     rod(ear,[ex,Y+head*.49,Z],top,.18,.012)
     rod(pink,[ex,Y+head*.62,Z+.097],[top[0],top[1]-.071,Z+.027],.091,.005)
    }else{
     const h=k===42?.52:hoof?.217:.155,xx=k===42?d*.174:ex
     egg(ear,xx,Y+head*.665+h*.45,Z,.154,h,.101,-.19,0,-d*(hoof?.94:.28))
     egg(panda?dark:pink,xx,Y+head*.665+h*.45,Z+.063,.088,h*.76,.049,-.19,0,-d*(hoof?.94:.28))
    }
    if(giraffe||k===50){
     rod(giraffe?coat:horn,[d*.13,Y+.23,Z],[d*(giraffe?.166:.383),Y+.56,Z],.068,giraffe?.05:.005)
     if(giraffe)egg(mark,d*.166,Y+.568,Z,.077,.075,.077)
    }
    if(deer){
     curve(mark,.036,[d*.131,Y+.217,Z],[d*.303,Y+.592,Z-.112],[d*.495,Y+.97,Z-.3])
     for(let j=0;j<3;j++)rod(mark,[d*(.243+j*.075),Y+.47+j*.151,Z-.069-j*.069],[d*(.291+j*.07),Y+.744+j*.153,Z+.129],.033,.006)
    }
    const xx=d*head*.523,yy=Y+head*.107,zz=Z+head*.899
    if(panda)egg(black,xx,yy,zz-.056,.146,.189,.081,0,d*.49,-d*.49)
    egg(cat?'b89b56':mark,xx,yy,zz,head*.16,head*.173,head*.115)
    dot(xx,yy,zz+.036,head*.121)
    if(cat||k===42||k===40){
     egg(milk,d*head*.207,Y-.121,Z+snout,.124,.116,.109)
     if(hd)for(let j=0;j<3;j++)rod(milk,[d*.125,Y-.12-j*.028,Z+snout+.086],[d*.517,Y-.096-j*.074,Z+snout+.129],.004,.001)
    }
    if(ele)curve(horn,.065,[d*.29,Y-.29,Z+.364],[d*.32,Y-.539,Z+.781],[d*.39,Y-.433,Z+1.093])
   }
   if(ele){
    curve(coat,.152,[0,Y+.07,Z+.431],[0,Y-.427,Z+.757],[0,.463,Z+.922],[0,.336,Z+1.21],[0,.603,Z+1.345])
   }else{
    const muzzle=k===56?.594:heavy?.434:hoof?.216:cat||small?.143:.192
    egg(k===56||heavy?coat:horse?mark:milk,0,Y-(horse?.264:.16),Z+snout*.834,muzzle,muzzle*.794,snout*.684,horse?.548:.12)
    if(hoof||heavy){
     const tip=Z+snout*1.35
     egg(k===48||k===50?pink:heavy?coat:mark,0,Y-(horse?.383:.18),tip,muzzle*.833,muzzle*.553,.132)
     for(const d of sides)egg(dark,d*muzzle*.393,Y-(horse?.366:.153),tip+.114,muzzle*.148,.036,.028)
    }else egg(k===42||k===41?pink:dark,0,Y-.073,Z+snout*1.496,.092,.062,.068)
    if(k===57)rod(horn,[0,Y+.048,Z+.698],[0,Y+.716,Z+.937],.18,.014)
   }
   if(k===42)egg(milk,0,y,-L,.204,.201,.175)
   else if(k===64||k===45){
    const path=k===64?[[0,y,-.52],[.04,y+.139,-1.057],[.09,y+.895,-1.09],[.032,y+1.09,-.633]]:[[0,y,-.72],[0,y-.408,-1.243],[.15,y-.594,-1.706],[.45,y-.572,-2.077]]
    curve(coat,.201,...path);egg(milk,...path[3],.168,.183,.218)
   }else if(!panda&&!heavy){
    curve(horse?mark:coat,horse?.106:.055,[0,y+.168,-L*.81],[0,y+.057,-L-.127],[.15,k===41?y+.58:.423,-L-.389],[.33,k===41?y+.889:.272,-L-.513])
    if(hoof||k===46)egg(mark,.332,.248,-L-.512,.083,.132,.098)
   }
   if(horse||giraffe)for(let j=0;j<14;j++){
    const t=j/14
    egg(mark,0,y+(Y-y)*t+.293,L*.48+(Z-L*.48)*t-.163,.102,.173,.196)
   }
   // Follow the coat contour so markings remain attached in every view.
   for(const d of sides){
    if(giraffe)for(let i=1;i<=8;i++){
     const t=i/10
     egg('96522a',d*(.42-.185*t),y+1.98*t,L*.51+(Z-L*.51)*t,.038,.087,.119,0,-d*.27,-d*.137,9)
    }
    if([50,52,54].includes(k))for(let i=0;i<(k===50?6:23);i++){
     const z=(rand()-.5)*1.71,t=(rand()-.39)*1.698,rho=Math.sqrt(1-z*z/L/L)
     const radius=deer?.037:k===50?.209:.086
     egg(deer?milk:k===50?black:'96522a',d*r*rho*Math.cos(t),y+r*1.11*rho*Math.sin(t),z,radius*.323,radius,radius*1.22,0,-d*z*.52,d*t,9)
    }
    if(zebra||k===47||k===41)for(let j=0;j<10;j++){
     const z=-.86+j*.174,rho=Math.sqrt(1-z*z/L/L)
     const pts=Array.from({length:9},(_,l)=>{
      const t=1.576-l*(j%2?.208:.284)
      return [d*r*rho*Math.cos(t),y+r*1.11*rho*Math.sin(t),z+.033*Math.sin(l*.74)]
     })
     curve(k===41?'605954':black,zebra?.048:.026,...pts)
    }
   }
  }
 }
 for(const [c,{p,q,i}] of bins){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(q,3))
  g.setIndex(i);g.scale(...scale)
  const window=['39677d','49798e','82b7c9','183f68'].includes(c)
  const m=new T.MeshStandardMaterial({color:'#'+c,metalness:window?.48:c==='36434e'?.65:.025,roughness:window?.115:c===eye?.14:.79})
  if(c==='ffdf9e')m.emissive.setHex(0x563914)
  const mesh=new T.Mesh(g,m)
  mesh.name=m.name='#'+c
  root.add(mesh)
 }
 return root
}
