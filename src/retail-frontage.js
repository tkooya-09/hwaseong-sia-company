// Facades are reconstructed shapes. The source photos stay on their publishers' sites.
export function streetShop(building,draw,signs,light){
 for(const shop of building.streetShops||[])drawShop(building,shop,draw,signs,light);
}

function drawShop(building,shop,draw,signs,light){
 const [ring,height]=building;
 const a=ring[shop.edge],b=ring[(shop.edge+1)%ring.length];
 const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
 if(length<.25||height<=1.8)return;
 const side=Math.sign(ring.reduce((sum,p,i)=>{const q=ring[(i+1)%ring.length];return sum+p[0]*q[1]-q[0]*p[1];},0));
 const dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length;
 const width=Math.min(length*(shop.widthFraction??.9),shop.style==='warehouse'?30:15);
 const offset=length*(shop.centerFraction??.5)-width/2,base=Math.min((shop.floor-1)*3.4,Math.max(0,height-4));
 const at=(t,y,out)=>[a[0]+dx*(offset+t)+side*dz*out,y+base,a[1]+dz*(offset+t)-side*dx*out];
 const rect=(color,l,r,lo,hi,out)=>draw(color,at(l,lo,out),at(r,lo,out),at(r,hi,out),at(l,hi,out));
 const warehouse=shop.style==='warehouse';
 const top=Math.min(height-base-.4,warehouse?6.5:3.85),sill=top-.9;
 const sign=(from,to,boardY,boardH)=>{
  const l=at(from,0,.38),r=at(to,0,.38);
  signs.push({front:[l[0],l[2],r[0],r[2]],ring,h:height,name:shop.text,retail:shop,boardY,boardH});
 };
 if(shop.style==='wallSign'){
  sign(0,width,3.84,1.02);
  return;
 }
 if(shop.style==='stairs'){
  // Brick wall and continuous second-floor glazing seen above the entrance.
  const lo=-offset,hi=length-offset;
  rect('#9a8877',lo,hi,3.66,Math.min(height,8.7),.28);
  for(let y=3.84;y<Math.min(height,8.65);y+=.24)
   rect('#ae9985',lo,hi,y,y+.025,.29);
  rect('#343739',lo+.35,hi-.35,5.95,7.55,.31);
  for(let left=lo+.42;left<hi-.65;left+=1.25){
   rect('#68737b',left,Math.min(left+1.14,hi-.42),6.02,7.46,.33);
  }
  // Upper tenant board spans the two neighbouring ground-floor bays in the reference view.
  sign(length*.035-offset,length*.64-offset,4.89,1.02);
 }
 rect(shop.background,0,width,.06,top,.19);
 const bays=Math.max(3,Math.round(width/2));
 // Keep highlights and display shelves within the glazing. No invented tenant names.
 const door=Math.floor(bays/2),display=width/bays>1.02&&sill>2&&shop.style!=='stairs'&&!warehouse;
 const warm=shop.style==='timber'||shop.style==='awning'||shop.style==='pub'
 const tint=warm?'#ffbf77':'#bbe3ff'
 if(display){
  // Fold the fascia around the revealing edges of the glazing.
  for(const x of [0,width]){
   draw('#485656',at(x,.12,.04),at(x,.12,.33),at(x,top,.33),at(x,top,.04))
   rect(shop.trim,Math.max(0,x-.083),Math.min(width,x+.083),.12,top,.334)
  }
  const l=door*width/bays,r=(door+1)*width/bays
  for(const x of [l,r]){
   draw('#374751',at(x,.14,.225),at(x,.14,.38),at(x,sill-.12,.38),at(x,sill-.12,.225))
   rect('#c9cecc',x-.043,x+.043,.14,sill-.12,.385)
  }
  // Recessed vestibule, soffit, brass kick plate and laminated transom.
  rect('#364752',l+.07,r-.07,sill-.46,sill-.25,.31)
  rect('#a5b5b5',l+.07,r-.07,sill-.27,sill-.24,.315)
  rect(warm?'#bb9566':'#879da7',l+.075,r-.075,.16,.29,.332)
  for(const t of [l+.06,r-.06]){
   rect('#121e23',t-.023,t+.023,.18,sill-.2,.354)
   rect('#dbe0d7',t-.009,t+.009,.18,sill-.2,.361)
  }
  if(shop.floor===1){
   const mid=(l+r)*.5,reach=Math.min(width*.47,2.35)
   light?.(tint,.31,2,at(mid-reach,.307,.39),at(mid+reach,.307,.39),at(mid+reach,.307,2.62),at(mid-reach,.307,2.62))
   draw('#9fa5a3',at(l,.151,.22),at(r,.151,.22),at(r,.151,.56),at(l,.151,.56))
   rect('#626b6e',l,r,.015,.151,.56)
  }
  if(shop.style!=='awning'&&sill>2.38){
   const shade=shop.style==='timber'?'#936845':'#4a5b62'
   draw(shade,at(l-.1,sill-.13,.25),at(r+.1,sill-.13,.25),at(r+.1,sill-.13,.68),at(l-.1,sill-.13,.68))
   rect(shade,l-.1,r+.1,sill-.15,sill-.045,.68)
   rect('#fff2c7',l+.06,r-.06,sill-.145,sill-.123,.685)
  }
  rect('#293e45',0,width,sill-.22,sill-.15,.281);
  rect('#829294',width-.08,width,.1,sill,.27);
  draw('#39484c',at(0,top,.18),at(width,top,.18),at(width,top,.35),at(0,top,.35));
  rect('#b7bdb8',0,width,top-.056,top,.35);
 }
 for(let i=0;i<bays;i++){
  const l=width*i/bays,r=width*(i+1)/bays;
  rect(i===Math.floor(bays/2)?'#405457':'#688087',l+.07,r-.07,.14,sill-.13,.22);
  if(display){
   const a=l+.13,b=r-.13;
   const lamp=(c,k,p,u,v,low,high,d)=>light?.(c,p,k,at(u,low,d),at(v,low,d),at(v,high,d),at(u,high,d))
   lamp(tint,1,i===door ? .21:.31,a,b,.3,sill*.7,.242)
   lamp(tint,1,.35,a,b,sill*.76,sill-.24,.245)
   lamp('#fff1cc',0,.81,a+.1,b-.1,sill*.76,sill*.76+.044,.255)
   if(i!==door){
    const mid=(a+b)*.5
    if(warm&&b-a>.85){
     rect('#273635',mid-.012,mid+.012,sill*.62,sill*.72,.272)
     draw('#b18054',at(mid-.147,sill*.59,.273),at(mid+.147,sill*.59,.273),at(mid+.06,sill*.63,.273),at(mid-.06,sill*.63,.273))
     rect('#ffebbd',mid-.11,mid+.11,sill*.59-.04,sill*.59,.274)
     lamp('#ffe4a6',0,.93,mid-.11,mid+.11,sill*.59-.04,sill*.59,.275)
    }
    draw('#6b7a7d',at(a,.16,.231),at(b,.16,.231),at(b,.16,.345),at(a,.16,.345))
    rect(shop.trim,a,b,.12,.16,.345)
   }
   rect(['#3d5861','#4c6971','#445b61'][i%3],a,b,.18,sill*.71,.232);
   rect('#9ab2b6',a,b,sill*.76,sill-.24,.24);
   rect('#fff1c6',a+.1,b-.1,sill*.76,sill*.76+.044,.252);
   if(i!==door){
    if(shop.style==='timber'){
     // Cafe seating, pot and leaves behind the pane.
     const m=(a+b)/2
     rect('#5b483b',m-.03,m+.03,.34,.96,.258)
     rect('#c5a071',a+.07,b-.07,.95,1.02,.261)
     rect('#a26645',m-.085,m+.085,1.02,1.18,.265)
     for(const k of [-1,0,1]){
      const t=m+k*.09
      draw('#567956',at(m,1.15,.269),at(t-.052,1.315,.269),at(t,1.44-Math.abs(k)*.09,.269),at(t+.052,1.315,.269))
     }
    }else{
    rect('#243a40',a,b,.2,.79,.245);
    rect('#b79978',a,b,.76,.81,.255);
    for(let j=0;j<3;j++){
     const unit=(b-a)/4,u=a+unit*(j+.6);
     rect(['#e8c7a1','#91afa3','#ca8b67'][(i+j)%3],u,u+unit*.78,.82,1+((i+j)%3)*.115,.256);
    }
    }
   }
   const span=b-a;
   draw('#64818a',at(a,.24,.257),at(a+span*.09,.24,.257),at(a+span*.42,sill*.7,.257),at(a+span*.33,sill*.7,.257));
  }
  rect(shop.trim,l,l+.09,.08,sill,.26);
  rect('#9da9a7',l+.1,r-.1,sill*.72,sill*.72+.05,.27);
 }
 if(width>1.64&&sill>1.59&&shop.style!=='stairs'){
  const m=(Math.floor(bays/2)+.5)*width/bays;
  rect('#364449',0,width,.05,.16,.283);
  rect('#cfdbd9',0,width,sill-.14,sill-.084,.309);
  for(const a of [-1,1]){
   const u=m+a*.09;
   rect('#e6e3d4',u-.019,u+.019,.88,1.4,.322);
  }
  rect('#d7ded9',m-.018,m+.018,.18,sill-.17,.318);
 }
 if(shop.style==='awning'){
  const n=Math.max(5,Math.ceil(width/.45));
  for(let j=0;j<n;j++){
   const l=width*j/n,r=width*(j+1)/n,c=j%2?'#fbefd7':'#9c4636';
   draw(c,at(l,sill-.07,.48),at(r,sill-.07,.48),at(r,sill+.2,.28),at(l,sill+.2,.28));
   rect(c,l,r,sill-.23,sill-.065,.49);
  }
  rect('#bd554a',0,width,sill-.19,sill+.02,.47);
  rect('#fff1ce',.12,.32,.25,sill-.22,.30);
 }
 if(shop.style==='stairs'){
  rect('#463b35',.16,width-.16,.06,sill-.05,.30);
  for(let i=0;i<6;i++){
   const inset=.22+i*.08;
   rect(i%2?'#b2a69c':'#8d8278',inset,width-inset,.15+i*.15,.27+i*.15,.32);
  }
  rect('#ba412c',width-.49,width-.12,.25,sill-.04,.36);
 }
 if(shop.style==='pub'){
  rect('#792f28',0,width,.05,.55,.28);
  for(let t=.22;t<width;t+=.7)rect('#60443c',t,t+.07,.53,sill-.12,.29);
 }
 if(shop.style==='timber'){
  for(let t=.1;t<width;t+=.72)rect(shop.trim,t,Math.min(width,t+.14),sill,top,.27);
 }
 if(shop.style==='marquee'){
  for(let t=.14;t<width;t+=.46){
   rect('#efd393',t,Math.min(t+.10,width),sill,sill+.1,.34);
   rect('#efd393',t,Math.min(t+.10,width),top-.1,top,.34);
  }
 }
 sign(width*.05,width*.95,base+sill+.12,top-sill-.24);
}
