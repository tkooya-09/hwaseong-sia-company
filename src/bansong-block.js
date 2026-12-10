// Follow the same straight-ahead branch selection used by the manual driver.
export function nextBlock(driver){
 let {edge,t}=driver.position,sign=driver.sign;
 let distance=(sign>0?1-t:t)*edge.length;
 const seen=new Set();
 while(!seen.has(edge)&&distance<=1600){
  seen.add(edge);
  const node=sign>0?edge.b:edge.a;
  const exits=driver.roads.outgoing[node].filter(o=>o.edge!==edge);
  const next=driver.choose(exits,edge.heading+(sign<0?Math.PI:0));
  const cross=exits.find(o=>o.edge.name&&o.edge.name!==edge.name);
  if(distance>13&&(cross||!next||exits.length>1)){
   return {end:driver.distance+distance-Math.min(7,edge.length*.4),name:cross?.edge.name||edge.name||'다음 교차로'};
  }
  if(!next)break;
  edge=next.edge;sign=next.sign;distance+=edge.length;
 }
 return null;
}

export function bansongTower(building){
 const [x,z]=building[0][0];
 return Boolean(building.apartmentSign?.[0])&&x>-2800&&x<-2400&&z>-250&&z<290;
}

// The original footprint and height control the relief. Dimensions are game estimates.
export function towerFace(a,b,sign,height,draw){
 const dx=b[0]-a[0],dz=b[1]-a[1],w=Math.hypot(dx,dz);
 if(w<6||height<9)return;
 const at=(u,y,out)=>[a[0]+(dx*u+sign*dz*out)/w,y,a[1]+(dz*u-sign*dx*out)/w];
 function face(color,l,r,lo,hi,depth){draw(color,at(l,lo,depth),at(r,lo,depth),at(r,hi,depth),at(l,hi,depth));}
 const floors=Math.max(2,Math.round((height-3.5)/3)),step=(height-3.5)/floors;
 const bays=Math.max(1,Math.round(w/5.6)),span=w/bays;
 for(let j=0;j<bays;j++){
  const l=j*span+.32,r=(j+1)*span-.32;
  const depth=j%3===1?.62:.28;
  face('#d6d8d0',l,r,3.35,height-.45,depth);
  draw('#a2aaa7',at(l,3.35,.02),at(l,3.35,depth),at(l,height-.45,depth),at(l,height-.45,.02));
  draw('#949f9d',at(r,3.35,depth),at(r,3.35,.02),at(r,height-.45,.02),at(r,height-.45,depth));
  for(let f=0;f<floors;f++){
   const y=3.5+f*step,top=y+step*.81,mid=(l+r)/2;
   face(f%4===1?'#687c81':'#536970',l+.16,r-.16,y+.28,top,depth+.025);
   face('#c7cecb',mid-.045,mid+.045,y+.26,top,depth+.06);
   face('#acbaba',l+.15,r-.15,y+step*.39,y+step*.43,depth+.06);
  }
 }
 face('#bcc4c0',0,w,height-.48,height+.22,.35);
 draw('#e3e3d8',at(0,height+.22,.35),at(w,height+.22,.35),at(w,height+.22,-.22),at(0,height+.22,-.22));
}
