import {workFleet} from './work-lines.js'
import {trafficProfile} from './mobility.js?v=work54'
import {laneStep} from './lane-change.js'
import {actors,enabled} from './drive-hd.js?v=sync1'
import {crowd} from './crossing-people.js?v=people73'
import {modelPool,vehicleParts} from './traffic-models.js?v=sync1';
import {elevation,slope} from './road-levels.js?v=grade4';
import * as T from './game/three.module.js';
import {phase} from './station-traffic.js?v=people73';
const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
const heading=(e,s)=>e.heading+(s<0?Math.PI:0);
const length=v=>v.bus?10.4:v.bike?2.08:4.45;
const wide=(e,bus)=>e.width>=(bus?7:5.7)&&e.length>.25;
const key=(x,z)=>x*10000+z;
const colors=[0xe9ebee,0x314a66,0x91999f,0xe1b34a,0x633842,0x22262e];
// Separating axes of the two rotated vehicle footprints, including mirrors.
export function bodiesOverlap(a,b){
 const x=a.x-b.x,z=a.z-b.z;
 if(x*x+z*z>144)return false;
 const c=Math.abs(Math.cos(a.h-b.h)),s=Math.abs(Math.sin(a.h-b.h));
 const l=length(a)/2+.14,m=length(b)/2+.14,w=a.bus?1.45:1.12,u=b.bus?1.45:1.12;
 function separated(h,f,r){
  const dx=Math.sin(h),dz=-Math.cos(h);
  return Math.abs(x*dx+z*dz)>=f||Math.abs(x*dz-z*dx)>=r;
 }
 return !separated(a.h,l+m*c+u*s,w+u*c+m*s)&&!separated(b.h,m+l*c+w*s,u+w*c+l*s);
}
// Return a lateral target only. The route, signals and throttle remain authoritative.
export function passingOffset(driver,fleet,local,base,h){
 const {edge,t}=driver.position,speed=driver.speed;
 if(!fleet.length||speed<.5||driver.reverse||driver.pendingTurn||driver.nextTurn?.gap<Math.max(18,speed*.85))return base;
 const limit=(edge.deckWidth||edge.width)/2-1.25,twoWay=edge.forward&&edge.backward;
 const min=twoWay?1.25:-limit;
 if(!(limit-min>=2.6)||twoWay&&base<1.2)return base;
 const [x,z]=local(driver.roads.point(edge,t)),sin=Math.sin(h),cos=Math.cos(h);
 const level=elevation(edge,t),near=[];
 let need=false;
 for(const v of fleet){
  const a=v.x-x,b=v.z-z,f=a*sin-b*cos,r=a*cos+b*sin;
  if(f< -26||f>Math.max(42,1.65*speed+19)||Math.abs(r)>limit+12)continue;
  if(Math.abs(elevation(v.e,v.s>0?v.d/v.e.length:1-v.d/v.e.length)-level)>2.5)continue;
  const c=Math.cos(v.h-h),side=Math.sin(v.h-h);
  const closing=speed-v.speed*c,margin=v.bus?2.77:2.52;
  const gap=v.bus?10:7;
  near.push({f,r,closing,dr:v.speed*side,margin,gap});
  // Include the rear of long vehicles until clear, even when the camera hides them.
  if(c>.89&&Math.abs(r-base)<margin&&f>=-gap&&
     ((closing>.05&&f<=gap+Math.max(14,closing*1.55))||
      (Math.abs(driver.offset-base)>.5&&f<gap+4)))need=true;
 }
 if(!need)return base;
 // Keep the current passing side. Do not weave across the original lane.
 const delta=driver.offset-base,first=delta<-.35?-1:1;
 for(const side of [first,-first]){
  if(side*delta<-.35)continue;
  const target=Math.min(limit,Math.max(min,base+side*3.15));
  if(Math.abs(target-base)<2.6)continue;
  let clear=true;
  for(const v of near){
   // Time interval in which this vehicle could be alongside. Account for
   // rear traffic and crossing paths, including a bus occupying the next lane.
   const rate=v.closing||1e-6;
   const a=(v.f-v.gap)/rate,b=(v.f+v.gap)/rate;
   const begin=Math.max(0,Math.min(a,b)),end=Math.min(1.65,Math.max(a,b));
   if(begin>end)continue;
   const l=v.r+v.dr*begin,r=v.r+v.dr*end;
   if(Math.min(l,r)>target+v.margin||Math.max(l,r)<target-v.margin){
    // A wider vehicle between the current and proposed positions blocks the move.
    if((l-driver.offset)*side<=.65||(l-target)*side>=0)continue;
   }
   clear=false;break;
  }
  if(clear)return target;
 }
 return base;
}

