// The overview represents travel corridors. Curbs follow regionalCurbs' width convention.
export async function routeAtlas(points,ways,widths,hubs,agents,progress){
 const n=points.length,degree=new Uint32Array(n+1)
 for(const [,ids] of ways)for(let j=1;j<ids.length;j++){degree[ids[j-1]+1]++;degree[ids[j]+1]++}
 for(let i=1;i<=n;i++)degree[i]+=degree[i-1]
 const cursor=degree.slice(),edges=new Int32Array(degree[n]),w=new Uint8Array(degree[n])
 function add(i,j,b){const k=cursor[i]++;edges[k]=j;w[k]=b||8}
 ways.forEach(([,ids],i)=>{for(let j=1;j<ids.length;j++){add(ids[j-1],ids[j],widths[i]);add(ids[j],ids[j-1],widths[i])}})
 const q=new Int32Array(n),part=new Int32Array(n)
 let best=0,size=0
 for(let i=0;i<n;i++){
  if(part[i]||degree[i]===degree[i+1])continue
  let end=1;q[0]=i;part[i]=i+1
  for(let j=0;j<end;j++)for(let k=degree[q[j]];k<degree[q[j]+1];k++){
   let b=edges[k];if(!part[b]){part[b]=i+1;q[end++]=b}
  }
  if(end>size){best=i+1;size=end}
 }
 if(!size)throw Error('도로망 없음')
 const bins=new Map(),key=(x,z)=>x*10000+z
 for(let i=0;i<n;i++)if(part[i]===best){
  const [x,z]=points[i],k=key(Math.floor(x/250),Math.floor(z/250))
  if(!bins.has(k))bins.set(k,[])
  bins.get(k).push(i)
 }
 const snaps=new Map()
 function nearest([x,z]){
  const slot=key(Math.round(x/10),Math.round(z/10))
  if(snaps.has(slot))return snaps.get(slot)
  let min=Infinity,id=-1,X=Math.floor(x/250),Z=Math.floor(z/250)
  for(let r=0;r<=8&&min>=Math.max(0,r-1)**2*62500;r++){
   for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){
    if(Math.max(Math.abs(a),Math.abs(b))!==r)continue
    for(const i of bins.get(key(X+a,Z+b))||[]){
     const [u,v]=points[i],d=(x-u)**2+(z-v)**2
     if(d<min){id=i;min=d}
    }
   }
  }
  snaps.set(slot,id);return id
 }
 const parent=new Int32Array(n),depth=new Int32Array(n),breadth=new Uint8Array(n)
 const cache=new Map()
 function path(a,b){
  if(a<0||b<0||a===b)return null
  const tag=a+':'+b
  if(cache.has(tag))return cache.get(tag)
  let first=[],second=[]
  while(a!==b){
   if(depth[a]>=depth[b]){first.push(a);a=parent[a]}
   else{second.push(b);b=parent[b]}
  }
  const ids=first.concat(a,second.reverse()),p=new Float32Array(ids.length*4)
  let length=0
  ids.forEach((i,j)=>{
   const [x,z]=points[i],prev=ids[j-1]
   if(j)length+=Math.hypot(x-p[4*j-4],z-p[4*j-3])
   p.set([x,z,length,j?(parent[i]===prev?breadth[i]:breadth[prev]):0],j*4)
  })
  cache.set(tag,p);return p
 }
 for(const [i,a] of agents.entries()){
  if(i%500===0)await new Promise(r=>setTimeout(r,0))
  a.links=new Map()
  for(const p of [a.home,a.job,a.school,a.meal,a.park,a.shop])p.node=nearest([p[0],p[1]])
 }
 const towns=Object.keys(hubs)
 for(const [index,t] of towns.entries()){
  const root=nearest(hubs[t]);if(root<0)continue
  parent.fill(-1);parent[root]=root;depth[root]=0;q[0]=root
  let end=1
  for(let j=0;j<end;j++){
   const a=q[j]
   for(let k=degree[a];k<degree[a+1];k++){
    const b=edges[k];if(parent[b]!==-1)continue
    parent[b]=a;depth[b]=depth[a]+1;breadth[b]=w[k];q[end++]=b
   }
  }
  function link(a,u,v){
   const p=path(u.node,v.node)
   if(!p)return
   for(const [x,y,reverse] of [[u,v,false],[v,u,true]]){
    if(!a.links.has(x))a.links.set(x,new Map())
    a.links.get(x).set(y,{p,reverse})
   }
  }
  for(const a of agents){
   if(a.p.t===t){link(a,a.home,a.job);link(a,a.home,a.school);link(a,a.home,a.shop);link(a,a.home,a.park);link(a,a.park,a.shop)}
   if(a.p.work===t)link(a,a.job,a.meal)
  }
  progress(index+1);await new Promise(resolve=>setTimeout(resolve,0))
 }
 return points
}
export function trace82(a,from,to,f,walk,points){
 const link=a.links?.get(from)?.get(to)
 if(!link){const v=f===1?to:from;return points?.[v.node]||v}
 const {p,reverse}=link
 let lo=0,hi=p.length/4-1,target=p[p.length-2]*(reverse?1-f:f)
 while(hi-lo>1){let j=(hi+lo)>>1;if(p[j*4+2]<target)lo=j;else hi=j}
 lo*=4;hi*=4
 const dx=p[hi]-p[lo],dz=p[hi+1]-p[lo+1],l=Math.max(.001,p[hi+2]-p[lo+2])
 const v=(target-p[lo+2])/l,side=walk?(p[hi+3]/2+.8)*(a.p.i%2?1:-1):0
 const offset=side*Math.min(1,v*l/3,(1-v)*l/3)
 return [p[lo]+v*dx-dz/l*offset,p[lo+1]+v*dz+dx/l*offset]
}
