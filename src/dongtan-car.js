import {trimDistance,curvePace} from './road-curves.js?v=grade26'
import {MapDriver} from './map-drive.js?v=joins89';
import {turnAngle} from './road-network.js';
import {offsetMetres} from './map-motion.js';

// Condense the directed graph into mutually reachable regions. A two-way
// stub may have exits forever yet still be a trap behind a one-way ramp.
// Iterative DFS avoids overflowing the stack on the city network.
function tourRegions(roads, allowed){
  const n=roads.points.length, incoming=Array.from({length:n},()=>[]);
  const order=[],stack=[],seen=new Uint8Array(n),cursor=new Uint32Array(n);
  for(let i=0;i<n;i++){
    if(seen[i])continue;
    stack.push(i);seen[i]=1;
    while(stack.length){
      const v=stack[stack.length-1],arcs=roads.outgoing[v];
      if(cursor[v]===arcs.length){order.push(stack.pop());continue;}
      const {edge,next}=arcs[cursor[v]++];
      if(!allowed(edge))continue;
      incoming[next].push(v);
      if(!seen[next]){stack.push(next);seen[next]=1;}
    }
  }
  const group=new Uint32Array(n),sizes=[0];
  while(order.length){
    const root=order.pop();
    if(group[root])continue;
    const id=sizes.length;
    sizes.push(0);group[root]=id;stack.push(root);
    while(stack.length){
      const v=stack.pop();sizes[id]++;
      for(const u of incoming[v])if(!group[u]){group[u]=id;stack.push(u);}
    }
  }
  // DFS finish order numbers components from sources to sinks. Allow a
  // feeder road to reach a larger region, never sacrifice it for a smaller one.
  const best=Uint32Array.from(sizes);
  const nodes=Array.from({length:sizes.length},()=>[]);
  for(let v=0;v<n;v++)nodes[group[v]].push(v);
  for(let id=sizes.length-1;id>0;id--){
    for(const v of nodes[id])for(const u of incoming[v]){
      const from=group[u];
      best[from]=Math.max(best[from],best[id]);
    }
  }
  return {group,best,sizes};
}

// The map export uses metre coordinates. Index coincident centreline intervals
// even when two ways split the same physical pavement at different vertices.
function overlappingEdges(roads){
  const origin=roads.points[0];
  const metres=roads.points.map(([lng,lat])=>[Math.round((lng-origin[0])*88600),Math.round((lat-origin[1])*111195)]);
  const lines=new Map(),overlaps=new Map();
  for(const edge of roads.edges){
    const [x,y]=metres[edge.a],[u,v]=metres[edge.b];
    let dx=u-x,dy=v-y,a=Math.abs(dx),b=Math.abs(dy);
    while(b){const r=a%b;a=b;b=r;}
    if(!a)continue;
    dx/=a;dy/=a;
    if(dx<0||(!dx&&dy<0)){dx=-dx;dy=-dy;}
    const key=dx+','+dy+','+(dy*x-dx*y);
    const from=x*dx+y*dy,to=u*dx+v*dy;
    if(!lines.has(key))lines.set(key,[]);
    lines.get(key).push({lo:Math.min(from,to),hi:Math.max(from,to),edge});
  }
  for(const line of lines.values()){
    line.sort((a,b)=>a.lo-b.lo);
    for(let i=0;i<line.length;i++)for(let j=i+1;j<line.length&&line[j].lo<line[i].hi;j++){
      const a=line[i].edge,b=line[j].edge;
      if(!overlaps.has(a))overlaps.set(a,[]);
      if(!overlaps.has(b))overlaps.set(b,[]);
      overlaps.get(a).push(b);overlaps.get(b).push(a);
    }
  }
  return overlaps;
}

