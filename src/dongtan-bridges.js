// Only attach a source feature when its imported segment still has both recorded endpoints.
export function attachBridges(data,records){
 const attached=[];
 for(const record of records){
  const lines=[];
  for(const [roadIndex,a,b,x,z,u,v] of record.segments){
   const road=data.roads[roadIndex],p=data.points[a],q=data.points[b];
   if(!road?.[3]||p?.[0]!==x||p[1]!==z||q?.[0]!==u||q[1]!==v)continue;
   const step=road[1].findIndex((node,i)=>node===a&&road[1][i+1]===b);
   if(step<0)continue;
   (road.bridgeSegments??=new Map()).set(step,record);
   lines.push([p,q]);
  }
  if(lines.length)attached.push({...record,lines});
 }
 return attached;
}
