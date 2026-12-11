// Auto-tour area = road nodes inside the public Hwaseong boundary (OSM relation 2409173),
// kept a margin away from the line so the car never straddles a border road.
// The boundary is simplified, so the margin also absorbs its small position error.
const KX=88600,KZ=111195;

function inRing([x,z],ring){
 let c=false;
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [xi,zi]=ring[i],[xj,zj]=ring[j];
  if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c;
 }
 return c;
}
function farFromLine([x,z],ring,margin){
 const m2=margin*margin;
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [ax,az]=ring[j],[bx,bz]=ring[i],dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz;
  const t=l?Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/l)):0,ex=ax+dx*t-x,ez=az+dz*t-z;
  if(ex*ex+ez*ez<m2)return false;
 }
 return true;
}

/** @param points [lng,lat][]  @param edges {a,b}[]  @param ring boundary [lng,lat][] */
export function hwaseongTourArea(points,edges,ring,{margin=30}={}){
 const lng0=ring[0][0],lat0=ring[0][1],m=([lng,lat])=>[(lng-lng0)*KX,(lat-lat0)*KZ];
 const local=ring.map(m),area=new Uint8Array(points.length);
 const inside=p=>inRing(p,local)&&farFromLine(p,local,margin);
 points.forEach((p,i)=>{area[i]=inside(m(p))?1:0});
 // A long straight segment between two inside nodes may still cut across the border.
 for(const e of edges)if(area[e.a]&&area[e.b]){
  const a=m(points[e.a]),b=m(points[e.b]);
  for(const t of [.25,.5,.75])if(!inRing([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],local)){area[e.b]=0;break;}
 }
 return area;
}

export const insideHwaseong=(point,ring)=>inRing(point,ring);
