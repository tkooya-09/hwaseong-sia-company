import * as T from './game/three.module.js'
// Stop identifiers and orientations come from dongtan-boarding.json.
// Shelter furniture is illustrative. Keep the road and crossing clear.
const stops=new Set([4634767393,7108491165,7108491172,7127578806,7127578807,7127605223,7127605224,11548581503,11548581504,11548581505,11548581506])
export function shelters83(scene,data){
 const pieces=[],panels=[]
 for(const [x,z,yaw,,id] of data.boarding){
  if(!stops.has(id))continue
  const c=Math.cos(yaw),s=Math.sin(yaw)
  const at=(u,v)=>[x+c*u+s*v,z-s*u+c*v]
  const ok=(u,v)=>{const [a,b]=at(u,v);return data.clear(a,b,.18)&&data.open?.(a,b)!==false}
  const side=[1,-1].find(k=>[1,2.8,4.6].every(u=>[-.33,-1.18].every(v=>ok(u*k,v))))
  if(!side)continue
  function box(u,v,h,w,d,y,color,glass=false){
   const [a,b]=at((2.8+u)*side,v)
   const m=new T.Matrix4().makeRotationY(yaw).scale(new T.Vector3(w,h,d)).setPosition(a,y,b)
   ;(glass?panels:pieces).push([m,color])
  }
  box(0,-.79,.14,4.04,1.38,2.91,0x284854)
  box(0,-.08,.095,4,.05,2.89,0x38b5aa)
  box(0,-.5,.05,3.6,.2,2.82,0xfff5cb)
  for(const u of [-1.87,0,1.87])box(u,-1.22,2.59,.09,.11,1.57,0x375564)
  for(const u of [-.93,.93]){
   box(u,-1.22,2.17,1.76,.045,1.65,0x9edfea,true)
   box(u,-1.17,.08,1.76,.04,1.35,0xe6ffff)
   box(u,-.92,.42,.11,.3,.49,0x334d53)
  }
  for(const v of [-.73,-.91,-1.09])box(0,v,.075,2.5,.145,.74,0xbd8251)
 }
 for(const batch of [pieces,panels]){
  if(!batch.length)continue
  const glass=batch===panels
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:glass?.16:.6,transparent:glass,opacity:glass?.36:1,depthWrite:!glass}),batch.length)
  batch.forEach(([m,tint],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(tint))})
  mesh.name='동탄대로 승강장';mesh.castShadow=!glass;scene.add(mesh)
 }
}
