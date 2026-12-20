import {MapWalker} from './map-motion.js';
import {turnAngle} from './road-network.js';

export const SPORT_LIMIT = 320 / 3.6, BOOST_LIMIT = 480 / 3.6;
const radians = Math.PI / 180;
const headingOf = ({edge, sign}) => edge.heading + (sign === -1 ? Math.PI : 0);

export class MapDriver extends MapWalker {
  constructor(point, geometry, roads, initialHeading = 0) {
    super(point, geometry);
    this.roads = roads;
    this.speed = 0;
    this.sign = 1;
    this.heading = initialHeading;
    this.place(point);
  }

  halt() { this.speed = 0; this.target = null; this.moving = false; }

  place(point) {
    const position = this.roads.nearest(point, 100);
    if (!position) return false;
    this.halt();
    this.position = position;
    this.sign = position.edge.forward && position.edge.backward
      ? (Math.cos(position.edge.heading - this.heading) >= 0 ? 1 : -1)
      : position.edge.forward ? 1 : -1;
    this.heading = headingOf({...position, sign: this.sign});
    this.point = this.roads.point(position.edge, position.t);
    return true;
  }

  turnAround() {
    if (this.speed > .1 || !this.position) return false;
    const {edge} = this.position;
    if (!(edge.forward && edge.backward)) return false;
    this.halt();
    this.sign *= -1;
    this.heading = headingOf({edge, sign: this.sign});
    return true;
  }

  targetAt(point, nearbyRoadMetres=35) {
    if (!this.position) return false;
    let goal = this.roads.nearest(point, 35);
    let route = goal && this.roads.route(this.position, goal, Infinity);
    if(!route && nearbyRoadMetres>35){
      goal=this.roads.nearest(point,nearbyRoadMetres,this.roads.reachableFrom(this.position));
      route=goal && this.roads.route(this.position,goal,Infinity);
    }
    if (!route) return false;
    this.targetEnd=this.distance+route.reduce((length,leg,i)=>{
      const from=i===0&&leg.edge===this.position.edge?this.position.t:(leg.sign===1?0:1);
      return length+Math.abs(leg.end-from)*leg.edge.length;
    },0);
    this.target = route;
    return true;
  }

  choose(choices, heading) {
    if (!choices.length) return null;
    return choices.reduce((best, choice) =>
      Math.abs(turnAngle(headingOf(choice), heading)) < Math.abs(turnAngle(headingOf(best), heading)) ? choice : best);
  }

  drive(dt, input = [0, 0], boost = false, bearing = 0, brake = false, options = {}) {
    dt = Math.min(.1, Math.max(0, dt));
    this.moving = false;
    if (!dt || !this.position) return false;
    const [x, y] = input;
    brake ||= y < 0;
    if (brake) this.target = null;
    const manual = !brake && Boolean(x || y);
    if (manual) this.target = null;

    this.blocked = false;
    const limit = Math.min(boost ? BOOST_LIMIT : SPORT_LIMIT, options.speedLimit ?? Infinity);
    const acceleration = manual || this.target ? (options.acceleration ?? 32)
      : brake ? -(options.braking ?? 90) : -(options.coasting ?? 28);
    this.speed = Math.max(0, Math.min(limit, this.speed + dt * acceleration));
    let remaining = this.speed * dt;
    while (remaining > 1e-7) {
      const {edge, t} = this.position;
      let leg = this.target?.[0];
      if (this.target && !leg) { this.halt(); break; }
      if (!leg) {
        let next = {edge, sign: this.sign};
        if (t === (this.sign === 1 ? 1 : 0)) {
          const exits = this.roads.outgoing[t === 0 ? edge.a : edge.b]
            .filter(candidate => candidate.edge !== edge);
          // Forward follows the road through bends. Steering selects a branch.
          next = this.choose(exits, this.heading + (brake ? 0 : x) * Math.PI / 2);
          if (!next && options.returnAtDeadEnd && manual && edge.forward && edge.backward) {
            next = {edge, sign: -this.sign};
            this.speed = Math.min(this.speed, 5);
            remaining = Math.min(remaining, this.speed * dt);
          }
          if (!next) { this.halt(); this.blocked = true; break; }
        }
        leg = {...next, end: next.sign === 1 ? 1 : 0};
      }
      const from = leg.edge === edge ? t : leg.sign === 1 ? 0 : 1;
      const available = Math.abs(leg.end - from) * leg.edge.length;
      const travel = Math.min(available, remaining);
      const nextT = travel === available ? leg.end : from + leg.sign * travel / leg.edge.length;
      if(leg.edge!==edge||leg.sign!==this.sign)options.onTransition?.(edge,this.sign,leg.edge,leg.sign);
      this.position = {edge: leg.edge, t: nextT};
      this.sign = leg.sign;
      this.heading = headingOf(leg);
      this.point = this.roads.point(leg.edge, nextT);
      if(travel>0)options.onTravel?.(leg.edge);
      this.distance += travel;
      this.moving ||= travel > 0;
      remaining -= travel;
      if (travel === available && this.target) {
        this.target.shift();
        if (!this.target.length) { this.speed = 0; this.target = null; break; }
      }
    }
    return this.moving;
  }
}
