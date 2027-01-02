import * as T from './game/three.module.js'
import {elevation,slope} from './road-height.js'
import {build,animateWheels} from './race-model98.js?v=100'

// Lower tessellation on opponents, one mesh per finish. Batch both axles
// and both sides of each car into one wheel draw while retaining steering.
function wheelInstances(car){
 const wheels=car.children.filter(node=>node.name==='axle')
 const rim=wheels[0].children[0]
 const batch=new T.InstancedMesh(rim.geometry,rim.material,4)
 batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
 batch.receiveShadow=true
 batch.frustumCulled=false
 car.add(batch)
 for(const w of wheels){
  w.children[0].updateMatrix()
  w.visible=false
 }
 const matrix=new T.Matrix4()
 return ()=>{
  for(let i=0;i<wheels.length;i++){
   const w=wheels[i]
   w.updateMatrix()
   batch.setMatrixAt(i,matrix.multiplyMatrices(w.matrix,w.children[0].matrix))
  }
  batch.instanceMatrix.needsUpdate=true
 }
}

export function opponents(source,group,colors){
 const field=Array.from({length:10},(_,j)=>{
  const car=build((j+1)%10,colors[j+1],true)
  car.visible=false
  group.add(car)
  return {car,sync:wheelInstances(car),s:0,yaw:0,v:0,steer:0}
 })
 return (race,getPose)=>{
  for(let i=0;i<field.length;i++){
   const r=race.racers[i+1],gap=r.s-race.player.s
   const item=field[i],{car}=item
   if(r.done||gap< -24||gap>260){car.visible=false;continue}
   const p=getPose?getPose(r):race.pose(r.s,r.lane*race.at(r.s).span)
   const y=p.y??(.23+elevation(p.edge,p.t)),pitch=p.pitch??slope(p.edge,p.t,p.sign)
   const ds=car.visible?r.s-item.s:0,delta=p.h-item.yaw
   if(ds>.001){
    const steer=Math.atan2(2.65*Math.atan2(Math.sin(delta),Math.cos(delta)),ds)
    item.steer+=(T.MathUtils.clamp(steer,-.48,.48)-item.steer)*.43
   }
   car.visible=true
   car.position.set(p.x,y,p.z)
   car.rotation.set(-pitch,Math.PI-p.h,0,'YXZ')
   car.children[0].rotation.z=-item.steer*.097
   animateWheels(car,ds,item.steer,r.v<item.v-.015)
   item.sync()
   item.s=r.s;item.yaw=p.h;item.v=r.v
  }
 }
}

export function customize(car,index,color){
 const body=car.getObjectByName('coachwork')||car
 const lights=car.getObjectByName('Tail lens')
 const paint=car.getObjectByName('Coach enamel')
 if(paint)paint.material.color.set(color)
 const length=car.userData.halfLength||2.23
 const flame=new T.ConeGeometry(.082,1,10)
 const glow=new T.MeshBasicMaterial({color:0x5feaff,toneMapped:false,transparent:true,opacity:.83,depthWrite:false})
 const jets=[-1,1].map(k=>{
  const mesh=new T.Mesh(flame,glow)
  mesh.rotation.x=-Math.PI/2
  mesh.position.set(k*.666,index===6?.355:.28,-length-.5)
  mesh.visible=false
  body.add(mesh)
  return mesh
 })
 let lastTime=0,lastSpeed=0
 return (r,t)=>{
  const dt=t-lastTime
  if(dt>0&&body!==car){
   const acceleration=T.MathUtils.clamp((r.v-lastSpeed)/dt,-25,25)
   const weight=1-Math.exp(-9*dt)
   body.rotation.x+=(-acceleration*.0011-body.rotation.x)*weight
   body.rotation.z+=(-(.025*r.roll+.033*r.drift)*Math.min(1,r.v/18)-body.rotation.z)*weight
   body.position.y+=(.004*Math.sin(r.s*1.37)*Math.min(1,r.v/18)-body.position.y)*weight
   if(lights)lights.material.emissiveIntensity=acceleration< -4?4:.83
  }
  lastTime=t
  lastSpeed=r.v
  for(const jet of jets){
   jet.visible=r.boosting
   jet.scale.y=1+.22*Math.sin(t*57)
   jet.position.z=-length-jet.scale.y*.5
  }
 }
}
