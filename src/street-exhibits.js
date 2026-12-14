import {facade,shelterDetails} from './frontage-kit.js?v=street10'
export const streetModels=[
 ['apartments','아파트 단지','돌출 발코니와 옥상 설비',24,10],
 ['commercial','근린 상가','유리 출입문과 점포별 차양',26,3],
 ['retail','상업 빌딩','저층 상점과 상부 업무층',21,6],
 ['shelter','버스 정류장','승차대와 노선 안내판',9,1],
 ['junction','교차로','정지선과 횡단보도 · 보행 신호',20,1],
 ['school','학교','교실동과 중앙 시계',33,4],
 ['university','대학교','열주와 계단식 진입 광장',38,5],
 ['hospital','종합병원','중앙 코어와 진입 캐노피',34,7],
 ['industrial','산업단지 공장','금속 패널과 지붕 채광창',30,3],
 ['warehouse','물류창고','하역장과 셔터',34,2]
].map(([kind,name,description,w,n])=>({id:'street-'+kind,name,description,w,n,style:kind,exhibit:true}))
// Typical floor pitch and block depth in metres for the generic examples.
export const streetSizes={apartments:[3.12,15],commercial:[3.7,16],retail:[3.65,19],school:[3.6,14],university:[3.8,22],hospital:[4.1,26],industrial:[4.5,27],warehouse:[5.5,32]};
export function streetScene(s,{box,cyl,ball,textSign,tree,ground,skyline,flowers}){
 const {w,n,style:k}=s;
 const [pitch,depth]=streetSizes[k]||[3.18,12],h=n*pitch;
 const sign='#17495a',metal='#475967',white='#ebece6',sides=[-1,1];
 const B=(c,...args)=>box('#'+c,...args)
 const block=k==='industrial'||k==='warehouse',shop=k==='commercial'||k==='retail',tower=k==='apartments';
 const junction=k==='junction',stop=k==='shelter';
 ground('#8baf68');if(!junction)skyline();
 const roadZ=stop||junction?-4.5:24;
 box('#505b61',0,.009,roadZ,135,.07,9);
 for(const a of sides){
  box('#efbd55',0,.064,roadZ+a*.112,135,.022,.11);
  box('#f4f1df',0,.064,roadZ+a*4.12,135,.018,.13);
  for(let j=-12;j<=12;j++){
   box('#efede3',j*5,.063,roadZ+a*2.17,2.46,.012,.093);
   if(!junction||a===1||Math.abs(j)>1)box('#a5aaa7',j*5,.112,roadZ+a*4.46,4.98,.21,.21);
  }
 }
 for(let i=-8;i<=8;i++)for(let j=0;j<15;j++)box((i+j)%2?'#c9c8bc':'#d2d1c6',i*2,.032,j*1.3+.67,1.985,.099,1.29)
 for(const a of sides)for(let j=0;j<6;j++){
  if(!(stop||junction)||j>1)tree(a*(w*.61+3),j*5-9,4.3+j%3);
  if(!block)flowers(a*9,4+j*2.4,18,.74);
 }
 if(stop||junction){
  for(let j=-8;j<=8;j++)if(!junction||Math.abs(j)>1)box('#d4d4ca',j*3,.071,-12,2.97,.15,5.89);
  for(let j=-6;j<=6;j++)if(!junction||Math.abs(j)>1)tree(j*4.5,-14,4+Math.sin(j));
  if(stop){
   // Approach from the passenger side.
   const panel=(c,x,y,z,W,H,D)=>B(c,x*1.85,y+.09,2+z*1.55,W*1.85,H,D*1.55);
   shelterDetails(panel);
   for(const a of sides){
    panel('344953',a*1.22,1.23,-.48,.1,2.46,.12);
    panel('324b55',a*.57,.29,0,.09,.57,.48);
    panel('273e48',a*.25,.76,.12,.039,.36,.075);
   }
   panel('88b2b7',0,1.43,-.53,2.4,1.7,.045);
   panel('176761',0,2.47,0,2.74,.21,1.37);
   for(let i=0;i<3;i++)panel('976139',0,.56,.17*i-.17,1.71,.09,.15);
   panel('976139',0,.89,-.23,1.76,.36,.07);
   textSign('버스 정류장   BUS',0,2.82,3.07,3.45,.51,sign,'#ffffff');
   for(let j=-6;j<=6;j++)box('#e1ac47',j*.44,.107,.43,.41,.049,.38);
   cyl(metal,3.19,1.54,2,.113,3.1,.113);
   textSign('BUS',3.19,2.8,2.09,1.21,.46,'#056c7b','#ffffff');
  }else{
   box('#505b61',0,.093,-60,9,.061,120);
   for(const a of sides){
    box('#b8b7ae',a*6.54,.045,-64.65,4,.16,110.8);
    box('#e1b151',a*.12,.139,-69.45,.096,.01,100.9);
    box('#f2efe1',a*4.06,.138,-78.23,.118,.021,83.49);
    box('#b4b4af',a*4.59,.18,-78.23,.28,.29,83.49);
    for(let j=0;j<10;j++){
     const z=-24-j*10.5,h=8+(j*7+(a+1)*3)%12;
     const X=a*14;
     box(j%2?'#ddd6c9':'#b9c7cb',X,h/2,z,10,h,9.89);
     for(let i=0;i<Math.floor(h/3);i++){
      box('#436272',X,1.73+i*3,z+5,9.52,1.74,.16);
      box('#466171',X-a*5.03,1.73+i*3,z,.139,1.79,9.27);
     }
     for(const t of [-3,-1,1,3])box('#d0d7d3',X-a*5.16,h/2,z+t,.27,h,.17);
     box('#788888',X,h,z,10.32,.37,9.9);
     tree(a*7.84,z-3.2,4.6+j%3);
     cyl(metal,a*5.14,3.3,z,.119,6.56,.119);
     box(metal,a*4.38,6.52,z,1.7,.13,.13);
     box('!#fff9db',a*3.88,6.39,z,.78,.11,.28);
     for(const t of [0,5])box('#eeefe6',a*2.11,.142,-38-j*10+t, .106,.022,2.21);
    }
   }
   for(const a of sides){
    box('#f2efe1',a*4.06,.137,-23,.118,.021,27);
    box('#b4b4af',a*4.59,.183,-23,.28,.29,27);
    for(let j=0;j<5;j++)box('#eeefe6',a*2.11,.141,-13-j*5,.106,.018,2.21);
   }
   for(const a of sides){
    box('#f7c354',a*.12,.142,-19,.096,.01,20);
    for(let j=0;j<10;j++)box('#f4f1e7',a*6.56,.109,-.76-j*.83,3.31,.026,.41);
    box(white,a*8.92,.12,-4.5,.4,.035,8.21);
    const x=a*4.61;
    cyl(metal,x,2.89,.49,.17,5.78,.17);
    cyl(metal,x,.53,.49,.31,1.07,.31);
    box(metal,x*.54,5.65,.49,4.71,.17,.16);
    box('#1c3036',x*.29,5.13,.49,2.31,.71,.35);
    for(let j=-1;j<=1;j++){
     cyl(j===-1?'!#ff6450':'#324348',x*.29+j*.71,5.13,.74,.48,.15,.48,0,Math.PI/2);
     box('#1d3036',x*.29+j*.71,5.41,.83,.59,.061,.51);
    }
    box('#223139',x,2.31,.63,.48,.83,.27);
    for(const y of [2.14,2.49])ball(y>2.2?'!#ff6856':'#344851',x,y,.791,.23,.23,.05);
    for(let i=0;i<7;i++)box('#dfaf52',a*(5.1+i*.45),.112,.64,.41,.05,.41);
   }
   for(let j=0;j<10;j++)box(white,-3.78+.84*j,.154,-10.69,.42,.019,2.79);
  }
  return
 }
 const color=block?'#c2ccd0':tower?'#e1ded4':k==='school'?'#bd876c':white;
 box(color,0,h/2,-depth/2,w,h,depth);
 box(metal,0,h+.12,-depth/2,w+.41,.26,depth+.53);
 box('#8a9796',0,h+.29,-depth/2,w-.54,.12,depth-.36);
 for(const a of sides){
  for(let i=0;i<n;i++){
   const y=pitch*(i+.54);
   if(!block||i===n-1){
    box('#385563',0,y,a===1?.046:-depth-.046,w-.52,1.97,.105);
    for(let j=0;j<Math.floor(w/1.72);j++){
     const x=(j+.5)*w/Math.floor(w/1.72)-w*.5;
     box(color,x,y,a===1?.124:-depth-.124,.124,2.08,.17);
     if((i*3+j*7)%7<2)box('#97b4bb',x+.41,y+.48,a===1?.119:-depth-.119,.61,.91,.042);
    }
    box('#c6d1cf',0,y-.99,a===1?.183:-depth-.18,w+.11,.12,.32);
   }
   for(let j=0;j<Math.floor(depth/2.23);j++)box('#496777',a*(w*.5+.035),y,-1.55-j*2.23,.12,1.84,1.21);
  }
  if(block){
   for(let j=0;j<Math.floor(depth/.84);j++)box('#a4b0b2',a*(w*.5+.15),h/2,-.52-j*.84,.159,h,.118);
  }
 }
 facade(B,k,w,h,shop?1:block?2:5,true);
 for(let j=-2;j<=2;j++){
  const x=j*w*.155;
  box('#abb9bd',x,h+.89,-6,2.36,1.11,2.2);
  cyl(metal,x,h+1.49,-6,1.51,.19,1.51);
  for(let t=-2;t<=2;t++)box('#c0cdcc',x+t*.24,h+1.61,-6,.06,.037,1.29);
 }
 if(tower||shop){
  for(const a of sides){
   const x=a*(w/2-1.86);
   box('#807d72',x,.38,2.71,3.52,.61,1.38);
   box('#ccc4b4',x,.68,2.71,3.65,.13,1.48);
   for(let j=-2;j<=2;j++)ball(j%2?'#436d46':'#699653',x+j*.62,1.03,2.71,.94,.86,.98);
   for(const u of [-.67,.67])box(metal,a*6+u,.34,4.82,.11,.58,.57);
   for(let k=-1;k<=1;k++)box('#9e6f52',a*6,.62,4.82+k*.19,1.94,.086,.172);
  }
 }
 if(shop){
  const count=Math.min(5,Math.floor(w/4));
  for(let j=0;j<count;j++){
   const x=w*((j+.5)/count-.5);
   textSign(['꽃집','커피','베이커리','책방','식당'][j],x,3.07,.389,w/count*.69,.44,['#99583f','#52654b','#685570','#465f83','#aa574e'][j],white);
  }
 }else if(block){
  for(let i=0;i<5;i++)box('#ebe6c9',(i-2)*w/4,.097,6,.117,.019,11.91);
  for(let i=-2;i<=2;i++){
   box('#b4cbd1',i*5.4,h+.66,-2.17,4.33,.16,2.49,0,.22);
   for(const a of sides)box(metal,i*5.4+a*2.1,h+.63,-2.17,.103,.23,2.55,0,.22);
  }
  if(k==='warehouse')for(const a of sides)for(let i=0;i<3;i++){
   const x=a*(w*.5+2);
   box('#ab885d',x,.78+i*1.46,1.41,2.41,1.39,2.55);
   for(const t of sides)box('#7c5737',x+t*.73,.78+i*1.46,2.71,.08,1.38,.075);
  }
 }else{
  for(let j=-3;j<=3;j++)box('#315267',j*.8,1.61,.43,.756,3.05,.15);
  for(const a of sides)cyl(metal,a*3.45,1.68,2.01,.22,3.36,.22);
  box(sign,0,3.43,1.2,7.68,.53,2.39);
  textSign(tower?'101':s.name,0,3.47,2.41,5.2,.49,sign,white);
  if(tower){
   textSign('101',0,h-3.26,.42,3.13,1.07,'#aa574e',white);
   box('#d5d8d4',0,h+1.46,-6,5,2.77,6.11);
  }
  if(k==='school'){
   cyl('#284456',0,h+.12,.62,3.26,.47,3.26,0,Math.PI/2);
   cyl(white,0,h+.12,.91,2.87,.14,2.87,0,Math.PI/2);
   box(metal,0,h+.59,1.03,.119,1.13,.073);
   box(metal,.38,h+.13,1.029,.84,.119,.072);
  }
  if(k==='university'){
   for(let j=-3;j<=3;j++)if(j)cyl('#dbd2bf',j*2,5.75,1,.62,11.5,.62);
   box('#c1b8a3',0,11.62,.7,15,.71,2.63);
   for(let j=0;j<5;j++)box('#c1b8a3',0,.12+j*.11,3.92-j*.35,13,.17+j*.19,.36);
  }
  if(k==='hospital'){
   box('#156a70',0,h*.62,.21,5.65,h*.74,.94);
   for(let j=-2;j<=2;j++)box('#4a8292',j,h*.61,.734,.8,h*.68,.12);
   textSign('종합병원',0,h-2.27,.93,5.75,1.4,'#156a70',white);
  }
 }
}
