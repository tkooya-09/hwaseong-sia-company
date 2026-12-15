// Coordinates are in metres in a separate conceptual site model.
export function courtyard(s,z,put,leaf,lit,board){
 const box=(x,y,d,w,h,l,c,rx=0,rz=0)=>put(x,y,z+d,w,h,l,c,rx,rz)
 const light=(x,y,d,w,h,l,c)=>lit(x,y,z+d,w,h,l,c)
 const sign=(x,y,d,w,h,label,bg)=>board(x,y,z+d,w,h,label,bg)
 const white=0xfbf5e8,ink=0x293c4c,steel=0x526578,wood=0xb87944,glass=0x47748b,yellow=0xffba30,red=0xe85643
 const slab=(x,d,w,l)=>box(x,-.35,d,w,.7,l,0xc6d0c2)
 slab(-8.5,0,73,24)
 if(s.garage){slab(41.5,0,7,24);slab(33,9,10,6)}
 else slab(36.5,0,17,24)
 box(0,.05,9,90,.1,6,steel)
 for(let x=-43;x<45;x+=5)if(Math.abs(x)>6)box(x,.12,9,2,.04,.13,white)
 for(const x of [-43,-21,-13,8,25,43]){
  for(const d of [-8,4]){
   box(x,1.3,d,.32,2.6,.32,wood)
   leaf(x,3.1,z+d,1.45,2,1.4,x%2?0x369267:0x729b42)
  }
 }
 for(const x of [-22,-10,9,26]){
  box(x,2.3,5,.14,4.6,.14,ink);box(x+.48,4.6,5,1.1,.14,.34,ink)
  light(x+.8,4.48,5,.65,.14,.28,0xffeac1)
 }
 // Playground with climbing steps, bridge, slide and double swings.
 box(-32,.09,-2,19,.18,14,0x4bc4b8)
 box(-36,.2,-2,9,.05,10,0xf3ae5e)
 for(const x of [-39,-33]){
  for(const a of [-1,1])for(const b of [-1,1])box(x+a,1.7,-3+b,.17,3.4,.17,wood)
  box(x,1.55,-3,2.4,.24,2.4,yellow)
  for(const a of [-1,1])box(x+a*.65,3.55,-3,1.74,.23,3,red,0,-a*.55)
 }
 box(-36,1.55,-3,4.1,.18,1.65,wood)
 for(const d of [-3.8,-2.2]){
  box(-36,2.42,d,4.2,.14,.14,0x087486)
  for(let j=0;j<9;j++)box(-38+j*.5,2,d,.08,.88,.08,white)
 }
 for(let j=0;j<6;j++)box(-39,1.4-j*.21,-1.78+j*.39,1.5,.16,.42,0x2789ae)
 box(-33,.94,.02,1.2,.15,4.34,yellow,.32)
 for(const a of [-1,1]){
  box(-33+a*.62,1.09,.02,.13,.34,4.36,red,.32)
  for(const b of [-1,1])box(-27+a*2.6,1.6,-3+b*.76,.14,3.25,.14,red,-b*.48)
  box(-27+a*1.2,.7,-3,1.2,.14,.6,ink)
  for(const b of [-1,1])box(-27+a*1.2+b*.5,1.88,-3,.06,2.36,.06,steel)
 }
 box(-27,3.07,-3,5.7,.19,.2,yellow)
 for(const x of [-28,-37]){
  box(x,.62,3,3.2,.2,.68,wood);box(x,1,2.67,3.2,.66,.15,wood)
  for(const a of [-1,1])box(x+a,.35,3,.18,.62,.54,ink)
 }
 // Guard building and entrance lanes.
 box(0,.09,-3,10,.18,18,steel)
 for(const x of [-4.7,0,4.7])box(x,.2,-3,.13,.04,17,yellow)
 box(-8.1,1.75,-2,5.3,3.5,5,white)
 box(-8.1,2.05,.55,4.9,1.5,.1,glass);box(-5.4,2.05,-2,.13,1.5,4.7,glass)
 box(-8.1,3.5,-2,6.3,.4,6,ink)
 sign(-8.1,3.08,.65,4.9,.88,'경비실','#195864')
 for(const a of [-1,1]){
  box(a*4.1,.83,1,.45,1.3,.46,yellow)
  box(a*2.42,1.31,1,3.5,.14,.14,white)
  for(let i=0;i<5;i++)box(a*(1+i*.64),1.31,1.01,.32,.15,.16,red)
  light(a*4.1,1.55,1,.25,.17,.26,0x45ffa7)
 }
 // Glazed shopfront.
 box(16,2,-3,13,4,8,0xe8d6ba)
 box(16,2,1.08,12.6,3.6,.14,glass)
 for(let j=0;j<=6;j++)box(10+j*2,1.98,1.21,.12,3.7,.15,ink)
 for(let j=0;j<3;j++){
  box(15, .56+j*.49,1.23,9,.08,.16,white)
  for(let i=0;i<21;i++)if(i<10||i>14)box(10.6+.43*i,.78+j*.49,1.25,.31,.35,.15,[yellow,red,0x78cc99,white][(i+j)%4])
 }
 box(16,4.1,-2.2,14,1.1,10,0x097962)
 box(16,3.52,2.7,14,.16,.23,yellow)
 light(16,3.38,2.42,13,.08,.28,0xffeec8)
 sign(16,4.14,2.84,7.6,1.04,'SIA  편의점','#097962')
 if(s.garage){
  // Actual recessed incline. The apron is open between the retaining walls.
  box(33,-1.53,-3,10,.23,18.3,steel,-.18)
  for(const a of [-1,1]){
   box(33+a*4.85,-1.2,-3,.37,4.5,18,0xa7b5bf)
   box(33+a*4.85,1.1,-3,.47,.18,18,ink)
   box(33+a*4.52,.18,-1,.52,5.4,.67,ink)
   for(let j=0;j<8;j++)box(33+a*4.85,1.22,5-2*j,.4,.08,.82,yellow)
  }
  box(33,-1,-11.8,10,4.5,.3,0x152432)
  box(33,2.75,-1,10,.95,1,ink)
  sign(33,2.75,-.47,6,.88,'P   지하주차장   ↓','#174b81')
  light(33,2.21,-1,8.2,.11,.36,0xfff4cc)
  box(33,-1.37,-3,.12,.06,18.2,yellow,-.18)
 }else{
  box(33,.07,-2,10,.14,13,0x63994c)
  for(const x of [31,35])leaf(x,1,z-2,1.6,1.4,1.6,0x26734f)
 }
}
export function glow(halfHour,away,count){
 const h=halfHour/2
 const awake=h<6?[.26,.12,.07,.04,.06,.14][Math.floor(h)]:h<7?.34:h<17?0:h<18?.2:h<19?.49:h<22?.82:h<23?.63:.4
 return awake*Math.max(0,1-away/Math.max(count,1))
}
