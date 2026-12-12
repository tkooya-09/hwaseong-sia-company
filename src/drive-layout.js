// One lane model for the rendered markings and the driving line.
export function lanesFor(direction,width,marked){
 if(marked>0)return marked;
 if(direction)return Math.max(1,Math.floor(width/3.25));
 return width<5.8?1:2*Math.max(1,Math.floor(width/6.4));
}
export function setDriveLines(data,network){
 const segments=new Map();
 for(const [dir,ids,width,open,total,design] of data.roads){
  if(!open)continue;
  for(let i=1;i<ids.length;i++){
   const n=lanesFor(dir,width,total||design?.get(i-1)?.lanes);
   const index=Math.floor(n/2);
   // Right of the divider in the direction of travel. Odd two-way roads
   // have one extra lane in the way's forward direction.
   const shift=width*((index+.5)/n-.5);
   const bound=Math.max(0,width/2-1.25);
   segments.set(ids[i-1]+','+ids[i],[Math.min(bound,shift),Math.min(bound,!dir&&n>1?width/n-shift:shift)]);
  }
 }
 for(const edge of network.edges)edge.driveLines=segments.get(edge.a+','+edge.b)||[0,0];
}
// Spatial index in map metres. Remove only the portions of a curb that
// run through another carriageway. Never connect crossing roads here.
export function roadClearance(data){
 const cells=new Map(),size=32;
 const cell=(x,z)=>Math.floor(x/size)*100000+Math.floor(z/size);
 for(const road of data.roads){
  const [,ids,w]=road;
  for(let j=1;j<ids.length;j++){
   const [x,z]=data.points[ids[j-1]],[a,b]=data.points[ids[j]];
   const dx=a-x,dz=b-z,l2=dx*dx+dz*dz;
   if(!l2)continue;
   const r=w/2+1,seg={x,z,dx,dz,l2,r:w/2,bridge:!!road.bridgeSegments?.get(j-1)};
   for(let u=Math.floor((Math.min(x,a)-r)/size);u<=Math.floor((Math.max(x,a)+r)/size);u++)
    for(let v=Math.floor((Math.min(z,b)-r)/size);v<=Math.floor((Math.max(z,b)+r)/size);v++){
     const k=u*100000+v;if(!cells.has(k))cells.set(k,[]);cells.get(k).push(seg);
    }
  }
 }
 return (x,z,margin=0)=>{
  const list=cells.get(cell(x,z));if(!list)return true;
  for(const s of list){
   if(s.bridge)continue;
   const a=x-s.x,b=z-s.z,t=Math.max(0,Math.min(1,(a*s.dx+b*s.dz)/s.l2));
   if((a-t*s.dx)**2+(b-t*s.dz)**2<(s.r+margin)**2)return false;
  }
  return true;
 };
}
export function curbRuns(clear,a,nx,nz,side,width,depth,lo,hi){
 const out=[],steps=Math.ceil((hi-lo)/1.25),step=(hi-lo)/steps;
 let start=null;
 for(let i=0;i<steps;i++){
  const t=lo+(i+.5)*step,x=a[0]+nz*t,z=a[1]-nx*t;
  let ok=true;
  for(const d of [.12,depth*.5,depth]){
   const r=side*(width/2+d);
   if(!clear(x+nx*r,z+nz*r,.08)){ok=false;break;}
  }
  if(ok&&start===null)start=lo+i*step;
  if(!ok&&start!==null){out.push([start,lo+i*step]);start=null;}
 }
 if(start!==null)out.push([start,hi]);
 return out;
}