function vehicleHeight(v){
 return elevation(v.e,v.s>0?v.d/v.e.length:1-v.d/v.e.length);
}
// Stop only when the boarding point is forward and directly on the bus's curb side.
export function boardBus(v,stops,time){
 if(!v.bus||v.e.level||!stops?.length)return Infinity
 if(v.station){
  if(time-v.arrived<5)return 0
  v.passenger=v.waiting;v.waiting=null
  v.lastStop=v.station;v.station=null;v.departed=time
 }
 if(time-v.departed<6)return Infinity
 const dx=Math.sin(v.h),dz=-Math.cos(v.h)
 let best=32,match
 for(const stop of stops){
  const x=stop[0]-v.x,z=stop[1]-v.z
  if(Math.abs(x)>39||Math.abs(z)>39)continue
  const side=-x*dz+z*dx,gap=x*dx+z*dz-3.16
  if(side<1.34||side>4.75||gap<-.26||gap>=best||gap>v.e.length-v.d-6)continue
  if(v.lastStop===stop&&time-v.departed<25)continue
  best=gap;match=stop
 }
 if(!match)return Infinity
 if(best>.18)return Math.sqrt(5*best)
 v.waiting=((v.passenger??9)+3)%16;v.station=match;v.arrived=time;return 0
}
export function streetFlow(net,local,stops=[]){
 // Reuse nearby stops across physics substeps, including accelerated touring.
 let boarding=[],lastX=Infinity,lastZ=Infinity,lastSize=-1
 const pts=net.streetIndex?.points||net.points.map(local);
 const cells=new Map(),fleet=[];
 for(const e of net.edges){
  if(!wide(e,false))continue;
  const [x,z]=pts[e.a],[u,v]=pts[e.b];
  for(let i=Math.floor(Math.min(x,u)/120);i<=Math.floor(Math.max(x,u)/120);i++)
   for(let j=Math.floor(Math.min(z,v)/120);j<=Math.floor(Math.max(z,v)/120);j++){
    const id=key(i,j);if(!cells.has(id))cells.set(id,[]);cells.get(id).push(e);
   }
 }
 // Match the lane centre at the shared end of split and two-way roads.
 function join(node,h){
  for(const {edge,sign} of net.outgoing[node]){
   if(edge.forward&&edge.backward&&Math.abs(Math.cos(heading(edge,sign)-h))>.8)
    return Math.min(3,edge.width*.25);
  }
  return 0;
 }
 function pose(v,dt,player){
  const {e,s}=v,[x,z]=pts[e.a],[u,w]=pts[e.b],t=s>0?v.d/e.length:1-v.d/e.length;
  const h=heading(e,s),lane=e.driveLines?.[s>0?0:1]||0;
  let shift=Math.max(0,Math.min(e.width/2-(v.bus?1.4:1.08),lane));
  if(!lane&&!(e.forward&&e.backward)){
   const a=join(e.a,h),b=join(e.b,h);
   shift=a*Math.max(0,1-t*e.length/Math.min(18,e.length))+b*Math.max(0,1-(1-t)*e.length/Math.min(18,e.length));
  }
  if(e.level)shift=Math.min(shift,Math.max(0,(e.deckWidth||e.width)/2-(v.bus?1.72:1.52)));
  const target=laneStep(v,fleet,dt,player)
  if(target!==null)shift=target
  if(dt&&v.blendLane)shift=v.side+Math.max(-dt*1.9,Math.min(dt*1.9,shift-v.side))
  v.blendLane=target!==null
  const ease=dt?1-Math.exp(-dt*9):1;
  v.h+=angle(h-v.h)*ease;v.side=shift;
  v.x=x+(u-x)*t+v.side*Math.cos(v.h);v.z=z+(w-z)*t+v.side*Math.sin(v.h);
 }
 const assign=modelPool(Math.floor(Math.random()*10000));
 let serial=0,refresh=0,conditions;
 function populate(x,z,h){
  // Replenishing cross traffic every 420 ms can starve a stopped queue.
  // Let the existing cars clear first, without overriding signals or boarding.
  if(fleet.some(v=>v.still>=3&&Math.hypot(v.x-x,v.z-z)<120))return;
  const seen=new Set(),options=[],cx=Math.floor(x/120),cz=Math.floor(z/120);
  for(let i=cx-2;i<=cx+2;i++)for(let j=cz-2;j<=cz+2;j++)for(const e of cells.get(key(i,j))||[]){
   if(seen.has(e)||e.length<17)continue;
   seen.add(e);
   const [a,b]=pts[e.a],[u,w]=pts[e.b];
   for(const s of [1,-1]){
    if(!(s>0?e.forward:e.backward))continue;
    for(let d=10;d<e.length-6;d+=conditions?.spacing??59){
     const t=s>0?d/e.length:1-d/e.length,dx=a+t*(u-a)-x,dz=b+t*(w-b)-z;
     const dist=Math.hypot(dx,dz),ahead=dx*Math.sin(h)-dz*Math.cos(h);
     if(dist<(serial?48:23)||dist>248||ahead< -90)continue;
     const side=Math.abs(dx*Math.cos(h)+dz*Math.sin(h));
     const facing=Math.cos(heading(e,s)-h);
     options.push({e,s,d,score:dist+side*2+(ahead<0?110:0)+(facing>.65?48:0),busOK:wide(e,true)&&e.length>30});
    }
   }
  }
  options.sort((a,b)=>a.score-b.score);
  let buses=fleet.filter(v=>v.bus).length;
  for(const o of options){
   if(fleet.length>=(conditions?.capacity??23))break;
   const bus=o.busOK&&buses<(conditions?.buses??3)&&(buses===0||serial%(conditions?.buses===4?5:7)===0);
   const bike=!bus&&serial%6===2,taxi=!bus&&!bike&&serial%5===1;
   const v={...o,bus,bike,taxi,h:heading(o.e,o.s),side:0,speed:bus?8:10,limit:bus?10:11+serial%5,color:colors[serial%colors.length]};
   if(nearJunction(v)||fleet.some(p=>p.e===v.e&&p.s===v.s&&p.speed<2))continue;
   pose(v,0);
   if(fleet.some(p=>Math.hypot(v.x-p.x,v.z-p.z)<(bus||p.bus?20:14)))continue;
   if(bus)buses++;
   assign(v)
   if(bus&&conditions?.express)v.model={k:1,n:v.model.n,label:'광역버스 모의 운행'}
   fleet.push(v);serial++;
  }
 }
 function nearJunction(v){
  const probe=approach(v);
  if(probe&&probe.distance<14+length(v)/2)return true;
  return v.d<length(v)/2+7&&net.outgoing[v.s>0?v.e.a:v.e.b].length>2;
 }
 function next(v){
  const at=v.s>0?v.e.b:v.e.a;
  let best=null,min=v.bus?1.32:1.84;
  for(const o of net.outgoing[at]){
   if(o.edge===v.e||!wide(o.edge,v.bus))continue;
   const a=Math.abs(angle(heading(o.edge,o.sign)-heading(v.e,v.s)));
   if(a<min){min=a;best=o;}
  }
  return best;
 }
 // Look beyond short approach segments so even a bus can stop before the line.
 function approach(v){
  let e=v.e,s=v.s,distance=e.length-v.d;
  for(let i=0;i<14&&distance<56;i++){
   const node=s>0?e.b:e.a,rule=e.signalRules?.get(s);
   const out=next({e,s,bus:v.bus});
   if(rule||(net.outgoing[node].length>=3&&out)){
    const line=rule?Math.max(7.5,rule.setback-2.3):7.5;
    return {node,rule,distance,gap:distance-line-length(v)/2-.25};
   }
   if(!out)break;
   e=out.edge;s=out.sign;distance+=e.length;
  }
 }
 function step(x,z,h,dt,time,tide){
  refresh-=dt;
  if(refresh<=0||!fleet.length){populate(x,z,h);refresh=.42;}
  for(const v of fleet){
   v.junction=approach(v);
   if(v.pass&&v.pass.left<=0)v.pass=null;
  }
  for(let i=fleet.length-1;i>=0;i--){
   const v=fleet[i],dx=Math.sin(v.h),dz=-Math.cos(v.h);
   let cap=Math.min(v.limit*(conditions?.pace??1),boardBus(v,boarding,time));
   if(tide?.closed){
    if(v.x> -41140&&v.x< -39738&&v.z>2490&&v.z<2830){fleet.splice(i,1);continue}
    const stop=Math.max(0,tide.gap(v.x,v.z,v.h)-length(v)/2)
    cap=Math.min(cap,Math.sqrt(6*stop),stop/dt)
   }
   const j=v.junction;
   if(j&&v.pass?.node!==j.node){
    const {rule,gap,node}=j;
    const red=rule&&phase(time+rule.offset,rule.axis)!=='green';
    const busy=fleet.some(p=>p!==v&&p.pass?.node===node&&p.pass.still<4&&Math.abs(Math.cos(p.pass.h-v.h))<.75);
    if(red||busy){
     const room=Math.max(0,gap);
     cap=Math.min(cap,Math.sqrt(6*room),room/dt);
    }
   }
   for(const p of fleet){
    if(p===v)continue;
    const a=p.x-v.x,b=p.z-v.z,f=a*dx+b*dz;
    if(f<=0||f>42)continue;
    if((p.e.level||v.e.level)&&Math.abs(vehicleHeight(p)-vehicleHeight(v))>2.5)continue;
    const along=Math.cos(p.h-v.h);
    if(along>.6&&Math.abs(a*dz-b*dx)<2.55){
     const room=f-(length(p)+length(v))/2-2;
     cap=Math.min(cap,Math.max(0,room*.89));
    }
   }
   if(cap<v.speed-.04)v.brakeUntil=time+.42;
   v.speed=Math.min(cap,v.speed+2.4*dt);
   const travel=v.speed*dt;
   const priorPass=v.pass;
   if(j&&j.gap<travel&&travel>0&&v.pass?.node!==j.node){
    v.pass={node:j.node,h:v.h,still:0,left:j.distance+length(v)/2+5};
   }
   if(v.pass)v.pass.left-=travel;
   const before={change:v.change?{...v.change}:null,indicator:v.indicator,blendLane:v.blendLane,e:v.e,s:v.s,d:v.d,x:v.x,z:v.z,h:v.h,side:v.side};
   v.d+=travel;
   let gone=false;
   while(v.d>=v.e.length){
    const o=next(v);if(!o){gone=true;break;}
    v.change=null;v.indicator=0;v.d-=v.e.length;v.e=o.edge;v.s=o.sign;
   }
   if(!gone){
    pose(v,dt,{x,z});
    const conflict=fleet.find(p=>p!==v&&bodiesOverlap(v,p)&&Math.abs(vehicleHeight(p)-vehicleHeight(v))<=2.5);
    if(conflict){
     Object.assign(v,before);v.speed=0;
     // A rolled-back move must not retain a new junction reservation.
     if(priorPass===v.pass&&v.pass)v.pass.left+=travel;
     v.pass=priorPass;
     // Recycle only a background vehicle physically wedged against another
     // stationary body. Signal, boarding and tide waits have zero travel.
     v.wedged=travel>0&&conflict.speed<.1?(v.wedged||0)+dt:0;
     if(v.wedged>=12)gone=true;
    }else v.wedged=0;
   }
   // Two closely spaced intersections can otherwise reserve each other forever.
   v.still=v.speed<.1?(v.still||0)+dt:0;
   if(v.pass)v.pass.still=v.still;
   if(gone||Math.hypot(v.x-x,v.z-z)>298)fleet.splice(i,1);
  }
  return fleet;
 }
 return (x,z,h,dt,time,profile,tide)=>{
  if(stops.length!==lastSize||Math.abs(x-lastX)>100||Math.abs(z-lastZ)>100){
   lastX=x;lastZ=z;lastSize=stops.length
   boarding=stops.filter(([a,b])=>Math.abs(a-x)<460&&Math.abs(b-z)<460)
  }
  if(profile!==conditions){conditions=profile;refresh=0;}
  if(conditions&&fleet.length>conditions.capacity){
   for(let i=fleet.length-1;i>=0&&fleet.length>conditions.capacity;i--){
    const a=fleet[i].x-x,b=fleet[i].z-z;
    if(a*Math.sin(h)-b*Math.cos(h)<-28||a*a+b*b>160*160)fleet.splice(i,1);
   }
  }
  const count=Math.max(1,Math.ceil(dt/.05));
  for(let k=1;k<=count;k++)step(x,z,h,Math.max(.00001,dt/count),time-(count-k)*dt/count,tide);
  return fleet;
 };
}

