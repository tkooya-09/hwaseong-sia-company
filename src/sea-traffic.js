// Illustrative, closed paths in open water. Distances in local metres, time in seconds.
export const tracks=[
 [-43035,3550,255,940,8,0],[-43810,3400,367,1460,12,2.3],
 [-42200,1880,1010,153,10,1.2],[-40830,2040,286,145,6,4.2],
 [-41650,5390,1570,270,13,2.9],[-42950,5030,405,151,7,5.8]
]
export function course(track,t){
 const [x,z,a,b,speed,phase]=track
 const u=t*speed/Math.max(a,b)+phase,co=Math.cos(u),si=Math.sin(u)
 return [x+a*co,z+b*si,Math.atan2(-a*si,b*co)]
}
export function seaTraffic(T,group){
 const hull=new T.CylinderGeometry(1,.72,1,14),pos=hull.attributes.position
 for(let i=0;i<pos.count;i++){
  const z=pos.getZ(i)
  pos.setXYZ(i,pos.getX(i)*(1-.38*Math.max(z,0)),pos.getY(i)+.31*Math.max(z,0)**3,z)
 }
 hull.computeVertexNormals()
 const box=new T.BoxGeometry(),materials=new Map()
 function part(root,geometry,c,x,y,z,w,h,d){
  if(!materials.has(c))materials.set(c,new T.MeshLambertMaterial({color:c}))
  const o=new T.Mesh(geometry,materials.get(c))
  o.position.set(x,y,z);o.scale.set(w,h,d);root.add(o)
 }
 const fleet=tracks.map((path,i)=>{
  const boat=new T.Group(),paint=[0x136683,0xce502d,0x207f79][i%3]
  const B=(...args)=>part(boat,box,...args)
  part(boat,hull,paint,0,.7,0,3.1,2.3,10)
  part(boat,hull,0xfff8de,0,1.88,0,3.16,.35,9.94)
  B(0xfff9eb,0,3.1,.1,4.2,2.4,6.4)
  B(0x183e51,0,3.7,.1,4.3,1,6.5)
  B(paint,0,4.46,.1,4.66,.25,7)
  B(0x334650,0,6,-1,.2,3.3,.2)
  B(0xff9c39,.66,7.2,-1,1.35,.68,.1)
  for(const side of [-1,1])for(const z of [-2,0,2])B(0xeef7fc,side*2.17,3.7,z,.1,1,.13)
  group.add(boat)
  const g=new T.BufferGeometry(),v=new T.BufferAttribute(new Float32Array(36*3),3)
  const idx=[]
  for(let j=0;j<8;j++)for(const k of [0,2]){
   const n=j*4+k;idx.push(n,n+1,n+4,n+1,n+4,n+5)
  }
  g.setIndex(idx);g.setAttribute('position',v)
  const wake=new T.Mesh(g,new T.MeshBasicMaterial({color:0xe8ffff,transparent:true,opacity:.74,side:T.DoubleSide,depthWrite:false}))
  wake.frustumCulled=false;wake.renderOrder=4;group.add(wake)
  return {path,boat,wake,v}
 })
 return (t,height)=>{
  for(const [i,{path,boat,wake,v}] of fleet.entries()){
   const scale=Math.min(4.8,1+height/1700)*(i%2?1.15:.9)
   const [x,z,yaw]=course(path,t)
   boat.position.set(x,.1+.13*Math.sin(t*1.8+i),z)
   boat.rotation.set(.025*Math.cos(t*1.6+i),yaw,.043*Math.sin(t*1.5+i),'YXZ')
   boat.scale.setScalar(scale)
   for(let j=0;j<=8;j++){
    const [a,b,r]=course(path,t-j*scale*.86)
    for(let k=0;k<4;k++){
     const side=k<2?-1:1
     const width=(2+j*1.95+(k%2)*(2.1-j*.24)+.45*Math.sin(2*t-j+i))*scale*side
     v.setXYZ(j*4+k,a+width*Math.cos(r)-6*scale*Math.sin(r),.27,b-width*Math.sin(r)-6*scale*Math.cos(r))
    }
   }
   v.needsUpdate=true
   wake.material.opacity=.64+.13*Math.sin(t*2.4+i)
  }
 }
}
