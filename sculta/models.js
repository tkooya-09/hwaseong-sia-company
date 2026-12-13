// Each series has ten sizes and five construction variants. Units are metres.
export const types='시청 구청 혁신센터 학교 아파트 도서관 병원 상가 호텔 사무실 버스정류장 가로등 신호등 벤치 울타리 안내판 자전거거치대 화단 정자 주차차단기 스포츠카 버스'.split(' ')
export const paints={파랑:'2761bc',빨강:'ce4035',초록:'268562',노랑:'edb832',주황:'eb7538',보라:'8663bf',흰색:'fffaf2',검정:'242e3e',분홍:'e98899',회색:'8794a4'}
export function read(s){
 const t=s.replace(/\s/g,'').replace(/버스승강장|버스정류소|정류장(?!버스)/,m=>m==='정류장'?m:'버스정류장').replace(/자동차|승용차/,'스포츠카').replace(/빌딩|오피스/,'사무실').replace(/아파트단지/,'아파트')
 const k=types.findIndex(x=>t.includes(x)||x==='버스정류장'&&t.includes('정류장'))
 if(k<0)throw Error('아래 목록의 종류를 한 가지 입력하세요. 예) 파란색 8층 아파트')
 const c=t.replace(/파란색?|청색/,'파랑').replace(/빨간색?|붉은/,'빨강').replace(/하얀|화이트/,'흰색').replace(/노란색?/,'노랑').replace(/검은색?|검정색/,'검정').replace(/녹색/,'초록')
 const n=Number(t.match(/(\d+)번/)?.[1]||1),f=Number(t.match(/(\d+)층/)?.[1]||0)
 if(n<1||n>50||f>40||/\b0층/.test(t)||f&&k>=10)throw Error('유형별 번호는 1~50번, 층수는 건물만 1~40층이에요.')
 return {k,n,f,color:Object.keys(paints).find(x=>c.includes(x)),solar:t.includes('태양광'),balcony:t.includes('발코니')||t.includes('베란다')}
}
export function design({k,n=1,f,color,solar,balcony}){
 const i=(n-1)%10,j=Math.floor((n-1)/10),a=paints[color]||['147e87','cb623e','345db1','6e549e','54804c'][j],m='233849',g='427588',w='eaeae3',b='a8bec5',wood='c48a54',y='ffbe48',p=[]
 function B(c,x,h,z,X,H,Z,shape){
 const num=v=>Number(v.toFixed(5))
 p.push('p'+p.length+' = '+(shape||'box('+[X,Z,H].map(num)+')')+' | move('+[x,-z,h].map(num)+') | color('+c.match(/../g).map(t=>num(parseInt(t,16)/255))+')')
 }
 const sides=[-1,1],L=1+i*.12,U=1+j*.15
 if(k<10){
 const F=f||[5,3,4,4,12,3,6,2,9,7][k]+i,C=[7,5,6,9,4,5,7,4,5,6][k]+j,W=C*3.4,D=8+k*.56+i*.36,H=F*3.2,Z=D/2
 B(w,0,H/2,0,W,H,D);B(m,0,.18,0,W+.42,.36,D+.42)
 B(a,0,H+.22,0,W+.7,.44,D+.7);B(b,0,H+.49,0,W-.45,.12,D-.45)
 B(w,-W*.25,H+1.35,-1,3.7,1.7,3);B(m,-W*.25,H+2.25,-1,4,.16,3.3)
 for(let r=0;r<F;r++){
 const h=r*3.2+1.77
 for(const d of sides){
 B(g,0,h,d*(Z+.04),W-.6,1.85,.13)
 B('76a7b8',0,h+.58,d*(Z+.12),W-.65,.43,.06)
 B(k===4?w:b,0,h-1,d*(Z+.15),W+.12,.18,.42)
 if(k===4||balcony){B(w,0,h-.98,d*(Z+.57),W+.18,.19,1.35);B(a,0,h-.51,d*(Z+1.18),W,.72,.09)}
 B(g,d*(W/2+.02),h,0,.1,1.87,D-.86)
 }
 }
 for(const d of sides){
 for(let l=0;l<=C;l++)B(l%3===0?a:w,l*3.4-W/2,H/2,d*(Z+.19),k===8?.55:.28,H,.36)
 for(let l=-1;l<=1;l++)B(a,d*(W/2+.1),H/2,l*D*.32,.32,H,.36+j*.12)
 }
 const E=Z+1.43
 B(m,0,1.5,E,3.85,3,.5)
 for(const d of sides){B('86bdca',d*.8,1.38,E+.26,1.51,2.76,.08);B(w,d*2.25,1.56,E+1,.23,3.12,.23)}
 B(a,0,3.13,E,5.6,.28,3.65);B(b,0,.1,E+.78,5.9,.2,2.48)
 if(k<3||k===5){B(g,0,H*.5+.95,Z+.7,4.4,H-1.9,1.03);for(let l=-2;l<=2;l++)B(w,l,H*.5+1.6,Z+1.24,.1,H-3.2,.16)}
 if(k===3){B(w,0,H+1.7,Z-.2,4.5,3.5,1);B(m,0,H+1.8,Z+.4,0,0,0,'cyl(1.3,0.24) | rot(90,0,0)');B(y,0,H+2.16,Z+.6,.14,.82,.12);B(y,.35,H+1.8,Z+.6,.8,.15,.12)}
 if(k===6){B('dc4040',0,H+1.74,Z,.8,3,.5);B('dc4040',0,H+1.74,Z,3,.8,.5)}
 if(k===7)for(let l=0;l<C*2;l++)B(l%2?w:a,1.7*l-W/2+.85,2.8,Z+.68,1.7,.32,1.43)
 if(solar||k===2||j===3)for(let l=0;l<4;l++)B('254875',W*.23,H+.72,-3+l*1.84,W*.4,.18,1.68)
 if(k===9||k===8)B(a,W*.28,H*.52,0,W*.16,H*1.1,D+.85)
 }else if(k===10||k===18){
 const X=3.1*L,Z=k===18?X:1.65,h=2.44*U
 B(b,0,.09,0,X+.45,.18,Z+.4)
 for(const d of sides)for(const e of sides)B(m,d*(X/2-.14),h/2,e*(Z/2-.13),.14,h,.14)
 B(a,0,h,0,X+.55,.2,Z+.55)
 if(k===10){B(g,0,h*.51,-.78,X-.3,h-.45,.09);B(y,-X*.32,h-.28,.84,.78,.23,.12)}
 else for(let r=1;r<=4;r++)B(a,0,h+.19*r,0,X*(1-.19*r),.2,Z*(1-.19*r))
 B(wood,0,.65,-Z*.22,X-.52,.16,.49)
 for(const d of sides)B(m,d*X*.28,.39,-Z*.22,.12,.52,.37)
 }else if(k===11||k===12){
 const h=3.6*U
 B(m,0,h/2,0,.16,h,.16);B(a,0,.37,0,.34,.74,.34);B(m,L/2,h,0,L+.15,.14,.14)
 if(k===11){B(a,L,h,0,.84,.22,.38);B('fff1ba',L,h-.14,0,.73,.09,.32)}
 else {B(m,L,h-.36,0,1.32,.56,.42);['ef453c','ffc836','27b684'].forEach((c,l)=>B(c,L+(l-1)*.42,h-.36,.23,0,0,0,'cyl(0.16,0.12) | rot(90,0,0)'))}
 }else if(k===13){
 for(const d of sides){B(m,d*L*.59,.24,0,.12,.48,.56);B(a,d*L*.59,.57,-.24,.1,.89*U,.09)}
 for(let r=0;r<4;r++)B(wood,0,.51,r*.15-.22,L*1.68,.09,.135)
 for(let r=0;r<3+j;r++)B(a,0,.67+.13*r,-.24,L*1.68,.11,.09)
 }else if(k===14||k===15){
 for(const d of sides)B(m,d*L,.85*U,0,.11,1.7*U,.12)
 if(k===14){for(let r=0;r<2;r++)B(a,0,(.36+r*1.2)*U,0,L*2,.13,.11);for(let r=1;r<9+i;r++)B(b,L*(2*r/(9+i)-1),.96*U,0,.055,1.2*U,.06)}
 else {B(a,0,1.49*U,0,2.26*L,1.1*U,.16);for(let r=0;r<3;r++)B(w,-.18*L,(1.24+.24*r)*U,.1,L*(1+r*.22),.072,.05)}
 }else if(k===16){
 B(m,0,.05,0,2*L,.1,.54)
 for(let r=0;r<=i+3;r++){const x=L*(2*r/(i+3)-1);for(const d of sides)B(a,x,.35*U,d*.19,.06,.7*U,.06);B(a,x,.7*U,0,.06,.07,.44)}
 }else if(k===17){
 B(a,0,.3*U,0,L*2,.6*U,.93);B(wood,0,.61*U,0,L*2+.1,.1,1.03)
 for(let r=0;r<5+i;r++)B(r%2?'398056':'6b9a43',L*(2*r/(5+i)-.82),.74*U,0,.36,(r%3+1)*.21,.63)
 }else if(k===19){
 B(a,0,.62*U,0,.48,1.24*U,.48);B(m,0,1.18*U,0,.54,.24,.54);B(w,L*1.5,U,.3,3*L,.14,.1)
 for(let r=0;r<6;r++)B('de4235',L*(.28+r*.5),U,.3,.22,.15,.12)
 }else{
 const bus=k===21,X=bus?2.5:1.94,Z=bus?9:4.4,H=bus?3:1.32
 B(a,0,H*.33+.19,0,X,H*.57,Z);B(m,0,H*.74+.16,0,X-.2,H*.42,Z-(bus?.18:1.75));B(a,0,H+.11,0,X-.14,.13,Z-(bus?.15:1.97))
 for(const d of sides){for(const e of sides){B('22252a',d*X/2,.39,e*Z*.32,0,0,0,'cyl(0.39,0.24) | rot(0,90,0)');B(b,d*(X/2+.13),.39,e*Z*.32,0,0,0,'cyl(0.23,0.03) | rot(0,90,0)');B(e>0?'fffacf':'eb3424',d*X*.34,.67,e*Z*.5,.47,.13,.12)}
 for(let r=0;r<(bus?8:2);r++)B(g,d*(X/2-.09),H*.77+.15,(r-(bus?3.5:.5))*1.07,.06,H*.29,.93)}
 }
 return p.join('\n')
}
