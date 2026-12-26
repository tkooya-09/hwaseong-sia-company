import {satellite,credit} from './satellite.js?v=49'
import {bay} from './coast-map.js'
// Keep a single low-cost road surface under the streamed detail blocks.
export function baseRoads(T,scene,data){
 const vertices=[];
 for(const [,ids,width] of data.roads){
  const r=(width||4)*.47;
  for(let i=1;i<ids.length;i++){
   const [x,z]=data.points[ids[i-1]],[u,v]=data.points[ids[i]];
   const d=Math.hypot(u-x,v-z);if(!d)continue;
   const a=(u-x)/d,b=(v-z)/d,h=.045;
   const l=[x-b*r-a*.45,h,z+a*r-b*.45],m=[x+b*r-a*.45,h,z-a*r-b*.45];
   const n=[u-b*r+a*.45,h,v+a*r+b*.45],p=[u+b*r+a*.45,h,v-a*r+b*.45];
   vertices.push(...l,...n,...m,...m,...n,...p);
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({color:0x636770,side:T.DoubleSide}));
 geo.computeVertexNormals();mesh.receiveShadow=true;scene.add(mesh);
 return mesh;
}

export function cityAtlas(world,boundary,local,position,getRoads,visit,cancelDrag,canVisit,makeRelief,alt=()=>0){
 const ring=(boundary||[[126.50,37.31],[127.17,37.0]]).map(local);
 const xs=ring.map(p=>p[0]),ys=ring.map(p=>p[1]);
 const x0=Math.min(...xs),y0=Math.min(...ys),dx=Math.max(...xs)-x0,dy=Math.max(...ys)-y0;
 const mx=x0+dx/2,my=y0+dy/2;
 const panel=document.createElement('dialog');
 panel.id='city-atlas';panel.style.cssText='position:fixed;inset:0;margin:0;padding:0;border:0;border-radius:0;width:100vw;height:100dvh;max-width:none;max-height:none;overflow:hidden;background:#dceceb;color:#123c43';
 panel.innerHTML='<canvas aria-label="화성시 전체 도로 지도" style="width:100%;height:100%;touch-action:none;display:block"></canvas><div style="position:absolute;top:12px;left:14px;font:800 18px system-ui">화성시 ↑</div><div style="position:absolute;right:10px;top:8px"><button>2D</button> <button>전체</button> <button>닫기</button></div><div style="position:absolute;bottom:14px;width:100%;text-align:center;font:600 12px system-ui"><div style="margin-bottom:8px" role="status"></div><button>−</button> <button>＋</button> <button>중앙 지역 3D 보기</button><div style="margin-top:6px;font-size:10px">© OpenStreetMap contributors · SRTM 120m · 건물 높이 추정</div></div>';
 document.body.append(panel);
 const canvas=panel.querySelector('canvas'),ctx=canvas.getContext('2d'),info=panel.querySelector('[role=status]');
 const [mode,all,close,minus,plus,go]=panel.querySelectorAll('button');
 for(const b of panel.querySelectorAll('button'))b.style.cssText='display:inline-block;min-width:42px;height:42px;border:0;background:#104b51;color:white;border-radius:12px;padding:0 12px;font:700 14px system-ui';
 if(!makeRelief)mode.style.display='none';
 const sea=new Path2D()
 for(const r of bay.sea){r.forEach(([x,y],i)=>i?sea.lineTo(x,y):sea.moveTo(x,y));sea.closePath()}
 const outline=new Path2D();ring.forEach(([x,y],i)=>i?outline.lineTo(x,y):outline.moveTo(x,y));outline.closePath();
 let pin=null,pinTimer,pinKey,stopping,previousTilt
 const compass=canvas.nextElementSibling
 const roadLabel=document.createElement('div')
 roadLabel.style.cssText='position:absolute;left:50%;top:58px;transform:translateX(-50%);max-width:94%;background:#123c43e8;color:white;border-radius:10px;padding:6px 10px;font:600 13px system-ui;pointer-events:none;white-space:nowrap'
 panel.append(roadLabel);roadLabel.hidden=true
 function updatePin(){
  if(!pin)return
  const [lng,lat]=pin.geo([cx,cy])
  const inside=pin.contains([lng,lat])
  const current=cx+','+cy
  if(paths&&current!==pinKey){
   clearTimeout(pinTimer);pinKey=current;stopping=undefined
   if(inside&&pin.preview)pinTimer=setTimeout(()=>{
    if(!panel.open||!pin||pinKey!==current)return
    stopping=pin.preview(roads,[lng,lat])||null
    redraw()
   },140)
  }
  go.disabled=!paths||!inside||stopping===null
  go.style.opacity=go.disabled?'.6':'1'
  roadLabel.textContent=lat.toFixed(6)+', '+lng.toFixed(6)
  if(inside&&stopping!==undefined){
   const detail=document.createElement('div')
   detail.textContent=stopping?'정차 지점 → 현장 직선 약 '+stopping.gap+'m':'250m 안에 연결 도로 없음'
   detail.style.cssText='text-align:center;color:#ffea8c;margin-top:3px'
   roadLabel.append(detail)
  }
  if(!paths)return
  const addresses=pin.rows
  let closest=null,dist=121
  for(const row of addresses){
   const d=Math.hypot((row.coords[0]-lng)*88600,(row.coords[1]-lat)*111195)
   if(d<dist){dist=d;closest=row}
  }
  info.textContent=!inside?'화성시 안에 표시해 주세요':closest?'주변 '+closest.label+' · 약 '+Math.round(dist)+'m':'지도를 눌러 빨간 원을 현장에 맞추세요'
 }
 let relief,tilt=1,tilted=true,tap;
 const labels=[],tiles=[];
 let requested=false;
 const source=document.createElement('div');
 source.style.cssText='position:absolute;bottom:109px;left:50%;transform:translateX(-50%);width:max-content;max-width:94%;font:10px/1.3 system-ui;background:#ffffffe8;border-radius:6px;padding:4px 8px;text-align:center';
 source.innerHTML=credit;source.hidden=true;panel.append?.(source);
 let cx=mx,cy=my,k=1,w,h,s,roads,paths,raf;
 const places=[['제부도',126.62,37.168],['화성시청',126.8314048,37.199565],['동탄역',127.098,37.2],['향남',126.9246,37.135],['전곡항',126.653,37.187],['병점',127.035,37.209],['봉담',126.959,37.209],['우정',126.815,37.09]];
 function draw(){
  raf=0;if(!panel.open)return;
  w=canvas.clientWidth;h=canvas.clientHeight;
  const ratio=Math.min(devicePixelRatio,2);
  if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
  tilt=tilted&&relief ? .74 : 1;
  s=k*Math.min((w-40)/dx,Math.max(40,h-176)/(dy*tilt));
  const ox=w/2,oy=(h-48)/2;
  ctx.setTransform(ratio,0,0,ratio,0,0);ctx.fillStyle='#dceceb';ctx.fillRect(0,0,w,h);
  if(tilt<1)relief(ctx,w,h,cx,cy,s,tilt);
  if(paths)info.textContent=tilt<1?'중앙 고도 약 '+Math.round(alt(cx,cy))+'m · 지명 터치로 확대':'지명 터치로 확대 · 한 손가락으로 이동';
  updatePin()
  const lift=(x,y)=>tilt===1?0:Math.sqrt(1-tilt*tilt)*s*(alt(x,y)-alt(cx,cy));
  ctx.save();ctx.translate(ox,oy);ctx.scale(s,s*tilt);ctx.translate(-cx,-cy);
  if(boundary&&tilt===1){ctx.fillStyle='#ecf2df';ctx.fill(outline);ctx.fillStyle='#77b5c6';ctx.fill(sea,'evenodd')}
  source.hidden=!!pin||tilt!==1||!tiles.length;
  if(!pin&&tilt===1&&tiles.length){
   ctx.save();ctx.clip(outline);
   for(const {image,a,b,u,v} of tiles)ctx.drawImage(image,a,b,u-a,v-b);
   ctx.restore();ctx.globalAlpha=.45;
  }
  const roadNames=new Map()
  if(pin&&paths&&k>=16&&roads.streetIndex.cells){
   const {tile,key,points,cells}=roads.streetIndex,edges=new Set()
   const paneW=w/(2*s),paneH=h/(2*s)
   for(let i=Math.floor((cx-paneW)/tile);i<=Math.floor((cx+paneW)/tile);i++)
    for(let j=Math.floor((cy-paneH)/tile);j<=Math.floor((cy+paneH)/tile);j++)
     for(const edge of cells.get(key(i,j))||[])edges.add(edge)
   const lines=[new Path2D(),new Path2D()]
   for(const e of edges){
    const [a,b]=points[e.a],[u,v]=points[e.b],path=lines[e.width>=10?1:0]
    path.moveTo(a,b);path.lineTo(u,v)
    const x=(a+u)/2,y=(b+v)/2,d=Math.hypot(x-cx,y-cy)
    if(e.name&&d<(roadNames.get(e.name)?.d??Infinity))roadNames.set(e.name,{x,y,d})
   }
   ctx.lineCap='round'
   for(const border of [true,false])lines.forEach((line,i)=>{
    ctx.strokeStyle=border?(i?'#778e93':'#9cafab'):(i?'#ffedb7':'#fff')
    ctx.lineWidth=(border?1.7:0)/s+Math.max(1.9/s,i?10:5)
    ctx.stroke(line)
   })
  }else if(paths&&tilt===1)paths.forEach((path,i)=>{ctx.strokeStyle=i?'#566f7c':'#9eb1af';ctx.lineWidth=(i?1.05:.49)/s;ctx.stroke(path)});
  ctx.globalAlpha=1;
  if(boundary){ctx.lineWidth=1.7/s;ctx.strokeStyle='#087869';ctx.stroke(outline)}
  ctx.restore();
  ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.lineWidth=4;
  const busy=[];labels.length=0;
  const visible=pin&&k>=12?pin.landmarks.map(r=>[r.label,...(r.place?.point||r.coords)]):places
  for(const [name,lng,lat] of visible){
   const [a,b]=local([lng,lat]),x=ox+(a-cx)*s,y=oy+(b-cy)*s*tilt-lift(a,b);
   if(pin&&(x<12||x>w-12||y<115||y>h-112))continue
   if(busy.some(([u,v])=>Math.abs(x-u)<59&&Math.abs(y-v)<24))continue;
   busy.push([x,y]);labels.push([x,y-10,a,b]);ctx.strokeStyle='white';ctx.strokeText(name,x,y-9);ctx.fillStyle='#143d44';ctx.fillText(name,x,y-9);
   ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();
  }
  if(pin){
   ctx.font='600 11px system-ui'
   for(const [name,r] of [...roadNames].sort((a,b)=>a[1].d-b[1].d)){
    const x=ox+(r.x-cx)*s,y=oy+(r.y-cy)*s
    if(x<32||x>w-32||y<96||y>h-120||Math.hypot(x-ox,y-oy)<34||busy.some(([u,v])=>Math.abs(u-x)<98&&Math.abs(v-y)<26))continue
    busy.push([x,y]);ctx.strokeStyle='white';ctx.strokeText(name,x,y);ctx.fillStyle='#526461';ctx.fillText(name,x,y)
   }
   const metres=[10,20,50,100,200,500,1000,2000,5000,10000].find(n=>n*s>=34)||10000
   const bar=metres*s
   ctx.fillStyle='#123c43';ctx.fillRect(12,50,bar,3)
   const unit=metres>=1000?metres/1000+' km':metres+' m'
   ctx.strokeStyle='white';ctx.strokeText(unit,12+bar/2,66);ctx.fillText(unit,12+bar/2,66)
  }
  const [a,b]=position();if(Number.isFinite(a)){ctx.beginPath();ctx.arc(ox+(a-cx)*s,oy+(b-cy)*s*tilt-lift(a,b),5,0,7);ctx.strokeStyle='white';ctx.stroke();ctx.fillStyle='#1663dc';ctx.fill()}
  if(pin&&stopping){
   const [px,py]=local(stopping.at),x=ox+(px-cx)*s,y=oy+(py-cy)*s
   ctx.save()
   ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(x,y)
   ctx.strokeStyle='#ba3823';ctx.lineWidth=2.5;ctx.setLineDash([4,3]);ctx.stroke();ctx.setLineDash([])
   ctx.beginPath();ctx.arc(x,y,6,0,7);ctx.fillStyle='#007458';ctx.strokeStyle='white';ctx.lineWidth=3;ctx.stroke();ctx.fill()
   ctx.restore()
  }
  if(pin){ctx.beginPath();ctx.arc(ox,oy,9,0,7);ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.stroke()}
  ctx.strokeStyle='#c04824';ctx.lineWidth=2;ctx.beginPath();ctx.arc(ox,oy,7,0,7);ctx.stroke();
 }
 function redraw(){if(!raf)raf=requestAnimationFrame(draw)}
 function zoom(f,x=w/2,y=(h-48)/2,tx=0,ty=0){
  const next=Math.max(1,Math.min(pin?512:96,k*f));
  cx+=((x-w/2)*(1-k/next)-tx)/s;cy+=((y-(h-48)/2)*(1-k/next)-ty)/(s*tilt);k=next;
  cx=Math.max(x0,Math.min(x0+dx,cx));cy=Math.max(y0,Math.min(y0+dy,cy));
  if(k===1){cx=mx;cy=my}redraw();
 }
 mode.onclick=()=>{
  if(pin){[cx,cy]=local(pin.point);k=70;updatePin();redraw();return}
  tilted=!tilted;mode.textContent=tilted?'2D':'3D';redraw()};
 all.onclick=()=>zoom(0);minus.onclick=()=>zoom(.5);plus.onclick=()=>zoom(2);
 close.onclick=()=>panel.close();
 go.onclick=()=>{
  if(pin)updatePin()
  if(!roads||!paths||go.disabled)return
  if(pin){
   const coords=pin.geo([cx,cy])
   if(!pin.contains(coords))return
   const send=pin.select
   panel.close();send(coords)
  }else{visit([cx,cy],roads);panel.close()}
 };
 const fingers=new Map();
 panel.onclose=()=>{
  if(panel.open)return
  if(pin)tilted=previousTilt
  fingers.clear();clearTimeout(pinTimer);pin=null;pinKey=null;stopping=undefined
 };
 async function open(focus){
  pin=focus?.pin||null
  compass.textContent=pin?'현장 지정 ↑':'화성시 ↑'
  roadLabel.hidden=!pin
  mode.style.display=pin||makeRelief?'inline-block':'none'
  mode.textContent=tilted?'2D':'3D'
  go.textContent=pin?'여기로 출발':'중앙 지역 3D 보기'
  go.style.background=pin?'#ffda56':'#104b51'
  go.style.color=pin?'#153933':'white'
  go.style.opacity='1'
  info.style.cssText=pin?'background:#ffffffed;display:table;margin:0 auto 7px;padding:5px 10px;border-radius:8px;max-width:92vw':'margin-bottom:8px'
  if(pin){previousTilt=tilted;tilted=false;mode.textContent='원위치'}
  go.hidden=!canVisit();go.style.display=go.hidden?'none':'inline-block';cancelDrag();fingers.clear();cx=mx;cy=my;k=1;if(focus==='sea'){cx=-42220;cy=3550;k=11}if(pin){[cx,cy]=local(pin.point);k=70}panel.showModal();draw();
  if(!pin&&!requested&&typeof Image!=='undefined'){
   requested=true;
   satellite(tile=>{tiles.push(tile);tiles.sort((a,b)=>a.z-b.z);redraw()})
  }
  if(paths){
   if(!pin&&makeRelief&&!relief){relief=makeRelief(ring,roads,redraw,()=>panel.open&&tilted);redraw()}
   go.disabled=false;updatePin();return
  }
  go.disabled=true;info.textContent='화성시 도로를 불러오는 중…';
  try{
   roads=await getRoads();
   const lines=[new Path2D(),new Path2D()],points=roads.streetIndex.points;
   for(const e of roads.edges){
    const [a,b]=points[e.a],[u,v]=points[e.b],p=lines[e.width>=10?1:0];
    p.moveTo(a,b);p.lineTo(u,v);
   }
   if(makeRelief&&!pin)relief=makeRelief(ring,roads,redraw,()=>panel.open&&tilted);
   paths=lines;go.disabled=false;info.textContent='지명 터치로 확대 · 한 손가락으로 이동';redraw();
  }catch{info.textContent='도로를 불러오지 못했습니다. 닫고 다시 열어 주세요.'}
 }
 const gap=()=>{const [a,b]=fingers.values();return Math.hypot(a[0]-b[0],a[1]-b[1])};
 let start;
 for(const el of makeRelief?[canvas]:[world,canvas]){
  el.addEventListener('pointerdown',e=>{
   if(e.button!==0)return;
   tap=el===canvas&&!fingers.size?[e.clientX,e.clientY]:null;
   fingers.set(e.pointerId,[e.clientX,e.clientY]);el.setPointerCapture(e.pointerId);
   if(fingers.size===2){start=gap();cancelDrag()}
  },true);
  el.addEventListener('pointermove',e=>{
   const old=fingers.get(e.pointerId);if(!old)return;
   if(tap&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])>7)tap=null;
   const before=fingers.size===2?gap():0;
   fingers.set(e.pointerId,[e.clientX,e.clientY]);
   if(el===world){if(before&&gap()<start*.86&&!panel.open)open();return}
   if(before){
    const [a,b]=fingers.values();zoom(gap()/before,(a[0]+b[0])/2,(a[1]+b[1])/2,(e.clientX-old[0])/2,(e.clientY-old[1])/2);
   }else if(k>1){
    cx=Math.max(x0,Math.min(x0+dx,cx+(old[0]-e.clientX)/s));
    cy=Math.max(y0,Math.min(y0+dy,cy+(old[1]-e.clientY)/(s*tilt)));redraw();
   }
  },true);
  if(el===canvas)el.addEventListener('pointerup',e=>{
   if(!tap||fingers.size!==1)return;
   const tapStart=tap;tap=null;
   const hit=labels.find(([x,y])=>Math.abs(x-e.clientX)<28&&Math.abs(y-e.clientY)<16);
   if(pin){
    if(Math.hypot(e.clientX-tapStart[0],e.clientY-tapStart[1])>7)return
    if(hit&&k<12){cx=hit[2];cy=hit[3]}
    else{cx+=(e.clientX-w/2)/s;cy+=(e.clientY-(h-48)/2)/s}
    k=Math.min(512,Math.max(k,k<12?24:64))
    updatePin();redraw();return
   }
   if(hit){cx=hit[2];cy=hit[3];k=Math.max(k,18);redraw()}
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(type,e=>fingers.delete(e.pointerId));
  el.addEventListener('wheel',e=>{e.preventDefault();if(el===canvas)zoom(Math.exp(-e.deltaY*.002),e.clientX,e.clientY);else if(e.deltaY>0&&!panel.open)open()},{passive:false});
 }
 window.addEventListener('resize',redraw);
 return open;
}
