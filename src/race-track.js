import {RoadNetwork,turnAngle} from './road-network.js'
import {guardTour} from './tour-clearance84.js'
import {repair} from './road-repairs.js'
export const local=([x,y])=>[(x-127.097)*88600,(37.2-y)*111195]
export const geo=([x,z])=>[x/88600+127.097,37.2-z/111195]
export async function roads(){
 const [raw,mask]=await Promise.all(['hwaseong-roads.json.gz','tour-area.json'].map(async name=>{
  const r=await fetch('./data/'+name)
  if(!r.ok)throw Error(name+' '+r.status)
  if(name.endsWith('gz')){
   const a=new Uint8Array(await r.arrayBuffer())
   return a[0]===31&&a[1]===139?new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).json():JSON.parse(new TextDecoder().decode(a))
  }
  return r.json()
 }))
 repair(raw,local)
 const net=new RoadNetwork(raw)
 if(net.edges.length!==mask.count)throw Error('도로 자료 버전이 다릅니다.')
 net.regional=true
 net.tourExcluded=new Set(mask.blocked.map(i=>net.edges[i]))
 guardTour(net)
 // Race stages are closed to traffic. Keep a consistent carriageway at junctions.
 for(const e of net.edges)e.width=11.4
 return net
}
const step=2
// Distance, splits, navigation and opponents use the original routed graph.
// Only the scenery uses the eased heading and stage-specific grade. This keeps
// backtracking streets, U-turns and frontage roads from overlapping on screen.
export function stagePath(race,water=false,id=0){
 const length=race.length, end=Math.ceil(length/step), n=end+210
 const H=new Float64Array(n),X=new Float64Array(n),Z=new Float64Array(n)
 const angle=s=>{
  const a=race.at(s-11),b=race.at(s+11)
  return Math.atan2(b.x-a.x,a.z-b.z)
 }
 let last=angle(0),bend=0
 for(let i=0;i<n;i++){
  const h=angle(Math.min(length,i*step))
  const delta=turnAngle(h,last)
  bend=bend*.992+Math.max(-.081,Math.min(.081,delta))
  H[i]=1.05*Math.tanh(bend*.99)
  last=h
 }
 for(let j=0;j<3;j++){
  const a=H.slice()
  for(let i=0;i<n;i++){
   let sum=0
   for(let p=-8;p<=8;p++)sum+=a[Math.max(0,Math.min(n-1,i+p))]
   H[i]=sum/17
  }
 }
 for(let i=1;i<n;i++){
  const h=(H[i]+H[i-1])*.5
  X[i]=X[i-1]+step*Math.sin(h)
  Z[i]=Z[i-1]-step*Math.cos(h)
 }
 const amp=water?.093:id===55?1.48:.76+.26*Math.cos(id*.9)
 function grade(s){return amp*(-9.35*Math.sin(s/65)-2.84*Math.sin(s/36)+2.45*Math.sin(s/103))}
 return function point(s,dx=0){
  const u=s/step,i=Math.max(0,Math.min(n-2,Math.floor(u))),t=u-i
  const mix=a=>a[i]+(a[i+1]-a[i])*t
  const h=mix(H),y=grade(s)
  return {x:mix(X)+Math.cos(h)*dx,y,z:mix(Z)+Math.sin(h)*dx,h,pitch:Math.atan((grade(s+1)-grade(s-1))*.5)}
 }
}
