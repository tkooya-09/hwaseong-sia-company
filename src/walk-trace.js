// Short-lived walking history in scene metres. Never sent or persisted.
export function traceMap(canvas,network){
 const g=canvas.getContext('2d')
 const xy=(p,x,z,r)=>[120+(p.x-x)*r,120+(p.z-z)*r]
 let last=-Infinity,roads=[],cached,anchorX,anchorZ
 // Cache nearby road segments in the same metre coordinates as the walker.
 function streets(net,x,z){
  if(!net?.points||!net.edges)return []
  if(net===cached&&Math.hypot(x-anchorX,z-anchorZ)<180)return roads
  cached=net;anchorX=x;anchorZ=z;roads=[]
  for(const edge of net.edges){
   const a=net.points[edge.a],b=net.points[edge.b]
   if(!a||!b)continue
   const ax=(a[0]-127.097)*88600,bx=(b[0]-127.097)*88600
   if(Math.min(ax,bx)>x+630||Math.max(ax,bx)<x-630)continue
   const az=(37.2-a[1])*111195,bz=(37.2-b[1])*111195
   if(Math.min(az,bz)>z+630||Math.max(az,bz)<z-630)continue
   roads.push([ax,az,bx,bz])
  }
  return roads
 }
 return (p,track,goal,t)=>{
  if(canvas.hidden||t-last<180)return
  last=t
  const car=p.approach||(p.parked?{x:p.px,z:p.pz}:p)
  const dx=car.x-p.x,dz=car.z-p.z
  const span=Math.min(240,Math.max(24,Math.hypot(dx,dz)))
  const scale=72/span,x=p.x,z=p.z
  g.setTransform(canvas.width/240,0,0,canvas.height/240,0,0)
  g.textAlign='left'
  g.fillStyle='#102f3b';g.fillRect(0,0,240,240)
  g.beginPath()
  // Keep the grid and scale readable on both short and long walks.
  const order=10**Math.floor(Math.log10(span/2))
  const spacing=[1,2,5,10].map(n=>n*order).find(n=>n>=span/2)
  const pixels=spacing*scale
  for(const [axis,a] of [x,z].entries()){
   const origin=120-a*scale
   for(let b=((origin%pixels)+pixels)%pixels;b<240;b+=pixels){
    if(axis===0){g.moveTo(b,0);g.lineTo(b,240)}
    else{g.moveTo(0,b);g.lineTo(240,b)}
   }
  }
  g.strokeStyle='#25515b';g.lineWidth=1;g.stroke()
  g.beginPath()
  for(const [a,b,c,d] of streets(network?.(),x,z)){
   g.moveTo(120+(a-x)*scale,120+(b-z)*scale)
   g.lineTo(120+(c-x)*scale,120+(d-z)*scale)
  }
  g.lineCap='round';g.lineWidth=12;g.strokeStyle='#0a2232';g.stroke()
  g.lineWidth=8;g.strokeStyle='#7397aa';g.stroke()
  g.beginPath()
  for(let i=Math.max(0,track.length-3000);i<track.length;i++)g.lineTo(...xy(track[i],x,z,scale))
  const [u,v]=xy(p,x,z,scale)
  g.lineTo(u,v);g.lineWidth=5;g.lineJoin='round';g.strokeStyle='#6ee6c1';g.stroke()
  if(goal){g.beginPath();g.moveTo(u,v);g.lineTo(...xy(goal,x,z,scale));g.strokeStyle='#ffbb55';g.stroke()}
  if(car!==p){
   const distance=Math.hypot(dx,dz)
   // Offset close labels and mark off-map cars with an outward pointer.
   const angle=distance?Math.atan2(dz,dx):0
   const radius=Math.min(72,Math.max(53,distance*scale))
   g.save();g.translate(u,v);g.rotate(angle)
   g.fillStyle='#ffd35c';g.strokeStyle='#102f3b';g.lineWidth=3
   if(distance>span){
    g.beginPath();g.moveTo(radius+12,-12);g.lineTo(radius+24,0);g.lineTo(radius+12,12);g.stroke();g.fill()
   }
   g.translate(radius,0);g.rotate(-angle)
   g.beginPath();g.arc(0,0,19,0,Math.PI*2);g.stroke();g.fill()
   g.fillStyle='#112a36';g.font='bold 25px system-ui';g.textAlign='center';g.fillText(p.approach?'🚗':'P',0,9)
   g.restore()
  }
  g.save();g.translate(u,v)
  // The translucent fan shows camera direction even while the walker turns.
  g.rotate(p.yaw)
  const cone=g.createRadialGradient(0,0,18,0,0,92)
  cone.addColorStop(0,'#69e6ffbb');cone.addColorStop(1,'#69e6ff00')
  g.fillStyle=cone;g.beginPath();g.moveTo(0,0);g.arc(0,0,92,-2.2,-.94);g.fill()
  g.rotate((p.bodyYaw??p.yaw)-p.yaw)
  g.beginPath();g.arc(0,0,32,0,7);g.strokeStyle='#90edff';g.lineWidth=3;g.stroke()
  g.fillStyle='#368aff72';g.beginPath();g.arc(0,0,32,0,7);g.fill()
  g.beginPath();g.moveTo(0,-26);g.lineTo(-18,17);g.lineTo(0,10);g.lineTo(18,17);g.closePath()
  g.fillStyle='#0075e8';g.lineWidth=7;g.strokeStyle='white';g.stroke();g.fill();g.restore()
  g.fillStyle='white';g.font='bold 21px system-ui';g.fillText('N',17,31)
  g.save();g.translate(20,228)
  g.fillStyle='#102f3be6';g.fillRect(-5,-19,pixels+78,26)
  g.strokeStyle='#f1f7ff';g.lineWidth=3
  g.beginPath();g.moveTo(0,-7);g.lineTo(0,0);g.lineTo(pixels,0);g.lineTo(pixels,-7);g.stroke()
  g.fillStyle='#fff';g.textAlign='left';g.font='bold 19px system-ui'
  g.fillText(spacing>=1000?spacing/1000+'km':spacing+'m',pixels+6,1)
  g.restore()
 }
}
