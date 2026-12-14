// Local exhibition models. These dimensions and paths are not survey data.
// References: tour.hscity.go.kr/citytour/course/course4.jsp, tour.hscity.go.kr/geopark/geoInfo/b11.jsp
// heritage.go.kr (화성 당성), casuwon.or.kr/info/news/church/101509
export const exhibits=[
 ['dangseong','화성 당성','성곽을 따라 이어지는 산길'],
 ['mary','남양성모성지','대성당의 두 벽돌 탑'],
 ['botong','보통리저수지','물가를 따라 걷는 나무 데크'],
 ['seobong','서봉산','숲 능선과 전망 쉼터'],
 ['history','화성시 역사박물관','전시동과 석재 광장'],
 ['gukhwa','국화도','마을과 선착장'],
 ['ippa','입파도','홍암과 등대'],
 ['baekmi','백미리 어촌체험마을','갯벌과 작은 어선'],
 ['seohae','서해랑 제부도해상케이블카','바다 위를 오가는 객실'],
 ['pinebeach','궁평리 해수욕장','해송 숲과 모래사장'],
 ['jart','제부도 아트파크','해변 컨테이너 전시 공간'],
 ['seawall','화성방조제','호수와 바다 사이를 잇는 도로'],
 ['redlight','제부도 등대','붉은 등탑과 방파제'],
 ['goldcoast','화성 황금해안길','해안 절벽과 산책교'],
 ['complex','동탄복합문화센터','문화시설과 야외광장']
].map(([id,name,description])=>({id,name,description,exhibit:true}));
export function localScene(s,{box,ball,cyl,disk,line,rock,ground,water,forest,tree,flowers,textSign,roof,lighthouse,skyline,rand,scene,anim,T}){
 const key=s.id.replace(/^visit-/,'').replace(/-office$/,'');
 const seed=[...key].reduce((a,b)=>(33*a+b.charCodeAt(0))%10007,1);
 const has=(str)=>str.split(' ').includes(key),sides=[-1,1],cos=Math.cos,sin=Math.sin;
 const sea=has('ippa gukhwa baekmi seohae pinebeach seawall redlight goldcoast jart botong maesong bongdam banwol ujeong');
 const dark='#2b484d',cedar='#985839',stone='#d1cab9',metal='#435967';
 // The shared walking rectangle stays clear, from z=5 to z=21.
 if(sea){
  water();
  scene.fog.density=.0038;
  for(let j=0;j<9;j++){
   const z=4.39+j*2.65;
   for(const a of sides){
    cyl('#665744',a*7.89,.09,z,.29,1.18,.29);
    cyl('#a0a294',a*7.89,.28,z,.34,.12,.34);
    cyl('#344b50',a*7.9,.72,z,.08,1.02,.08);
   }
  }
  for(let i=-6;i<=6;i++){
   cyl(metal,i*1.3,.53,4.21,.083,1.27,.083);
   for(const y of [.53,1.14])box(metal,i*1.27,y,4.21,1.3,.066,.065);
  }
  for(let j=0;j<22;j++)box(cedar,0,.066,26+j*.41,4.62,.12,.39);
  for(const a of sides){
   for(let j=0;j<6;j++)cyl(metal,a*2.23,.55,25.69+j*1.83,.095,1.27,.095);
   box(metal,a*2.23,1.16,30.22,.091,.087,9.27);
  }
  box('#cdb788',0,-.39,42,97,1,16);
  for(let j=0;j<25;j++)tree((j-12)*2.92,37.5+rand()*3,3+rand()*3);
  box('#827c68',0,-.42,15,16,1,22);
  for(let i=0;i<52;i++)box(i%2?'#a98362':'#98674b',0,.065,4.2+i*.42,15.8,.064,.402);
  for(const a of sides){
   for(let j=0;j<12;j++)cyl(dark,a*7.58,.61,4.29+1.91*j,.12,1.26,.12);
   for(const y of [.52,1.17])box(dark,a*7.58,y,14.76,.088,.074,21.13);
  }
 }else{
  ground('#87a659');forest(27,seed%3===0);
  for(let j=0;j<19;j++)for(let i=-3;i<=3;i++)box((i+j)%2?'#cbc4b4':'#d7cebb',i*2,.015,3+j*1.18,1.987,.123,1.162);
  for(const a of sides)for(let j=0;j<7;j++){
   const z=j*3.2+3;
   tree(a*(10+rand()*3),z,3+rand()*4,0,seed%4===1);
   flowers(a*8.6,z,18,.95);
  }
 }
 function pavilion(x,z,w){
  const base=has("jangan yanggam seobong")?3.59:0;
  box('#77674e',x,base+.25,z,w,.58,w*.76);
  for(const a of sides)for(const b of sides){
   cyl('#683e2c',x+w*.39*a,base+2.03,z+w*.26*b,.24,3.08,.24);
   box('#396258',x,base+3.45,z+w*.26*b,w,.27,.26);
  }
  for(let j=0;j<9;j++)box(j%2?'#485564':'#535f66',x,base+3.64+.17*j,z,w*1.18-j*w*.108,.21,w*(.91-.094*j));
  ball('#383f48',x,base+5.28,z,.31,.54,.31);
 }
 function bluff(x,z,r,h,green){
  for(let j=0;j<7;j++){
   const t=j/7;
   rock(green?(j%2?'#6e8e48':'#809952'):(j%2?'#a55036':'#843e2d'),x+sin(j)*.46,h*(t-.04),z,r*(1-.59*t),h*.43,r*(.81-.42*t),.2*j);
  }
  for(let j=-2;j<=2;j++)tree(x+j*.64,z,h*.25+1,h*.86);
 }
 function boat(x,z,tint){
  ball('#faf7df',x,.38,z,5.01,1.24,1.91);
  ball(tint,x,.53,z,5.12,.58,1.94);
  box('#ebeae2',x-.39,1.21,z,2.04,1.19,1.25);
  box('#24445b',x-.39,1.36,z,2.08,.49,1.29);
  box(tint,x-.39,1.88,z,2.43,.17,1.46);
  cyl(metal,x-.4,2.63,z,.067,1.48,.067);
  for(const a of sides){
   box('#ddd9cc',x+.95,1,z+.54*a,2.17,.07,.08);
   for(let j=0;j<5;j++){
    cyl('#e2e5df',x+.05+.46*j,.84,z+.54*a,.044,.37,.044);
    box('#eee6d8',x-1.25+.44*j,1.38,z+.66*a,.052,.47,.05);
   }
   for(let j=0;j<3;j++)ball('#26363c',x-1.23+j*1.14,.68,z+a*.89,.28,.42,.24);
   line('#abbaba',[x-.4,3.31,z],[x+a*1.63,1.04,z],.026);
  }
  box('#e7e6e2',x-.4,2.78,z,.88,.09,.11);
  ball('!#ffebbe',x-.39,3.43,z,.13,.17,.13);
  box('#a8623e',x+1.33,.91,z,.56,.38,.74);
  for(let j=0;j<4;j++)box('#d9915e',x+1.33,.86+j*.07,z+.38,.57,.032,.04);
 }
 function deck(x,z,len){
  for(let i=0;i<len;i++){
   for(let j=0;j<4;j++)box(cedar,x+i,.64,z+j*.63-1,.974,.18,.61);
   if(!(i%2)){
    cyl(metal,x+i,.95,z-1.11,.129,1.94,.129);
    cyl(metal,x+i,.32,z+.99,.18,.86,.18);
   }
  }
  box(metal,x+len*.5-.5,1.9,z-1.11,len,.096,.1);
  for(const a of sides)box('#5c4331',x+len*.5-.5,.52,z+a*1.13,len,.24,.16);
  for(const y of [1.12,1.53])box('#94acac',x+len*.5-.5,y,z-1.11,len,.04,.038);
  for(let j=0;j<len;j+=4){
   cyl('#3b535a',x+j,.91,z+.89,.17,.36,.17);
   cyl('#adbfc4',x+j,1.11,z+.89,.24,.088,.24);
   for(let k=0;k<14;k++){
    const a=k*Math.PI/7;
    box(k%4?'#e67136':'#fff0d1',x+j+.29*sin(a),1.47+.29*cos(a),z-.98,.16,.1,.13,0,0,-a);
   }
  }
 }
 if(has('mary')){
  for(const a of sides){
   for(let j=0;j<125;j++)disk(j%4?'#ae593f':'#914334',a*6.28,.199+.398*j,-5.35,11.84,.395,11.84);
   disk('#743c30',a*6.28,49.875,-5.35,12,.25,12);
   for(let i=-4;i<=4;i++){
    const u=i*.183;
    box('#542e27',a*6.28+sin(u)*5.93,43.4,-5.35+cos(u)*5.93,.31,10.8,.34,u);
   }
   box('#934433',a*10.52,3.4,-7,6.15,6.8,11);
   for(let j=0;j<7;j++){
    box('#512f24',a*(8.7+j*.71),3.25,-1.43,.22,5.74,.16);
    box('#a34b33',a*(8.88+j*.71),3.25,-1.36,.14,6.44,.31);
   }
   for(let j=0;j<12;j++)box('#713a2b',a*13.64,3.31,-2-j*.84,.28,6.48,.25);
  }
  box('#8c4735',0,7.8,-24,24,15.6,30);
  for(let j=-4;j<=4;j++)box('#bbc5c2',j*2.47,15.76,-24,1.47,.34,28);
  box('#402d27',0,6,-5.3,9,12,3);
  for(let j=-5;j<=5;j++)box('#866051',j*.49,5.78,-3.72,.09,11.51,.13);
  box('#dad1ba',0,13,-3.9,.19,4,.19);box('#dad1ba',0,13.7,-3.9,1.8,.19,.19);
  for(let j=0;j<9;j++)box(stone,0,.1+.16*j,4.3-j*.56,6+j*.45,.2+.32*j,.58);
 }else if(has('dangseong gibae')){
  for(let i=-14;i<=14;i++){
   const x=i*1.19,z=-2.7+2*sin(i*.24),h=has('dangseong')?10+Math.round(3*cos(i*.35)):4;
   for(let j=0;j<h;j++)box(['#867d6a','#aaa18f','#b8b19e','#726e61'][(i+j+16)%4],x+(j%2)*.49,.18+j*.37,z+.05*rand(),1.165,.35,2.83,-.25*cos(i*.24),0,.039*sin(i));
   if(i%3===0)tree(x,z-2.5,4+rand()*4,.36*h);
  }
  if(key==='gibae')pavilion(-4,-6,7);
  else for(const a of sides)bluff(a*12,-12,12,6,true);
 }else if(has('jangan yanggam seobong')){
  for(let j=0;j<8;j++)bluff((j-4)*6,-17+4*sin(j),12,6+5*cos(j*.64+seed),true);
  for(let j=0;j<17;j++){
   const z=4-j*.78,x=2*sin(.2*j),y=j*.21;
   box(cedar,x,y,z,4.6,.36,.84);
   for(const a of sides){
    cyl(metal,x+a*2.16,y+.67,z,.094,1.31,.094);
    if(j<16)line(cedar,[x+a*2.16,y+1.33,z],[2*sin(.2*(j+1))+a*2.16,y+1.54,z-.78],.108);
   }
  }
  pavilion(0,-11,7);
  for(let j=0;j<9;j++)box('#85775a',0,.21+j*.4,-11,8-j*.11,.42,6);
  for(const a of sides)for(let j=0;j<8;j++)tree(a*(4+rand()*4),-j,4+rand()*5);
 }else if(has('history complex dongtan1 dongtan6 namyang jeongnam jart')){
  const brick=has('dongtan1 history'),art=has('dongtan6 complex namyang'),n=art?4:brick?2:3;
  const wall=brick?'#99583f':art?'#eee7d7':'#cbbca5';
  if(key==='jart'){
   for(let i=0;i<5;i++){
    const x=(i%2?1:-1)*5.6,y=1.48+Math.floor(i/2)*2.76,z=-1.8+(i%2)*1.8;
    box('#eae6d9',x,y,z,11.18,2.74,4.81);
    box(i%2?'#416578':'#66838b',x,y,z+2.44,10.7,2.21,.1);
    for(let j=-6;j<=6;j++)box('#eee9d9',x+j*.81,y,z+2.56,.12,2.47,.21);
   }
   box('#a28b6d',0,.01,-1,27,.32,10.5);
  }else{
   if(art)skyline();
   for(let i=-1;i<=1;i++){
    const x=9*i,h=(n+(i===0?1:0))*3,z=-1.5+sin(seed+i);
    box(wall,x,h/2,z-5,9.2,h,10);
    for(let k=0;k<h/3;k++){
     box('#365468',x,1.54+k*3,z+.09,8.88,2.39,.18);
     for(let j=-4;j<=4;j++)box(art?'#bdc9cc':wall,x+j,1.55+k*3,z+.29,.112,2.53,.42);
     box(stone,x,k*3+2.84,z+.31,9.12,.18,.68);
    }
    if(art)for(let j=0;j<14;j++)box('#eae6da',x-4.25+j*.65,h*.64,z+.62,.21,h*.73,.99,.54*sin(j*.25));
    if(brick)for(let j=0;j<8;j++)box('#4d5355',x,h+.21+j*.18,z-5,9.55,.21,11-j*1.26);
   }
  }
  box(dark,0,3.51,1.31,12.5,.91,3.32);
  textSign(s.name,0,3.53,2.99,9.8,.82,dark,'#fff');
  for(const a of sides)cyl(metal,a*5.72,1.58,2.39,.21,3.21,.21);
 }else if(key==='seawall'){
  box('#a69d86',0,.08,-3,138,.64,13);
  box('#4a5359',0,.42,-3,138,.09,10.6);
  for(const a of sides){
   box('#f5ba4e',0,.481,-3+a*.11,138,.024,.12);
   box('#f3f3ec',0,.481,-3+a*4.92,138,.022,.14);
   box('#a9b8ba',0,1.14,-3+a*5.5,138,.27,.16);
   for(let i=-25;i<=25;i++){
    cyl(metal,i*2.6,.71,-3+a*5.5,.125,1.06,.125);
    rock('#7e807d',i*2.6,.09,-3+a*6.56,2.94,1.14,1.88,i);
    if(i%5===0){
     cyl(metal,i*2.6,3.86,-3+a*5.55,.15,7.23,.15);
     box(metal,i*2.6,7.42,-3+a*4.78,.18,.17,1.8);
     box('!#fff4c7',i*2.6,7.31,-3+a*4.03,.39,.15,.83);
    }
   }
  }
 }else if(key==='seohae'){
  for(const a of sides){
   const x=16*a;
   for(let j=0;j<22;j++){
    const u=j*.286;
    rock('#888982',x+5.66*sin(u),.34,-7+5.11*cos(u),2.46,1.89,2.14,j);
   }
   box('#a5a69c',x,1,-7,10,1.29,9.42);
   for(let k=-2;k<=2;k++)tree(x+a*(6.7+rand()*2),-7+k*1.8,4.1+rand()*2);
   box('#8b9584',x+a*11,-.19,-7,14,1.12,14);
   // Trussed terminal and screened cabin return.
   box('#9a9d94',x,1,-7,7,2,8);
   box('#496876',x,5.26,-7,5.75,7.4,6.32);
   for(let i=-2;i<=2;i++){
    box('#dfe1d7',x+i*1.27,5.29,-3.74,.21,6.58,.44);
    box('#d4dbd9',x+i*1.27,11.08,-3.63,.17,3.92,.31);
   }
   box('#294c5b',x,11.04,-3.85,6.08,3.9,.18);
   box('#ced5d3',x,9.04,-7,6.45,.4,7.13);
   box('#f3ebd9',x,13.18,-7,6.83,.47,7.49);
   box('#dce4df',x+2.97*a,11.09,-7,.33,4.12,6.71);
   textSign(a<0?'전곡':'제부',x,9.16,-3.35,3.26,.76,dark,'#fff');
   for(const i of sides)line(metal,[x+i*1.65,0,-7],[x+i*.68,12,-7],.45);
   box(stone,x,12,-7,2,.48,5);
   for(let i=0;i<36;i++){
    const pt=u=>[u,12.44+.003*(u*u-256),-7+1.6*a];
    line('#323f47',pt(i-18),pt(i-17),.064);
   }
   for(let j=0;j<3;j++){
    const cabin=new T.Group();scene.add(cabin);
    function part(c,y,w,h,d){
     const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c}));
     m.position.y=y;cabin.add(m);
    }
    part('#445154',-.52,.11,1.04,.13);part('#d6dfe1',-1.1,2.92,.27,2.07);
    part('#244456',-1.94,2.85,1.54,2.03);part(j%2?'#efb944':'#bf3e32',-2.88,2.84,.43,2.02);
    for(let k=-1;k<=1;k++){part('#c3cbce',-1.95,.069,1.58,2.06);cabin.children.at(-1).position.x=k*1.29;}
    anim.push(t=>{const u=a*((t*1.29+j*12)%36-18);cabin.position.set(u,12.44+.003*(u*u-256),-7+a*1.6);});
   }
  }
  boat(-5,-16,'#237a7d');
 }else if(has('ippa gukhwa redlight goldcoast baekmi pinebeach ujeong')){
  if(has('gukhwa baekmi')){
   box(key==='baekmi'?'#897b69':'#baab90',0,.01,-11,45,.34,13);
   const mud=key==='baekmi';
   for(let i=-4;i<=4;i++){
    const x=i*4.27,z=-10.93+sin(i+seed)*1.16;
    const height=mud?2.67:i%3===0?4.94:2.84;
    const roofTint=(mud?['#546e72','#4c8394','#966543']:['#b65941','#33668e','#5c8657'])[(i+6)%3];
    box(['#f1dfba','#d5ddd7','#dbc6a5'][(6+i)%3],x,height/2,z,3.95,height,4);
    box('#897d6a',x,.35,z,4,.51,4.06);
    for(const a of sides){
     const slope=mud?.19:.41;
     for(let j=-4;j<=4;j++)box(roofTint,x+a*1.02,height+.15+Math.tan(slope),z+j*.493,2.22/Math.cos(slope),.16,.486,0,0,-a*slope);
     for(let j=0;j<4;j++)box(roofTint,x+a*.51*j,height+.11+(2-j*.5)*Math.tan(slope),z+2.02,.53,.26+(2-j*.52)*Math.tan(slope),.09);
     box('#e8dbbe',x+a*1.95,height*.5,z+2.06,.087,height,.14);
    }
    box(roofTint,x,height+.32+Math.tan(mud?.19:.41)*2,z,.16,.15,4.52);
    const door=i%2===0?1:-1;
    box('#514d42',x+door*1.08,1.24,z+2.05,.92,2.11,.13);
    box('#759fa1',x+door*1.08,1.57,z+2.13,.68,1.07,.05);
    box(stone,x+door*1.08,.24,z+2.34,1.06,.2,.64);
    for(let j=0;j<(height>4?2:1);j++){
     const u=x-(j?0:.58)*door,y=1.48+2.19*j,W=j?3.13:1.74;
     box(dark,u,y,z+2.05,W,1.1,.11);
     box('#78a2b1',u,y+.08,z+2.13,W-.12,.79,.06);
     for(const t of [-1,0,1])box('#dce3d9',u+t*W*.47,y,z+2.18,.053,1.12,.07);
     box(stone,u,y-.55,z+2.17,W+.13,.11,.25);
    }
    box(roofTint,x,2.42,z+2.39,3.81,.12,.89,0,.18);
    for(let j=-4;j<=4;j++)box(j%2?roofTint:'#fff5d6',x+j*.42,2.27,z+2.82,.415,.19,.076);
    if(i%2===0){
     cyl(metal,x-1.8,height+.69,z,.053,2.32,.053);
     box('#d4d6ce',x-1.8,height+1.73,z,.83,.053,.054);
    }
    bluff(x,-23,9,3.4+rand()*3,true);
   }
   deck(-10,-3,21);
   boat(-4,1,'#21708a');
   if(mud){
    for(let i=0;i<46;i++){
     const x=3.4+Math.sin(i*12.31)*2.5,z=.63+Math.cos(i*3.31)*1.36;
     rock(i%2?'#827b6c':'#897f70',x,.08,z,.87,.18,.59,i);
    }
    for(let i=0;i<6;i++){
     const x=2.18+i*.79;
     for(let j=0;j<3;j++)cyl('#695441',x,.46,.23+j*.51,.056,1.01,.056);
     box('#456858',x,.81,.74,.58,.079,1.38);
     for(let j=-2;j<=2;j++)box('#98aa97',x+.11*j,.863,.74,.027,.034,1.37);
    }
    for(let i=0;i<3;i++)for(let j=0;j<2;j++){
     const u=-.82+i*.65,v=.99+j*.51;
     box(j?'#387886':'#d57745',u,v,-2.59,.59,.47,.65);
     for(let t=0;t<4;t++)box('#b8c6ae',u,v-.18+t*.107,-2.25,.56,.031,.045);
    }
   }else{
    boat(4,-.3,'#c85a39');
    for(let j=-2;j<=2;j++)box('#bab7a5',j*4.17,.2,-5.4,4.11,.47,2.52);
    for(let i=-2;i<=2;i++){
     const u=i*4.48;
     cyl(metal,u,1.95,-5.18,.094,3.49,.094);
     ball('!#fff1ba',u,3.79,-5.18,.27,.34,.27);
    }
   }
  }else if(has('redlight ippa')){
   if(key==='ippa')for(let i=0;i<6;i++)bluff(i*4-10,-12,7,5+rand()*7,false);
   else box('#a9a8a4',0,.32,-4,45,.72,4.32);
   lighthouse(key==='ippa'?8:0,-4);
   for(let i=0;i<90;i++)rock(key==='ippa'?'#a45636':'#7a7c79',rand()*38-19,.21,-2+rand(),1.6,1.57,1.66,rand());
   boat(-6,1,'#426389');
  }else if(key==='goldcoast'){
   for(let i=-4;i<=4;i++)bluff(i*5,-9+sin(i)*3,7,6+4*cos(i),true);
   // Continuous curved walkway with tangent-aligned floorboards and joined rails.
   const bend=x=>-1.75+1.46*sin(x*.23),pt=(x,a,y)=>[x,y,bend(x)+a*1.18];
   for(let i=-60;i<60;i++){
    const x=i*.36+.18;
    box(i%2?'#956748':'#ac7654',x,.86,bend(x),.353,.149,2.68);
   }
   for(let i=-12;i<12;i++)for(const a of sides){
    const x=i*1.8;
    cyl(metal,...pt(x,a,1.08),.101,2.19,.101);
    for(const y of [.69,1.31,1.69,2.06])line(y===2.06?cedar:metal,pt(x,a,y),pt(x+1.8,a,y),y===.69?.18:y===2.06?.102:.044);
    if(i%3===0)ball('!#fff2c6',...pt(x,a,2.22),.16,.18,.16);
   }
  }else{
   box('#e0c59a',0,.024,-13,87,.28,14);
   for(let i=-18;i<=18;i++)tree(i*1.83,-14+rand()*3,4+rand()*4);
   for(let i=-45;i<46;i++)ball('#f2eee3',i*.72,.086,-5.3+.52*sin(i*.36),.88,.11,.37);
   if(key==='ujeong')deck(-8,-5,18);
  }
 }else if(sea){
  for(let i=-5;i<=5;i++)bluff(i*7,-28,14,3.32+rand()*5,true);
  deck(-16,-6,34);
  pavilion(key==='maesong'?-8:7,-10,6);
  for(let i=0;i<320;i++){
   const x=rand()*36-18,z=rand()*7-4;
   if(Math.abs(x)<6)continue;
   const h=.46+rand()*1.05;
   line('#899347',[x,0,z],[x+.21,h,z],.049);
   ball('#ead9a7',x+.21,h,z,.098,.29,.1);
  }
  if(has('bongdam banwol'))skyline();
 }else{
  const radius=5+seed%5,theme=seed%4;
  if(has('saesol dongtan9 byeongjeom1 dongtan2'))skyline();
  disk('#dbd1b9',0,.01,-6,radius*2,.17,radius*2);
  for(let j=0;j<32;j++){
   const a=Math.PI*j/16,x=radius*sin(a),z=-6+radius*cos(a);
   box('#939784',x,.15,z,radius*.2,.24,.4,a);
   if(cos(a)<.69){
    if(j%3===0)tree(x*1.52,-6+(z+6)*1.52,4+rand()*3,0,theme===2);
    flowers(x,z,16,.66);
   }
  }
  if(has('dongtan5 jinan mado'))pavilion(0,-6,radius);
  else if(has('dongtan3 dongtan4 byeongjeom2')){
   for(const a of sides){
    for(const b of sides)cyl(metal,a*3+b*1.16,1.75,-6,.139,3.5,.139);
    for(let j=-5;j<=5;j++)box(cedar,a*3+j*.31,3.58,-6,.18,.25,4.41);
    box(cedar,a*3,3.27,-6,3.57,.29,.39);
   }
   for(let j=0;j<32;j++){
    const a=j*Math.PI/16;
    box('#dc824a',1.88*sin(a),2.26+1.88*cos(a),-6,.42,.31,.54,0,0,-a);
   }
  }else{
   for(let j=0;j<19;j++){
    const a=j*.331+seed,h=2.1+1.81*sin(2*a+theme);
    box(['#49787b','#b76d50','#8395ac','#b89451'][theme],2.27*sin(a),h/2,-6+2.27*cos(a),.46,h,.41,a);
   }
   disk('#a5c8cd',0,.135,-6,4.07,.12,4.07);
  }
 }
 for(const a of sides){
  const x=a*7.19;
  for(let j=0;j<4;j++){
   cyl(metal,x,.53,6+j*4,.115,1,.115);
   cyl('!#fff5cd',x,1,6+j*4,.135,.17,.135);
  }
 }
}
