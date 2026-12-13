import {current} from './revision.js'
// Original parametric bodywork, in metres. The front of the car is +Z.
import * as T from '../src/game/three.module.js'
const {paints}=await import(current('./models.js'))
export const vehicle=k=>k>=20&&k<40
export const roadCar=k=>[20,22,23,24,25,26,32,33,34,35].includes(k)
const tau=Math.PI*2
export function buildCar({k=20,n=1,color,hd=true,rolling=false}={}){
 const sport=k===20||k===35,high=[24,32,33].includes(k),short=k===23,track=k===35
 const a=(n-1)%10,b=Math.floor((n-1)/10)
 const root=new T.Group(),buckets=new Map()
 const bodyColor=(color==='빨강'?'dc0b14':paints[color])||({21:'188ca0',27:'f7faf7',28:'c7171b',29:'365367',30:'afbcc9',31:'fff6e7',36:'ffae11',37:'419245',38:'ef841d',39:'e2b12e',25:'f2ad21',26:'eef2f4',34:'53879b'}[k])||['c70917','2457b5','fbf9f6','ec640f','263237','1b7769','9daab3','71309f','e1a91c','640f23'][b]
 const material=(name,hex,metalness,roughness,glow=0)=>{
  const m=new T.MeshStandardMaterial({color:'#'+hex,metalness,roughness,side:T.DoubleSide,emissive:glow})
  m.name=name;return m
 }
 const paint=material('Lacquer',bodyColor,.54,.205),glass=material('Smoked glass','172938',.48,.105),trim=material('Graphite','161c24',.56,.29),black=material('Recess','080b0f',.08,.68),rubber=material('Rubber','191a1f',.02,.85),rim=material('Machined alloy',track?'ccb082':'c5cbd0',.84,.22),steel=material('Brake disc','565965',.7,.42),brake=material('Caliper','bf170b',.38,.32),lamp=material('Ice LED','def8ff',.15,.15,0xbdeaff),tail=material('Tail lens','ec1016',.18,.23,0x930004)
 if(hd){const finish=new T.MeshPhysicalMaterial({color:paint.color,metalness:.47,roughness:.185,clearcoat:.82,clearcoatRoughness:.065,side:T.DoubleSide});finish.name='Clearcoat';Object.assign(paint,{name:'Base paint'});paint.userData.top=finish}
 let wheel
 function add(m,g,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  if(m===paint&&hd)m=paint.userData.top
  g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z))
  if(wheel&&m!==brake){
   if(!wheel.has(m)){
    const part=m.clone();part.userData.hub=wheel.hub;part.userData.radius=wheel.radius||.356;wheel.set(m,part)
   }
   m=wheel.get(m)
  }
  let bin=buckets.get(m)
  if(!bin)buckets.set(m,bin={p:[],n:[],i:[]})
  const p=g.attributes.position.array,norm=g.attributes.normal.array,offset=bin.p.length/3
  for(const v of p)bin.p.push(v)
  for(const v of norm)bin.n.push(v)
  if(g.index)for(const v of g.index.array)bin.i.push(offset+v)
  else for(let j=0;j<p.length/3;j++)bin.i.push(offset+j)
  g.dispose()
 }
 function surface(m,U,V,fn,flip=false){
  const p=[],idx=[]
  for(let i=0;i<=U;i++)for(let j=0;j<=V;j++){
   p.push(...fn(i/U,j/V))
   if(i<U&&j<V){const l=i*(V+1)+j,r=l+V+1
    if(flip)idx.push(l,l+1,r,l+1,r+1,r);else idx.push(l,r,l+1,l+1,r,r+1)}
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();add(m,g)
 }
 const box=(m,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>add(m,new T.BoxGeometry(w,h,d),x,y,z,rx,ry,rz)
 function line(m,r,ps,steps=ps.length*2){
  add(m,new T.TubeGeometry(new T.CatmullRomCurve3(ps.map(p=>new T.Vector3(...p))),hd?steps:Math.max(3,Math.floor(steps*.6)),r,hd?7:4,false))
 }
 function oval(m,x,y,z,w,h,d,ry=0,rz=0){add(m,new T.SphereGeometry(1,hd?20:12,hd?12:8).scale(w,h,d),x,y,z,0,ry,rz)}
 const seg=hd?56:24
 const disc=(m,x,y,z,r,w)=>add(m,new T.CylinderGeometry(r,r,w,seg),x,y,z,0,0,Math.PI/2)
 const ring=(m,x,y,z,r,t)=>add(m,new T.TorusGeometry(r,t,hd?10:6,seg),x,y,z,0,Math.PI/2)
 const sides=[-1,1],wheelY=.356,axle=1.34
 const amber=material('Amber','ffa218',.15,.24,0x7d3300),white=material('Porcelain','edf2f6',.25,.28),blue=material('Cobalt','1951b7',.32,.23)
 function round(m,x,y,z,w,h,l,r=.08){
  const s=hd?5:3,g=new T.BoxGeometry(1,1,1,s,s,s),p=g.attributes.position,n=g.attributes.normal
  r=Math.min(r,w*.49,h*.49,l*.49)
  for(let i=0;i<p.count;i++){
   const q=new T.Vector3().fromBufferAttribute(p,i),v=q.clone()
   for(const a of ['x','y','z'])v[a]=Math.sign(q[a])*Math.max(0,Math.abs(q[a])-.5/s)
   v.normalize();n.setXYZ(i,v.x,v.y,v.z)
   p.setXYZ(i,Math.sign(q.x)*(w/2-r)+v.x*r,Math.sign(q.y)*(h/2-r)+v.y*r,Math.sign(q.z)*(l/2-r)+v.z*r)
  }
  add(m,g,x,y,z)
 }
 if(!roadCar(k)){
  const bus=k===21||k===36,farm=k===37,pick=k===29,fire=k===28,camper=k===31,med=k===27
  const F=bus?4.32:farm?1.65:pick?2.58:3.08,W=bus?1.22:farm?.73:pick?1:1.15,H=bus?3.05:farm?2.44:pick?1.84:2.64
  const back=bus?-F:farm?-.95:pick?-.28:F-2.1
  round(trim,0,.53,0,2*W-.19,.35,2*F-.08)
  if(farm){
   round(paint,0,1.05,.78,1.17,.78,1.78,.16)
   round(glass,0,1.76,-.51,1.35,1.29,1.33)
   round(paint,0,H,-.51,1.59,.14,1.55)
   for(const d of sides){
    for(const z of [-1.1,.1])box(trim,d*.66,1.79,z,.065,1.25,.065)
    round(paint,d*.9,1.53,-.94,.62,.11,1.58)
    oval(lamp,d*.41,1.25,1.66,.119,.074,.04)
   }
   box(black,0,1.01,1.67,.52,.56,.032)
   for(let j=0;j<7;j++)box(steel,0,.79+j*.071,1.695,.5,.018,.03)
   line(trim,.059,[[.43,1.35,.59],[.43,2,.59],[.43,2.11,.53]])
   oval(amber,.61,2.57,-.9,.093,.11,.093)
  }else{
   const belt=H*.54
   round(paint,0,(.65+H)/2,(F+back)/2,W*2,H-.65,F-back,.17)
   const wind=pick?F-.86:F
   if(pick)round(paint,0,1.49,wind+.44,W*2+.05,.89,.89,.115)
   round(glass,0,(belt+H-.18)/2,wind-.073,W*2-.18,H-belt-.18,.23,.107)
   round(trim,0,.564,F,W*2,.26,.19)
   round(black,0,.95,F,W*1.05,.46,.1)
   for(let i=0;i<5;i++)box(i===3?rim:steel,0,.78+.08*i,F+.058,W,.023,.019)
   for(const d of sides){
    round(trim,d*W*.779,.886,F,.42,.255,.118)
    round(lamp,d*W*.76,.917,F+.062,.32,.11,.052)
    box(amber,d*W*.78,.812,F+.063,.291,.04,.033)
    const count=bus?8:pick?2:1,span=(wind-back-.25)/count
    for(let j=0;j<count;j++){
     const z=wind-.125-span*(j+.5),door=bus&&d===-1&&(j===0||j===4)
     round(glass,d*W,(H+belt-.18)/2,z,.075,H-belt-.18,span-.053,.036)
     if(door){
      box(trim,d*W,.988,z,.084,1.36,span-.057)
      box(steel,d*(W+.048),1.52,z,.03,2.36,.04)
     }else if(bus)box(trim,d*(W+.04),H-.49,z,.02,.032,span)
     else oval(trim,d*(W+.026),belt-.108,z-.27,.029,.034,.128)
    }
    line(trim,.035,[[d*W,belt+.23,wind-.23],[d*(W+.21),belt+.28,wind-.13],[d*(W+.24),belt+.41,wind-.13]])
    round(trim,d*(W+.235),belt+.52,wind-.13,.206,bus?.42:.25,.14)
    if(hd)line(trim,.014,[[d*.38,belt+.01,wind+.062],[d*.38-.19,belt+.153,wind+.065],[d*.38-.5,belt+.208,wind+.065]])
   }
   if(bus){
    round(glass,0,2.16,-F,2.11,1.14,.095)
    round(trim,0,H-.398,F+.041,1.59,.313,.05)
    for(let j=0;j<9;j++)box(amber,0.117*j-.475,H-.397,F+.071,.065,j%3?.09:.16,.01)
    round(white,0,H+.085,-.91,1.56,.23,2.09)
    for(let j=0;j<11;j++)box(steel,0,H+.204,-1.72+.146*j,1.15,.02,.062)
    for(const d of sides){
     box(k===36?trim:white,d*(W+.007),1.39,0,.022,.171,F*2-.27)
     for(let j=0;j<7;j++)box(trim,d*(W+.025),.91+j*.06,-3.68,.055,.031,.83)
    }
   }else{
    const len=F+back-.07,z=(back-F)/2
    round(paint,0,.786,z,2*W,.31,len)
    if(pick||k===38){
     box(steel,0,.95,z,W*1.88,.04,len-.06)
     const h=pick?.47:1.09
     for(const d of sides){
      round(paint,d*(W-.055),.88+h/2,z,.12,h,len)
      round(paint,0,.88+h/2,z+d*(len/2-.067),W*2,h,.125)
      box(trim,d*W,.88+h,z,.1,.055,len)
      if(!pick)for(let j=0;j<8;j++)box(paint,d*(W+.031),1.41,-F+.26+j*.5,.093,1,.107,.16)
     }
    }else if(k===39){
     for(const d of sides){
      box(amber,d*W,.833,z,.058,.088,len)
      line(paint,.098,[[d*.66,.91,.27],[d*.33,2.23,-.61],[0,2.35,-1.96]])
      line(steel,.033,[[d*.67,.92,-1],[d*.4,1.69,-.35]])
     }
     line(black,.022,[[0,2.35,-1.97],[0,1.57,-1.97]])
     line(amber,.05,[[0,1.57,-1.97],[0,1.37,-2.04],[0,1.48,-2.22]])
    }else{
     const roof=camper?3.28:fire?2.7:med?2.87:3.35
     round(paint,0,(roof+.86)/2,z,W*2,roof-.86,len,.119)
     if(camper)round(paint,0,2.97,1.68,W*2,.62,2.01,.237)
     for(const d of sides){
      const x=d*(W+.019)
      if(fire){
       for(let j=0;j<3;j++){
        const p=-2.35+j*1.298
        box(rim,x,1.896,p,.048,1.316,1.19)
        for(let l=0;l<12;l++)box(steel,x+d*.026,1.322+l*.105,p,.013,.018,1.19)
        box(trim,x+d*.04,1.39,p,.055,.06,.347)
       }
       box(rim,d*.45,2.9,0,.088,.14,5.67)
       for(let j=0;j<20;j++)box(steel,0,2.897,-2.67+j*.278,.9,.063,.058)
      }else if(med||camper){
       box(med?brake:blue,x,1.37,z,.044,.192,len-.1)
       round(glass,x,2.18,-1.85,.075,.77,1.66)
       if(med)for(const f of sides)box(brake,x,2.15,-.11,.05,f>0?.72:.231,f>0?.231:.72)
       else{
        round(trim,x,1.91,.146,.055,1.976,.938)
        box(white,x+d*.03,1.91,.146,.035,1.89,.863)
        round(glass,x+d*.065,2.36,.146,.047,.69,.71)
        round(steel,x,3.04,z,.146,.137,len-.13)
       }
      }else for(let j=0;j<14;j++)box(white,x,2.09,-F+.19+j*.28,.033,2.296,.036)
      box(steel,d*.45,1.89,-F,.052,1.874,.058)
      for(let j=0;j<3;j++)box(trim,d*.977,1.24+j*.73,-F,.24,.06,.077)
      if(fire||med)round(d>0?tail:blue,d*.639,H+.092,2.676,.73,.184,.316)
     }
    }
   }
  }
  for(const d of sides){
   round(tail,d*(W-.184),.65,-F,.29,.15,.11)
   for(const f of sides){
    const r=farm?(f>0?.44:.72):pick?.39:.49,z=f*(bus?2.58:farm?.936:pick?1.56:1.861),x=d*(farm?.941:W-.032)
    if(rolling){wheel=new Map();wheel.hub=[x,r,z];wheel.radius=r}
    disc(rubber,x,r,z,r,.331)
    ring(rubber,x+d*.128,r,z,r*.813,r*.15)
    disc(farm?amber:rim,x+d*.188,r,z,r*.644,.051)
    ring(steel,x+d*.219,r,z,r*.548,.018)
    disc(trim,x+d*.22,r,z,r*.233,.086)
    for(let j=0;j<8;j++){
     const t=tau*j/8
     disc(black,x+d*.217,r+r*.418*Math.cos(t),z+r*.418*Math.sin(t),r*.074,.012)
     if(hd)disc(rim,x+d*.269,r+r*.168*Math.cos(t),z+r*.168*Math.sin(t),.018,.021)
    }
    if(hd&&!farm)for(let j=0;j<40;j++){
     const t=tau*j/40
     box(rubber,x,r+(r-.001)*Math.cos(t),z+(r-.001)*Math.sin(t),.298,.012,.026,t,.08*(j%2?1:-1))
    }
    if(farm)for(let j=0;j<24;j++){
     const t=tau*j/24
     box(rubber,x,r+r*Math.cos(t),z+r*Math.sin(t),.39,.052,.074,t)
    }
    wheel=null
   }
  }
 }else{
 const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
 const mix=(a,b,u)=>a+(b-a)*u
 const hump=z=>Math.exp(-(((Math.abs(z)-axle)/.52)**2))
 const width=z=>.922+.083*hump(z)+.022*smooth(-z)-.117*smooth((Math.abs(z)-1.8)/.44)
 const arch=z=>Math.abs(Math.abs(z)-axle)
 const bottom=z=>{const d=arch(z);return d<.397?wheelY+Math.sqrt(.397**2-d*d):d<.425?mix(wheelY,.151,smooth((d-.397)/.028)):.151}
 const sill=z=>(sport?.775:high?1.01:.91)+.073*hump(z)-.239*smooth((z-1.39)/.86)+.031*smooth(-z)
 const top=(x,z)=>sill(z)-.055*hump(z)*(1-x*x)+.014*(1-x*x)+.043*Math.exp(-(((Math.abs(x)-.84)/.13)**2))*hump(z)
 const N=hd?112:64
 // Sculpted hood, haunches, side panels and open wheel wells.
 surface(paint,N,hd?32:16,(u,v)=>{const z=4.4*u-2.2,x=2*v-1;return [width(z)*x,top(x,z),z]})
 for(const d of sides){
  surface(paint,N*2,9,(u,v)=>{
   const z=4.4*u-2.2,h=mix(bottom(z),top(1,z),v)
   return [d*(width(z)+.025*Math.sin(v*Math.PI)-.059*(1-v)**2-.026*Math.sin(v*2*Math.PI)*Math.exp(-z*z)),h,z]
  },d>0)
  line(paint,.018,[-2.15,-1.67,-1.28,-.64,0,.6,1.38,1.86,2.12].map(z=>[d*(width(z)-.004),top(1,z)-.006,z]),42)
  line(trim,.029,[[d*.968,.153,-.945],[d*.943,.133,-.34],[d*.936,.131,.55],[d*.95,.17,.945]])
  line(paint,.046,[[d*.93,.216,-.92],[d*.921,.18,-.45],[d*.91,.179,.37],[d*.942,.213,.89]])
  for(const f of sides){
   const z=axle*f
   const arc=Array.from({length:17},(_,j)=>{const t=j*Math.PI/16,Z=z+.398*Math.cos(t);return [d*(width(Z)+.005),wheelY+.397*Math.sin(t),Z]})
   line(paint,.023,arc,36)
   disc(black,d*.825,wheelY,z,.395,.09)
   // Rounded tyre shoulder, rim flange, inset rotor and floating brake caliper.
   const x=d*.917
   if(rolling){wheel=new Map();wheel.hub=[x,wheelY,z]}
   if(hd)for(let j=0;j<44;j++){
    const t=tau*j/44
    box(rubber,x,wheelY+.351*Math.cos(t),z+.351*Math.sin(t),.179,.009,.029,t,.089)
   }
   disc(rubber,x,wheelY,z,.352,.198)
   ring(rubber,d*1.008,wheelY,z,.309,.044)
   ring(rubber,d*1.024,wheelY,z,.284,.019)
   disc(trim,d*1.032,wheelY,z,.276,.018)
   disc(steel,d*1.045,wheelY,z,.217,.012)
   ring(rim,d*1.056,wheelY,z,.267,.011)
   ring(steel,d*1.056,wheelY,z,.238,.009)
   box(brake,d*1.055,wheelY,z-.172,.018,.18,.064)
   const spokes=[5,6,7,10,5][a%5]
   for(let j=0;j<spokes;j++){
    const t=tau*j/spokes+.15
    for(const q of (hd||a%2===0)?[-1,1]:[1]){
     const ang=t+q*.125
     line(rim,hd?.011:.014,[[d*1.066,wheelY+.052*Math.cos(t),z+.052*Math.sin(t)],[d*1.081,wheelY+.165*Math.cos(t),z+.165*Math.sin(t)],[d*1.064,wheelY+.26*Math.cos(ang),z+.26*Math.sin(ang)]],6)
    }
    if(hd)for(let l=0;l<3;l++)disc(black,d*1.053,wheelY+.188*Math.cos(t+l*.16),z+.188*Math.sin(t+l*.16),.007,.003)
   }
   disc(rim,d*1.075,wheelY,z,.065,.026);disc(trim,d*1.091,wheelY,z,.039,.012)
   if(hd){
    for(let j=0;j<5;j++)disc(black,d*1.092,wheelY+.049*Math.cos(tau*j/5),z+.049*Math.sin(tau*j/5),.008,.008)
    for(const off of [-.053,0,.053])ring(black,x+off,wheelY,z,.351,.005)
   }
   wheel=null
  }
 }
 // Curved glasshouse, separate roof skin and continuous A/C pillars.
 const highRoof=high||short,apex=(sport?1.247:high?1.68:1.47)+.006*(b-4)
 const edge=(sport?.79:high?1.025:.925),front=sport?.94:1.075,rear=highRoof?-1.97:-1.625
 const roofFront=sport?.057:.29,roofRear=highRoof?-1.47:sport?-.715:-.91
 const roofW=highRoof?.732:.668
 function roof(x,z){
  const t=(z-roofRear)/(roofFront-roofRear)
  return [x*roofW,apex-.071*x*x-.042*(2*t-1)**2,z]
 }
 surface(paint,16,22,(u,v)=>roof(v*2-1,mix(roofRear,roofFront,u)))
 for(const f of sides){
  const z0=f===1?front:rear,z1=f===1?roofFront:roofRear
  function wind(t,x){
   const z=z0-.118*f*x*x,w=mix(.859,roofW,t)
   const y=mix(edge-.026*x*x,roof(x,z1)[1],t)
   return [x*w,y+.049*Math.sin(t*Math.PI),mix(z,z1,t)+.033*f*Math.sin(t*Math.PI)*(1-x*x)]
  }
  if(f===1&&hd)for(const d of sides)line(trim,.009,[-.32,-.13,.09,.28].map((q,j)=>{const p=wind(.08+j*.026,.42*d+q);p[1]+=.009;return p}))
  surface(glass,14,24,(u,v)=>wind(u,2*v-1),f===1)
  line(trim,.019,[-1,-.5,0,.5,1].map(x=>wind(0,x)))
  for(const d of sides){
   line(paint,f===1?.035:.061,[0,.25,.5,.75,1].map(t=>wind(t,d)))
   line(trim,.015,[0,.25,.5,.75,1].map(t=>wind(t,d*.952)))
  }
 }
 for(const d of sides){
  function window(t,u){
   const z=mix(mix(rear+.118,roofRear,t),mix(front-.118,roofFront,t),u)
   return [d*(mix(.859,roofW,t)+.023*Math.sin(t*Math.PI)),mix(edge-.026,roof(d,mix(roofRear,roofFront,u))[1],t)+.049*Math.sin(t*Math.PI),z]
  }
  surface(glass,16,28,window,d<0)
  for(const t of [0,1])line(t?paint:trim,t?.025:.021,[0,.2,.5,.8,1].map(u=>window(t,u)))
  for(const u of highRoof?[.2,.54]:[.28])line(trim,.031,[0,.4,.8,1].map(t=>window(t,u)))
  const belt=edge-.045
  line(paint,.042,[[d*.87,belt,rear+.14],[d*.88,belt+.028,-.72],[d*.869,belt+.018,.24],[d*.87,belt,front-.08]])
  line(trim,.024,[[d*.819,edge,.55],[d*.94,edge+.062,.51],[d*1.04,edge+.1,.47]])
  oval(paint,d*1.052,edge+.113,.458,.132,.063,.082,d*.25)
  oval(glass,d*1.052,edge+.107,.395,.105,.046,.021,d*.25)
  line(trim,.006,[[d*.954,edge-.016,-.76],[d*.973,edge-.153,-.745],[d*.956,.48,-.704],[d*.92,.25,-.56],[d*.917,.229,.55],[d*.951,.45,.74],[d*.967,edge-.166,.76],[d*.949,edge-.04,.75]])
  oval(trim,d*.963,edge-.102,-.524,.016,.016,.103)
  if(sport){
   surface(black,10,7,(u,v)=>[d*(.958+.019*u+.01*v),.287+v*(.035+.276*u),-.51-.37*u+.04*v])
   for(let i=0;i<3;i++)line(trim,.008,[[d*.982,.323+i*.05,-.852],[d*.98,.337+i*.036,-.775],[d*.973,.338+i*.026,-.694]])
   line(trim,.008,[.94,1.32,1.73,2.07].map(z=>[d*width(z)*.57,top(.57,z)+.005,z]))
   for(let j=0;j<3;j++)oval(trim,d*(.397+j*.016),top(.45,1.21+j*.068)+.01,1.21+j*.068,.126,.019,.023)
  }
 }
 for(const f of sides){
  const z=f*2.2,W=width(z)
  surface(paint,26,9,(u,v)=>{const x=u*2-1;return [x*W,mix(.15,top(x,z),v),z+f*.038*(1-x*x)*Math.sin(v*Math.PI)]},f<0)
  line(trim,.035,[[-.934,.15,z-f*.17],[-.833,.147,z+f*.019],[0,.142,z+f*.092],[.833,.147,z+f*.019],[.934,.15,z-f*.17]])
 }
 // Lower intake, LED light signatures and black rear valance.
 function grille(x,y,z,w,h){
  const outline=[[-.82,1],[.82,1],[1,.6],[.78,-1],[-.78,-1],[-1,.6]]
  const path=new T.Shape(outline.map(([a,b])=>new T.Vector2(w*a,h*b)))
  add(black,new T.ExtrudeGeometry(path,{depth:.018,bevelSegments:2,bevelSize:.012,bevelThickness:.012}),x,y,z)
  for(let j=-2;j<=2;j++)box(trim,x,y+j*h*.32,z+.032,w*1.45,.012,.013)
 }
 grille(0,.321,2.24,.461,.117)
 for(const d of sides){
  grille(d*.657,.308,2.22,.154,.102)
  const strip=[[d*.461,.494,2.225],[d*.638,.509,2.214],[d*.804,.519,2.196],[d*.88,.561,2.107]]
  line(black,.051,strip);line(lamp,.014,strip.map(([x,y,z])=>[x,y+.018,z+.045]))
  for(let j=0;j<3;j++)oval(lamp,d*(.57+j*.081),.484+j*.007,2.259,.026,.014,.01)
  line(tail,.034,[[d*.09,.628,-2.227],[d*.49,.64,-2.224],[d*.801,.655,-2.219],[d*.901,.69,-2.121]])
  box(trim,d*.397,.286,-2.211,.779,.189,.104)
  if(k!==34)for(let j=0;j<2;j++){
   add(rim,new T.CylinderGeometry(.062,.062,.114,24),d*(.565+j*.144),.278,-2.275,Math.PI/2)
   add(black,new T.CylinderGeometry(.048,.048,.117,24),d*(.565+j*.144),.278,-2.278,Math.PI/2)
  }
 }
 box(black,0,.141,0,1.61,.071,4.26)
 if(track||sport&&a%3===2){
  for(const d of sides)box(trim,d*.603,.952,-1.97,.043,.241,.145)
  oval(trim,0,1.075,-1.979,1.01,.044,.182)
  for(const d of sides)box(paint,d*.97,1.079,-1.97,.04,.153,.293)
 }
 if(k===25||k===26){
  for(const d of sides)box(k===25?material('Taxi sign','fff4be',.14,.24):d<0?tail:material('Blue light','2361ff',.24,.26),d*.178,apex+.061,-.3,.35,.111,.194)
 }
 for(const d of sides){
  if(high){
   line(rim,.026,[[d*.58,apex-.084,-1.4],[d*.58,apex+.069,-1.29],[d*.58,apex+.068,.047],[d*.58,apex-.065,.169]])
   round(steel,d*.98,.176,0,.138,.066,1.78)
   if(k===33)line(trim,.017,[[d*.963,.864,-.22],[d*.986,.864,-.94],[d*1.033,.864,-1.51]])
  }
  if(k===25||k===26){
   for(let j=0;j<16;j++){
    const z=-.78+j*.103
    box(k===26?blue:trim,d*(width(z)+.027),.61+(k===25?j%2*.056:0),z,.017,k===26?.138:.057,.104)
   }
  }
  if(track||sport&&a%3===1){
   surface(white,24,4,(u,v)=>{const z=.958+1.24*u,x=d*(.052+.125*v);return [width(z)*x,top(x,z)+.006,z]})
   surface(white,18,4,(u,v)=>{const p=roof(d*(.07+.17*v),mix(roofRear,roofFront,u));p[1]+=.004;return p})
  }
  if(k===32)line(steel,.038,[[d*.533,.172,2.277],[d*.533,.618,2.332],[0,.638,2.331]])
 }
 if(k===32){
  add(rubber,new T.CylinderGeometry(.345,.345,.213,seg),0,.791,-2.291,Math.PI/2)
  add(rim,new T.CylinderGeometry(.22,.22,.04,seg),0,.791,-2.39,Math.PI/2)
 }
 if(k===34)line(lamp,.014,[[-.49,.512,2.265],[0,.501,2.27],[.49,.512,2.265]])
 if([22,23,24,33,34].includes(k))surface(glass,16,12,(u,v)=>{
  const p=roof(1.57*v-.785,mix(roofRear+.16,roofFront-.107,u));p[1]+=.007;return p
 })
 }
 const length=(short?.827:k===32?.949:k===33?1.137:high?1.082:k===34?1.025:1)+a*.006,wide=.954+.006*b
 for(const [m,o] of buckets){
  const g=new T.BufferGeometry()
  for(const [key,arr] of [['position',o.p],['normal',o.n]])g.setAttribute(key,new T.Float32BufferAttribute(arr,3))
  g.setIndex(o.i);g.scale(wide,high?1.038:1,length)
  const mesh=new T.Mesh(g,m);mesh.name=m.name
  if(m.userData.hub){
   const [x,y,z]=m.userData.hub
   const name='axle'+x+','+z
   let pivot=root.getObjectByName(name)
   if(!pivot){
    pivot=new T.Group();pivot.userData.radius=m.userData.radius;pivot.name=name;pivot.position.set(x*wide,y*(high?1.038:1),z*length);root.add(pivot)
   }
   mesh.position.copy(pivot.position).negate();pivot.add(mesh)
  }else root.add(mesh)
 }
 return root
}

