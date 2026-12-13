import * as T from '../src/game/three.module.js'
import {paints} from './models.js?v=hd2'
export const sculpted=k=>k<10||k>=40&&k<90
// Merge parts of the same surface in local coordinates for the viewer, exports and drive.
export function sculpt({k,n=1,color,hd=true,f,solar,balcony}){
 if(k>=65&&k<78)return tree(k,n,paints[color],hd)
 if(k>=78&&k<90)return botanical(k,n,paints[color],hd)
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
   if(W>.048)for(let j=1;j<=5;j++)for(const d of [-1,1]){
    const u=.11+j*.117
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
