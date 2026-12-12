import {cityData,cityLayer} from './walk-city.js';
import * as T from './game/three.module.js';
// Draw the local road network once, in the same north-up projection as the walking line.
export function project(link){
 const pts=link.line.map(([x,y])=>[x*.886,-y*1.11195]);
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
 const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
 const cx=(left+right)/2,cy=(top+bottom)/2,scale=810/Math.max(right-left,bottom-top,50);
 const xy=(x,y)=>[512+(x-cx)*scale,512+(y-cy)*scale];
 const line=pts.map(p=>xy(...p)),dist=[0];
 for(let i=1;i<line.length;i++)dist.push(dist[i-1]+Math.hypot(line[i][0]-line[i-1][0],line[i][1]-line[i-1][1]));
 function sample(t){
  const d=dist.at(-1)*Math.max(0,Math.min(t,1));
  let j=1;
  while(j<dist.length-1&&dist[j]<d)j++;
  const [x,y]=line[j-1],dx=line[j][0]-x,dy=line[j][1]-y;
  const f=(d-dist[j-1])/(dist[j]-dist[j-1]||1);
  return [x+dx*f,y+dy*f,Math.atan2(dx,dy)];
 }
 return {line,sample,geo:([lon,lat])=>xy((lon-127)*88600,(37-lat)*111195)};
}
export function mappedWalk(scene,link,roads,title,host){
 const {line,sample,geo}=project(link);
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1024;
 const c=canvas.getContext('2d');c.fillStyle='#cddfd4';c.fillRect(0,0,1024,1024);
 c.lineJoin=c.lineCap='round';
 function stroke(color,width){c.strokeStyle=color;c.lineWidth=width;c.stroke();}
 if(roads?.points){
  const coords=roads.points.map(geo);
  c.beginPath();
  for(const {a,b} of roads.edges){
   const [x,y]=coords[a],[u,v]=coords[b];
   if(Math.min(x,u)>1030||Math.max(x,u)<-6||Math.min(y,v)>1030||Math.max(y,v)<-6)continue;
   c.moveTo(x,y);c.lineTo(u,v);
  }
  stroke('#adbfbb',7);stroke('#f6f6ee',5);
 }
 c.beginPath();for(const [x,y] of line)c.lineTo(x,y);
 stroke('#ffffff',24);stroke('#00756b',15);stroke('#60e2b7',5);
 for(const j of link.cross){
  const [x,y]=line[j];c.fillStyle='#374f61';c.fillRect(x-11,y-9,22,18);
  c.fillStyle='#ffffff';for(let k=-7;k<=7;k+=4)c.fillRect(x+k,y-7,2,14);
 }
 for(const [idx,color,name] of [[0,'#185ca6','P'],[-1,'#a73d21',title]]){
  const [x,y]=line.at(idx);
  c.fillStyle=color;c.beginPath();c.arc(x,y,17,0,7);c.fill();
  c.font='bold 32px system-ui';c.textAlign='center';c.lineWidth=7;c.strokeStyle='white';
  const tx=Math.max(145,Math.min(x,879));
  c.strokeText(name,tx,y-29,280);c.fillText(name,tx,y-29,280);
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 const layer=new T.Group();scene.add(layer);
 const ground=new T.Mesh(new T.PlaneGeometry(42,42),new T.MeshBasicMaterial({map}));
 ground.rotation.x=-Math.PI/2;ground.position.y=70;layer.add(ground);
 const surround=new T.Mesh(new T.PlaneGeometry(180,180),new T.MeshBasicMaterial({color:0xcddfd4}));
 surround.rotation.x=-Math.PI/2;surround.position.y=69.99;layer.add(surround);
 layer.visible=false;
 const dot=new T.Mesh(new T.RingGeometry(.51,.64,32),new T.MeshBasicMaterial({color:0xe75829}));
 dot.rotation.x=-Math.PI/2;layer.add(dot);
 const inset=document.createElement('div'),marker=document.createElement('i');
 inset.className='walk-inset';inset.hidden=true;inset.append(canvas,marker);host.append(inset);
 let city,street=true;
 const toggle=document.createElement('button');toggle.textContent='지도';toggle.hidden=true;toggle.className='street-toggle';host.append(toggle);
 toggle.onclick=()=>{street=!street;toggle.textContent=street?'지도':'3D 거리';};
 cityData().then(([rows])=>{
  if(!host.isConnected)return;
  city=cityLayer(layer,link.line.map(([x,y])=>[x*.886,22239-y*1.11195]),rows,roads);
 }).catch(()=>{toggle.hidden=true;});
 return {layer,inset,toggle,draw(t,back,actor,camera,status){
  layer.visible=true;
  const [x,z,yaw]=sample(t);
  inset.hidden=false;marker.style.left=x/10.24+'%';marker.style.top=z/10.24+'%';
  actor.position.set((x-512)*42/1024,70.05,(z-512)*42/1024);actor.rotation.y=yaw+(back?Math.PI:0);
  dot.position.copy(actor.position);dot.position.y=70.02;
  const p=actor.position;
  camera.position.set(p.x,82,p.z+6);
  camera.lookAt(p.x,70,p.z);
  toggle.hidden=!city;
  if(city){
   city.group.visible=street;
   if(street)city.draw(t,back,actor,camera);
  }
  const remain=Math.round(link.m*(back?t:1-t));
  status.textContent=(back?'주차장':'관광지')+' · '+(remain>=1000?(remain/1000).toFixed(1)+' km':remain+' m');
 }};
}
