import {satelliteMesh} from './satellite.js?v=49'
// Continuous backdrop behind nearby 3D streets. Reuse one mesh when crossing district borders.
export function highCountry(T,roads,alt,ring,imagery){
 const group=new T.Group()
 const terrain=new T.PlaneGeometry(63000,39600,525,330)
 terrain.rotateX(-Math.PI/2);terrain.translate(-22500,-1,1800)
 const v=terrain.attributes.position,colors=new Float32Array(v.count*3)
 const low=new T.Color('#bed2ac'),mid=new T.Color('#83ac78'),high=new T.Color('#487360'),c=new T.Color()
 for(let i=0;i<v.count;i++){
  const h=alt(v.getX(i),v.getZ(i))
  c.copy(low).lerp(mid,Math.min(1,h/92)).lerp(high,Math.max(0,Math.min(1,(h-84)/205))).toArray(colors,i*3)
 }
 terrain.setAttribute('color',new T.BufferAttribute(colors,3))
 const terrainMesh=new T.Mesh(terrain,new T.MeshBasicMaterial({vertexColors:true,depthWrite:false,toneMapped:false}))
 terrainMesh.renderOrder=-9;group.add(terrainMesh)
 const {points}=roads.streetIndex
 for(const major of [false,true]){
  const segments=[]
  for(const e of roads.edges){
   if((e.width>=10)!==major)continue
   const [x,z]=points[e.a],[u,w]=points[e.b]
   segments.push(x,.084,z,u,.084,w)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(segments,3))
  const lines=new T.LineSegments(geo,new T.LineBasicMaterial({color:major?0x626d7c:0x939f99,depthWrite:false,toneMapped:false}))
  lines.renderOrder=major?-5:-6;group.add(lines)
 }
 if(ring?.length){
  const border=new T.BufferGeometry().setFromPoints(ring.map(([x,z])=>new T.Vector3(x,3,z)))
  const outline=new T.LineLoop(border,new T.LineBasicMaterial({color:0xffeb99,transparent:true,opacity:.86,depthTest:false,depthWrite:false}))
  outline.renderOrder=9;outline.visible=false;group.add(outline)
  if(imagery?.texture){
   const {west,north,width,depth}=imagery.bounds
   const patch=new T.Mesh(new T.PlaneGeometry(width,depth),new T.MeshBasicMaterial({map:imagery.texture,depthWrite:false,toneMapped:false,fog:false}))
   patch.rotation.x=-Math.PI/2;patch.position.set(west+width/2,-.2,north+depth/2);patch.renderOrder=-8.3;group.add(patch)
  }
  const update=satelliteMesh(T,group,terrainMesh)
  const roads=group.children.filter(o=>o.isLineSegments)
  group.userData.elevation=(visible,height)=>{
   update(visible,height)
   outline.visible=height>16000
   roads[0].visible=height<12000
   roads[1].visible=height<26000
  }
 }
 return group
}
