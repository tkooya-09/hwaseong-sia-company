import {MapDriver} from './map-drive.js?v=city-speed-1';
import {turnAngle} from './road-network.js';
import {offsetMetres} from './map-motion.js';

export class DongtanCar extends MapDriver {
  place(point) {
    if(!super.place(point))return false;
    this.assistUntil=0;this.pendingTurn=0;this.reverse=false;this.offset=0;this.steer=0;
    return true;
  }
  turnAround(){
    if(this.reverse){
      const {edge}=this.position;
      if(this.speed>.1||!(edge.forward&&edge.backward))return false;
      this.halt();
      this.heading=edge.heading+(this.sign<0?Math.PI:0);
    }else if(!super.turnAround())return false;
    this.assistUntil=0;this.pendingTurn=0;this.reverse=false;this.offset=0;this.steer=0;
    return true;
  }
  requestTurn(side){
    this.pendingTurn=Math.sign(side);
    this.assistUntil=side && !this.reverse && this.speed<.1 ? this.distance+40 : 0;
  }
  choose(exits,heading){
    if(this.pendingTurn && exits.length>1){
      const incoming=this.heading;
      const branches=exits.filter(({edge,sign})=>{
        const angle=turnAngle(edge.heading+(sign<0?Math.PI:0),incoming)*this.pendingTurn;
        return angle>Math.PI/7 && angle<Math.PI*.89;
      });
      if(branches.length){
        const next=super.choose(branches,incoming+this.pendingTurn*Math.PI/2);
        this.pendingTurn=0;
        if(this.assistUntil>this.distance)this.assistUntil=this.distance+7;
        return next;
      }
    }
    return super.choose(exits,this.pendingTurn?this.heading:heading);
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
    if(stop||forward||back||cruise)this.assistUntil=0;
    const assisting=this.distance<this.assistUntil;
    const throttle=!stop&&(forward||back||cruise||steer!==0||assisting);
    // The base driver selects exits in the direction of travel. Keep body yaw
    // independent so the vehicle and camera never spin around when backing up.
    this.heading=edge.heading+(this.sign<0?Math.PI:0);
    const before=this.distance;
    const limitKmh=assisting?10:this.reverse?8:cruise?20:boost?45:30;
    super.drive(dt,[stop?0:steer,throttle?1:0],boost,0,stop,
      {returnAtDeadEnd:!this.reverse,speedLimit:limitKmh/3.6,
       acceleration:2,braking:7,coasting:2.8});
    const current=this.position.edge;
    const body=current.heading+(this.sign<0?Math.PI:0)+(this.reverse?Math.PI:0);
    const travel=this.distance-before;
    const maxOffset=Math.max(0,(current.width||6)/2-1.25);
    const previous=this.offset;
    this.offset=Math.max(-maxOffset,Math.min(maxOffset,previous+steer*travel*.45*(this.reverse?-1:1)));
    const lateral=this.offset-previous;
    const aim=travel>.00001?Math.atan2(lateral*(this.reverse?-1:1),travel):0;
    this.steer+=(aim-this.steer)*(1-Math.exp(-dt*10));
    this.heading=body+this.steer;
    this.point=offsetMetres(this.roads.point(current,this.position.t),this.offset*Math.cos(body),-this.offset*Math.sin(body));
  }
}
