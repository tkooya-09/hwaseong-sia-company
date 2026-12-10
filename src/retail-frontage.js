// Facades are reconstructed shapes. The source photos stay on their publishers' sites.
export function streetShop(building,draw,signs){
 const shop=building.streetShop;
 if(!shop)return;
 const [ring,height]=building;
 const a=ring[shop.edge],b=ring[(shop.edge+1)%ring.length];
 const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
 const side=Math.sign(ring.reduce((sum,p,i)=>{const q=ring[(i+1)%ring.length];return sum+p[0]*q[1]-q[0]*p[1];},0));
 const dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length;
 const width=Math.min(length*.9,shop.style==='warehouse'?30:15);
 const offset=(length-width)/2,base=Math.min((shop.floor-1)*3.4,Math.max(0,height-4));
 const at=(t,y,out)=>[a[0]+dx*(offset+t)+side*dz*out,y+base,a[1]+dz*(offset+t)-side*dx*out];
 const rect=(color,l,r,lo,hi,out)=>draw(color,at(l,lo,out),at(r,lo,out),at(r,hi,out),at(l,hi,out));
 const warehouse=shop.style==='warehouse';
 const top=Math.min(height-base-.4,warehouse?6.5:3.85),sill=top-.9;
 rect(shop.background,0,width,.06,top,.19);
 const bays=Math.max(3,Math.round(width/2));
 for(let i=0;i<bays;i++){
  const l=width*i/bays,r=width*(i+1)/bays;
  rect(i===Math.floor(bays/2)?'#405457':'#688087',l+.07,r-.07,.14,sill-.13,.22);
  rect(shop.trim,l,l+.09,.08,sill,.26);
  rect('#9da9a7',l+.1,r-.1,sill*.72,sill*.72+.05,.27);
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
 const l=at(width*.05,0,.37),r=at(width*.95,0,.37);
 signs.push({front:[l[0],l[2],r[0],r[2]],ring,h:height,name:shop.text,retail:shop,boardY:base+sill+.12,boardH:top-sill-.24});
}
