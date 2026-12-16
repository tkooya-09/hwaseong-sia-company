import {fitting} from './traffic-detail.js?v=41'
import {crossingPeople} from './crossing-people.js?v=ped78';
import * as T from './game/three.module.js';

// Alternating axes with a clearance interval. Timings are for the game.
export function phase(seconds,axis){
 const time=(seconds+axis*13)%26;
 return time<9?'green':time<11?'amber':'red';
}

export function stationTraffic(scene,network,points,records,startNode,origin=[0,0]){
 const incoming=new Map(),signals=new Map();
 function add(node,edge,sign){
  const [x,z]=points[node];
  if(Math.hypot(x-origin[0],z-origin[1])>900&&!records.approaches?.some(a=>x===a.point[0]&&z===a.point[1]))return;
  if(!incoming.has(node))incoming.set(node,[]);
  incoming.get(node).push({edge,sign});
 }
 for(const edge of records.subset||network.edges){
  if(edge.forward)add(edge.b,edge,1);
  if(edge.backward)add(edge.a,edge,-1);
 }
 const nodes=new Set(records.nodes||(startNode==null?[]:[startNode])),approaches=new Map();
 for(const item of records.approaches||[]){
  const id=points.findIndex(([x,z])=>x===item.point[0]&&z===item.point[1]);
  if(id>=0){nodes.add(id);approaches.set(id,item.from);}
 }
 for(const [x,z] of records.signals){
  let best=null,radius=32;
  for(const [id,legs] of incoming){
   if(legs.length<2||network.outgoing[id].length<2)continue;
   const p=points[id],d=Math.hypot(p[0]-x,p[1]-z);
   if(d<radius){radius=d;best=id;}
  }
  if(best!==null)nodes.add(best);
 }
 const sites=[],lights=[],drawings=new Map();
 function shape(name,geometry,color,x,y,z,yaw=0,sx=1){
  if(!drawings.has(name))drawings.set(name,{geometry:geometry(),color,matrices:[]});
  const obj=new T.Object3D();obj.position.set(x,y,z);obj.rotation.y=yaw;obj.scale.x=sx;obj.updateMatrix();
  drawings.get(name).matrices.push(obj.matrix);
 }
 const pole=()=>new T.CylinderGeometry(.09,.13,5.6,8),bar=()=>new T.BoxGeometry(1,.12,.13);
 const housing=()=>new T.BoxGeometry(1.65,.66,.3),line=()=>new T.BoxGeometry(1,.018,.32);
 for(const node of nodes){
  const [x,z]=points[node];
  for(const {edge,sign} of incoming.get(node)||[]){
   const source=approaches.get(node),other=points[sign>0?edge.a:edge.b];
   if(source&&(other[0]!==source[0]||other[1]!==source[1]))continue;
   const h=edge.heading+(sign<0?Math.PI:0),dx=Math.sin(h),dz=-Math.cos(h);
   const width=edge.width||7,arm=Math.min(width*.42,5),right=width*.5+.5;
   const setback=Math.min(8,edge.length*.55),px=x-dx*setback-dz*right,pz=z-dz*setback+dx*right;
   if(records.subset)(scene.userData.trafficPosts??=[]).push([px,pz]);
   shape('pole',pole,0x657378,px,2.8,pz);
   for(const [i,[c,u,y,t,w,height,d]] of fitting(12).entries()){
    shape('mount'+i,()=>new T.BoxGeometry(w,height,d),'#'+c,px+u*Math.cos(h)-t*dx,y+.16,pz+u*dx+t*Math.cos(h),-h)
   }
   shape('arm',bar,0x69787d,px+dz*arm*.5,5.48,pz-dx*arm*.5,-h,arm);
   const hx=px+dz*arm,hz=pz-dx*arm;
   shape('case',housing,0x222c30,hx,5.25,hz,-h);
   shape('rim',()=>new T.BoxGeometry(1.78,.78,.1),0xe1e5d8,hx+dx*.11,5.25,hz+dz*.11,-h);
   shape('visor',()=>new T.BoxGeometry(1.69,.06,.49),0x18242c,hx-dx*.17,5.57,hz-dz*.17,-h);
   for(let j=0;j<4;j++)shape('band'+j%2,()=>new T.CylinderGeometry(.148,.148,.23,10),j%2?0x283238:0xffc536,px,.46+j*.23,pz);
   // Reinforced mast foot, junction box and individual visors.
   shape('foot',()=>new T.CylinderGeometry(.21,.28,.34,12),0x47515c,px,.29,pz)
   shape('control',()=>new T.BoxGeometry(.33,.46,.19),0x899b9e,px+dx*.14,1.65,pz+dz*.14,-h)
   for(const j of [-1,0,1]){
    shape('visorLip',()=>new T.BoxGeometry(.44,.045,.33),0x18262b,hx-dx*.35-dz*j*.52,5.49,hz-dz*.35+dx*j*.52,-h)
   }
   const twoWay=edge.forward&&edge.backward;
   const span=twoWay?width*.46:width*.9;
   const offset=twoWay?width*.25:0;
   shape('line',line,0xfaf5e2,x-dx*setback-dz*offset,.214,z-dz*setback+dx*offset,-h,span);
   if(width>=7&&edge.length>18){
    // White crossing bars on the junction side of the stop line.
    const n=Math.floor(width*.94/.85);
    for(let j=0;j<n;j++){
     const side=(j-(n-1)/2)*.85;
     shape('crosswalk',()=>new T.BoxGeometry(.43,.018,2.45),0xf2eee2,x-dx*(setback-2.3)-dz*side,.214,z-dz*(setback-2.3)+dx*side,-h);
    }
   }
   const axis=Math.abs(dx)>Math.abs(dz)?1:0;
   const rule={axis,setback:Math.min(edge.length-.01,setback+2.3),offset:node===startNode?0:node%13};
   if(width>=7&&edge.length>18){
    ;(scene.userData.pedStripes??=[]).push({x:x-dx*(setback-2.3),z:z-dz*(setback-2.3),dx,dz,width,node,rule,edge,signal:true,span:1.04,staffed:!records.subset&&width<=16})
   }
   if(width>=7&&width<=16&&edge.length>18){
    sites.push({x:x-dx*(setback-2.3),z:z-dz*(setback-2.3),dx,dz,width,node,rule,edge});
   }
   if(!signals.has(edge))signals.set(edge,new Map());
   signals.get(edge).set(sign,rule);
   edge.signalRules=signals.get(edge);
   for(const [i,color] of ['red','amber','green'].entries()){
    lights.push({x:hx-dx*.19-dz*(i-1)*.52,z:hz-dz*.19+dx*(i-1)*.52,color,rule});
   }
  }
 }
 for(const {geometry,color,matrices} of drawings.values()){
  const group=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({color}),matrices.length);
  matrices.forEach((m,i)=>group.setMatrixAt(i,m));scene.add(group);
 }
 const bulbs=new T.InstancedMesh(new T.SphereGeometry(.205,10,8),new T.MeshBasicMaterial({toneMapped:false}),lights.length);
 const colors={green:new T.Color('#26fb8b'),amber:new T.Color('#ffbb24'),red:new T.Color('#ff342d'),off:new T.Color('#293331')};
 lights.forEach((l,i)=>bulbs.setMatrixAt(i,new T.Matrix4().makeTranslation(l.x,5.25,l.z)));
 scene.add(bulbs);
 // The regional graph stores the same junctions before rounding to local metres.
 const key=([lng,lat])=>Math.round((lng-127.097)*88600)+','+Math.round((37.2-lat)*111195);
 const byNode=new Map(),linked=new WeakSet([network]);
 for(const [edge,rules] of signals)for(const [sign,rule] of rules){
  const id=key(network.points[sign>0?edge.b:edge.a]);
  if(!byNode.has(id))byNode.set(id,[]);
  byNode.get(id).push({rule,yaw:edge.heading+(sign<0?Math.PI:0)});
 }
 function link(roads){
  linked.add(roads);
  const nodes=roads.points.map(p=>byNode.get(key(p)));
  for(const edge of roads.edges){
   for(const sign of [1,-1]){
    const choices=nodes[sign>0?edge.b:edge.a];
    if(!choices||!(sign>0?edge.forward:edge.backward))continue;
    const yaw=edge.heading+(sign<0?Math.PI:0);
    const match=choices.find(c=>Math.cos(c.yaw-yaw)>.92);
    if(match)(edge.signalRules??=new Map()).set(sign,match.rule);
   }
  }
 }
 const people=records.subset?()=>{}:crossingPeople(scene,sites);
 let tick=-1;
 return (seconds,driver,render=true)=>{
  if(render)people(seconds,driver.point);
  if(render&&tick!==Math.floor(seconds)){
   tick=Math.floor(seconds);
   lights.forEach(({color,rule},i)=>bulbs.setColorAt(i,phase(Math.floor(seconds)+rule.offset,rule.axis)===color?colors[color]:colors.off));
   if(bulbs.instanceColor)bulbs.instanceColor.needsUpdate=true;
  }
  const roads=driver.roads||network;
  if(!linked.has(roads))link(roads);
  if(driver.reverse)return null;
  // Follow the selected itinerary through forks. Keep the first visible light.
  if(driver.destinationDrive&&driver.target){
   let distance=0;
   for(const leg of driver.target){
    const {edge,sign}=leg;
    const from=leg===driver.target[0]&&edge===driver.position.edge?driver.position.t:sign>0?0:1;
    const rule=edge.signalRules?.get(sign);
    if(rule){
     const gap=distance+edge.length*(sign>0?1-from:from)-rule.setback;
     if(gap>=-.02&&gap<Math.max(65,driver.speed**2/6+25))return {color:phase(Math.floor(seconds)+rule.offset,rule.axis),gap:Math.max(0,gap)};
    }
    distance+=edge.length*Math.abs(leg.end-from);
    if(distance>Math.max(85,driver.speed**2/6+45))break;
   }
   return null;
  }
  let {edge,t}=driver.position,sign=driver.sign,distance=0;
  const seen=new Set();
  while(distance<65&&!seen.has(edge)){
   seen.add(edge);distance+=edge.length*(sign>0?1-t:t);
   const rule=edge.signalRules?.get(sign);
   if(rule){
    const gap=distance-rule.setback;
    if(gap>=-.02 && gap<65)return {color:phase(Math.floor(seconds)+rule.offset,rule.axis),gap:Math.max(0,gap)};
   }
   const exits=roads.outgoing[sign>0?edge.b:edge.a].filter(e=>e.edge!==edge);
   if(exits.length!==1)break;
   ({edge,sign}=exits[0]);t=sign>0?0:1;
  }
  return null;
 };
}