// All road users share one body batch and one wheel batch.
export function cityTraffic(local,stops=[],chosenBus=null){
 const bodies=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.47,metalness:.22}),3200);
 const tires=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,12),new T.MeshLambertMaterial(),512);
 // Round the body corners without allocating a mesh per vehicle.
 const shell=new T.BoxGeometry(1,1,1,6,5,8);
 const pos=shell.attributes.position;
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
  const end=Math.max(0,(Math.abs(z)-.375)*8);
  pos.setXYZ(i,x*(1-.13*end),y*(1-.13*end-.12*Math.pow(2*x,6)),z*(1-.034*Math.pow(2*x,6)));
 }
 shell.computeVertexNormals();
 const hull=new T.InstancedMesh(shell,bodies.material,36);
 const lamps=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),320);
 const windows=new T.InstancedMesh(shell,new T.MeshStandardMaterial({metalness:.38,roughness:.21}),40);
 const group=new T.Group();group.name='화성 시내 교통';
 const root=new T.Object3D(),piece=new T.Object3D(),matrix=new T.Matrix4(),color=new T.Color();
 for(const m of [bodies,tires,hull,lamps,windows]){m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;group.add(m);}
 function part(c,x,y,z,w,h,l,tilt=0,wheel=false,batch=null){
  const m=batch||(wheel?tires:bodies);
  piece.position.set(x,y,z);piece.scale.set(w,h,l);piece.rotation.set(tilt,0,wheel?Math.PI/2:0);piece.updateMatrix();
  m.setMatrixAt(m.count,matrix.multiplyMatrices(root.matrix,piece.matrix));m.setColorAt(m.count++,color.setHex(c));
 }
 const detailed=enabled?actors(group,5):null
 const riders=crowd(group,18,'정류장 승객'),scheduled=workFleet()
 let badge
 function mark(v){
  if(!globalThis.document)return
  if(!badge){
   const c=document.createElement('canvas');c.width=512;c.height=96
   const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
   badge=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false}))
   group.add(badge)
  }
  const label=v.route.line+' · '+(v.station?v.route.stops[v.i].name+'  '+(v.exchange.off?'하차 '+v.exchange.off:'승차 '+v.exchange.on):'다음 '+v.route.stops[v.i+1].name)
  if(label!==badge.name){
   badge.name=label
   const map=badge.material.map,c=map.image.getContext('2d')
   c.fillStyle='#063f47';c.fillRect(0,0,512,96)
   c.fillStyle='#ecfff9';c.font='bold 42px system-ui';c.textAlign='center';c.fillText(label,256,63,478)
   map.needsUpdate=true
  }
  badge.visible=true;badge.scale.set(6,1.125,1);badge.position.set(v.x,4.3,v.z)
 }
 let network,step,fleet=[],base,area,profile;
 function simulate(driver,x,z,h,dt,clock,tide){
  if(network!==driver.roads){network=driver.roads;step=streetFlow(network,local,stops);}
  if(base!==driver.conditions||area!==driver.mobility){
   base=driver.conditions;area=driver.mobility
   profile=trafficProfile(base,area)
  }
  fleet=step(x,z,h,dt,clock,profile,tide)
 }
 function draw(scene,driver,x,z,h,dt,clock,tide,advanced=false){
  if(network!==driver.roads){network=driver.roads;step=streetFlow(network,local,stops);}
  if(group.parent!==scene)scene.add(group);
  bodies.count=tires.count=hull.count=lamps.count=windows.count=0;
  if(!advanced)simulate(driver,x,z,h,dt,clock,tide);
  riders.reset();detailed?.reset()
  if(badge)badge.visible=false
  const service=chosenBus?chosenBus.run(x,z,clock):scheduled(x,z,driver.mobility?.h??8,clock)
  const vehicles=service.length?service.concat(fleet.filter(p=>!service.some(b=>Math.hypot(b.x-p.x,b.z-p.z)<10))):fleet
  for(const v of vehicles){
   const a=v.x-x,b=v.z-z;
   // Non-blocking ambient traffic never obscures the cockpit or chase camera.
   if(Math.abs(a*Math.cos(h)+b*Math.sin(h))<(v.bus?2.45:2.12)&&Math.abs(a*Math.sin(h)-b*Math.cos(h))<(v.bus?16:12))continue;
   let manifest
   if(v.bus&&draw.residents)manifest=draw.residents.bus(v,clock)
   if(v.route)mark(v)
   const t=v.s>0?v.d/v.e.length:1-v.d/v.e.length;
   root.position.set(v.x,.21+elevation(v.e,t),v.z);root.rotation.set(slope(v.e,t,v.s),-v.h,0,'YXZ');root.updateMatrix();

   if(v.bus&&(manifest?.seat??v.passenger)!=null&&!v.station){
    const seated=manifest?.seat??v.passenger
    // Show the same passenger in the curb-side window until the next stop.
    const seat=-1.55+(seated%3)*1.08
    part([0xeaae38,0x428da1,0xc55941,0x357c64,0x946aaa,0xf3e7cf,0x335989,0xcb7588][seated%8],1.345,1.67,seat,.024,.31,.4)
    part(0xe6b794,1.35,1.99,seat,.025,.285,.25)
    part(0x332720,1.36,2.14,seat,.028,.11,.28)
   }
   if(v.station){
    const [sx,sz]=v.station
    const dx=Math.sin(v.h),dz=-Math.cos(v.h)
    for(const boarding of [false,true])for(let j=0;j<(v.exchange?(boarding?v.exchange.on:v.exchange.off):1);j++){
     const age=clock-v.arrived-j*.27
     if(boarding?age>4.69:age>3.43||age<0)continue
     const f=boarding?Math.min(1,Math.max(0,(age-1.12)/3.57)):1-Math.min(1,age/3.43)
     const door=boarding?3.16:-.72
     const X=v.x+dx*door-dz*1.23,Z=v.z+dz*door+dx*1.23
     const off=boarding?.61+j*.76:-4.14-j*.76
     const px=sx+dx*off,pz=sz+dz*off
     const citizen=manifest?.[boarding?'entering':'leaving']?.[j]
     const ax=px+(X-px)*f,ay=.298+.42*Math.max(0,(f-.72)/.28),az=pz+(Z-pz)*f
     const yaw=Math.atan2(X-px,Z-pz)+(boarding?0:Math.PI),walking=age>=0&&(!boarding||age>=1.12)
     if(citizen&&a*a+b*b<42**2&&draw.residents?.ride(citizen.id,ax,ay,az,yaw,clock,walking))continue
     const seed=citizen?.id??(v.exchange?(boarding?v.exchange.entering[j]:v.exchange.leaving[j]):(boarding?v.waiting:(v.passenger??9)))
     riders.person(ax,ay,az,yaw,seed,Math.max(age,0)*6,walking?1:0,a*a+b*b<42**2,citizen?Math.min(8,Math.floor(citizen.age/10)):undefined)
    }
   }
   if(v.bike){
    // Compact scooter, rear carrier, front fairing and seated rider.
    for(const end of [-1,1]){
     part(0x192028,0,.32,end*.72,.31,.16,.31,0,true);
     part(0x9eabb5,0,.32,end*.72,.17,.18,.17,0,true);
     part(0x5d6771,end*.21,.54,-.63,.055,.65,.06,.27);
     part(0x27344a,end*.205,.72,-.09,.135,.19,.52,.24);
     part(0x26324a,end*.205,.51,-.25,.14,.4,.15,-.12);
     part(0x222933,end*.205,.29,-.29,.16,.12,.29);
     part(0x227886,end*.255,1.18,-.32,.13,.15,.55,-.32);
    }
    part(0xd84434,0,.52,.1,.45,.31,1.25);
    part(0x202933,0,.81,.17,.47,.19,.87);
    part(0xd84434,0,.84,-.68,.46,.57,.25,.22);
    part(0x303c43,0,1.1,-.57,.84,.08,.09);
    part(0x227886,0,1.13,-.06,.45,.62,.3,-.2);
    part(0xffcd45,0,1.61,-.16,.395,.42,.43,0,false,hull);
    part(0x152334,0,1.63,-.36,.35,.17,.08);
    part(0x374554,0,1,.69,.56,.48,.54);
    part(0xfffae2,0,.92,-.83,.26,.14,.09,0,false,lamps);
    part(0xff342a,0,.67,.98,.28,.1,.07,0,false,lamps);
    continue;
   }
   if(v.indicator&&clock%.72<.38){
    for(const end of [-1,1])part(0xffa210,v.indicator*.79,.83,end*2.23,.31,.16,.1,0,false,lamps)
    part(0xffb11b,v.indicator*1.08,1.04,-.7,.105,.11,.24,0,false,lamps)
   }
   const hd=a*a+b*b<(v.high?95:82)**2
   if(!v.parts||v.high!==hd){v.high=hd;v.parts=vehicleParts(v.model,hd)}
   const braking=v.speed<.2||clock<v.brakeUntil
   v.roll=(v.roll||0)+dt*v.speed
   if(a*a+b*b<46**2&&detailed?.vehicle(v,root)){
    if(braking)part(0xff3829,0,v.bus?1.01:.89,v.bus?5.18:2.22,.43,.058,.033,0,false,lamps)
    continue
   }
   for(const p of v.parts){
    let y=p.y,z=p.z,c=p.color
    if(p.bolt){
     const theta=p.phase+v.roll/p.radius
     y=p.cy+p.radius*.436*Math.sin(theta);z=p.cz+p.radius*.436*Math.cos(theta)
    }
    if(p.light&&z>0)c=braking?0xff2310:0x991925
    part(c,p.x,y,z,p.w,p.h,p.d,0,p.wheel,p.shell?hull:p.pane?windows:p.light?lamps:null)
   }
   if(braking)part(0xff3829,0,v.bus?1.01:.89,v.bus?5.18:2.22,.43,.058,.033,0,false,lamps)
  }
  riders.finish()
  for(const m of [bodies,tires,hull,lamps,windows]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;}
 }
 draw.advance=(driver,dt,clock)=>{
  const [x,z]=local(driver.point)
  simulate(driver,x,z,driver.heading,dt,clock)
 }
 draw.followLimit=(driver,h)=>{
  if(network!==driver.roads||!driver.conditions)return Infinity;
  const [x,z]=local(driver.point),level=elevation(driver.position.edge,driver.position.t);
  const dx=Math.sin(h),dz=-Math.cos(h);
  let kmh=driver.conditions.autoLimit;
  for(const v of fleet){
   const a=v.x-x,b=v.z-z,d=a*dx+b*dz;
   if(d<0||d>95||Math.abs(a*dz-b*dx)>1.85||Math.cos(v.h-h)<.82||Math.abs(vehicleHeight(v)-level)>2.5)continue;
   const gap=d-length(v)/2-5;
   kmh=Math.min(kmh,3.6*Math.max(0,v.speed+(gap-driver.speed*.95)*.64));
  }
  return kmh;
 };
 draw.avoid=(driver,base,h)=>network===driver.roads?passingOffset(driver,fleet,local,base,h):base;
 return draw;
}
