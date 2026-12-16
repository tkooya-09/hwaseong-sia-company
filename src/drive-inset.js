import {facilities} from './facilities.js?v=school196';
import {visits} from './town-guide.js?v=school196';
import {civic,civicLabel} from './civic-places.js?v=school196';
import {towns} from './drive-places.js';
import {sights} from './sights.js?v=walk3';
// Heading-up mobile map. The larger pannable map keeps its own position and zoom.
export function driveInset(follow,local,office){
 const button=document.createElement('button');
 button.id='drive-inset';button.type='button';
 button.setAttribute('aria-label','현재 위치와 주행 경로 지도 크게 보기');
 const canvas=document.createElement('canvas');

 const ctx=canvas.getContext('2d');
 const bar=document.createElement('span'),area=document.createElement('span'),road=document.createElement('small');
 bar.className='map-place';bar.append(area,road);
 const landmarks=[...civic.map(s=>[civicLabel(s),...local(s.point)]),['동탄역',0,0],...[...sights,...visits,...facilities].map(s=>[s.name,...local(s.point)])];
 button.append(canvas,bar);document.body.append(button);
 button.onclick=()=>{follow();document.getElementById('pocketMap').click();};
 return (items,line,x,z,heading,speed,street)=>{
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
   if(!pts?.length)return;
   ctx.moveTo(...pts[0]);
   for(let i=1;i<pts.length;i++)ctx.lineTo(...pts[i]);
  }
  function stroke(width,color){ctx.strokeStyle=color;ctx.lineWidth=width/scale;ctx.stroke();}
  for(const it of items){
   if(it.type!==0&&it.type!==1&&it.type!==1.5)continue;
   ctx.beginPath();trace(it.points);
   if(it.type===1.5)stroke(Math.max(3,it.w*scale),'#89cde9');
   else{for(const hole of it.holes||[])trace(hole);ctx.fillStyle=it.fill||(it.type?'#6bc1d8':'#b6d9b0');ctx.fill('evenodd');}
  }
  ctx.beginPath();
  for(const it of items)if(it.type===3)trace(it.points);
  stroke(3.7,'#b4c1c4');stroke(2.3,'#fff');
  if(line?.length){
   ctx.beginPath();trace(line);
   stroke(6.5,'#fff');stroke(4.2,'#008366');
   const goal=line[line.length-1];
   ctx.beginPath();ctx.arc(...goal,5/scale,0,2*Math.PI);ctx.fillStyle='#d74336';ctx.fill();stroke(1.8,'white');
  }
  ctx.restore();
  const cos=Math.cos(heading),sin=Math.sin(heading);
  const project=([a,b])=>[ax+scale*(cos*(a-x)+sin*(b-z)),ay+scale*(-sin*(a-x)+cos*(b-z))];
  const candidates=[];
  let nearest='',best=Infinity;
  for(const [name,a,b] of [...towns,...landmarks]){
   const d=Math.hypot(a-x,b-z);
   if(d<best){best=d;nearest=name;}
   if(d<900)candidates.push([0,name,[a,b]]);
  }
  const station=landmarks.filter(([,a,b])=>Math.hypot(a-x,b-z)<480).sort(([,a,b],[,c,d])=>Math.hypot(a-x,b-z)-Math.hypot(c-x,d-z))[0];
  const departing=office&&Math.hypot(x-office.point[0],z-office.point[1])<220;
  const title=(departing?office.name:station?.[0]||nearest||'화성시')+' 인근';
  if(area.textContent!==title)area.textContent=title;
  const streetName=street||'';
  if(road.textContent!==streetName)road.textContent=streetName;
  area.style.fontSize=Math.min(12,(w-6)/title.length)+'px';
  road.style.fontSize=Math.min(11,(w-6)/Math.max(1,streetName.length))+'px';

  for(const it of items){
   const name=it.estate||it.name;
   if(!name||name.length>10||name.includes(' · '))continue;
   const point=it.points[Math.floor(it.points.length/2)];
   if(it.type===3&&name!==streetName)candidates.push([3,name,point]);
   else if(it.type===1.5||it.type===3.5||/역$|학교$|공원$|구청$|센터$|도서관$|병원$|백화점$|시청$|박물관$/.test(name))candidates.push([1,name,point]);
   else if(it.estate)candidates.push([2,name,point]);
  }
  // Keep lettering off the car, route and destination, including on bends.
  const path=[];
  if(line)for(const point of line){
   const q=project(point);path.push(q);
   if(Math.hypot(q[0]-ax,q[1]-ay)>Math.max(w,h)*1.8)break;
  }
  const boxes=[[ax,ay,13]],shown=new Set();
  ctx.font='bold 11px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
  for(const [priority,name,point] of candidates.sort((a,b)=>a[0]-b[0])){
   if(shown.has(name)||shown.size>=Math.min(4,Math.floor(h/38)))continue;
   const [u,v]=project(point);
   if(u<0||u>w||v<11||v>h-11)continue;
   const half=ctx.measureText(name).width/2;
   if(half>w/2-6)continue;
   const left=Math.min(w-half-5,Math.max(half+5,u));
   for(const a of [left,left-14,left+14]){
    if(a-half<4||a+half>w-4||Math.abs(a-u)>half+8)continue;
    if(boxes.some(([bx,by,r])=>Math.abs(a-bx)<half+r+5&&Math.abs(v-by)<22))continue;
    if(path.some(([px,py],i)=>{
     if(!i)return false;
     const [qx,qy]=path[i-1],dy=py-qy;
     if(v<Math.min(py,qy)-10||v>Math.max(py,qy)+10)return false;
     if(Math.abs(dy)<1)return Math.min(px,qx)<a+half+5&&Math.max(px,qx)>a-half-5;
     const at=y=>qx+(px-qx)*Math.max(0,Math.min(1,(y-qy)/dy));
     const l=at(v-10),r=at(v+10);
     return Math.min(l,r)<a+half+5&&Math.max(l,r)>a-half-5;
    }))continue;
    ctx.strokeStyle='white';ctx.lineWidth=3;ctx.lineJoin='round';ctx.strokeText(name,a,v);
    ctx.fillStyle=priority<2?'#075747':'#394b5c';ctx.fillText(name,a,v);
    boxes.push([a,v,half]);shown.add(name);break;
   }
  }
  ctx.beginPath();ctx.arc(ax,ay,15,0,2*Math.PI);ctx.fillStyle='#092f57ed';ctx.fill()
  ctx.lineWidth=2;ctx.strokeStyle='white';ctx.stroke()
  ctx.beginPath();ctx.moveTo(ax,ay-11);ctx.lineTo(ax+8,ay+8);ctx.lineTo(ax,ay+5);ctx.lineTo(ax-8,ay+8);ctx.closePath();
  ctx.lineJoin='round';ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.stroke();ctx.fillStyle='#007ade';ctx.fill();
 };
}
