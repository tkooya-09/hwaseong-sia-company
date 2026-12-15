import * as T from './game/three.module.js'

// Local +Z faces the walkway. The low rail sits beside the seat, leaving the route clear.
export function restStops(parent){
 const unit=new T.BoxGeometry(),wood=new T.MeshStandardMaterial({color:0xb17444}),steel=new T.MeshStandardMaterial({color:0x254852}),stripe=new T.MeshStandardMaterial({color:0xfcb648})
 const pool=[]
 function make(){
  const group=new T.Group()
  function box(mat,x,y,z,w,h,d){
   const m=new T.Mesh(unit,mat);m.scale.set(w,h,d);m.position.set(x,y,z)
   m.castShadow=m.receiveShadow=true;group.add(m)
  }
  for(const x of [-.59,.59]){
   box(steel,x,.21,0,.085,.42,.47)
   box(steel,x,.61,-.235,.07,.65,.07)
  }
  for(const z of [-.18,0,.18])box(wood,0,.435,z,1.72,.07,.154)
  for(const y of [.68,.87])box(wood,0,y,-.245,1.72,.16,.065)
  box(steel,1.75,.105,0,1.08,.21,.18)
  box(stripe,1.75,.215,0,1.1,.035,.19)
  parent.add(group);return group
 }
 return stops=>{
  stops.forEach((s,i)=>{
   const g=pool[i]??=make()
   g.visible=true;g.position.set(s.x,.255,s.z);g.rotation.y=Math.atan2(s.fx,s.fz)
  })
  for(let i=stops.length;i<pool.length;i++)pool[i].visible=false
 }
}
export function across(p,x,z){
 const dx=x-p.x,dz=z-p.z
 return {along:dx*p.fz-dz*p.fx,out:dx*p.fx+dz*p.fz}
}
export function lowRail(stops,x,z){
 return stops.some(s=>{
  const {along,out}=across(s,x,z)
  return Math.abs(along-1.75)<.64&&Math.abs(out)<.19
 })
}
export function closest(items,x,z,limit){
 let best=null
 for(const q of items){
  const d=Math.hypot(x-q.x,z-q.z)
  if(d<limit){best=q;limit=d}
 }
 return best
}
export function leap(t){
 return Math.max(0,4.25*t-4.905*t*t)
}
