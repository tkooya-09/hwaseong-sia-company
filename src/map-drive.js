import {MapWalker} from './map-motion.js';
import {distanceMetres} from './twin-data.js';
import {turnAngle} from './road-network.js';

export const SPORT_LIMIT = 320 / 3.6, BOOST_LIMIT = 480 / 3.6;
const radians = Math.PI / 180;
const headingOf = ({edge, sign}) => edge.heading + (sign === -1 ? Math.PI : 0);

export class MapDriver extends MapWalker {
  constructor(point, geometry, roads) {
    super(point, geometry);
    this.roads = roads;
    this.speed = 0;
    this.sign = 1;
    this.place(point);
  }

  halt() { this.speed = 0; this.target = null; this.moving = false; }

  place(point) {
    const position = this.roads.nearest(point, 100);
    if (!position) return false;
    this.halt();
    this.position = position;
    this.sign = position.edge.forward ? 1 : -1;
    this.heading = headingOf({...position, sign: this.sign});
    this.point = this.roads.point(position.edge, position.t);
    return true;
  }

  targetAt(point) {
    if (!this.position || distanceMetres(this.point, point) > 1500) return false;
    const goal = this.roads.nearest(point, 35);
    if (!goal) return false;
    const route = this.roads.route(this.position, goal, 2500);
    if (!route) return false;
    this.target = route;
    return true;
  }

  choose(choices, heading) {
    if (!choices.length) return null;
    return choices.reduce((best, choice) =>
      Math.abs(turnAngle(headingOf(choice), heading)) < Math.abs(turnAngle(headingOf(best), heading)) ? choice : best);
  }

  drive(dt, input = [0, 0], boost = false, bearing = 0, brake = false) {
    dt = Math.min(.1, Math.max(0, dt));
    this.moving = false;
    if (!dt || !this.position) return false;
    if (brake) this.target = null;
    const [x, y] = input;
    const manual = !brake && Boolean(x || y);
    if (manual) this.target = null;
    const desired = manual ? Math.atan2(x, y) + bearing * radians : this.heading;
    const limit = boost ? BOOST_LIMIT : SPORT_LIMIT;
    this.speed = Math.max(0, Math.min(limit, this.speed + dt * (manual || this.target ? 32 : brake ? -90 : -28)));
    let remaining = this.speed * dt;
    while (remaining > 1e-7) {
      const {edge, t} = this.position;
      let leg = this.target?.[0];
      if (this.target && !leg) { this.halt(); break; }
      if (!leg) {
        const choices = t === 0 ? this.roads.outgoing[edge.a] : t === 1 ? this.roads.outgoing[edge.b] : [
          ...(edge.forward ? [{edge, sign: 1}] : []),
          ...(edge.backward ? [{edge, sign: -1}] : [])
        ];
        const next = manual || t === 0 || t === 1 ? this.choose(choices, desired) : {edge, sign: this.sign};
        if (!next || (Math.abs(turnAngle(headingOf(next), desired)) > (manual ? 2.05 : 1.3))) { this.halt(); break; }
        leg = {...next, end: next.sign === 1 ? 1 : 0};
      }
      const from = leg.edge === edge ? t : leg.sign === 1 ? 0 : 1;
      const available = Math.abs(leg.end - from) * leg.edge.length;
      const travel = Math.min(available, remaining);
      const nextT = travel === available ? leg.end : from + leg.sign * travel / leg.edge.length;
      this.position = {edge: leg.edge, t: nextT};
      this.sign = leg.sign;
      this.heading = headingOf(leg);
      this.point = this.roads.point(leg.edge, nextT);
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
