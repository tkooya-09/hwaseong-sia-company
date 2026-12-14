// Work in the same metre coordinates as the survey, even for an L-shaped lot.
export function buildingSite(row,civic){
 const [ring,h,skip]=row,[type,name]=row[3]||[]
 if(skip||row.siaShape||h<3.3||ring.length<3||name==='롯데백화점'||
  ['construction','ruins','roof','greenhouse','shed','carport','garage','garages','tank','church','temple'].includes(type))return
 const shop=!!(row.tenants?.length||row.streetShops?.length||row.businessNames?.size)
 const kind=civic?.school||['school','college','university','kindergarten'].includes(type)?'school':
  civic||['public','hospital','library','government','civic'].includes(type)?'public':
  shop?'retail':row.apartmentSign||type==='apartments'?'apartment':
  ['industrial','warehouse','factory','manufacture'].includes(type)?'factory':
  ['house','detached','semidetached_house','terrace','farm'].includes(type)?'house':
  ['retail','commercial','shop','supermarket'].includes(type)?'retail':'office'
 const preferred=row.streetShops?.[0]?.edge??ring.indexOf(row.shopEdge)
 let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity,edge=-1,best=0,area=0
 for(let i=0;i<ring.length;i++){
  const [x,z]=ring[i],[a,b]=ring[(i+1)%ring.length]
  left=Math.min(x,left);right=Math.max(x,right);top=Math.min(z,top);bottom=Math.max(z,bottom)
  area+=x*b-a*z
  const d=(a-x)**2+(b-z)**2
  if(d>best||i===preferred&&d>=25){edge=i;best=i===preferred&&d>=25?Infinity:d}
 }
 if(!area||best<9)return
 return {row,kind,edge,left,right,top,bottom,dir:Math.sign(area),x:ring[0][0],z:ring[0][1]}
}

// Point-to-wall distance keeps the short end of a long building detailed, too.
export function visibleSite(site,x,z){
 if(x<site.left-95||x>site.right+95||z<site.top-95||z>site.bottom+95)return
 const ring=site.row[0],walls=[]
 for(let i=0;i<ring.length;i++){
  const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length],u=c-a,v=d-b,len=u*u+v*v
  if(len<4||site.dir*(u*(z-b)-v*(x-a))>0.1)continue
  const t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/len))
  const dist=(x-a-u*t)**2+(z-b-v*t)**2
  if(dist<95**2)walls.push({i,dist})
 }
 if(!walls.length)return
 walls.sort((a,b)=>a.dist-b.dist)
 const d=walls[0].dist,near=d<32**2
 return {...site,d,near,edges:walls.slice(0,near?2:1).map(w=>w.i)}
}
