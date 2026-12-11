import {distanceMetres} from './twin-data.js';

const radians = Math.PI / 180;
const bearing = (a, b) => Math.atan2((b[0] - a[0]) * Math.cos(a[1] * radians), b[1] - a[1]);
export const turnAngle = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

export class RoadNetwork {
  constructor({points, ways}) {
    this.points = points;
    this.edges = [];
    this.outgoing = points.map(() => []);
    for (const [direction, nodes] of ways) {
      for (let i = 1; i < nodes.length; i++) {
        const a = nodes[i - 1], b = nodes[i];
        const length = distanceMetres(points[a], points[b]);
        if (length < .01) continue;
        const edge = {a, b, length, heading: bearing(points[a], points[b]), forward: direction >= 0, backward: direction <= 0};
        this.edges.push(edge);
        if (edge.forward) this.outgoing[a].push({edge, sign: 1, next: b});
        if (edge.backward) this.outgoing[b].push({edge, sign: -1, next: a});
      }
    }
    if (!this.edges.length) throw Error('Empty road network');
  }

  point(edge, t) {
    const a = this.points[edge.a], b = this.points[edge.b];
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  }

  nearest(point, limit, eligible) {
    const cosine = Math.cos(point[1] * radians);
    let best = null;
    for (const edge of this.edges) {
      const a = this.points[edge.a], b = this.points[edge.b];
      const margin = limit / 85000;
      if (point[0] < Math.min(a[0], b[0]) - margin || point[0] > Math.max(a[0], b[0]) + margin ||
          point[1] < Math.min(a[1], b[1]) - margin || point[1] > Math.max(a[1], b[1]) + margin) continue;
      if (eligible && !eligible(edge)) continue;
      const dx = (b[0] - a[0]) * cosine, dy = b[1] - a[1];
      const t = Math.max(0, Math.min(1, ((point[0] - a[0]) * cosine * dx + (point[1] - a[1]) * dy) / (dx * dx + dy * dy)));
      const distance = distanceMetres(point, this.point(edge, t));
      if (distance <= limit && (!best || distance < best.distance)) best = {edge, t, distance};
    }
    return best;
  }

  route(start, goal, limit) {
    const queue = [], distances = new Map();
    let best = limit, result = null;
    const finish = (cost, path) => {
      if (cost <= best) { best = cost; result = path; }
    };
    const visit = (node, cost, path) => {
      if (cost >= best || cost >= (distances.get(node) ?? Infinity)) return;
      distances.set(node, cost);
      queue.push({node, cost, path});
    };
    if (start.edge === goal.edge) {
      const sign = goal.t >= start.t ? 1 : -1;
      if (goal.t === start.t || (sign === 1 ? start.edge.forward : start.edge.backward)) {
        finish(Math.abs(goal.t - start.t) * start.edge.length, [{edge: start.edge, sign, end: goal.t}]);
      }
    }
    if (start.edge.forward || start.t === 1) visit(start.edge.b, (1 - start.t) * start.edge.length, start.t === 1 ? [] : [{edge: start.edge, sign: 1, end: 1}]);
    if (start.edge.backward || start.t === 0) visit(start.edge.a, start.t * start.edge.length, start.t === 0 ? [] : [{edge: start.edge, sign: -1, end: 0}]);
    while (queue.length) {
      queue.sort((a, b) => b.cost - a.cost);
      const {node, cost, path} = queue.pop();
      if (cost >= best || cost !== distances.get(node)) continue;
      if (node === goal.edge.a && (goal.edge.forward || goal.t === 0)) {
        finish(cost + goal.t * goal.edge.length, goal.t === 0 ? path : [...path, {edge: goal.edge, sign: 1, end: goal.t}]);
      }
      if (node === goal.edge.b && (goal.edge.backward || goal.t === 1)) {
        finish(cost + (1 - goal.t) * goal.edge.length, goal.t === 1 ? path : [...path, {edge: goal.edge, sign: -1, end: goal.t}]);
      }
      for (const {edge, sign, next} of this.outgoing[node]) visit(next, cost + edge.length, [...path, {edge, sign, end: sign === 1 ? 1 : 0}]);
    }
    return result;
  }
}
