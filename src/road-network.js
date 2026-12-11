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

  reachableFrom(position){
    const {edge,t}=position,seen=new Uint8Array(this.points.length),queue=[];
    function add(node){if(!seen[node]){seen[node]=1;queue.push(node);}}
    if(edge.forward||t===1)add(edge.b);
    if(edge.backward||t===0)add(edge.a);
    for(let i=0;i<queue.length;i++)for(const option of this.outgoing[queue[i]])add(option.next);
    return candidate=>candidate===edge||(candidate.forward&&seen[candidate.a])||(candidate.backward&&seen[candidate.b]);
  }

  route(start, goal, limit) {
    // A* stores one predecessor per node instead of copying a path at each fork.
    const queue=[], bestAt=new Map();
    const destination=this.point(goal.edge,goal.t);
    let best=limit, final=null;
    function finish(cost,entry,leg){
      if(cost<=best){best=cost;final={entry,leg};}
    }
    const visit=(node,cost,parent,leg)=>{
      const rank=cost+distanceMetres(this.points[node],destination);
      if(rank>best+1e-5 || cost>=(bestAt.get(node)?.cost??Infinity))return;
      const entry={node,cost,rank,parent,leg};
      bestAt.set(node,entry);
      let i=queue.length;
      queue.push(entry);
      while(i>0){
        const p=(i-1)>>1;
        if(queue[p].rank<=rank)break;
        queue[i]=queue[p];i=p;
      }
      queue[i]=entry;
    };
    function pop(){
      const first=queue[0],last=queue.pop();
      if(!queue.length)return first;
      let i=0;
      while(2*i+1<queue.length){
        let child=2*i+1;
        if(child+1<queue.length&&queue[child+1].rank<queue[child].rank)child++;
        if(queue[child].rank>=last.rank)break;
        queue[i]=queue[child];i=child;
      }
      queue[i]=last;
      return first;
    }
    if(start.edge===goal.edge){
      const sign=goal.t>=start.t?1:-1;
      if(goal.t===start.t||(sign===1?start.edge.forward:start.edge.backward))
        finish(Math.abs(goal.t-start.t)*start.edge.length,null,{edge:start.edge,sign,end:goal.t});
    }
    if(start.edge.forward||start.t===1)visit(start.edge.b,(1-start.t)*start.edge.length,null,start.t===1?null:{edge:start.edge,sign:1,end:1});
    if(start.edge.backward||start.t===0)visit(start.edge.a,start.t*start.edge.length,null,start.t===0?null:{edge:start.edge,sign:-1,end:0});
    while(queue.length){
      const entry=pop(),{node,cost}=entry;
      if(entry.rank>best+1e-5)break;
      if(bestAt.get(node)!==entry)continue;
      if(node===goal.edge.a&&(goal.edge.forward||goal.t===0))
        finish(cost+goal.t*goal.edge.length,entry,goal.t===0?null:{edge:goal.edge,sign:1,end:goal.t});
      if(node===goal.edge.b&&(goal.edge.backward||goal.t===1))
        finish(cost+(1-goal.t)*goal.edge.length,entry,goal.t===1?null:{edge:goal.edge,sign:-1,end:goal.t});
      for(const {edge,sign,next} of this.outgoing[node])
        visit(next,cost+edge.length,entry,{edge,sign,end:sign===1?1:0});
    }
    if(!final)return null;
    const legs=final.leg?[final.leg]:[];
    for(let entry=final.entry;entry;entry=entry.parent)if(entry.leg)legs.push(entry.leg);
    return legs.reverse();
  }
}
