// Short-lived walking history in scene metres. Never sent or persisted.
export function traceMap(canvas){
 const g=canvas.getContext('2d')
 const xy=(p,x,z,r)=>[120+(p.x-x)*r,120+(p.z-z)*r]
 let last=-1
 return (p,track,goal,t)=>{
  if(canvas.hidden||t-last<180)return
  last=t
  const car=p.approach||(p.parked?{x:p.px,z:p.pz}:p)
  const dx=car.x-p.x,dz=car.z-p.z
  const span=Math.max(28,Math.abs(dx),Math.abs(dz))
  const scale=180/span,x=p.x+dx*.5,z=p.z+dz*.5
  g.fillStyle='#102f3b';g.fillRect(0,0,240,240)
  g.beginPath()
  // Keep the grid and scale readable on both short and long walks.
  const order=10**Math.floor(Math.log10(span/3))
  const spacing=[1,2,5,10].map(n=>n*order).find(n=>n>=span/5)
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
  for(let i=Math.max(0,track.length-3000);i<track.length;i++)g.lineTo(...xy(track[i],x,z,scale))
  const [u,v]=xy(p,x,z,scale)
  g.lineTo(u,v);g.lineWidth=5;g.lineJoin='round';g.strokeStyle='#6ee6c1';g.stroke()
  if(goal){g.beginPath();g.moveTo(u,v);g.lineTo(...xy(goal,x,z,scale));g.strokeStyle='#ffbb55';g.stroke()}
  if(car!==p){
  const [cx,cz]=xy(car,x,z,scale)
  g.fillStyle='#f4ce69';g.beginPath();g.arc(cx,cz,17,0,Math.PI*2);g.fill()
  g.fillStyle='#112a36';g.font='bold 22px system-ui';g.textAlign='center';g.fillText(p.approach?'🚗':'P',cx,cz+8)
  }
  g.save();g.translate(u,v);g.rotate(p.bodyYaw??p.yaw)
  g.beginPath();g.moveTo(0,-17);g.lineTo(-12,12);g.lineTo(0,7);g.lineTo(12,12);g.closePath()
  g.fillStyle='#297bf0';g.fill();g.lineWidth=3;g.strokeStyle='white';g.stroke();g.restore()
  g.fillStyle='white';g.font='bold 18px system-ui';g.fillText('N',16,22)
  g.save();g.translate(18,222)
  g.fillStyle='#102f3be6';g.fillRect(-5,-19,pixels+78,26)
  g.strokeStyle='#f1f7ff';g.lineWidth=3
  g.beginPath();g.moveTo(0,-7);g.lineTo(0,0);g.lineTo(pixels,0);g.lineTo(pixels,-7);g.stroke()
  g.fillStyle='#fff';g.textAlign='left';g.font='bold 16px system-ui'
  g.fillText(spacing>=1000?spacing/1000+'km':spacing+'m',pixels+6,1)
  g.restore()
 }
}
