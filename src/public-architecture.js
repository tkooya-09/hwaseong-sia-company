import {facilities} from './facilities.js?v=school196';
import {newOffices} from './civic-places.js?v=school196';
// Front elevations interpreted from the photo references in data/public-architecture.md.
// Dimensions are scaled for the walkable plazas. Side and rear elevations are illustrative.
export const palettes={
 cityhall:['#e6e3d9','#277371'], 'ai-center':['#f4f4ed','#1e3879'],'dongtan-office':['#faf8f4','#b53b39'],
 dongtan1:['#eeeee8','#7394a0'],dongtan2:['#ad9b79','#544735'],dongtan3:['#d7d7d0','#343b42'],
 dongtan4:['#eeeadd','#4c5b63'],dongtan5:['#d8c5ae','#614233'],dongtan6:['#e9e5d8','#185584'],
 dongtan7:['#eee8db','#40434a'],dongtan8:['#ece8d9','#a34c32'],dongtan9:['#edeae4','#934435'],
 gibae:['#d4cdbc','#425056'],stadium:['#edf1f4','#244559']
};
// The additional centres are game models with district colours.
const colours={'만세구':['#f3e4d1','#864938'],'효행구':['#e8ebdd','#23675d'],'병점구':['#e2e8ee','#30568b']};
for(const office of newOffices)palettes[office.id]=colours[office.gu];
for(const s of facilities){
 const campus=['#803e34','#424d6f','#886142','#46786b'];
 const styles={'대학':[campus[s.variant%4],'#f1e4ca'],'도서관':['#ece1c9','#225b5a'],'경찰':['#e5e8eb','#214b86'],'소방':['#e0e0de','#af3023'],'공공기관':['#eae7df',s.name.endsWith('우체국')?'#b1342b':'#176761']};
 palettes[s.id]=s.school?[['#f3e1bf','#d8b9a2','#e9e4d8'][s.variant%3],
  {초등학교:'#27776e',중학교:'#245887',고등학교:'#873f35'}[s.kind]]:styles[s.kind];
}
export function architecture(s,{box,line,ball,disk,roof,textSign,fitShell,plan}){
 const id=s.id,[stone,trim]=palettes[id],glass=id==='dongtan6'?'#1d608b':id==='cityhall'?'#256764':'#385768';
 const bay=(x,z,w,n,wall=stone,spacing=1.6,depth=9)=>{
  const h=n*3.32;
  box(wall,x,h/2,z-depth/2,w,h,depth);
  box(wall,x,h+.14,z-depth/2,w+.29,.32,depth+.35);
  for(let j=0;j<n;j++){
   const y=j*3.32+1.78;
   for(const side of [-1,1]){
    const face=z-depth/2+side*(depth/2+.06);
    box(glass,x,y,face,w-.48,2.31,.12);
    for(let k=0;k<Math.floor(w/spacing);k++){
     const bx=x-w*.5+.32+k*spacing;
     box('#b3bdbe',bx,y,face+side*.1,.076,2.4,.13);
     if((j*7+k)%5===1)box('#8ca8ad',bx+spacing*.42,y+.74,face+side*.072,spacing*.74,.72,.03);
    }
    box('#ccd2d1',x,y-.67,face+side*.12,w-.45,.075,.085);
    box(wall,x,y+1.29,face+side*.13,w+.15,.2,.46);
    for(let u=1;u<depth-.5;u+=2)box(glass,x+side*(w/2+.035),y,z-u,.1,2.15,1.28);
   }
  }
 };
 const fins=(x,z,y,w,h,count,c)=>{for(let k=0;k<=count;k++)box(c,x+w*(k/count-.5),y,z,.145,h,.52);};
 const label=(x,y,z,w=11,bg=trim,fg='#fff')=>textSign(s.name,x,y,z,w,1.15,bg,fg);
 let doorX=0,entry=1.6,cap=trim;
 if(id==='cityhall'){
  bay(0,-1,36,5);bay(0,.1,5.6,5);
  for(const side of [-1,1]){
   bay(side*19.4,1.2,4.1,4);
   for(let j=1;j<=4;j++)box('#e7e7de',side*10.55,3.32*j,-.54,15,.4,.9);
  }
  disk('#efeee7',0,17.67,-5,7,2.4,6);label(0,16.1,.47,7,stone,'#195574');
  // Civic monument and polished orbit, to the side of the walking path.
  const cx=-10,z=8;
  for(let i=-1;i<=1;i++)box('#a69b87',cx+i*.66,6.7,z,.52,14-Math.abs(i)*2,.69);
  for(let i=0;i<36;i++){
   const at=a=>[cx+2.3*Math.cos(a)*.83+1.4*Math.sin(a),4.8+3.52*Math.sin(a),z+1.18+.55*Math.cos(a)];
   line('#cbc1ab',at(i*Math.PI/18),at((i+1)*Math.PI/18),.24);
  }
  ball('#819aa5',cx,4.3,z+1.4,2.4,2.4,2.4);box('#b8ae98',cx,1.4,z+1,3,2.7,2.1);
  cap=stone;
 }else if(id==='ai-center'){
  box(stone,0,6.4,-5,25,12.8,10);
  box(trim,0,1.7,.12,25,3.4,.43);
  for(let j=0;j<2;j++)for(let i=-5;i<=5;i++){
   const x=i*2.08,y=5.17+j*3.04;
   box(glass,x,y,.055,i%3===0?.95:.54,2.2,.15);
   box('#abc0cd',x,y+.14,.15,1,.1,.05);
  }
  for(const h of [3.38,6.75,9.97])box('#344963',0,h,.14,25,.15,.25);
  box(glass,-1,10.83,.1,22,1.16,.22);fins(-1,.21,10.8,22,1.26,23,'#cdd7da');
  disk(stone,-10,11.7,-2.65,5,2.55,5.5);
  textSign('화성시 AI혁신센터',4,12.1,.31,10,1.12,stone,'#182c51');
  textSign('HAI',-8,2.1,.43,3.2,1.49,trim,'#fff');
  doorX=3.8;
  for(let i=0;i<6;i++)box('#b5b9bd',-5,.13+i*.14,5-i*.43,5,.19,.47);
 }else if(id==='dongtan-office'){
  bay(0,0,28,6,'#676d72',2.1,13);
  for(const x of [-11.5,10.5])box(trim,x,10.1,.45,2.9,20.6,.7);
  for(let k=0;k<5;k++){
   const z=1.04+k*.028;
   line(stone,[-14,2+k*3.45,z],[5-k,9+k*2.7,z],1.11,.41);
   line(stone,[5-k,9+k*2.7,z],[14,9.9+k*2.64,z],1.08,.41);
  }
  for(const y of [12.8,16.1]){
   box(glass,-2,y,1.45,19,2.62,1.2);fins(-2,2.1,y,18.7,2.65,18,'#9eafb0');
   box(stone,-2,y-1.4,1.4,20,.53,1.82);
  }
  textSign('P   그린파킹파크',6.5,19.15,1.62,10,1.3,trim,'white');
  entry=2.3;
 }else if(id==='dongtan1'){
  bay(-7,-.7,14,2);bay(4,.2,8,4);
  box(stone,8.3,7.4,-2,1.4,14.8,6);box('#48646a',10,6,-2,2.2,12,5);
  for(let k=0;k<34;k++)box('#d9deda',10,.6+k*.35,.72,2.34,.105,.52);
  fins(4,.54,8.3,5.4,10,5,stone);doorX=3.8;
 }else if(id==='dongtan2'){
  bay(-3,-.5,23,3,'#6c614e');bay(11,.3,6,2,'#624b40');
  box(stone,5,6,-1.6,3.6,12,5);
  box('#a99676',-13,10.19,-2,7,.45,8,0,0,-.12);
  box('#47473c',-4,7,.07,19,.38,.94);
 }else if(id==='dongtan3'||id==='gibae'){
  bay(-6,0,16,3,stone);bay(7,1.1,10,3,trim);
  box(glass,6.9,6.45,1.36,9.63,6.47,.42);
  fins(7,1.63,6.44,9.6,6.5,id==='gibae'?15:6,'#98aaa8');
  box(stone,8.7,5.33,1.91,2,10.66,.81);
  box(stone,5,10.15,1.13,10,.98,2.4);
  if(id==='gibae'){fins(-6,.42,8.2,15,3.7,23,trim);for(let i=0;i<10;i++)box('#b3b3a9',10,.17*i,5-i*.39,3,.28,.44);}
  else label(5.1,10.21,2.36,8.5,stone,trim);
  doorX=2;
 }else if(id==='dongtan4'){
  for(let k=-5;k<=5;k++){
   const theta=k*.119,x=Math.sin(theta)*23,z=23*(1-Math.cos(theta))-2;
   box(stone,x,5,z-2,3.45,10,5,-theta);
   for(let j=0;j<3;j++)box(glass,x-.56*Math.sin(theta),1.64+j*3.3,z+.56*Math.cos(theta),k%2?1.91:1.22,2.53,.16,-theta);
  }
  for(const x of [-13,13])bay(x,3,4,3);
  doorX=-4;
 }else if(id==='dongtan5'||id==='dongtan8'){
  const five=id==='dongtan5';
  bay(1,-3,26,five?2:3);
  if(!five){
   fins(4,-2.5,5.12,19,9.84,13,stone);
   box(trim,12,6.4,-2.6,2.4,3,.74);label(3.8,9.5,-2,11,'#245294');
  }
  const x=five?0:-9,w=five?27:9;
  box('#f0d9b7',x,1.89,-2,w-1,3.8,6);
  for(let j=1;j<w-1;j+=2)box('#825534',x+j-w/2,1.85,1.14,.24,3.7,.32);
  roof(x,4.08,-1.7,w,7,1.67);cap=five?'#63452e':'#263e74';
  doorX=five?0:2.5;
 }else if(id==='dongtan6'){
  bay(3,0,18,4,stone,1.68);
  fins(3,.38,7.2,17.6,12.2,10,'#dbe4df');
  for(let i=0;i<4;i++)box('#bac5cd',6,8.06+i*.31,.63,11,.1,.32);
  bay(-10,2.5,7,2,'#c2bbb1');
  box('#718c99',-5,4.43,.8,11,.29,3);
  doorX=1.7;
 }else if(id==='dongtan7'){
  bay(-5,-1,18,3,stone,3);bay(8,-2,9,2,trim);
  box(trim,-6,4.25,.37,16,2.9,3.2);box(glass,-6,4.34,2,13,1.54,.12);
  box(stone,-10,2,1.8,1,4,1);doorX=2.5;
 }else if(id==='dongtan9'){
  bay(1,-.6,29,2,stone,2.1);
  box('#584c44',-9,4.7,.52,10,3.3,3);
  fins(-9,2.11,4.7,9.95,3.37,22,'#837263');
  box(trim,6.9,3.92,.57,4.15,7.84,1.7);box(glass,6.9,4.5,1.5,2.58,3.98,.24);
  box('#a78980',11,2.66,-.12,6,1.2,1.3);
 }else if(s.school){
  // Illustrative campus with classroom wings, a clock and a sheltered entrance.
  const elementary=s.kind==='초등학교',n=elementary?3:s.kind==='중학교'?4:5;
  const side=s.variant%2?1:-1,w=plan?plan[0]-2.1:28+2*(s.variant%3);
  bay(0,-1.1,w,n,stone,1.55,10);
  bay(0,.22,6.9,n,trim,1.6,12);
  for(const d of [-1,1]){
   const x=d*(w/2-2);
   bay(x,1.36,5.8,n-(d===side?1:0),stone,1.35,plan?Math.max(11,plan[1]-.65):14);
   for(let i=0;i<3;i++)box(elementary?['#efb54c','#378895','#cc6046'][i]:trim,x-2.55+i*.49,3.25,1.65,.28,6.5,.45);
   for(let i=1;i<n;i++)box(trim,d*(w/4+.4),i*3.32,-.8,w/2-5,.24,.66);
  }
  if(plan&&plan[1]>28){
   // A long footprint uses returns along the courtyard, not deep single classrooms.
   for(const a of [-1,1]){
    const x=a*(w/2-5.38),d=plan[1]-1.25;
    bay(x,.32,5.2,n-(a===side?1:0),stone,1.55,d);
   }
   for(let j=-2;j<=2;j++)box('#879594',j*3.2,n*3.32+.65,-7,2.8,.85,2);
  }
  const cy=n*3.32+.65;
  box(trim,0,cy,-1,5.6,3.27,3.3);
  ball('#fcf7e3',0,cy,.71,2.7,2.7,.19);
  for(let i=0;i<12;i++)ball('#244052',Math.sin(i*Math.PI/6)*1.08,cy+Math.cos(i*Math.PI/6)*1.08,.86,.13,.13,.09);
  line('#173143',[0,cy,.89],[.71,cy+.48,.89],.105);
  line('#173143',[0,cy,.89],[-.42,cy+.36,.89],.13);
  if(elementary)roof(0,cy+1.66,-1,6.7,4.4,1.1);
  for(const d of [-1,1])box('#f2ebda',d*3.18,2.88,.62,.38,5.76,.82);
  label(0,5.52,.63,8.6);
 }else if(s.kind){
  const v=s.variant,side=v%2?1:-1;
  if(s.kind==='대학'){
   cap='#1f3946';
   const n=4+v%2;
   bay(0,-1.4,32,n,stone,1.85);
   for(const d of [-1,1]){
    bay(14*d,1.3,6,n-1,stone,1.45,13);
    box(trim,d*14,3.32*(n-1)+.42,-4.9,6.4,.52,13.4);
   }
   bay(0,.14,10,n+1,trim,2.1);
   for(let k=-2;k<=2;k++)box('#f1eadb',2.18*k,6.9,.66,.48,13.8,.63);
   box('#e7d7bb',0,13.92,.6,10.2,.48,1.2);
   if(v%3!==1)roof(0,3.32*(n+1)+.38,-4.4,11,10,2.4);
   const cy=3.32*n+1.6;
   ball('#fff7dc',0,cy,.56,2.55,2.55,.22);
   for(let i=0;i<12;i++)ball('#223844',Math.sin(i*Math.PI/6)*1.07,cy+Math.cos(i*Math.PI/6)*1.07,.72,.11,.11,.1);
   line(trim,[0,cy,.75],[.62,cy+.36,.75],.11);line(trim,[0,cy,.75],[0,cy+.9,.75],.09);
  }else if(s.kind==='도서관'){
   const n=s.name.includes('작은')?2:3+v%2;
   bay(0,-.5,25,n,stone,2.2);
   bay(9*side,.85,8,n-1,trim,1.5);
   for(let i=0;i<8;i++){
    const h=4.7+(i*7+v)%5*.46;
    box(['#c48652','#207773','#deb25a','#865645'][(i+v)%4],side*(-12+i*.84),h/2,.04,.62,h,.9);
   }
   for(let j=0;j<n;j++)box(trim,0,3.32*(j+1),.1,25.6,.35,1.8);
   for(const d of [-1,1]){
    line('#faf2d5',[0,n*3.32+.35,.6],[3*d,n*3.32+1.48,.6],.28,2);
    line(trim,[0,n*3.32+.1,.6],[3*d,n*3.32+1.08,.6],.19,2.1);
   }
  }else if(s.kind==='소방'){
   bay(-7,-.4,18,3,stone);bay(8,-.4,13,2,stone);
   doorX=-7;box(trim,-14,6,.15,3,12,1);
   textSign('119',-14,10,.72,2.64,1.25,trim,'#fff');
   for(let i=0;i<3;i++){
    const x=1+i*5;
    box(trim,x,2.56,.2,5.05,5.12,1);
    box('#dededa',x,2.32,.74,4.45,4.55,.1);
    for(let k=1;k<9;k++)box(k===5?glass:'#969fa1',x,k*.5,.83,4.44,k===5?.43:.04,.05);
    box('!#ffbe55',x,4.84,.85,1,.14,.08);
   }
  }else{
   const police=s.kind==='경찰',post=s.name.endsWith('우체국'),large=s.name.endsWith('경찰서')||(!post&&!police);
   const n=large?4+v%2:2,w=large?30:19;
   bay(0,-.32,w,n,stone,2);
   bay(side*(w/2-3),.52,5,n,trim,1.4);
   box(trim,0,n*3.32+.15,.12,w+.5,.58,1.62);
   box(trim,0,5.35,.22,w,1.48,1.21);
   textSign(police?'POLICE':post?'POST':s.name.includes('보건소')?'보건소':'화성특례시',0,5.35,.86,5,1.08,trim,'#fff');
   if(police)box('#e9bc52',0,4.55,.91,w,.15,.12);
   if(post){
    box(trim,6,.84,5.4,.96,1.68,.82);
    box('#3c3430',6,1.3,5.83,.71,.12,.05);
    box('#fff7ea',6,.78,5.83,.65,.38,.04);
   }
  }
 }else if(s.gu){
  const district=s.name.endsWith('구청'),rural=s.name.includes('면 행정');
  const h=district?5:rural?2:3;
  bay(0,-.45,district?35:26,h,stone,1.95);
  bay(-8,.55,6.7,h+1,trim,1.55);
  fins(-8,.94,1.66*(h+1),6.4,3.32*(h+1),7,stone);
  bay(8,.35,8,h-1,stone,2.25);
  box(trim,8,3.32*(h-1),.68,8.4,.55,.85);
  if(rural)roof(8,3.75,-4,9,10,1.25);
  if(district)label(3,15.1,.13,12);
 }
 // Scale the envelope only. The entrance, tactile paving and furniture stay human-sized.
 const fit=fitShell?.(doorX,entry);
 const x=fit?.x??doorX,z=fit?.z??entry;
 box('#224154',x,1.6,z-1,6.55,3.23,3.15);
 for(let i=-2;i<=2;i++){
  box('#618796',x+i*1.18,1.55,z+.64,1.11,2.93,.11);
  box('#a9c4c9',x+i*1.18,1.48,z+.72,1.11,.14,.04);
 }
 for(const d of [-1,1]){
  box('#d9e1e0',x+d*.46,1.32,z+.78,.07,.76,.09);
  box(stone,x+d*3.88,1.73,z+1.35,.28,3.46,.31);
 }
 box(cap,x,3.64,z,9.22,.82,3.77);
 label(x,3.65,z+1.91,8.76,cap,cap===stone?'#153760':'#ffffff');
 // Recessed doors, fascia joints, downlights and tactile approach.
 const code=[...id].reduce((n,c)=>(n*31+c.charCodeAt(0))%997,0);
 for(let i=-3;i<=3;i++){
  box('#bac9ca',x+i*.91,2.86,z+.752,.843,.29,.044);
  box('#324857',x+i*.91,3.12,z+.91,.071,.21,.4);
  box('#bccace',x+i*1.28,4.09,z,.055,.085,3.65);
 }
 for(const a of [-1,1]){
  box('#9aacae',x+a*1.76,1.61,z+.82,.11,3.15,.134);
  box('#405660',x+a*3.19,1.55,z+.76,.21,3,.17);
  for(let k=0;k<3;k++)box('#c6ccc8',x+a*3.88,.26+k*.085,z+1.35,.45-k*.05,.08,.46-k*.05);
 }
 for(let i=0;i<8;i++)box('#e5af46',x,.105,z+1.29+i*.44,.39,.032,.39);
 for(let i=-2;i<=2;i++)box('#e5af46',x+i*.43,.108,z+1.1,.39,.032,.36);
 if(s.gu){
  const left=code%2?-1:1,u=left*9.4;
  box('#a1a49c',u,.3,4.6,3.8,.61,1.08);
  box(stone,u,1.17,4.6,3.47,1.36,.68);
  textSign(s.name.split(' ')[0],u,1.39,4.96,3.16,.7,stone,'#263943');
  textSign('행정복지센터',u,.78,4.97,3.23,.44,trim,'#ffffff');
  for(let i=0;i<6;i++){
   box('#695443',-u+i*.17,.74,4.51,.13,1.36,1.01);
   ball(i%2?'#48784e':'#658c52',-u+i*.18,1.5,4.5,.76,.68,.81);
  }
  if(id.endsWith('-office')){
   for(let i=0;i<5+code%6;i++){
    const pos=4.43+i*.72;
    box(code%3?'#b7b8ab':'#8b674e',pos,5.02,.81,.14,2.61,.58);
   }
  }
 }else if(s.kind==='공공기관'&&s.name.includes('보건소')){
  box('#126c69',-8,6.92,.52,3.11,3.13,.78);
  for(const k of [0,1])box('#fffdf1',-8,6.92,.97,k?.52:2.03,k?2.03:.52,.11);
 }else if(id==='site-council'){
  for(let i=-6;i<=6;i++)box('#d8d1be',i*1.46,10.96,.82,.31,9.36,1.45);
  box('#d7d7cf',0,15.79,.95,19.2,.48,2.29);
  textSign('화 성 시 의 회',0,14.27,1.62,10.5,1.43,'#253d50','#f9eac1');
 }else if(s.kind==='도서관'){
  for(let i=0;i<12;i++)box(['#9c6548','#468281','#c7ac65'][i%3],-11+i*.42,1.18,4.2,.35,1.2+i%4*.26,.74);
 }
 for(let k=-3;k<=3;k++)box('!#fff2d5',x+k,3.2,z+1.11,.34,.035,.14);
}

