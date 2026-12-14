import * as T from './game/three.module.js';
// Repeating world-scale detail on the walking surfaces. Reuse the scene's seeded RNG.
export function closeDetails(id,{box,ball,rock,cyl,disk,line,scene,rand,anim}){
 function finish(kind,x,y,z,w,d,tint){
  const n=256,pixels=new Uint8Array(n*n*4);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const k=(j*n+i)*4;
   let v=219+(rand()-.5)*38;
   if(kind==='wood'){
    const grain=j+.8*Math.sin(i*Math.PI/64+j*.12)+1.4*Math.cos(i*Math.PI/128);
    v+=11*Math.sin(grain*2.3)+9*Math.sin(grain*.58);
    if(j%32<2)v-=75;
    if((i+Math.floor(j/32)*61)%256<2)v-=52;
   }else if(kind==='sand')v+=10*Math.sin(j*.49+1.7*Math.sin(i*Math.PI/64))+6*Math.cos(i*.098);
   else if(i%64===0||j%64===0)v-=58;
   pixels[k]=pixels[k+1]=pixels[k+2]=Math.min(255,v);pixels[k+3]=255;
  }
  const map=new T.DataTexture(pixels,n,n);
  map.wrapS=map.wrapT=T.RepeatWrapping;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;
  map.generateMipmaps=true;map.repeat.set(w/3,d/3);map.needsUpdate=true;
  const floor=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map,color:tint,roughness:.91}));
  floor.position.set(x,y,z);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
 }
 function ring(x,y,z){
  for(let i=0;i<24;i++){
   const p=a=>[x+.37*Math.sin(a),y+.37*Math.cos(a),z];
   line(i%6<2?'#f6f2df':'#f45221',p(i*Math.PI/12),p((i+1)*Math.PI/12),.129,.129,'bar');
  }
  box('#455761',x,y-.26,z-.12,.076,1.88,.08);
 }
 function blooms(x,z,c){
  for(let i=0;i<12;i++){
   const u=x+rand()*1.14-.57,w=z+rand()*1.04-.52,h=.34+rand()*.51;
   cyl('#4d7f3c',u,h/2,w,.021,h,.021);
   ball('#749d39',u+.075,h*.54,w,.212,.09,.09,0,0,.6);
   for(let j=0;j<5;j++){
    const a=j*Math.PI*.4;
    ball(c,u+.082*Math.cos(a),h,w+.082*Math.sin(a),.134,.065,.135);
   }
   ball('#f5b43e',u,h+.035,w,.087,.076,.087);
  }
 }
 if(id==='royal'){
  // Curved stone balustrade following the crown of the burial mound.
  for(let i=-9;i<=9;i++){
   const p=a=>[4.55*Math.sin(a),3.88,-13+3.65*Math.cos(a)],a=i*.27,[x,y,z]=p(a);
   cyl('#b4ae9d',x,3.37,z,.23,1.31,.23);
   ball('#d6d0bb',x,4.02,z,.29,.26,.29);
   if(i<9)line('#c4bdae',p(a),p(a+.27),.14,.14,'bar');
  }
  for(const u of [-1,1]){
   box('#c4bfb0',u*2.69,.29,10,.68,.55,.68);
   for(let i=0;i<7;i++){
    const x=u*(3.5+1.44*i);
    box('#9f795b',x,.69,-5.1,1.45,1.3,.45);
    box('#374653',x,1.43,-5.1,1.5,.23,.83);
    for(let j=-3;j<=3;j++)box('#677078',x+j*.203,1.59,-5.1,.08,.13,.84);
   }
  }
 }
 if(id==='garden'){
  // Curved eave rim, ridge finials and cross ribs on the two glazed slopes.
  for(let i=-12;i<12;i++){
   const x=i*.9+.45, lift=.55*(i/12)**6;
   for(const a of [-1,1]){
    const z=-2+6.5*a;
    box('#254d56',x,5.93+lift,z+.62*a,.93,.22,.22);
    for(let j=1;j<7;j++){
     const y=6.1+Math.pow(j/7,1.55)*2.95+lift;
     box('#d4e4dc',x,y,-2+a*(6.5-j),.93,.064,.08);
    }
   }
   box('#344e59',x,8.88+lift,-2,.96,.27,.6);
  }
  for(const a of [-1,1]){
   for(let j=0;j<5;j++){
    const x=a*(2.5+j*1.8);
    box('#3c6463',x,3.32,3.87,.17,5.27,.19);
    box('#30515c',x,5.71,4.33,.29,.22,1.45);
    box('#b47544',x,5.51,4.07,.36,.18,.9);
    for(let k=0;k<3;k++)box('#a9d0ca',x+.42,1.36+k*1.26,3.632,.73,.15,.05);
   }
   cyl('#aa6741',a*1.83,2.08,4.82,.18,3.85,.18);
   box('#386668',a*1.83,3.78,4.51,.38,.27,1.89);
  }
  for(let i=-5;i<=5;i++)box('#37606b',i*.41,3.61+.24*(i/5)**4,4.67,.43,.13,1.96);

  for(const side of [-1,1]){
   box('#709aab',side*.71,2.02,3.96,1.32,2.55,.066);
   box('#c8dce0',side*.71,1.77,4.01,1.32,.15,.06);
   box('#e2e7e6',side*.13,1.9,4.07,.05,.75,.09);
   for(let k=0;k<4;k++){
    const x=side*(2.14+k*.7);
    cyl('#ae6954',x,.94,4.19,.51,.55,.51);
    for(let j=-2;j<=2;j++){
     const y=1.5+Math.cos(j)*.17;
     line('#408455',[x,1.1,4.19],[x+j*.12,y,4.24],.032);
     ball(k%2?'#ffb166':'#ed6185',x+j*.12,y,4.24,.19,.2,.21);
    }
   }
  }
  for(let k=0;k<3;k++)box('#a2a297',0,.16+k*.19,4.97-k*.33,3.61,.21,.35);
 }
 if(id==='temple'){
  // Painted brackets, lotus ends and the stone base of the veranda.
  for(let j=-2;j<=2;j++){
   const x=j*3;
   for(let k=-1;k<=1;k++){
    const u=x+k*.48,y=4.79-.17*Math.abs(k);
    box('#185e55',u,y,3.2,.23,.28,1.39);
    box('#a33e2a',u,y+.17,3.39,.31,.12,1.18);
    for(let i=0;i<6;i++){
     const a=i*Math.PI/3;
     ball('#f4b876',u+.091*Math.sin(a),y+.088*Math.cos(a),3.91,.09,.085,.038);
    }
    ball('#629f9c',u,y,3.935,.104,.1,.04);
   }
   for(let i=0;i<3;i++)cyl(i===1?'#505b51':'#d38d49',x,4.35+i*.09,2.8,.48,.09,.48);
  }
  for(let i=-8;i<=8;i++)box('#c6bcaa',i,.54,4.32,.978,.88,.09);
  for(const a of [-1,1]){
   for(let i=0;i<2;i++){
    const x=a*(4.9+i*1.28);
    line('#40524a',[x,5.36,4],[x,4.11,4],.035);
    ball(i?'!#ffa451':'!#ff786a',x,4.03,4,.46,.5,.46);
    for(const y of [3.8,4.26])disk('#765134',x,y,4,.26,.084,.26);
    box('#f7d895',x,3.57,4,.123,.35,.036);
   }
  }

  for(let j=-5;j<=5;j++){
   for(let k=0;k<3;k++){
    const x=j+.22*(k-1);
    box('#277567',x,1.88,1.942,.175,.66,.057);
    box('#a19356',x,1.88,1.987,.083,.083,.036,0,0,.7854);
   }
   disk('#d4aa5a',j+.34,2.39,1.99,.137,.05,.137,0,Math.PI/2);
  }
  for(let j=-12;j<=12;j++){
   const x=j*.51;
   for(let i=-1;i<=1;i++)box(i?'#498775':'#dfb371',x+i*.124,5.44,3.79,.132,.132,.09,0,0,.7854);
  }
 }
 if(id==='lake'){
  finish('wood',0,.523,18.6,61,12.51,'#aa8162');
  for(let h=.68;h<1.35;h+=.21)box('#92acb5',0,h,12.25,60,.017,.018);
  for(let i=-10;i<=10;i++){
   const x=3*i;
   cyl('#303c44',x,.56,12.25,.18,.12,.18);
   box('!#ffc272',x,1.4,12.3,.28,.035,.08);
   for(let j=0;j<8;j++)box('#786459',x+.1,.534,13+j, .024,.014,.024);
  }
  for(let side of [-1,1])for(let i=0;i<7;i++){
   const x=side*(8+i*2.3),z=-10+Math.sin(i)*2;
   cyl('#34404e',x,1,z,.18,2,.18);ball('!#ffcd8e',x,2.02,z,.44,.38,.44);
   for(let j=0;j<6;j++)box('!#ec9956',x+rand()*.16,.047,z+.3+j*.42,.24+rand()*.41,.014,.064);
  }
 }else if(id==='jebu'){
  finish('sand',0,.215,19.76,64,15.2,'#eac897');
  for(let i=0;i<250;i++){
   const x=rand()*46-23,z=12.6+rand()*6;
   ball(i%3?'#a78460':'#fff2db',x,.224,z,.088,.052,.13,rand()*6);
  }
  for(let i=0;i<64;i++){
   const x=i*.75-24,z=10.55+.34*Math.sin(x*.37);
   for(let k=0;k<3;k++)ball('#eae7cd',x+rand()*.7,.129,z+rand()*.39,.15+rand()*.41,.061,.16);
  }
  for(let i=0;i<12;i++){
   const x=4.5+i*.32,z=16+Math.sin(i*.31)+(i%2)*.21;
   for(let j=0;j<5;j++){const a=j*Math.PI*.4;ball('#c97949',x+.062*Math.sin(a),.238,z+.062*Math.cos(a),.053,.028,.15,a);}
  }
 }else if(id==='marina'){
  finish('wood',0,.86,12,49.95,3,'#b39470');
  for(let i=-2;i<=2;i++){
   const x=i*9;ring(x-1.05,1.83,10.52);
   for(let j=0;j<4;j++){
    const z=8.6-j*4.55;
    for(const side of [-1,1]){
     line('#ece1c9',[x+4.25+side*2.15,1,z],[x+4.25+side*2.66,.63,z-1.79],.037);
     ball('#f2f0e0',x+4.25+side*1.82,.66,z+.77,.31,.71,.29);
    }
   }
  }
 }else if(id==='wetland'){
  for(let i=0;i<6;i++){
   const x=(i%2?1:-1)*(2.59+rand()*1.4),z=8-i*3.35;
   ball('#534338',x,.21,z,.52,.43,.78);ball('#21594a',x,.48,z-.26,.32,.34,.32);
   box('#e7b548',x,.46,z-.45,.16,.074,.19);
   for(let k=0;k<9;k++)disk('#62804a',x+rand()*1.7-.83,.039,z+.6+rand(),.27,.033,.32);
  }
 }else if(id==='fossil'){
  for(let i=0;i<85;i++){
   const a=rand()*6.28,r=3.5+rand()*1.52;
   rock(i%2?'#b88956':'#dfbe95',Math.sin(a)*r,.52+rand()*.21,Math.cos(a)*r,.32,.15,.21,a);
  }
  for(const x of [-1.34,1.34]){
   box('#65513e',x,1.31,-6.44,.085,1.25,.085);
   box('#e9c284',x,1.88,-6.44,.16,.13,.16);
  }
 }else if(id==='garden'||id==='yeoul'){
  if(id==='garden')finish('pavers',0,.085,12,6.95,15.75,'#e5d3ac');
  for(const side of [-1,1])for(let i=0;i<6;i++){
   const z=5.45+i*2.46,x=id==='garden'?side*4.79:Math.sin(z*.18)*4.5+side*2.92;
   blooms(x,z,['#ff9562','#ffe5e9','#b89de7','#fffbea'][i%4]);
  }
 }else if(id==='central'){
  for(let i=0;i<20;i++){
   const a=i*Math.PI/10,x=5*Math.sin(a),z=5*Math.cos(a);
   for(let j=0;j<8;j++)box('#607374',x+.21*Math.sin(j*.785),.147,z+.21*Math.cos(j*.785),.134,.03,.058,j*.785);
   const spray=new T.Mesh(new T.RingGeometry(.25,.28,24),new T.MeshBasicMaterial({color:'#cdf9fc',transparent:true,opacity:.68}));
   spray.rotation.x=-Math.PI/2;spray.position.set(x,.176,z);scene.add(spray);
   anim.push(t=>{const f=(t*.82+i*.24)%1;spray.scale.setScalar(1+2*f);spray.material.opacity=.7*(1-f);});
  }
 }else if(id==='royal'||id==='temple'||id==='jeam'){
  if(id!=='royal')finish('pavers',0,.085,11.63,5.92,10.82,'#ddd1b9');
  for(const side of [-1,1]){
   const x=side*(id==='royal'?3.69:4.42);
   if(id==='jeam'){
    for(let i=0;i<4;i++)blooms(x,4+i*2.54,'#fff9ed');
    continue;
   }
   for(let i=0;i<6;i++)box('#938c80',side*2.21,.22+i*.16,6-i*.34,.23,.38,.39);
   for(const z of [7,14]){
    disk('#948f80',x,.18,z,.89,.35,.89);
    cyl('#b6afa1',x,.67,z,.35,.82,.35);
    disk('#938d81',x,1.07,z,.84,.17,.84);
    box('#fff0b9',x,1.35,z,.41,.46,.41);
    for(const u of [-.24,.24])for(const v of [-.24,.24])box('#898277',x+u,1.35,z+v,.09,.53,.09);
    disk('#9a958a',x,1.66,z,1.1,.14,1.1);
    ball('#898780',x,1.79,z,.85,.25,.85);
    ball('#a4a197',x,1.99,z,.18,.25,.18);
   }
  }
 }
 if(id==='gung'||id==='wetland'||id==='fossil'){
  const [z,len,w,h]=id==='gung'?[-7,36,4,1.2]:id==='wetland'?[-14,42,3.2,1]:[-23,17,3,.75];
  finish('wood',0,h+.012,z+len/2,w-.02,len,'#ae7959');
  for(const side of [-1,1]){
   const x=side*w*.48;
   const a=id==='gung'?-3:id==='fossil'?-19:z,b=id==='wetland'?24.5:z+len;
   for(let j=a-z;j<b-z;j+=2){
    box('#6e7374',x,h+.1,z+j,.18,.23,.17);
    for(const offset of [.4,1.07])ball('#c8beb0',x-side*.065,h+offset,z+j,.035,.06,.06);
    box('#b29b7e',x,h+1.17,z+j,.143,.056,.14);
   }
   for(let j=0;j<3;j++)box('#a29d90',x,h+.23+.27*j,(a+b)/2,.021,.02,b-a);
  }
  if(id==='gung')for(const p of [1,11,21])ring(-1.74,1.98,p);
 }
}
