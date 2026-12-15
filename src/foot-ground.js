// The path export has no per-tread heights. Join both ends to the existing
// pavement with small flights and a raised landing, on the local terrain plane.
export function flightFor([a,b,kind,,width]){
 if(kind!=='steps')return null
 const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
 if(length<.6)return null
 const count=Math.max(3,Math.round(length/.42)),depth=length/count
 const radius=(width||2)/2
 const height=i=>.105*Math.max(0,Math.min(i,count-1-i,5))
 return {x:a[0],z:a[1],nx:dx/length,nz:dz/length,length,count,depth,radius,height}
}
export function stairSampler(paths){
 const flights=paths.filter(p=>p[2]==='steps').map(flightFor).filter(Boolean)
 const sample=(x,z)=>{
  let lift=0,on=false
  for(const f of flights){
   const u=x-f.x,v=z-f.z,t=u*f.nx+v*f.nz
   if(t<0||t>=f.length||Math.abs(u*f.nz-v*f.nx)>f.radius)continue
   on=true
   lift=Math.max(lift,f.height(Math.floor(t/f.depth)))
  }
  return {lift,on}
 }
 // Steps can lie beyond the road-based switch to the low-detail region.
 sample.near=(x,z,margin=30)=>flights.some(f=>{
  const u=x-f.x,v=z-f.z,t=Math.min(f.length,Math.max(0,u*f.nx+v*f.nz))
  return (u-t*f.nx)**2+(v-t*f.nz)**2<(margin+f.radius)**2
 })
 return sample
}
// Resolve both horizontal axes independently so orbiting the camera cannot tilt the hill.
export function slopeAt(alt,x,z){
 const component=(a,b)=>.21*Math.tanh((alt(x+a,z+b)-alt(x-a,z-b))/25.2)
 return {gx:component(60,0),gz:component(0,60)}
}
export function groundMotion(p,dt,dx,dz,surface){
 const {gx=0,gz=0,lift=0,on=false}=surface||{}
 const distance=Math.hypot(dx,dz)
 const smooth=1-Math.exp(-15*dt)
 p.onSteps=on
 p.ground=(p.ground||0)+(lift-(p.ground||0))*(1-Math.exp(-28*dt))
 p.cameraLift=(p.cameraLift||0)+(lift-(p.cameraLift||0))*(1-Math.exp(-10*dt))
 const grade=distance>.00001?(gx*dx+gz*dz)/distance:0
 p.slope=(p.slope||0)+(grade-(p.slope||0))*smooth
 p.pace=(p.pace||0)+(Math.min(6,distance/Math.max(.001,dt))-(p.pace||0))*smooth
 p.terrain={gx,gz}
}
