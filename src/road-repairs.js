// Only restore intervals corroborated by the other road export. No proximity snapping.
// Each tuple includes the endpoints in local metres to guard against renumbered exports.
const regional=[
 [0,36621,36622,-126,4704,-127,4694], // Dongtan 12741 → 12742
 [0,82806,82807,-2508,-3649,-2509,-3655], // 29509 → 29510
 [0,107533,107534,-1922,3985,-1925,3983], // 35795 → 35796
 [1,136064,30018,-1483,-1613,-1494,-1572] // one way, 40209 → 40210
]
const west=[[0,5520,5521,-8879,-39,-8880,-73],[0,2521,7182,-5783,-15,-5817,-4]]
export function repair(data,local){
 const roads=local?data.ways:data.roads,added=[]
 for(const [dir,i,j,x,z,u,v] of local?regional:west){
  const pt=k=>data.points[k]&&(local?local(data.points[k]):data.points[k])
  const a=pt(i),b=pt(j)
  if(!a||!b||Math.hypot(a[0]-x,a[1]-z)>.8||Math.hypot(b[0]-u,b[1]-v)>.8)continue
  if(roads.some(([,ids])=>ids.some((k,n)=>n&&((k===i&&ids[n-1]===j)||(k===j&&ids[n-1]===i)))))continue
  roads.push(local?[dir,[i,j]]:[dir,[i,j],5,1])
  added.push([i,j])
 }
 return added
}