// Fit a lighter version to the existing road-view footprint.
export function streetElevation(id,w,h,draw){
 const [stone,accent]=palettes[id],district=id==='dongtan-office';
 const pane=(c,left,right,bottom,top,depth)=>draw(c,[[left,bottom],[right,bottom],[right,top],[left,top]],depth);
 pane(stone,0,w,0,h,.025);
 const floors=Math.max(2,Math.round(h/3.5)),gap=h/floors;
 for(let i=0;i<floors;i++){
  const y=i*gap;
  pane(id==='cityhall'?'#31706f':id==='dongtan6'?'#28638d':'#364955',.35,w-.35,y+.42,y+gap-.43,.06);
  const spacing=id==='dongtan4'||id==='ai-center'?2.32:1.61;
  for(let x=.7;x<w-.4;x+=spacing)pane(stone,x,Math.min(w,x+(spacing>2?1.19:.11)),y+.24,y+gap-.25,.095);
 }
 if(district){
  for(const x of [.1,.8])pane(accent,x*w,(x+.092)*w,.2,h,.15);
  for(let i=0;i<4;i++){
   const y=h*(.04+i*.176);
   draw('#fffaf2',[[0,y],[w*.64,y+h*.355],[w*.64,y+h*.438],[0,y+h*.083]],.21);
   pane('#fffaf2',w*.64,w,y+h*.355,y+h*.438,.21);
  }
 }else if(['dongtan1','dongtan3','dongtan7','dongtan9','gibae'].includes(id)){
  for(let x=.71*w;x<w-.45;x+=.51)pane(accent,x,x+.24,.24,h,.18);
 }else if(id==='dongtan5'||id==='dongtan8'){
  pane('#374952',0,w,3.7,5.1,.23);
  for(let x=.1;x<w-.1;x+=.34)pane('#556472',x,x+.08,3.68,5.14,.28);
 }else pane(accent,0,w,h-.35,h,.12);
}