export class DongtanCar extends MapDriver {
  alignLane(){
    this.offset=this.position.edge.driveLines?.[this.sign>0?0:1]??0;
    this.point=offsetMetres(this.roads.point(this.position.edge,this.position.t),this.offset*Math.cos(this.heading),-this.offset*Math.sin(this.heading));
  }
  place(point) {
    if(!super.place(point))return false;
    this.lastCorner=null;this.turnHint='';this.assistUntil=0;this.pendingTurn=0;this.reverse=false;this.steer=0;this.alignLane();
    return true;
  }
  turnAround(){
    if(this.reverse){
      const {edge}=this.position;
      if(this.speed>.1||!(edge.forward&&edge.backward))return false;
      this.halt();
      this.heading=edge.heading+(this.sign<0?Math.PI:0);
    }else if(!super.turnAround())return false;
    this.lastCorner=null;this.turnHint='';this.assistUntil=0;this.pendingTurn=0;this.reverse=false;this.steer=0;this.alignLane();
    return true;
  }
  findBranch(exits,incoming,side){
    if(exits.length<2)return null;
    const branches=exits.filter(({edge,sign})=>{
      const angle=turnAngle(edge.heading+(sign<0?Math.PI:0),incoming)*side;
      return angle>Math.PI/12 && angle<Math.PI*.93;
    });
    return super.choose(branches,incoming+side*Math.PI/2);
  }
  requestTurn(side){
    this.pendingTurn=0;
    this.assistUntil=0;
    this.turnHint='';
    if(!side || this.reverse)return;
    let {edge,t}=this.position, sign=this.sign;
    let ahead=(sign>0?1-t:t)*edge.length;
    const seen=new Set();
    while(ahead<=250 && !seen.has(edge)){
      seen.add(edge);
      const incoming=edge.heading+(sign<0?Math.PI:0);
      const exits=this.roads.outgoing[sign>0?edge.b:edge.a].filter(option=>option.edge!==edge);
      if(this.findBranch(exits,incoming,side)){
        this.pendingTurn=Math.sign(side);
        this.turnAt=this.distance+ahead;
        this.turnPoint=this.roads.point(edge,sign>0?1:0);
        this.assistUntil=this.turnAt+1;
        return;
      }
      const next=super.choose(exits,incoming);
      if(!next)break;
      edge=next.edge;sign=next.sign;ahead+=edge.length;
    }
    this.turnHint=side<0?'전방 250m 내 좌회전 진입로 없음':'전방 250m 내 우회전 진입로 없음';
  }
  prepareHistory(){
    if(this.historyRoads&&this.historyRoads!==this.roads){
      this.visits=new Map();this.visitedNodes=new Set();this.tourNodes=null;this.trace=[];
    }
    this.historyRoads=this.roads;
    this.visits??=new Map();
    this.visitedNodes??=new Set();
    if(!this.tourNodes){
      if(this.continuousTour){
        this.tourNodes=this.roads.points.map((_,i)=>i);
        this.overlaps=new Map();
        this.regions=tourRegions(this.roads,e=>this.inTourArea(e));
        return;
      }
      this.overlaps=overlappingEdges(this.roads);
      this.tourBlocks=this.roads.points.map(([lng,lat])=>Math.floor((lng-127.097)*88600/440)+','+Math.floor((37.2-lat)*111195/440));
      const coordinates=new Map();
      this.tourNodes=this.roads.points.map((point,i)=>{
        const key=point.join(',');
        if(!coordinates.has(key))coordinates.set(key,i);
        return coordinates.get(key);
      });
    }
  }
  beginTour(){
    if(this.reverse){this.halt();this.pedals(.001,0,true,false,false,false,false);}
    this.requestTurn(0);
    this.prepareHistory();
    let {edge,t}=this.position;
    // Snapping a shared endpoint can return an excluded road first.
    // Only change to an allowed outbound edge at that exact node while stationary.
    if(this.continuousTour&&!this.inTourArea(edge)&&this.speed<.1&&(t===0||t===1)){
      const node=t===0?edge.a:edge.b;
      const next=this.tourExit(this.roads.outgoing[node],this.heading);
      if(next){
        edge=next.edge;
        this.position={edge,t:next.sign>0?0:1};
        this.sign=next.sign;
        this.heading=edge.heading+(next.sign<0?Math.PI:0);
        this.lastCorner=null;this.steer=0;this.alignLane();
      }
    }
    this.touring=true;
    if(this.continuousTour){
      if(!this.inTourArea(edge)){this.touring=false;return false;}
      this.blocked=false;this.markTourEdge(edge);return true;
    }
    if(!this.inTourArea(edge)||this.visitedNodes.has(this.tourNodes[edge.a])||this.visitedNodes.has(this.tourNodes[edge.b])||this.usedPavement(edge))return this.newTourStart();
    this.markTourEdge(edge);
    return true;
  }
  inTourArea(edge){
    if(this.roads.tourExcluded?.has(edge))return false;
    const area=this.roads.tourArea;
    return !area||(area[edge.a]&&area[edge.b]);
  }
  usedPavement(edge){
    return this.overlaps.get(edge)?.some(other=>this.visitedNodes.has(this.tourNodes[other.a])&&this.visitedNodes.has(this.tourNodes[other.b]));
  }
  markTourEdge(edge){
    this.trace??=[];
    if(!this.visits.has(edge))this.trace.push(edge);
    this.visits.set(edge,(this.visits.get(edge)||0)+1);
    this.visitedNodes.add(this.tourNodes[edge.a]);
    this.visitedNodes.add(this.tourNodes[edge.b]);
  }
  newTourStart(){
    // Start a separate leg instead of driving back through an explored junction.
    const explored=new Set();
    for(const id of this.visitedNodes)explored.add(this.tourBlocks[id]);
    let best=null,nearest=Infinity,bestRank=2;
    const [lng,lat]=this.point,cos=Math.cos(lat*Math.PI/180);
    for(const edge of this.roads.edges){
      if(!this.inTourArea(edge)||this.visitedNodes.has(this.tourNodes[edge.a])||this.visitedNodes.has(this.tourNodes[edge.b])||this.usedPavement(edge))continue;
      const p=this.roads.points[edge.forward?edge.a:edge.b];
      const d=((p[0]-lng)*cos)**2+(p[1]-lat)**2;
      const rank=Number(explored.has(this.tourBlocks[edge.forward?edge.a:edge.b]));
      if(rank<bestRank||(rank===bestRank&&d<nearest)){bestRank=rank;nearest=d;best=edge;}
    }
    this.halt();
    if(!best){this.blocked=true;return false;}
    this.sign=best.forward?1:-1;
    this.position={edge:best,t:this.sign>0?0:1};
    this.heading=best.heading+(this.sign<0?Math.PI:0);
    this.point=this.roads.point(best,this.position.t);
    this.lastCorner=null;this.steer=0;this.alignLane();this.reverse=false;
    this.requestTurn(0);this.signalGap=Infinity;this.blocked=false;
    this.markTourEdge(best);this.tourRelocated=true;
    return true;
  }
  tourExit(exits,heading){
    if(this.continuousTour){
      // Follow legal connections. Prefer roads we have not used, then the least
      // visited through road. Avoid one-way sinks if another exit is available.
      const legal=exits.filter(o=>this.inTourArea(o.edge));
      if(!legal.length)return null;
      const {group,best,sizes}=this.regions;
      const first=legal[0],here=group[first.sign>0?first.edge.a:first.edge.b];
      // Returning null at a bidirectional dead end lets MapDriver turn back.
      const valid=best[here]===1?legal:legal.filter(o=>group[o.next]===here||
        (best[here]>sizes[here]&&best[group[o.next]]===best[here]));
      const through=valid.filter(o=>this.roads.outgoing[o.next].some(n=>n.edge!==o.edge&&this.inTourArea(n.edge)));
      const choices=through.length?through:valid;
      const cost=o=>(this.visits.get(o.edge)||0)*2+Number(this.visitedNodes.has(o.next));
      const min=Math.min(...choices.map(cost));
      return super.choose(choices.filter(o=>cost(o)===min),heading);
    }
    const fresh=exits.filter(option=>this.inTourArea(option.edge)&&!this.visitedNodes.has(this.tourNodes[option.next])&&!this.usedPavement(option.edge));
    if(fresh.length<2)return fresh[0]||null;
    const onward=fresh.filter(option=>this.roads.outgoing[option.next].some(
      next=>next.edge!==option.edge&&this.inTourArea(next.edge)&&!this.usedPavement(next.edge)&&!this.visitedNodes.has(this.tourNodes[next.next])));
    return super.choose(onward.length?onward:fresh,heading);
  }
  tourLimit(){
    let {edge,t}=this.position,sign=this.sign,ahead=0,cap=200;
    const seen=new Set();
    const lookAhead=Math.max(145,(this.speed+1)**2/5+10);
    while(ahead<lookAhead&&!seen.has(edge)){
      seen.add(edge);ahead+=(sign>0?1-t:t)*edge.length;
      const heading=edge.heading+(sign<0?Math.PI:0);
      const exits=this.roads.outgoing[sign>0?edge.b:edge.a].filter(e=>e.edge!==edge);
      const next=this.tourExit(exits,heading);
      const angle=next?Math.abs(turnAngle(next.edge.heading+(next.sign<0?Math.PI:0),heading)):Math.PI;
      let pace=next?curvePace(edge.length,next.edge.length,angle,angle>.30?(angle>.8?4:8):200/3.6):4
      // A lane offset swings around a bend faster than the centreline.
      // Include that increase when approaching very short connector edges.
      if(next&&angle>=.035&&angle<=2.85&&this.continuousTour){
        const width=Math.min(edge.width||6,next.edge.width||6)
        const radius=trimDistance(edge.length,next.edge.length,width,angle)
        const lateral=Math.max(...(edge.driveLines||[0]),...(next.edge.driveLines||[0]))
        if(lateral&&radius>0){
          const factor=1+lateral*Math.tan(angle/2)/radius
          if(factor>1.10)pace=Math.min(pace,16/factor)
        }
      }
      if(angle>.30||pace<200/3.6)cap=Math.min(cap,3.6*Math.sqrt(pace**2+5*Math.max(0,ahead-6)));
      if(!next||angle>.30)break;
      edge=next.edge;sign=next.sign;t=sign>0?0:1;
    }
    return cap;
  }
  choose(exits,heading){
    if(this.touring){
      const next=this.tourExit(exits,heading);
      if(next)this.markTourEdge(next.edge);
      return next;
    }
    if(this.pendingTurn){
      const next=this.findBranch(exits,this.heading,this.pendingTurn);
      if(next){
        this.pendingTurn=0;
        this.assistUntil=this.distance+7;
        return next;
      }
      return super.choose(exits,this.heading);
    }
    return super.choose(exits,heading);
  }
  // Trim both road segments equally and join them with a quadratic through the junction.
  corner(inEdge,inSign,outEdge,outSign){
    const a=inEdge.heading+(inSign<0?Math.PI:0),b=outEdge.heading+(outSign<0?Math.PI:0);
    const angle=Math.abs(turnAngle(b,a));
    if(angle<.035||angle>2.85)return null;
    const w=Math.min(inEdge.width||6,outEdge.width||6)
    const radius=Math.min(trimDistance(inEdge.length,outEdge.length,w,angle),w*.99/Math.max(.2,Math.sin(angle/2)));
    return {a,b,radius,node:this.roads.point(inEdge,inSign>0?1:0)};
  }
  bendPose(edge,steer){
    const {t}=this.position,sign=this.sign;
    const passed=(sign>0?t:1-t)*edge.length,remaining=edge.length-passed;
    let bend=this.lastCorner,along=passed;
    if(!bend||passed>=bend.radius){
      if(remaining>22)return null;
      const h=edge.heading+(sign<0?Math.PI:0);
      const exits=this.roads.outgoing[sign>0?edge.b:edge.a].filter(e=>e.edge!==edge);
      const next=this.destinationDrive?this.target?.find(leg=>leg.edge!==edge):this.touring?this.tourExit(exits,h):(this.pendingTurn&&this.findBranch(exits,h,this.pendingTurn))||
        super.choose(exits,h+(this.pendingTurn?0:steer)*Math.PI/2);
      if(!next)return null;
      bend=this.corner(edge,sign,next.edge,next.sign);along=-remaining;
    }
    if(!bend||Math.abs(along)>=bend.radius)return null;
    const {a,b,radius,node}=bend,u=(along/radius+1)/2,v=1-u;
    const east=radius*(u*u*Math.sin(b)-v*v*Math.sin(a));
    const north=radius*(u*u*Math.cos(b)-v*v*Math.cos(a));
    const heading=Math.atan2(v*Math.sin(a)+u*Math.sin(b),v*Math.cos(a)+u*Math.cos(b));
    return {point:offsetMetres(node,east,north),heading};
  }
  pedals(dt,steer,forward,back,brake,boost,cruise,steerAccelerates=true,avoid=null){
    dt=Math.min(.1,Math.max(0,dt));
    const changing=back&&!this.reverse || forward&&this.reverse;
    const {edge}=this.position;
    this.gearMessage='';
    if(changing && !brake && !(forward&&back) && this.speed<.1){
      const wanted=-this.sign;
      if(wanted===1?edge.forward:edge.backward){this.sign=wanted;this.reverse=!this.reverse;this.pendingTurn=0;}
      else this.gearMessage='일방통행 방향으로만 주행할 수 있어요.';
    }
    const opposing=back&&!this.reverse||forward&&this.reverse;
    const stop=brake||opposing||(forward&&back);
    if(stop||back){this.requestTurn(0);}
    if(!this.pendingTurn&&(forward||cruise))this.assistUntil=0;
    const assisting=this.distance<this.assistUntil;
    const throttle=!stop&&(forward||back||cruise||(steerAccelerates&&steer!==0)||assisting);
    // The base driver selects exits in the direction of travel. Keep body yaw
    // independent so the vehicle and camera never spin around when backing up.
    this.heading=edge.heading+(this.sign<0?Math.PI:0);
    const before=this.distance;
    const selected=this.destinationDrive?(this.tripLimitKmh??120):(this.speedLimitKmh??30);
    let limitKmh=this.reverse?Math.min(8,selected):assisting&&!forward&&!cruise?Math.min(10,selected):selected;
    if(this.pendingTurn){
      const approach=Math.max(0,this.turnAt-this.distance-6);
      limitKmh=Math.min(limitKmh,3.6*Math.sqrt(3.3**2+2*2.5*approach));
    }
    const departure=this.destinationDrive&&this.officeDeparture!=null?this.distance-this.officeDeparture:Infinity;
    this.nextTurn=null;
    if(this.destinationDrive&&this.target){
      // Build speed gradually and brake before the first turns.
      let gap=0,previous=null,priorLength=0;
      for(const leg of this.target){
        if(gap>Math.max(280,this.speed**2/24+65))break;
        const yaw=leg.edge.heading+(leg.sign<0?Math.PI:0);
        if(previous!==null){
          const angle=Math.abs(turnAngle(yaw,previous));
          if(angle>.61&&!this.nextTurn&&gap<280)this.nextTurn={gap,side:Math.sign(turnAngle(yaw,previous))};
          if(angle>.035){
            const turnSpeed=curvePace(priorLength,leg.edge.length,angle,angle<=.28?selected/3.6:departure<450?(angle>.85?5:9):(angle>.85?8:16));
            const braking=departure<450?6:24;
            limitKmh=Math.min(limitKmh,3.6*Math.sqrt(turnSpeed**2+braking*Math.max(0,gap-7)));
          }
        }
        gap+=leg.edge.length*Math.abs(leg.end-(previous===null&&leg.edge===edge?this.position.t:leg.sign>0?0:1));
        previous=yaw;priorLength=leg.edge.length;
      }
      if(departure<450)limitKmh=Math.min(limitKmh,46+Math.max(0,departure-160)*.23);
    }
    limitKmh=Math.min(limitKmh,this.followLimit??Infinity);
    if(this.touring)limitKmh=Math.min(limitKmh,this.tourLimit());
    if(cruise&&!this.pendingTurn&&!this.reverse){
      // Anticipate bends, including forced turns at T junctions.
      let leg=edge,dir=this.sign,metres=(dir>0?1-this.position.t:this.position.t)*leg.length;
      for(let i=0;i<32&&metres<this.speed**2/5+24;i++){
        const yaw=leg.heading+(dir<0?Math.PI:0);
        const next=super.choose(this.roads.outgoing[dir>0?leg.b:leg.a].filter(e=>e.edge!==leg),yaw);
        const angle=next?Math.abs(turnAngle(next.edge.heading+(next.sign<0?Math.PI:0),yaw)):Math.PI;
        if(angle>.035){
          const pace=next?curvePace(leg.length,next.edge.length,angle,angle>.32?(angle>.8?4:8):selected/3.6):4
          limitKmh=Math.min(limitKmh,3.6*Math.sqrt(pace**2+5*Math.max(0,metres-6)));
          if(angle>.32)break;
        }
        leg=next.edge;dir=next.sign;metres+=leg.length;
      }
    }
    const gap=Math.min(this.reverse?Infinity:(this.signalGap??Infinity),this.crossingGap?.(this.point,this.heading)??Infinity);
    const signalLimit=Math.min(Math.sqrt(2*3*gap),dt>0?gap/dt:Infinity);
    // A frame can traverse multiple metre-scale connectors. Remember the last actual join.
    this.recordJoin??=((from,dir,to,nextDir)=>{
      this.lastCorner=from===to?null:this.corner(from,dir,to,nextDir);
      if(from===to&&dir!==nextDir)this.offset=-this.offset;
    });
    this.recordManualTravel??=edge=>{
      if(this.lastRecordedEdge===edge)return;
      this.prepareHistory();this.markTourEdge(edge);this.lastRecordedEdge=edge;
    };
    super.drive(dt,[stop?0:steer,throttle?1:0],boost||selected>320,0,stop,
      {onTransition:this.recordJoin,returnAtDeadEnd:!this.reverse&&(!this.touring||this.continuousTour),speedLimit:Math.min(signalLimit,Math.max(limitKmh/3.6,this.speed-(stop?7:this.destinationDrive&&departure>=450?12:3)*dt)),
       onTravel:this.touring||this.roads.regional?null:this.recordManualTravel,acceleration:(this.conditions?.grip??1)*(!steerAccelerates&&!throttle?-2.8:this.destinationDrive?Math.min(14,2.6+Math.max(0,departure-160)*.032):boost&&forward&&!this.reverse?3:2),braking:7*(this.conditions?.grip??1),coasting:2.8});
    if(this.touring&&this.blocked){if(!this.continuousTour)this.newTourStart();return;}
    const current=this.position.edge;

    const pose=!this.reverse&&this.bendPose(current,steer);
    const body=pose?pose.heading:current.heading+(this.sign<0?Math.PI:0)+(this.reverse?Math.PI:0);
    const travel=this.distance-before;
    let maxOffset=Math.max(0,(current.deckWidth||current.width||6)/2-(current.level?1.52:1.25));
    // Begin merging before a broad carriageway narrows to a single lane.
    if(this.touring&&this.continuousTour&&maxOffset>0){
      const gap=(this.sign>0?1-this.position.t:this.position.t)*current.length;
      if(gap<14){
        const node=this.sign>0?current.b:current.a;
        const exit=this.tourExit(this.roads.outgoing[node].filter(o=>o.edge!==current),body);
        if(exit){
          const next=exit.edge;
          const room=Math.max(0,(next.deckWidth||next.width||6)/2-(next.level?1.52:1.25));
          maxOffset=Math.min(maxOffset,room+gap*.16);
        }
      }
    }
    const previous=this.offset;
    this.offset=Math.max(-maxOffset,Math.min(maxOffset,previous+steer*travel*.45*(this.reverse?-1:1)));
    if(!steer&&!this.reverse&&current.driveLines){
      const base=current.driveLines[this.sign>0?0:1];
      const target=avoid&&!pose&&!stop?avoid(this,base,body):base;
      const change=Math.min(travel*.32,dt*(avoid?Math.max(2.6,this.speed*.054):2.6));
      this.offset+=Math.max(-change,Math.min(change,target-this.offset));
    }
    if(current.level||(this.touring&&this.continuousTour))this.offset=Math.max(-maxOffset,Math.min(maxOffset,this.offset));
    const lateral=this.offset-previous;
    const aim=travel>.00001?Math.atan2(lateral*(this.reverse?-1:1),travel):0;
    this.steer+=(aim-this.steer)*(1-Math.exp(-dt*10));
    this.heading=body+this.steer;
    this.point=offsetMetres(pose?pose.point:this.roads.point(current,this.position.t),this.offset*Math.cos(body),-this.offset*Math.sin(body));
  }
}
