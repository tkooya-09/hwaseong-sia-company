// North up in street mode. On the scenic stage sample the actual walkable floor.
let previous,base,stamp;
export function footMap(who,x,z,yaw,route){
 const canvas=document.getElementById('footMap'),ctx=canvas.getContext('2d');
 const key=[Math.round(x*5),Math.round(z*5),Math.round(yaw*70)].join();
 if(previous===who&&stamp===key)return;
 if(previous!==who){
  previous=who;
  if(!route){
   base=document.createElement('canvas');base.width=who.center?512:320;base.height=384;
   const g=base.getContext('2d');
   g.fillStyle='#fff9ed';
   for(let a=0;a<base.width;a++)for(let b=0;b<base.height;b++)
    if(who.floor((a-base.width/2)/4,(b-base.height/2)/4)!=null)g.fillRect(a,b,1,1);
   if(who.route){
    g.beginPath();
    for(const [u,v] of who.route)g.lineTo(base.width/2+u*4,base.height/2+v*4);
    g.closePath();g.lineJoin='round';g.strokeStyle='#128675';g.lineWidth=2.2;g.stroke();
   }
   g.fillStyle='#147867';g.beginPath();g.arc(base.width/2+x*4,base.height/2+z*4,6,0,7);g.fill();
  }
 }
 stamp=key;
 ctx.setTransform(1,0,0,1,0,0);
 ctx.fillStyle=route?'#e2ede7':'#bbd6bf';ctx.fillRect(0,0,240,264);
 ctx.translate(120,132);
 if(route){
  ctx.save();ctx.scale(1.45,1.45);ctx.translate(-x,-z);
  ctx.fillStyle='#c2cfce';
  for(const row of route.blocks){
   const [a,b]=row;
   if(Math.abs(a-x)>120||Math.abs(b-z)>130)continue;
   ctx.beginPath();for(let i=6;i<row.length;i+=2)ctx.lineTo(a+row[i],b+row[i+1]);ctx.fill();
  }
  ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle='white';ctx.lineWidth=7;ctx.beginPath();
  for(const [[a,b],[u,v]] of route.streets){ctx.moveTo(a,b);ctx.lineTo(u,v);}ctx.stroke();
  ctx.beginPath();for(const p of route.points)ctx.lineTo(...p);
  ctx.strokeStyle='#fff';ctx.lineWidth=9;ctx.stroke();ctx.strokeStyle='#00896f';ctx.lineWidth=5;ctx.stroke();
  for(const p of [route.points[0],route.points.at(-1)]){
   ctx.beginPath();ctx.arc(...p,5,0,7);ctx.fillStyle='#d35433';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke();
  }
  ctx.restore();ctx.fillStyle='#214457';ctx.font='bold 24px sans-serif';ctx.fillText('N',-104,-98);
 }else ctx.drawImage(base,-base.width-8*x,-base.height-8*z,base.width*2,base.height*2);
 ctx.rotate(yaw);ctx.beginPath();ctx.moveTo(0,-25);ctx.lineTo(17,16);ctx.lineTo(0,10);ctx.lineTo(-17,16);ctx.closePath();
 ctx.fillStyle='#165adb';ctx.strokeStyle='white';ctx.lineWidth=6;ctx.lineJoin='round';ctx.stroke();ctx.fill();
}
