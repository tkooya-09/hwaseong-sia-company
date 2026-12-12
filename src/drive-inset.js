// Heading-up mobile map. The larger pannable map keeps its own position and zoom.
export function driveInset(follow){
 const button=document.createElement('button');
 button.id='drive-inset';button.type='button';
 button.setAttribute('aria-label','현재 위치와 주행 경로 지도 크게 보기');
 const canvas=document.createElement('canvas');

 const ctx=canvas.getContext('2d');
 button.append(canvas);document.body.append(button);
 button.onclick=()=>{follow();document.getElementById('pocketMap').click();};
 return (items,line,x,z,heading,speed)=>{
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  if(canvas.width!==2*w||canvas.height!==2*h){canvas.width=2*w;canvas.height=2*h;}
  // Reserve most of the map for the next stretch of road.
  const ax=w/2,ay=h*.73;
  const scale=112/Math.min(580,300+speed*2.1);
  ctx.setTransform(2,0,0,2,0,0);
  ctx.fillStyle='#e1e8e5';ctx.fillRect(0,0,w,h);
  ctx.save();ctx.translate(ax,ay);ctx.scale(scale,scale);ctx.rotate(-heading);ctx.translate(-x,-z);
  ctx.lineCap=ctx.lineJoin='round';
  function trace(pts){
   ctx.moveTo(...pts[0]);
   for(let i=1;i<pts.length;i++)ctx.lineTo(...pts[i]);
  }
  function stroke(width,color){ctx.strokeStyle=color;ctx.lineWidth=width/scale;ctx.stroke();}
  for(const it of items){
   if(it.type!==0&&it.type!==1&&it.type!==1.5)continue;
   ctx.beginPath();trace(it.points);
   if(it.type===1.5)stroke(Math.max(3,it.w*scale),'#89cde9');
   else{ctx.fillStyle=it.type?'#89cde9':'#b6d9b0';ctx.fill();}
  }
  ctx.beginPath();
  for(const it of items)if(it.type===3)trace(it.points);
  stroke(3.7,'#b4c1c4');stroke(2.3,'#fff');
  if(line){
   ctx.beginPath();trace(line);
   stroke(6.5,'#fff');stroke(4.2,'#008366');
   const goal=line[line.length-1];
   ctx.beginPath();ctx.arc(...goal,5/scale,0,2*Math.PI);ctx.fillStyle='#d74336';ctx.fill();stroke(1.8,'white');
  }
  ctx.restore();
  ctx.beginPath();ctx.moveTo(ax,ay-11);ctx.lineTo(ax+8,ay+8);ctx.lineTo(ax,ay+5);ctx.lineTo(ax-8,ay+8);ctx.closePath();
  ctx.lineJoin='round';ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.stroke();ctx.fillStyle='#155ad2';ctx.fill();
 };
}
