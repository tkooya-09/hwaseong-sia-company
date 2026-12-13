import {collection,extra} from '../sculta/collection.js?v=hd2'
// Different length classes keep the route planner's existing clearances.
const classes=[[0,2,3,4,6,7,8,9,10,11,12,13,14,15,17,18,19],[1,16],[5]]
export function modelPool(seed=0){
 const cursors=classes.map((g,i)=>(seed*(i+1))%(100*g.length))
 return function(v){
  if(v.bike)return
  const cls=v.bus?1:v.taxi?2:0,group=classes[cls],slot=cursors[cls]++%(100*group.length)
  const k=group[slot%group.length],n=(Math.floor(slot/group.length)*37+k*17)%100+1
  v.model={k,n,label:extra[0][k]+' '+n+'번'}
 }
}
export function vehicleParts({k,n},hd){
 const parts=[]
 const bus=k===1||k===16
 let maxX=0,maxZ=0
 collection(k,n,null,(shape,c,x,y,z,w,h,d,r)=>{
  const wheel=shape==='C'
  const tire=wheel&&c==='252830'
  const light=c==='fff7ce'||(c==='e45042'&&h===.14)
  const shell=shape==='B'&&h===.54
  const mirror=shape==='B'&&w===.21&&h===.12
  const pane=c==='53809a'
  const bolt=hd&&shape==='B'&&w===.025&&d===.043
  maxX=Math.max(maxX,Math.abs(x)+(wheel?h:w)/2)
  maxZ=Math.max(maxZ,Math.abs(z)+(wheel?w:d/2))
  parts.push({color:parseInt(c,16),x,y,z:-z,w,h,d,wheel,tire,shell,pane,light,mirror,bolt})
 },hd)
 const sx=Math.min(1.07,(bus?1.34:1.065)/maxX),sz=Math.min(1.12,(bus?5.17:2.21)/maxZ)
 const sy=Math.min(1,bus?3.35/Math.max(...parts.map(p=>p.y+p.h/2)):k===17?.9:2.48/Math.max(...parts.map(p=>p.y+p.h/2)))
 for(const p of parts){
  if(p.bolt){
   const tire=parts.find(q=>q.tire&&Math.sign(q.x)===Math.sign(p.x)&&Math.sign(q.z)===Math.sign(p.z))
   p.cy=tire.y*sy;p.cz=tire.z*sz;p.phase=Math.atan2(p.y-tire.y,p.z-tire.z);p.radius=tire.w*sy
  }
  p.x*=sx;p.y*=sy;p.z*=sz
  p.w*=p.wheel?sy:sx;p.h*=p.wheel?sx:sy;p.d*=p.wheel?sy:sz
 }
 return parts
}
