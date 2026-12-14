import {nearBuildings} from './near-buildings.js?v=42'
import {fitting} from './traffic-detail.js?v=41'
import * as T from './game/three.module.js'
import {kit,mappedParts} from './design-detail.js?v=build42'
import {visibleSite} from './building-link.js?v=42'
import {types} from '../sculta/live.js'

export function gallery(parent,fixture,material){
 const trim=new T.Group(),beds=new T.Group()
 trim.name='자료실 · 학교 아파트 상가';beds.name='자료실 · 가로 정원과 교통시설'
 parent.add(trim,beds)
 let previous=''
 const models=new Map()
 const upgrade=nearBuildings()
 function sample(k,x,y,z,yaw,scale){
  if(!models.has(k)){
   const {geo}=fixture(k-120)
   const m=new T.InstancedMesh(geo,material,24)
   m.name=types[k];m.userData.studioKind=k;m.count=0;m.frustumCulled=false
   models.set(k,m);beds.add(m)
  }
  const m=models.get(k)
  if(m.count>=24)return
  m.setMatrixAt(m.count++,new T.Matrix4().makeRotationY(yaw).scale(new T.Vector3(scale,scale,scale)).setPosition(x,y,z))
  m.instanceMatrix.needsUpdate=true
 }
 return (blocks,x,z)=>{
  upgrade(blocks,x,z)
  const lamps=[],fronts=[],plants=[],crossings=[],ponds=[]
  for(const block of blocks){
   const info=block.userData
   for(const [a,b,nx,nz] of info.lampSites||[]){
    const d=(a-x)**2+(b-z)**2
    if(d<45**2)lamps.push({x:a,z:b,d,yaw:Math.atan2(-nz,nx),kind:'lamp'})
   }
   for(const ring of info.surveyPlot?.water||[]){
    if(ring.length<3||ring.length>100)continue
    const [a,b]=ring[0]
    if((a-x)**2+(b-z)**2<20**2)ponds.push([a,b])
   }
   for(const r of info.frontDetails||[]){
    const view=visibleSite(r,x,z)
    if(view)fronts.push(view)
   }
   for(const r of info.footCrossings||[])if((r.x-x)**2+(r.z-z)**2<60**2)crossings.push(r)
   for(const p of info.gardenSites||[]){
    const d=(p[0]-x)**2+(p[1]-z)**2
    if(d<29**2)plants.push({p,d})
   }
  }
  const selected=fronts.sort((a,b)=>a.d-b.d).slice(0,12)
  selected.push(...lamps.sort((a,b)=>a.d-b.d).slice(0,12))
  const key=selected.map(r=>[r.kind,r.x,r.z,r.edge,r.near,r.edges,r.row?.[1]].join(',')).sort().join('|')
  if(previous!==key){
   previous=key
   for(const m of trim.children){m.dispose();m.geometry.dispose();m.material.dispose()}
   trim.clear()
   const batch=kit(trim)
   for(const r of selected){
    if(r.kind!=='lamp'){mappedParts(batch,r);continue}
    const face=batch.face(r.x,r.z,r.yaw)
    for(const [c,u,y,t,w,h,d] of fitting(11))face('#'+c,u,y+.2,t,w,h,d,'metal')
   }
   batch.flush()
   trim.userData.walls=selected.filter(r=>r.row).map(r=>[r.kind,...r.edges])
  }
  for(const m of models.values())m.count=0
  for(const {x,z,yaw} of crossings.slice(0,12))sample(164,x,.29,z,yaw,1)
  for(const [a,b] of ponds.slice(0,2))sample(85,a,.03,b,0,1)
  for(const {p:[a,b,seed,y],d} of plants.sort((a,b)=>a.d-b.d).slice(0,10)){
   if(d<11**2&&(!models.has(111)||models.get(111).count<2))sample(111,a,y-.04,b,seed,1)
   const k=[80,79,82,84,81,83,86,87][Math.abs(Math.trunc(seed/3))%8]
   for(let i=0;i<(k===87?1:2);i++)sample(k,a+.29*Math.cos(i*2+seed),y+.03,b+.29*Math.sin(i*2+seed),i,1)
  }
 }
}
