// Require a road that can also lead back to the starting point. A reachable
// one-way spur with no exit would strand a vehicle on a multi-stop trip.
const cache=new WeakMap()
function component(net,start){
 const old=cache.get(net)
 if(old?.allows(start.edge))return old
 const count=net.points.length,seen=new Uint8Array(count),queue=new Int32Array(count)
 let head=0,tail=0
 function add(v){if(!seen[v]){seen[v]=1;queue[tail++]=v}}
 const {edge,t}=start
 if(edge.forward||t===0)add(edge.a)
 if(edge.backward||t===1)add(edge.b)
 // Incoming arcs packed in two arrays to avoid another city-sized object graph.
 const offsets=new Uint32Array(count+1)
 for(const arcs of net.outgoing)for(const {next} of arcs)offsets[next+1]++
 for(let i=1;i<=count;i++)offsets[i]+=offsets[i-1]
 const index=offsets.slice(),nodes=new Int32Array(offsets[count])
 net.outgoing.forEach((arcs,v)=>{for(const {next} of arcs)nodes[index[next]++]=v})
 while(head<tail){
  const v=queue[head++]
  for(let j=offsets[v];j<offsets[v+1];j++)add(nodes[j])
 }
 const reaches=net.reachableFrom(start)
 const allows=e=>reaches(e)&&((e.forward&&seen[e.b])||(e.backward&&seen[e.a]))
 const value={allows}
 if(allows(edge))cache.set(net,value)
 return value
}
export function approach(net,start,coords,limit=200){
 const {allows}=component(net,start)
 return net.nearest(coords,limit,e=>!e.level&&allows(e))
}
export function lengthOf(start,legs){
 return legs.reduce((sum,leg,i)=>sum+leg.edge.length*Math.abs(leg.end-(i===0&&leg.edge===start.edge?start.t:leg.sign>0?0:1)),0)
}

export function planCourse(net,start,stops){
 const legs=[]
 for(const stop of stops){
  const goal=approach(net,start,stop.coords,stop.scenic?500:200)
  if(!goal)return null
  const route=net.route(start,goal,Infinity)
  if(!route)return null
  legs.push({distance:Math.round(lengthOf(start,route)),gap:Math.round(goal.distance)})
  start=goal
 }
 return legs
}

// Straight-line proximity only shortlists candidates. Rank by the directed
// drive from the attraction, including detours around water and one-way roads.
export async function byRoad(net,start,spot,candidates,active=()=>true){
 const first=approach(net,start,spot.coords,500)
 if(!first)return []
 const result=[]
 for(const candidate of candidates){
  if(!active())return []
  const leg=planCourse(net,first,[candidate])?.[0]
  if(leg)result.push({...candidate,roadMetres:leg.distance,walkGap:leg.gap})
  await new Promise(resolve=>setTimeout(resolve,0))
 }
 return result.sort((a,b)=>a.roadMetres-b.roadMetres||a.walkGap-b.walkGap)
}
