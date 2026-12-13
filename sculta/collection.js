import {current} from './revision.js'
const {finish,chamfer}=await import(current('./finish.js'))
// Parametric miniature collection. Sculta Z-up input, glTF Y-up output.
export const families=['자동차','동물','식물','가구']
export const extra=[
'스포츠카 버스 세단 경차 SUV 택시 경찰차 구급차 소방차 픽업트럭 탑차 캠핑카 지프 미니밴 전기차 레이싱카 스쿨버스 트랙터 덤프트럭 견인차',
'강아지 고양이 토끼 곰 판다 여우 사자 호랑이 돼지 양 소 말 기린 코끼리 사슴 얼룩말 하마 코뿔소 펭귄 오리 병아리 부엉이 거북이 개구리 다람쥐',
'소나무 전나무 삼나무 은행나무 단풍나무 벚나무 사과나무 귤나무 야자나무 버드나무 자작나무 느티나무 대나무 선인장 해바라기 튤립 장미 민들레 코스모스 수국 연꽃 데이지 라벤더 몬스테라 고사리',
'의자 책상 식탁 원탁 소파 안락의자 침대 이층침대 협탁 서랍장 책장 옷장 신발장 TV장 스툴 화장대 파티션 스탠드 행거 수납장'
].map(x=>x.split(' '))
export function collection(k,n,paint,emit,hd=true){
 const type=k+20
 const a=(n-1)%10,b=Math.floor((n-1)/10),s=(.82+.04*a)*(1+(k%25)*.003),t=(.82+.045*b)*(1+(k%19)*.002)
 const out=[],dark='202d42',white='f7f3e7',glass='53809a',steel='a2afb8',timber='ac7448',gold='ffbc3e',red='e45042',green='38784b'
 const accent=paint||['3577ab','ce5142','39836a','da8b35','845ba8','d26b86','467490','267984','b54834','698441'][b]
 const num=x=>+x.toFixed(5)
 function part(c,x,y,z,shape,r=0){
  out.push('p'+out.length+' = '+shape+(r?' | rot(0,'+num(r)+',0)':'')+' | move('+[x,-z,y].map(num)+')' +finish(c,type))
 }
 const B=(c,x,y,z,w,h,d,r)=>emit?emit('B',c,x,y,z,w,h,d,r||0):part(c,x,y,z,'box('+[w,d,h].map(num)+')'+(hd?chamfer(w,h,d,type):''),r)
 const O=(c,x,y,z,w,h=w,d=w,r)=>emit?emit('O',c,x,y,z,w,h,d,r||0):part(c,x,y,z,'sphere(1, segments='+(hd?22:10)+') | scale('+[w,d,h].map(num)+')',r)
 const C=(c,x,y,z,w,h,r=0,end=w)=>emit?emit('C',c,x,y,z,w,h,end,r):part(c,x,y,z,'cone('+[w,end,h].map(num)+', segments='+(hd?32:16)+')',r)
 const both=[-1,1],is=(...ids)=>ids.includes(k)
 if(k<20){
 const long=is(1,7,8,10,11,16,18,19),sport=is(0,15),L=(long?7.9:k===3?3.4:4.6)*s,W=(long?2.42:1.88)*t,R=k===17?.57:long?.47:.36
 const H=(long?2.87:sport?1.24:is(4,9,12,13,17)?1.94:1.54)*t
 const c=paint||(is(5,16)?gold:is(6,7,11)?white:k===8?red:accent)
 const bed=is(7,8,9,10,17,18,19),cab=bed?.32:long?.96:sport?.49:.62,z=bed?L*.26:-L*.045
 B(dark,0,R,0,W*.94,.25,L*.96);B(c,0,R+.28,0,W,.54,L)
 B(glass,0,(H+R+.46)/2,z,W*.91,Math.max(.26,H-R-.46),L*cab)
 B(c,0,H+.02,z,W*.96,.13,L*cab+.09)
 B(dark,0,R+.17,L*.5,W*.45,.19,.09)
 for(const e of both){
  for(const f of both){
   const r=k===17&&f===-1?.79:R
   C('252830',e*W*.492,r,L*.316*f,r,.265,90)
   C(steel,e*(W*.492+.141),r,L*.316*f,r*.64,.036,90)
   C(dark,e*(W*.492+.17),r,L*.316*f,r*.23,.03,90)
   B(f>0?'fff7ce':red,e*W*.34,R+.33,f*L*.5,W*.18,.14,.075)
  }
  for(let l=0;l<=(long&&!bed?6:2);l++)B(c,e*W*.458,(H+R+.46)/2,z+L*cab*(l/(long&&!bed?6:2)-.5),.075,Math.max(.26,H-R-.42),.082)
  B(is(6,16)?dark:k===7?red:steel,e*W*.501,R+.36,0,.045,.096,L*.88)
  if(sport){B(dark,e*.48,.95,-L*.402,.067,.41,.11);B(white,e*.17,R+.56,L*.36,.097,.025,L*.23)}
 }
 if(hd){
  // Mirrors, slatted grille, wheel spokes, trim and inset rear plate.
  for(const e of both){
   B(dark,e*W*.509,H*.81,z+L*cab*.35,.21,.12,.17)
   B(steel,e*W*.508,H*.81,z+L*cab*.35-.085,.16,.08,.025)
   B(steel,e*W*.49,R+.14,0,.038,.052,L*.57)
   B(steel,e*W*.478,R+.51,z,.05,.038,.21)
   if(!long)B(c,e*W*.461,H-.13,z+L*cab*.36,.06,.28,.09)
   for(const f of both){
    const r=k===17&&f===-1?.79:R
    for(let j=0;j<6;j++){
     const a=j*Math.PI/3
     B(dark,e*(W*.492+.164),r+r*.436*Math.sin(a),L*.316*f+r*.436*Math.cos(a),.025,.042,.043)
    }
   }
  }
  for(let j=0;j<3;j++)B(steel,0,R+.107+j*.06,L*.5+.05,W*.41,.014,.023)
  B(white,0,R+.23,-L*.5-.018,.47,.143,.039)
  if(is(4,11,12,13))for(const e of both)B(dark,e*W*.315,H+.301,0,.052,.05,L*.4)
 }
 if(sport)B(dark,0,1.16,-L*.402,W*1.06,.09,.29)
 if(is(5,6,7,8,16))for(const e of both)B(k===5?gold:e>0?red:'2975e3',e*.23,H+.17,z,.46,.18,.23)
 if(is(7,8,10,18)){B(c,0,(H+.74)/2,-L*.185,W,H-.58,L*.58);for(const e of both)for(let j=0;j<5;j++)B(k===7?red:steel,e*W*.505,1.37,-L*(.4-j*.11),.05,.94,.088)}
 if(is(9,19,17))for(const e of both)B(c,e*W*.45,1.09,-L*.21,.14,.46,L*.55)
 if(is(8,19)){for(const e of both)B(steel,e*.4,H+.2,-L*.18,.07,.14,L*.61);for(let i=0;i<9;i++)B(dark,0,H+.21,-L*.45+i*L*.07,.76,.07,.05)}
 if(is(11,12,4,13))B(steel,0,H+.18,0,W*.69,.21,L*.43)
 }else if(k<45){
 k-=20
 const c=paint||['b98250','92929b','f1dabd','815035',white,'d86530','df9e46','ee9035','e99198','eeeee6','f3efe5','aa6949','e2ab50','93a0ae','af6e42',white,'958295','a7aaa6',dark,'f9f3d5','faca41','916951','68a550','79b450','ad6633'][k]
 const bird=is(18,19,20,21),low=is(22,23),leg=(low?.12:bird?.21:is(11,12,14,15)?.68:.36)*s
 const body=leg+.29,head=body+(k===12?1.15:low?.15:bird?.52:.39)*t,z=bird?.08:.49*s
 O(k===22?'436b43':c,0,body,0,.39*t,bird?.49:.36,.54*s)
 if(bird||is(4,8))O(white,0,body,.31*s,.28*t,.33,.155)
 if(k===12)C(c,0,(head+body)/2,z-.1,.138,head-body)
 for(const d of both){
  for(const f of bird?[1]:both){const x=d*.216*t,v=bird?.06:f*.309*s
   O(bird?gold:c,x,leg*.56,v,.106,leg*.58,.129)
   O(bird?gold:is(10,11,12,14,15,17)?dark:c,x,.074,v+.032,.115,.075,.163)
  }
  if(!bird&&!low){
   const h=k===2?.31*t:k===13?.28:.145
   O(is(4,10)?dark:c,d*(k===13?.365:.235)*t,head+(k===13?0:.244),z,k===13?.226:.11,h,.086,d*21)
   if(is(10,12,14))C(timber,d*.182,head+.36,z,.052,k===14?.46:.29,d*13,.015)
  }
 }
 if(k===6)O('954422',0,head,z-.07,.476*t,.46,.24)
 O(c,0,head,z,.35*t,.323,.329)
 for(const e of both){
  if(k===4)O(dark,e*.15*t,head+.05,z+.268,.096,.125,.055,e*28)
  O(k===4?white:dark,e*.129*t,head+.055,z+.308,.039,.052,.036)
  O(white,e*.129*t+.009,head+.076,z+.337,.012)
  if(bird)O(c,e*.36*t,body,0,.102,.31,.255,e*14)
  if(is(7,15))for(let l=0;l<4;l++)O(dark,e*.346*t,body+.085,(l-1.5)*.154*s,.043,.226,.041)
  if(is(10,12,14))for(let l=0;l<3;l++)O(timber,e*.355*t,body+.055,(l-1)*.23*s,.046,.09,.082)
 }
 if(hd){
  for(const e of both){
   if(!bird&&!low&&k!==13)O('efac9e',e*.235*t,head+.256,z+.072,.053,k===2?.215*t:.081,.028,e*21)
   if(is(1,5,7,2))for(let j=-1;j<=1;j++)O('684435',e*.238*t,head-.087+j*.042,z+.286,.133,.008,.009,e*j*13)
   if(k===14)for(let j=0;j<2;j++)C(timber,e*(.25+j*.024),head+.43+j*.085,z,.026,.19,e*42,.008)
   if(k===6)for(let j=-2;j<=2;j++)O('bb6c25',e*.375*t*Math.cos(j*.55),head+.365*Math.sin(j*.55),z-.019,.127,.139,.13)
   if(is(11,15))O(k===11?timber:dark,e*.075,head+.323,z-.116,.087,.116,.245)
   if(is(0,3,5,8,12,24))O('edb49c',e*.204*t,head-.048,z+.267,.056,.029,.019)
   if(k===21)O('eeb75e',e*.129*t,head+.059,z+.264,.124,.129,.041)
   if(k===23)O(green,e*.172*t,head+.239,z+.047,.131,.129,.132)
  }
  if(k===9)for(let j=0;j<10;j++)O('faf6ea',.308*t*Math.sin(j*.628),body+.213,.393*s*Math.cos(j*.628),.132)
  if(k===22)for(let j=0;j<6;j++)O('8ca64c',.223*t*Math.sin(j*1.047),body+.274,.31*s*Math.cos(j*1.047),.103,.044,.12)
  if(k===20)for(let j=-1;j<=1;j++)O('ef9146',j*.052,head+.346,z,.042,.088,.055,j*28)
  if(k===0)C(red,0,head-.215,z-.087,.289*t,.068)
 }
 if(k===13)O(c,0,head-.2,z+.31,.102,.31,.113)
 else if(k===17)C(white,0,head+.04,z+.38,.09,.29,0,.012)
 else if(bird)O(gold,0,head-.064,z+.327,.142,.063,.151)
 else if(!low){O(k===8?'d56f87':'ecd6ad',0,head-.09,z+.26,.185,.129,.148);O(dark,0,head-.055,z+.393,.059,.038,.036)}
 if(!bird&&!low)O(k===5?white:c,0,body+.135,-.53*s,k===24?.218:.083,k===24?.475:.203,.124)
 }else if(k<70){
 k-=45
 const leaf=paint||['267255','34664a','285844','e6b435','c75234','edabc2','528043','32824a','559a45','4d935a','7fa754','478458'][k]||green
 if(k<12){
 const h=(k===8?4.2:2.64)*s
 C(k===10?'e1ddd0':timber,0,h/2,0,.19*t,h,0,.117*t)
 if(hd){
  for(let j=0;j<5;j++){
   const a=2.4*j
   C(k===10?'716d64':timber,0,h*(.13+.13*j),0,.19*t-j*.008,.035,0,.184*t-j*.008)
   if(k>=3){
    O(leaf,Math.cos(a)*t,h+(j%3)*.25*s,Math.sin(a)*t,.58*t,.56*s,.51*t,j*23)
    if(is(5,6,7))for(let v=0;v<3;v++)O(k===5?'ffe0e7':k===6?red:gold,Math.cos(a+v*.18)*1.52*t,h+(.17+v*.175)*s,Math.sin(a+v*.18)*1.52*t,.112)
   }
  }
 }
 if(k<3)for(let l=0;l<3+k;l++)C(leaf,0,h*.61+l*.69*s,0,(1.23-l*.19)*t,1.95*s,0,.03)
 else for(let l=0;l<7;l++){
  const r=l*2.4,x=Math.sin(r)*t*.8,z=Math.cos(r)*t*.8
  O(leaf,x,h+(.31+l%3*.27)*s,z,k===8?.79:.98*t,k===9?1.54*s:k===8?.22:.9*s,.88*t,Math.sin(r)*23)
  if(is(6,7))O(k===6?red:gold,x*1.74,h+.12,z*1.74,.142)
 }
 }else if(k===12||k===13){
 for(let i=-1;i<=1;i++){const h=(i===0?2.1:1.35)*s
 C(leaf,i*.27*t,h/2,0,.105*t,h);O(leaf,i*.27*t,h,0,.106*t,.15,.103*t)
 if(k===12)for(let l=1;l<6;l++){C('76a94c',i*.27*t,h*l/6,0,.12*t,.05);O(leaf,i*.27*t+.15,h*l/6,0,.25,.06,.08,-24)}
 }
 if(hd&&k===13)for(const d of both)O('ed7c88',d*.27*t,1.35*s+.101,0,.093,.129,.1)
 }else{
 const h=(k===14?1.52:.72)*s,c=paint||[gold,'ed5059','c9244f','ffcc21','f389c7','6f8fec','f4a3cb',white,'8962d3',green,green][k-14]
 C(green,0,h/2,0,.026*t,h)
 for(let i=0;i<(k>=23?9:4);i++)O(green,(i%2?1:-1)*.15*t,h*(.18+i*.081),i%3*.025,.21*t,.054,.088,i%2?-29:29)
 if(hd){
 for(let j=0;j<4;j++){const d=j%2?1:-1
 O('579f50',d*.157*t,h*(.14+.135*j),.039,.168*t,.025,.074,-d*32)
 if(k<23)O('ffe4a3',.07*t*Math.sin(j*1.57),h+.066*t*Math.cos(j*1.57),.161,.023)}
 }
 if(k<23){const count=6+(k-14)%5
 for(let l=0;l<count;l++){const r=l*2*Math.PI/count
 O(c,Math.sin(r)*.16*t,h+(k===22?l*.044:Math.cos(r)*.15*t),Math.cos(r)*.04,.089*t,k===15?.19:.127*t,.09,-r*57.2958)}
 O(k===14?'6c462d':gold,0,h,.079,.115*t,.115*t,.089)}
 }
 }else{
 k-=70
 const c=paint||accent,X=(is(0,5,14)?.68:is(4,6,7,12)?1.92:1.38)*s,D=(is(6,7)?2.14:is(4,5)?.93:.65)*t,H=(is(0,4,5,14)?.47:is(9,10,11,12,16,18,19)?1.78:.76)*t
 if(hd){
  if(is(0,1,2,3,4,5,14,15))for(const e of both)for(const f of both)B(dark,e*X*.42,.026,f*D*.39,.087,.053,.087)
  if(is(6,7))for(const h of k===7?[.38,1.61]:[.38]){
   for(let i=0;i<4;i++)B('e5d3ad',0,h+.296,D*(.23+i*.052),X*.93,.013,.014)
  }
  if(is(9,10,11,12,13,19))B(dark,0,.045,0,X*.94,.089,D*.92)
  if(k===17)C('ffdf9e',0,t*1.43-.2,0,.319*s,.027)
  if(is(16,18))for(const e of both)B(steel,e*X*.45,H-.026,0,.074,.047,.074)
  if(is(4,5))for(const e of both)B(timber,e*X*.486,H+.32,0,.119,.052,D*.96)
  if(is(4,5))for(const e of both){
   O(c,e*X*.21,H+.297,-D*.329,X*.214,.238,.093)
   O(white,e*X*.21,H+.319,-D*.235,.024,.024,.011)
  }
  if(is(9,10,11,12,13,19))B('97633c',0,H+.089,0,X+.048,.063,D+.046)
  if(is(1,2))for(let i=-2;i<=2;i++)B('dfb477',X*.157*i,H+.064,0,.006,.004,D*.95)
  if(k===0)for(const e of both)B(timber,e*X*.42,H+.29,-D*.371,.027,.54,.029)
 }
 if(hd){
  const trim='563d32',linen='f4dfbb'
  if(is(0,4,5)){
   for(const e of both){
    B(trim,e*X*.415,H+.31,-D*.462,.038,.604,.157)
    if(k!==0)B(linen,e*X*.46,H+.342,.02,.176,.056,D*.92)
   }
   if(k===0)B(linen,0,H+.084,0,X*.91,.096,D*.86)
   else for(const e of both)O(e>0?linen:'d08a52',e*X*.32,H+.292,.015,X*.106,.15,.094,e*.19)
  }
  if(is(1,2,3,8,14,15)){
   if(is(3,14))C(trim,0,H-.058,0,X*.514,.05)
   else B(trim,0,H-.053,0,X*.976,.058,D*.979)
   if(is(1,8,15)){
    B(timber,0,H-.148,.022,X*.732,.158,D*.872)
    B(c,0,H-.142,.028+D*.437,X*.691,.119,.038)
    B(gold,0,H-.141,.06+D*.437,.154,.029,.028)
   }
   if(k===15){
    B(trim,0,H+.465,-D*.45,X*.87,.92,.08)
    B(glass,0,H+.469,-D*.45+.049,X*.799,.823,.04)
    for(const e of both)for(let j=0;j<5;j++)O(white,e*X*.414,H+.15+j*.157,-D*.45+.049,.027)
   }
  }
  if(is(6,7)){
   B(trim,0,k===6?.54:1.14,-D*.472,X,.89,.093)
   for(let j=-3;j<=3;j++)B(linen,X*j*.123,k===6?.634:1.14,-D*.435,X*.114,.593,.111)
   if(k===7){
    for(const e of both)B(trim,X*(.24+.112*e),.974,D*.483,.051,1.91,.068)
    for(let j=0;j<6;j++)B(timber,X*.24,.209+.26*j,D*.487,X*.225,.044,.069)
    B(trim,0,1.921,-D*.457,X,.102,.074)
   }
  }
  if(is(9,10,11,12,13,19)){
   for(const e of both)B(trim,e*.469*X,H/2,D*.5,.043,H,.061)
   if(k===11){
    B(trim,0,H/2,D*.5+.035,.021,H-.096,.031)
    for(const e of both)B(gold,e*.072,H*.515,D*.5+.065,.022,.283,.03)
   }
   if(k===10)for(let j=0;j<5;j++)for(let i=0;i<3;i++)
     B([linen,trim,gold][i],X*(.144+i*.074),.053+j*(H-.08)/5+.048*i,D*.182,X*.278,.044,D*.411)
  }
  if(k===16)for(let i=-5;i<=5;i++)B(timber,i*X*.077,H*.54,.054,.041,H*.717,.045)
  if(k===17)for(let i=0;i<12;i++){
   const a=i*Math.PI/6
   C(gold,.229*s*Math.cos(a),t*1.43+.132,.229*s*Math.sin(a),.009,.144)
  }
  if(k===18)for(let j=-2;j<=2;j++){
   B(trim,j*X*.16,H*.867,0,.019,.152,.024)
   for(const e of both)B(timber,j*X*.16+e*.082,H*.804,0,.181,.027,.037,e*23)
  }
 }
 function legs(h){for(const e of both)for(const d of both)B(timber,e*X*.42,h/2,d*D*.39,.077,h,.077)}
 if(is(9,10,11,12,13,19)){
 B(timber,0,H/2,-D*.48,X,H,.05)
 for(const e of both)B(timber,e*X*.48,H/2,0,.065,H,D)
 const count=[5,5,1,4,2,0,0,0,0,0,3][k-9]
 for(let i=0;i<=count;i++){B(timber,0,.04+(H-.08)*i/count,0,X,.055,D)
 if(i<count&&k!==10){B(c,0,(i+.5)*H/count,D/2,X*.91,H/count-.052,.045);B(dark,0,(i+.5)*H/count,D/2+.047,.19,.033,.046)}
 if(i<count&&k===10)for(let l=0;l<4;l++)B([c,white,red,green][l],(l-2)*.102*s,(i+.5)*H/count,.056,.092*s,H/count-.085,D*.52)}
 }else if(k===17){C(dark,0,.04,0,.23*s,.08);C(steel,0,t*.73,0,.03,t*1.46);C(c,0,t*1.43,0,.35*s,.41,0,.21*s)}
 else if(is(16,18)){for(const e of both){B(dark,e*X*.45,H/2,0,.055,H,.055);B(dark,e*X*.45,.04,0,.087,.08,D)}B(c,0,H*.91,0,X,.052,.061);if(k===16)B(c,0,H*.54,0,X*.91,H*.73,.08)}
 else if(is(6,7)){for(const e of both)for(const f of both)B(timber,e*X*.47,k===7?.95:.45,f*D*.47,.1,k===7?1.9:.9,.1)
 for(const h of k===7?[.38,1.61]:[.38]){B(timber,0,h,0,X,.14,D);B(white,0,h+.14,0,X*.92,.16,D*.91);B(c,0,h+.25,D*.14,X*.94,.08,D*.65);O(white,0,h+.29,-D*.34,X*.33,.12,D*.128)}}
 else {legs(H);if(is(3,14))C(c,0,H,0,X*.53,.1)
 else B(c,0,H,0,X,.125,D)
 if(is(0,4,5,15))B(k===15?glass:c,0,H+.29,-D*.45,X,.61,.12)
 if(is(4,5))for(const e of both){B(c,e*X*.48,H+.126,0,.14,.34,D);B(c,e*X*.22,H+.12,0,X*.427,.155,D*.8)}
 if(k===1)B(timber,0,H-.12,0,X*.7,.15,D*.87)
 }
 }
 return out.join('\n')
}

