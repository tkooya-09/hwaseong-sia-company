import {MapDriver} from './map-drive.js?v=city-speed-1';
import {turnAngle} from './road-network.js';
import {offsetMetres} from './map-motion.js';

export class DongtanCar extends MapDriver {
  place(point) {
    if(!super.place(point))return false;
    this.lastCorner=null;this.turnHint='';this.assistUntil=0;this.pendingTurn=0;this.reverse=false;this.offset=0;this.steer=0;
    return true;
  }
  turnAround(){
    if(this.reverse){
      const {edge}=this.position;
      if(this.speed>.1||!(edge.forward&&edge.backward))return false;
      this.halt();
      this.heading=edge.heading+(this.sign<0?Math.PI:0);
    }else if(!super.turnAround())return false;
    this.lastCorner=null;this.turnHint='';this.assistUntil=0;this.pendingTurn=0;this.reverse=false;this.offset=0;this.steer=0;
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
  beginTour(){
    if(this.reverse){this.halt();this.pedals(.001,0,true,false,false,false,false);}
    this.requestTurn(0);
    this.visits??=new Map();
    // Only enter a one-way branch if it has a legal return path to this circuit.
    const incoming=this.roads.points.map(()=>[]);
    for(const e of this.roads.edges){
      if(e.forward)incoming[e.b].push(e.a);
      if(e.backward)incoming[e.a].push(e.b);
    }
    const e=this.position.edge,origin=this.sign>0?e.b:e.a;
    this.returnable=new Set([origin]);
    const queue=[origin];
    for(let i=0;i<queue.length;i++)for(const from of incoming[queue[i]]){
      if(!this.returnable.has(from)){this.returnable.add(from);queue.push(from);}
    }
    this.touring=true;
    this.visits.set(e,(this.visits.get(e)||0)+1);
  }
  tourExit(exits,heading){
    const safe=exits.filter(e=>this.returnable.has(e.next));
    if(!safe.length)return null;
    const least=Math.min(...safe.map(e=>this.visits.get(e.edge)||0));
    return super.choose(safe.filter(e=>(this.visits.get(e.edge)||0)===least),heading);
  }
  tourLimit(){
    let {edge,t}=this.position,sign=this.sign,ahead=0;
    const seen=new Set();
    const lookAhead=Math.max(145,(this.speed+1)**2/5+10);
    while(ahead<lookAhead&&!seen.has(edge)){
      seen.add(edge);ahead+=(sign>0?1-t:t)*edge.length;
      const heading=edge.heading+(sign<0?Math.PI:0);
      const exits=this.roads.outgoing[sign>0?edge.b:edge.a].filter(e=>e.edge!==edge);
      const next=this.tourExit(exits,heading);
      const angle=next?Math.abs(turnAngle(next.edge.heading+(next.sign<0?Math.PI:0),heading)):Math.PI;
      if(angle>.30)return 3.6*Math.sqrt((angle>.8?4:8)**2+5*Math.max(0,ahead-6));
      edge=next.edge;sign=next.sign;t=sign>0?0:1;
    }
    return 200;
  }
  choose(exits,heading){
    if(this.touring)return this.tourExit(exits,heading);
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
    if(angle<.09||angle>2.85)return null;
    const radius=Math.min(inEdge.length*.45,outEdge.length*.45,(inEdge.width||6)*.65,(outEdge.width||6)*.65,9);
    return {a,b,radius,node:this.roads.point(inEdge,inSign>0?1:0)};
  }
  bendPose(edge,steer){
    const {t}=this.position,sign=this.sign;
    const passed=(sign>0?t:1-t)*edge.length,remaining=edge.length-passed;
    let bend=this.lastCorner,along=passed;
    if(!bend||passed>=bend.radius){
      if(remaining>9)return null;
      const h=edge.heading+(sign<0?Math.PI:0);
      const exits=this.roads.outgoing[sign>0?edge.b:edge.a].filter(e=>e.edge!==edge);
      const next=this.touring?this.tourExit(exits,h):(this.pendingTurn&&this.findBranch(exits,h,this.pendingTurn))||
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
  pedals(dt,steer,forward,back,brake,boost,cruise){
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
    const throttle=!stop&&(forward||back||cruise||steer!==0||assisting);
    // The base driver selects exits in the direction of travel. Keep body yaw
    // independent so the vehicle and camera never spin around when backing up.
    this.heading=edge.heading+(this.sign<0?Math.PI:0);
    const before=this.distance;
    const selected=this.speedLimitKmh??30;
    let limitKmh=this.reverse?Math.min(8,selected):assisting&&!forward&&!cruise?Math.min(10,selected):selected;
    if(this.pendingTurn){
      const approach=Math.max(0,this.turnAt-this.distance-6);
      limitKmh=Math.min(limitKmh,3.6*Math.sqrt(3.3**2+2*2.5*approach));
    }
    if(this.touring)limitKmh=Math.min(limitKmh,this.tourLimit());
    const gap=this.reverse?Infinity:(this.signalGap??Infinity);
    const signalLimit=Math.min(Math.sqrt(2*3*gap),dt>0?gap/dt:Infinity);
    const oldSign=this.sign;
    super.drive(dt,[stop?0:steer,throttle?1:0],boost,0,stop,
      {returnAtDeadEnd:!this.reverse,speedLimit:Math.min(signalLimit,Math.max(limitKmh/3.6,this.speed-(stop?7:3)*dt)),
       acceleration:boost&&forward&&!this.reverse?3:2,braking:7,coasting:2.8});
    const current=this.position.edge;
    if(this.touring&&current!==edge)this.visits.set(current,(this.visits.get(current)||0)+1);
    if(current!==edge)this.lastCorner=this.corner(edge,oldSign,current,this.sign);
    if(oldSign!==this.sign && current===edge)this.lastCorner=null;
    const pose=!this.reverse&&this.bendPose(current,steer);
    const body=pose?pose.heading:current.heading+(this.sign<0?Math.PI:0)+(this.reverse?Math.PI:0);
    const travel=this.distance-before;
    const maxOffset=Math.max(0,(current.width||6)/2-1.25);
    const previous=this.offset;
    this.offset=Math.max(-maxOffset,Math.min(maxOffset,previous+steer*travel*.45*(this.reverse?-1:1)));
    const lateral=this.offset-previous;
    const aim=travel>.00001?Math.atan2(lateral*(this.reverse?-1:1),travel):0;
    this.steer+=(aim-this.steer)*(1-Math.exp(-dt*10));
    this.heading=body+this.steer;
    this.point=offsetMetres(pose?pose.point:this.roads.point(current,this.position.t),this.offset*Math.cos(body),-this.offset*Math.sin(body));
  }
}
