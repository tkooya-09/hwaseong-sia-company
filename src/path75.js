// Navigation grid in 25 cm increments. Manual and automatic motion use the same clearances.
export function navigation([l,r,t,b],walls){
 const step=.25,w=Math.round((r-l)/step)+1,h=Math.round((b-t)/step)+1
 const pass=new Uint8Array(w*h)
 const x=i=>l+(i%w)*step,z=i=>t+Math.floor(i/w)*step
 const valid=(u,v)=>u>=l&&u<=r&&v>=t&&v<=b&&!walls.some(([a,c,d,e])=>Math.abs(u-a)<d/2+.31&&Math.abs(v-c)<e/2+.31)
 const id=(a,c)=>Math.round((c-t)/step)*w+Math.round((a-l)/step)
 for(let i=0;i<pass.length;i++)pass[i]=+valid(x(i),z(i))
 function route(a,c,u,v){
  const seen=new Int32Array(pass.length).fill(-1),queue=[id(a,c)]
  let best=queue[0],dist=Infinity
  seen[best]=best
  for(let head=0;head<queue.length;head++){
   const i=queue[head],d=(u-x(i))**2+(v-z(i))**2
   if(d<dist){best=i;dist=d}
   if(d<.0157)break
   for(const j of [i+w,i-w,i+1,i-1]){
    if(pass[j]&&seen[j]===-1&&Math.abs(x(i)-x(j))<.26){queue.push(j);seen[j]=i}
   }
  }
  const path=[]
  for(let i=best;i!==queue[0];i=seen[i])path.unshift([x(i),z(i)])
  return path
 }
 return {valid,route}
}
