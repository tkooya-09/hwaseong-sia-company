import {INDOOR_BOUNDS} from './interior-layout.js';
// A half-unit grid permits narrow door passages while avoiding desk and wall collisions.
export function indoorAllowed(x,z,obstacles,pad=.26){const bounds=obstacles.bounds||INDOOR_BOUNDS;if(x<bounds.minX||x>bounds.maxX||z<bounds.minZ||z>bounds.maxZ)return false;return !obstacles.some(o=>Math.abs(x-o.x)<o.w/2+pad&&Math.abs(z-o.z)<o.d/2+pad)}
export function findIndoorPath(start,end,obstacles){
 const step=.5,bounds=obstacles.bounds||INDOOR_BOUNDS,ox=Math.floor((bounds.minX-.5)/step)*step,oz=Math.floor((bounds.minZ-.5)/step)*step,cols=Math.ceil((bounds.maxX+.5-ox)/step)+1,rows=Math.ceil((bounds.maxZ+.5-oz)/step)+1,toCell=(x,z)=>[Math.max(0,Math.min(cols-1,Math.round((x-ox)/step))),Math.max(0,Math.min(rows-1,Math.round((z-oz)/step)))],point=(x,z)=>({x:x*step+ox,z:z*step+oz}),key=(x,z)=>z*cols+x;
 const [sx,sz]=toCell(start.x,start.z),[ex,ez]=toCell(end.x,end.z),open=[{x:sx,z:sz,g:0,f:0}],best=new Map([[key(sx,sz),0]]),parent=new Map();let goal=null;
 while(open.length){let k=0;for(let i=1;i<open.length;i++)if(open[i].f<open[k].f)k=i;const cur=open.splice(k,1)[0];if(cur.x===ex&&cur.z===ez){goal=cur;break}for(const [dx,dz]of [[1,0],[-1,0],[0,1],[0,-1]]){const x=cur.x+dx,z=cur.z+dz;if(x<0||x>=cols||z<0||z>=rows)continue;const p=point(x,z);if(!indoorAllowed(p.x,p.z,obstacles))continue;const id=key(x,z),g=cur.g+1;if(g>=(best.get(id)??Infinity))continue;best.set(id,g);parent.set(id,key(cur.x,cur.z));open.push({x,z,g,f:g+Math.abs(x-ex)+Math.abs(z-ez)})}}
 if(!goal)return [];const result=[];let id=key(ex,ez),first=key(sx,sz);while(id!==first){result.push(point(id%cols,Math.floor(id/cols)));id=parent.get(id);if(id===undefined)return []}return result.reverse();
}
