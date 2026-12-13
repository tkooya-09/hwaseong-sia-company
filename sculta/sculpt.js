import * as T from '../src/game/three.module.js'
import {paints} from './models.js?v=hd2'
export const sculpted=k=>k<10||k>=110||k>=40&&k<90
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
  const ix=k-40
  const coat=paint||'bc7840 96948c eae1d4 714934 f7f2e2 cc6226 c78a45 e17b23 e9a095 ece7d7 f5efe3 885132 e9b65c 858992 b77b4b f9f6ea 83747a 86827e 212933 82523c f7d15a 88634a 64834c 6c9f37 a35129'.split(' ')[ix]
  const mark='54321f',horn='ede1bd',black='282526'
  const unit=[.29,.19,.17,.87,.74,.29,.69,.68,.52,.49,.78,.83,1.26,1.15,.72,.75,.91,.92,.39,.23,.076,.26,.21,.083,.137][ix]*(.91+a*.02)
  scale=[unit*(.95+b*.012),unit,unit*(1.05-b*.01)]
  const shade=(c,amt)=>new T.Color('#'+c).multiplyScalar(amt).getHexString()
  const deep=shade(coat,.55),sunlit=shade(coat,1.32),brown='603823'
  function focus(y,z,w){root.userData.face=[0,y*unit,z*scale[2],w*unit]}
  // Tubes with varying radii, including the joints and tapered toes.
  function taper(c,points){
   const path=new T.CatmullRomCurve3(points.map(([x,y,z])=>new T.Vector3(x,y,z)))
   const N=(points.length-1)*(hd?5:3),M=hd?14:8
   const geo=new T.TubeGeometry(path,N,1,M,false),pos=geo.attributes.position
   for(let j=0;j<=N;j++){
    const t=j/N,mid=path.getPointAt(t),u=path.getUtoTmapping(t)*(points.length-1)
    const i=Math.min(points.length-2,Math.max(0,Math.floor(u)))
    const r=T.MathUtils.lerp(points[i][3],points[i+1][3],u-i)
    for(let l=j*(M+1);l<(j+1)*(M+1);l++){
     const v=new T.Vector3().fromBufferAttribute(pos,l).sub(mid).multiplyScalar(r).add(mid)
     pos.setXYZ(l,v.x,v.y,v.z)
    }
   }
   geo.computeVertexNormals();add(c,geo)
  }
  function patch(c,N,M,point){
   const p=[],indices=[]
   for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
    p.push(...point(i/N,j/M))
    const l=i*(M+1)+j,q=l+M+1
    if(i<N&&j<M)indices.push(l,q,l+1,l+1,q,q+1)
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(indices);g.computeVertexNormals();add(c,g)
  }
  const dot=(x,y,z,r)=>{
   const iris=[41,63].includes(k)?'72b891':k===61?'edab33':'a2642e'
   egg(dark,x,y,z,r*1.16,r*1.235,r*.78)
   egg(iris,x,y,z+r*.34,r*1.01,r*1.061,r*.65)
   egg(eye,x,y+r*.059,z+r*.594,r*(k===41?.59:.82),r*.928,r*.55)
   egg('ffffff',x-r*.322,y+r*.44,z+r*1.028,r*.261,r*.269,r*.17,0,0,0,10)
   if(hd)egg('ffffff',x+r*.394,y-r*.369,z+r*1.062,r*.11,r*.11,r*.08,0,0,0,8)
  }
  if(k>=58&&k<=61){
   const duck=k===59,owl=k===61,chick=k===60
   const y=duck?1.43:1.74,z=duck?.72:.18
   focus(y,z,owl?.84:.6)
   egg(coat,0,.94,0,.56,duck?.51:.81,duck?.9:.54)
   egg(k===58?milk:duck?'967050':chick?'ffe695':'c49665',0,.93,.25,.461,duck?.39:.65,.365)
   egg(duck?'18594c':coat,0,y,z,owl?.68:.48,owl?.56:.47,.485)
   if(duck)rod(milk,[0,1.13,.6],[0,1.2,.6],.365)
   for(const d of sides){
    egg(coat,d*.51,.97,-.08,.156,.62,.31,duck?1.26:-.17,0,d*.18)
    if(owl){
     egg(milk,d*.267,y,z+.358,.314,.342,.135)
     egg('edab33',d*.267,y,z+.471,.17,.17,.061)
     rod(coat,[d*.41,y+.28,z],[d*.64,y+.74,z],.2,.01)
    }
    dot(d*(owl?.267:.226),y+.024,z+(owl?.53:.407),owl?.123:.092)
    if(owl){
     curve('56371e',.033,[d*.045,y+.119,z+.48],[d*.239,y+.227,z+.511],[d*.547,y+.337,z+.346])
     for(let j=0;j<10;j++){
      const t=j*.57
      egg('dec597',d*(.273+.217*Math.cos(t)),y+.238*Math.sin(t),z+.456,.025,.053,.019,0,0,-d*t,8)
     }
    }
    if(k===58){
     egg(milk,d*.251,y-.082,z+.344,.192,.223,.081,0,d*.46)
     egg('e9ad3c',d*.415,y-.246,z+.069,.061,.147,.16,0,0,-d*.25)
    }
    if(duck||k===58)patch('ed8b25',3,5,(u,v)=>[d*.21+(v-.5)*.268*u,.078-.036*u,.036+.296*u])
    if(chick)egg('f9a358',d*.304,y-.131,z+.342,.091,.052,.027,0,d*.62)
    if(duck||owl){
     for(let l=0;l<3;l++)for(let j=0;j<6-l;j++){
      const z0=-.36+j*.095+l*.025
      egg(duck?(l===1?'244873':l===0?'f3eddb':'5d4735'):(j+l)%2?deep:sunlit,d*(.607-l*.014),.9+l*.113,z0,.058,.207,.081,duck?1.13:-.34,0,d*.11,10)
     }
    }
    rod('dc8422',[d*.21,.1,0],[d*.21,.57,0],.058)
    for(let j=-1;j<=1;j++)rod('eb9024',[d*.21,.07,.02],[d*.21+j*.134,.045,.34],.074,.037)
    if(hd)for(let j=0;j<5;j++)egg(k===58?'354050':coat,d*.62,.77+j*.057,-.28+j*.09,.045,.32,.069,duck?1.29:-.2)
   }
   if(chick)for(let j=-1;j<=1;j++)taper('f5bb32',[[j*.06,y+.38,z,.07],[j*.092,y+.483,z,.048],[j*.103,y+.554,z-.115,.002]])
   if(owl)for(let i=0;i<4;i++)for(let j=-2;j<=2;j++){
    const X=j*.137,H=.615+i*.166,Z=.25+.367*Math.sqrt(1-(X/.461)**2-((H-.93)/.65)**2)
    curve(deep,.012,[X-.045,H+.036,Z-.004],[X,H,Z+.01],[X+.045,H+.036,Z-.004])
   }
   if(duck)for(const d of sides)egg('784221',d*.084,y-.045,z+.693,.022,.013,.048)
   egg('eda332',0,y-.094,z+.545,duck?.244:.129,.089,duck?.35:.171,.24)
   egg('b95e17',0,y-.162,z+.515,duck?.218:.105,.058,duck?.32:.143,.23)
  }else if(k===62||k===63){
   const frog=k===63
   focus(.719,.829,frog?.8:.52)
   egg(coat,0,.51,0,.71,.47,.92)
   egg(frog?'d5df92':'dfa55e',0,.302,0,.677,.27,.87)
   egg(coat,0,.67,.82,frog?.675:.328,.329,.414)
   for(const d of sides){
    const x=d*(frog?.41:.194)
    egg(coat,x,.88,.98,.162,.17,.153)
    egg('e1ac39',x,.912,1.07,.117,.12,.086)
    dot(x,.916,1.133,.089)
    egg(deep,d*.092,.771,1.204,.023,.015,.022)
    for(let j=0;j<5;j++)egg(frog?'dbdc7e':'eed588',d*(frog?.479:.243),.69-j*.036,1.067-j*.024,.042,.018,.028,0,d*.6)
    if(frog){
     for(let j=0;j<6;j++){
      const z=-.592+j*.218
      egg(deep,d*.317,.51+.465*Math.sqrt(1-(.317/.71)**2-(z/.92)**2),z,.077,.038,.095)
     }
     curve('ccdf68',.024,[d*.36,.72,-.624],[d*.504,.856,0],[d*.473,.825,.551],[d*.447,.954,.91])
    }
    egg(coat,d*.625,.366,-.43,.264,.305,frog?.66:.34)
    for(const j of sides){
     rod(coat,[d*.48,.47,j*.4],[d*.76,.12,j*.69],.165,.104)
     for(let l=-1;l<=1;l++){
      const x=d*.93+l*.113,z=j*.69+.207
      rod(coat,[d*.76,.12,j*.69],[x,.064,z],.052,.028)
      egg(frog?'abcb56':horn,x,.049,z,.046,.041,.058)
     }
    }
   }
   curve(mark,.012,[-.28,.594,1.017],[0,.56,1.218],[.28,.594,1.017])
   if(!frog){
    egg('66442b',0,.54,-.09,.804,.628,1.04)
    function shell(t,u,r){return [.804*Math.cos(t)*Math.sin(u)*r,.54+.628*Math.cos(u)*r,-.09+1.04*Math.sin(t)*Math.sin(u)*r]}
    for(let ring=0;ring<4;ring++){
     const N=[1,7,11,16][ring],start=[0,.345,.815,1.3][ring],end=[.345,.815,1.3,1.76][ring]
     for(let j=0;j<N;j++)patch((j+ring)%2?'917135':'777039',hd?12:6,7,(u,v)=>{
      const t=(j+.5*ring+.018+u*.964)*2*Math.PI/N
      return shell(t,start+.012+v*(end-start-.024),1.011+.052*Math.sin(Math.PI*u)*Math.sin(Math.PI*v))
     })
    }
    curve('ccaa5a',.044,...Array.from({length:29},(_,j)=>shell(j*Math.PI/14,1.67,1.021)))
   }
  }else{
   const giraffe=k===52,ele=k===53,deer=k===54,zebra=k===55,horse=k===51||zebra
   const hoof=k>=48&&k<=55&&!ele,heavy=ele||k===56||k===57
   const cat=[41,46,47].includes(k),small=[42,64].includes(k),panda=k===44
   const leg=[.85,.83,.48,.76,.59,.83,.86,.86,.54,.82,1.04,1.32,1.46,.88,1.23,1.26,.46,.62][ix]??.56
   const r=heavy?.747:small?.456:hoof?.485:k===43||panda?.637:.435
   const y=leg+r*.82,L=small?.673:heavy?1.18:1.01
   const head=heavy?.62:small?.418:hoof?.367:panda?.528:k===40?.489:.454
   const Y=y+(giraffe?1.98:horse||deer?.908:small?.56:k===56?.083:.445)
   const Z=L+(giraffe?.45:horse||deer?.32:small?.015:.132)
   const snout=horse?.568:heavy?.612:hoof?.414:cat||small?.381:.368
   focus(Y,Z,head*(k===46||ele?1.99:giraffe||deer?1.85:1.49))
   // One continuous torso with a narrower waist and fuller shoulder and rump.
   const contour=(z,t,lift=0)=>{
    const u=z/L,s=Math.sqrt(Math.max(0,1-Math.abs(u)**3.1))
    const rho=r*s*(1-.092*Math.exp(-((u+.19)**2)/.072)+.057*Math.sin(u*3)) + lift
    return [rho*Math.cos(t),y+rho*1.106*Math.sin(t)+.043*u,z]
   }
   patch(coat,hd?48:28,hd?46:24,(u,v)=>contour(L*(2*v-1),Math.PI*2*u))
   const neckBase=[0,y,L*.49],neckEnd=[0,Y,Z]
   taper(coat,[[...neckBase,r*.801],[0,y+(Y-y)*.45,L*.49+(Z-L*.49)*.45,giraffe?.266:head*.892],[...neckEnd,head*.689]])
   if(!heavy&&!panda&&!horse)egg(k===44?black:milk,0,y-.122,L*.762,r*.628,r*.704,.285,.24)
   if(panda)egg(black,0,y,L*.567,r*.966,r*1.055,.294)
   egg(coat,0,Y,Z,head,head*.984,head*1.072)
   if(k===47||k===41){
    for(const d of sides){
     for(let j=0;j<3;j++){
      for(const cheek of [true,false])patch(black,14,3,(u,v)=>{
       const X=d*(cheek?.305+.124*u:.01+.279*u)
       const h=(cheek?-.015-.064*j+.06*u:.34-j*.067+.03*Math.sin(Math.PI*u))+(v-.5)*.037*(1-u*.9)
       return [X,Y+h,Z+1.072*Math.sqrt(Math.max(.0001,head**2-X**2-(h/.984)**2))+.007]
      })
     }
    }
   }
   if(hd&&!heavy&&k!==48){
    // Short tapered guard hairs around the back, flanks and cheeks.
    const vertices=[],indices=[]
    for(let i=0;i<3400;i++){
     const face=i<1140,t=rand()*6.283,u=rand()*1.94-.97,w=Math.sqrt(1-u*u)
     if(face&&u>.67)continue
     const nx=w*Math.cos(t),ny=w*Math.sin(t)
     const [x,h]=face?[nx*head,Y+ny*head*.984]:contour(L*u,t)
     const z=face?Z+head*1.072*u:L*u,len=(k===49||panda||k===64?.062:.034)*(.55+rand()*.66)
     const j=vertices.length/3
     vertices.push(x-.012*Math.sin(t),h+.012*Math.cos(t),z,x+.012*Math.sin(t),h-.012*Math.cos(t),z,x+nx*len,h+(ny-.66)*len,z+(u-.82)*len)
     indices.push(j,j+1,j+2)
    }
    const fur=new T.BufferGeometry()
    fur.setAttribute('position',new T.Float32BufferAttribute(vertices,3));fur.setIndex(indices);fur.computeVertexNormals()
    add(coat,fur)
   }
   if(k===46)for(let j=0;j<34;j++){
    const t=j*2.4,v=.606+rand()*.145,X=Math.cos(t),H=Math.sin(t)
    taper(j%3?mark:'8d4920',[[X*.274,Y+H*.275,Z-.24,.157],[X*.497,Y+H*.5,Z-.167,.17],[X*v,Y+H*v-.12,Z-.145,.009]])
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
     const back=l<0,K=leg*(back?.462:.475),z0=z+(back?-.124:.012)
     const pad=heavy?.235:hoof?.137:.142
     taper(c,[[x*.81,y+.078,z,thick*1.37],[x,y-.189,z+(back?.058:0),thick*(back?1.58:1.27)],[x,leg*.738,z+(back?.116:-.043),thick*1.075],[x,K,z0,thick*.879],[x,.139,z+.025,thick*.73]])
     if(k===45||panda)taper(foot,[[x,K,z0,thick*.895],[x,.144,z+.025,thick*.755]])
     if(hoof){
      rod(foot,[x,.01,z+.06],[x,.147,z+.02],pad,pad*.772)
      if(!horse)curve('96745c',.008,[x,.012,z+.194],[x,.074,z+.17],[x,.125,z+.14])
     }else{
      egg(foot,x,.114,z+.092,pad*1.16,.115,pad*1.38)
      for(let j=-1;j<=1;j++){
       const toeX=x+j*pad*.637,toeZ=z+pad*1.625-.026*Math.abs(j)
       egg(heavy?horn:foot,toeX,.073,toeZ,pad*.423,.073,pad*.594,0,0,0,12)
       if(hd&&!heavy)egg(deep,toeX,.065,toeZ+pad*.542,.021,.02,.025,0,0,0,8)
      }
     }
    }
    // Ear pinnae, inner ear, brow, iris, reflected pin light.
    const ear=panda?black:coat,ex=d*head*.734
    if(ele){
     egg(coat,d*.68,Y-.066,Z-.06,.481,.68,.17,0,d*.27,d*.23)
     egg('ad8582',d*.746,Y-.037,Z+.056,.345,.505,.084,0,d*.27,d*.23)
     for(let j=0;j<4;j++)curve(deep,.009,[d*.531,Y-.138,Z+.186],[d*.775,Y-.32+j*.158,Z+.15],[d*.973,Y-.328+j*.216,Z+.052])
    }
    else if(k===40){
     egg(mark,d*.448,Y-.017,Z+.07,.144,.388,.217,.07,0,d*.167)
     egg('784121',d*.471,Y-.045,Z+.18,.109,.291,.143,.07,0,d*.165)
    }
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
    const xx=d*head*.505,yy=Y+head*.116,zz=Z+head*.88
    if(panda)egg(black,xx,yy,zz-.056,.146,.189,.081,0,d*.49,-d*.49)
    const er=head*(heavy?.136:hoof?.166:.192)
    if(!panda)egg(k===45||k===40||deer?milk:deep,xx,yy+er*1.32,zz-er*.56,er*.939,er*.33,er*.492,0,d*.417,d*.22)
    dot(xx,yy,zz-.008,er)
    if(hd)curve(dark,.009,[xx-er*.96,yy+.015,zz+.026],[xx,yy+er*1.21,zz+.031],[xx+er*.96,yy+.015,zz+.026])
    if(cat||k===42||k===40){
     egg(milk,d*head*.207,Y-.121,Z+snout+.038,.14,.123,.133)
     if(hd)for(let j=0;j<3;j++)rod(milk,[d*.125,Y-.12-j*.028,Z+snout+.158],[d*.517,Y-.096-j*.074,Z+snout+.129],.004,.001)
    }
    if(ele)taper(horn,[[d*.29,Y-.29,Z+.364,.084],[d*.32,Y-.539,Z+.781,.066],[d*.39,Y-.433,Z+1.093,.002]])
   }
   if(ele){
    taper(coat,[[0,Y+.037,Z+.456,.238],[0,Y-.427,Z+.757,.174],[0,.463,Z+.922,.131],[0,.336,Z+1.21,.116],[0,.603,Z+1.345,.097]])
    for(let j=0;j<8;j++){
     const t=j/7
     curve(deep,.008,[-.097,Y-.376-.681*t,Z+.851+t*.081],[0,Y-.396-.681*t,Z+.926+t*.054],[.097,Y-.376-.681*t,Z+.851+t*.081])
    }
    egg(coat,0,.607,Z+1.345,.099,.045,.099)
    for(const d of sides)egg(dark,d*.041,.648,Z+1.345,.021,.01,.029)
   }else{
    const muzzle=k===56?.594:heavy?.434:hoof?.216:cat||small?.143:.192
    egg(k===56||heavy?coat:horse?mark:milk,0,Y-(horse?.264:.16),Z+snout*.834,muzzle,muzzle*.794,snout*.684,horse?.548:.12)
    if(hoof||heavy){
     const tip=Z+snout*1.35
     egg(k===48||k===50?pink:heavy?coat:mark,0,Y-(horse?.383:.18),tip,muzzle*.833,muzzle*.553,.132)
     for(const d of sides)egg(dark,d*muzzle*.393,Y-(horse?.366:.153),tip+.114,muzzle*.148,.036,.028)
    }else{
     const nose=Z+snout*1.477
     egg(k===42||k===41?pink:dark,0,Y-.092,nose,.104,.068,.067)
     egg('ddcebf',-.025,Y-.061,nose+.054,.026,.011,.009)
     curve(mark,.009,[0,Y-.119,nose+.048],[0,Y-.181,nose-.021],[0,Y-.217,nose-.057])
     for(const d of sides){
      curve(mark,.009,[0,Y-.215,nose-.057],[d*.083,Y-.236,nose-.096],[d*.16,Y-.198,nose-.13])
      if(hd&&(cat||k===40))for(let i=0;i<3;i++)egg(mark,d*(.092+.039*i),Y-.122-i*.014,Z+snout+.171-.012*i,.009,.009,.009,0,0,0,6)
     }
     if(k===40)egg('d96473',0,Y-.254,nose-.121,.077,.084,.034,.29)
    }
    if(k===57)rod(horn,[0,Y+.048,Z+.698],[0,Y+.716,Z+.937],.18,.014)
   }
   if(k===42)egg(milk,0,y,-L,.204,.201,.175)
   else if(k===64||k===45){
    const path=k===64?[[0,y,-.52,.085],[.05,y+.139,-1.052,.227],[.09,y+.891,-1.09,.294],[.052,y+1.326,-.633,.203],[.021,y+1.184,-.356,.023]]:[[0,y,-.72,.092],[0,y-.408,-1.243,.232],[.15,y-.594,-1.706,.229],[.45,y-.572,-2.077,.022]]
    taper(coat,path)
    if(k===45)taper(milk,[[.19,y-.599,-1.768,.213],[.338,y-.59,-1.966,.125],[.464,y-.556,-2.093,.005]])
   }else if(k===48){
    curve(coat,.034,...Array.from({length:12},(_,j)=>[.095*Math.cos(j),y+.129+.1*Math.sin(j),-L+.05-j*.029]))
   }else if(!panda){
    taper(horse?mark:coat,[[0,y+.168,-L*.81,.088],[0,y+.057,-L-.127,horse?.137:.068],[.15,k===41?y+.58:.423,-L-.389,horse?.126:.056],[.33,k===41?y+.889:.272,-L-.513,.021]])
    if(hoof||k===46)egg(mark,.332,.248,-L-.512,.083,.132,.098)
   }
   if(horse||giraffe)for(let j=0;j<14;j++){
    const t=j/14
    egg(mark,0,y+(Y-y)*t+.293,L*.48+(Z-L*.48)*t-.163,.102,.173,.196)
   }
   // Tapered ribbons and irregular patches follow the curved flank.
   for(const d of sides){
    const flank=(z,t)=>{
     const p=contour(Math.max(-.979*L,Math.min(.979*L,z)),t,hd?.009:.018)
     p[0]*=d
     return p
    }
    if(giraffe)for(let j=0;j<13;j++){
     patch('935128',12,4,(u,v)=>{
      const phi=2*Math.PI*u,t=.15+j*.057+.042*Math.sin(phi)*v,theta=(j%2?.4:-.4)+.37*Math.cos(phi)*v
      const w=(t<.45?.388+(.266-.388)*t/.45:.266+(.253-.266)*(t-.45)/.55)+.007
      return [d*w*Math.cos(theta),y+1.98*t-w*.44*Math.sin(theta),L*.49+(Z-L*.49)*t+w*.9*Math.sin(theta)]
     })
    }
    if([50,52,54].includes(k)){
     const cols=k===50?4:8,rows=deer?3:k===50?2:5
     for(let j=0;j<cols;j++)for(let i=0;i<rows;i++){
      const z=L*(-.858+(j+.37+(i%2)*.31)*1.685/cols)
      const t=(deer?.08:-.917)+(i+rand()*.37)*(deer?1.05:2.558)/rows
      const size=(deer?.037:k===50?.22:.099)*(.83+.29*rand())
      patch(deer?milk:k===50?black:'995524',hd?14:8,3,(u,v)=>{
       const phi=u*Math.PI*2,R=v*size*(1+.127*Math.cos(phi*5+i))
       return flank(z+R*Math.cos(phi),t+R/r*Math.sin(phi))
      })
     }
    }
    if(zebra||k===47||k===41){
     const count=zebra?14:9
     for(let j=0;j<count;j++){
      const z=L*(-.875+j*1.75/(count-1)),end=(j%2?-.91:-.245)+rand()*.138
      patch(k===41?'605954':black,hd?22:12,4,(u,v)=>{
       const w=(zebra?.052:.047)*(1-u**3)*(.8+.19*Math.cos(9*u+j))
       return flank(z+(2*v-1)*w+.044*Math.sin(6*u+j)*u,1.58+(end-1.58)*u)
      })
     }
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
  const m=new T.MeshStandardMaterial({color:'#'+c,side:T.DoubleSide,metalness:window?.48:c==='36434e'?.65:.025,roughness:window?.115:c===eye?.14:.79})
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
  if(hd)for(const d of S)B(ink,x+d*r*1.38,.145,z,.022,.02,.025)
 }
 function panel(x,y,z,w,h,c=blue){
  B(dark,x,y,z,w+.056,h+.052,.079)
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
 if(i<10){
  if(i<4){
   const r=[.42,.37,.28,.19][i],c=[ink,metal,green,gold][i]
   pole(0,.072,0,r,black);pole(0,.021,0,r*.935,metal,.071)
   rim(r*.942,.094,c,r*.034);rim(r*.337,.099,c,r*.026)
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
