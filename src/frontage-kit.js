// Metres in a local frame. Positive z faces out from the wall.
const pair=[-1,1],cream='f0ede4',frame='334650',metal='a2b4ba';
const accents=['307575','99583f','465f83','987b4e','52654b','aa574e','426982','685570'];
export function facade(B,kind,w,h,seed=0,rich=false){
 if(w<8||h<3.4)return;
 const accent=accents[seed%accents.length],f=Math.max(1,Math.round(h/3.18)),step=h/f;
 if(kind==='apartments'){
  const bay=Math.min(w*.29,5.2),span=w*.29;
  for(const side of pair){
   const x=span*side;
   B(accent,x+side*bay*.49,h/2,.23,.36,h,.41);
   B(cream,x-side*bay*.49,h/2,.23,.24,h,.41);
   for(let i=1;i<f;i++){
    const y=i*step;
    B(cream,x,y,.32,bay,.15,.65);
    B(i%3===seed%3?'6e949f':'8eacb1',x,y+.54,.56,bay-.2,.89,.066);
    if(rich||i<=3)B(frame,x,y+1.02,.58,bay,.065,.09);
    if(rich)for(let j=-2;j<=2;j++)B(metal,x+j*bay*.18,y+.55,.609,.035,1,.049);
   }
   B(accent,x,h+.29,.19,bay+.42,.61,.61);
   if(rich)for(let i=0;i<6;i++)B('697880',x,h+.17+i*.09,.52,bay-.35,.038,.05);
  }
  B(accent,0,h*.79,.22,Math.min(w*.14,3.17),h*.42,.24);
  B(cream,0,h+.36,.23,w*.24,.72,.57);
 }else if(kind==='industrial'||kind==='warehouse'){
  const doors=Math.min(4,Math.max(1,Math.floor(w/8))),dh=Math.min(4.35,h*.67),dw=Math.min(4.8,w/doors*.64);
  B(accent,0,h-.25,.21,w,.5,.32);
  for(let i=0;i<doors;i++){
   const x=w*((i+.5)/doors-.5);
   B(frame,x,dh/2,.23,dw+.36,dh,.23);
   B('839599',x,dh*.48,.39,dw,dh*.96,.11);
   for(let j=1;j<8;j++)B(j===5?'314b5a':'bcc5c2',x,dh*j/8,.47,dw-.12,j===5?.3:.042,.045);
   B(accent,x,dh+.18,.42,dw+.63,.21,.89);
   for(const a of pair){
    B('efbb43',x+a*dw*.5,.61,.53,.16,1.16,.13);
    if(rich)for(let j=0;j<3;j++)B('233643',x+a*dw*.5,.21+j*.32,.61,.165,.13,.042);
   }
  }
 }else if(kind==='commercial'||kind==='retail'){
  const n=Math.min(5,Math.floor(w/4)),b=w/n;
  for(let i=0;i<n;i++){
   const x=-w*.5+b*(i+.5),t=accents[(seed+i*3)%8];
   B(t,x,3.05,.21,b-.12,.55,.31);
   B(cream,x,2.73,.35,b-.11,.09,.71);
   B(frame,x-b*.49,1.4,.2,.14,2.76,.38);
   for(const a of pair)B(metal,x+a*.16,1.23,.265,.042,.56,.085);
   if(rich)for(let j=-3;j<=3;j++)B(j%2?t:cream,x+j*b*.138,2.61,.66,b*.14,.18,.082);
  }
 }else if(['school','hospital','hallym','university'].includes(kind)){
  const health=kind==='hospital'||kind==='hallym',t=health?'177c85':accent;
  for(const a of pair){
   const x=a*w*.34;
   B(t,x,h*.5,.44,.61,h,.42);
   for(let i=1;i<f;i++)B(cream,a*w*.28,i*step,.45,w*.39,.18,.62);
   B('8eabaf',x,h+.34,.31,w*.17,.67,.55);
   if(w>15)for(let j=-2;j<=2;j++)B(frame,x+j*.36,h+.37,.61,.078,.48,.11);
  }
  if(health&&w>15){
   B('176c76',-w*.31,2.38,.59,1.41,1.45,.21);
   for(const a of pair)B(cream,-w*.31,2.38,.72,a>0?1:.26,a>0?.26:1,.07);
  }
 }
}
export function shelterDetails(B){
 for(const a of pair){
  B(frame,a*1.19,1.36,.41,.072,2.23,.081);
  B('93b4bb',a*1.19,1.43,-.06,.041,1.73,.82);
  B('d3edee',a*1.19,1.36,-.06,.056,.089,.83);
  B('f9e3ad',a*.64,2.33,.17,1.06,.051,.13);
  B(frame,a*.72,.71,.19,.054,.36,.061);
 }
 B('133d48',-.79,1.61,-.45,.62,.91,.082);
 B('eef1e6',-.79,1.54,-.39,.53,.63,.031);
 for(let j=0;j<4;j++)B(j%2?'44658e':'32907d',-.79,1.74-j*.123,-.361,.41,.041,.044);
 B('22343c',.38,2.09,-.44,1.19,.38,.08);
 for(let j=0;j<6;j++)B(j<4?'9fd3b5':'ffbe50',.04+.14*j,2.1,-.38,.097,.096,.041);
 B('c1d8d2',0,2.59,0,2.79,.072,1.39);
}
