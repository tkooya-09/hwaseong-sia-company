import {distanceMetres} from './twin-data.js';
const R=6371008.8,rad=Math.PI/180;
function inRing([x,y],ring){let inside=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [a,b]=ring[i],[c,d]=ring[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;}return inside;}
export function insideCity(point,geometry){const polygons=geometry?.type==='Polygon'?[geometry.coordinates]:geometry?.type==='MultiPolygon'?geometry.coordinates:[];return polygons.some(rings=>inRing(point,rings[0])&&!rings.slice(1).some(hole=>inRing(point,hole)));}
export function offsetMetres(p,east,north){return [p[0]+east/(R*Math.cos(p[1]*rad))/rad,p[1]+north/R/rad];}
export class MapWalker{
 constructor(point,geometry){this.point=[...point];this.geometry=geometry;this.heading=0;this.distance=0;this.target=null;this.moving=false;}
 place(point){if(!insideCity(point,this.geometry))return false;this.point=[...point];this.target=null;this.moving=false;return true;}
 targetAt(point){if(!insideCity(point,this.geometry)||distanceMetres(this.point,point)>300)return false;this.target=[...point];return true;}
 step(dt,input=[0,0],speed=3,bearing=0){
  this.moving=false;dt=Math.min(.1,Math.max(0,dt));let [x,y]=input;
  if(x||y){this.target=null;const n=Math.hypot(x,y),a=bearing*rad;[x,y]=[(x*Math.cos(a)+y*Math.sin(a))/n,(-x*Math.sin(a)+y*Math.cos(a))/n];}
  else if(this.target){const d=distanceMetres(this.point,this.target);if(d<.15){this.target=null;return false;}x=(this.target[0]-this.point[0])*Math.cos(this.point[1]*rad);y=this.target[1]-this.point[1];const n=Math.hypot(x,y);x/=n;y/=n;speed=Math.min(speed,d/Math.max(dt,.001));}
  else return false;
  const next=offsetMetres(this.point,x*speed*dt,y*speed*dt);
  if(!insideCity(next,this.geometry)){this.target=null;return false;}
  this.heading=Math.atan2(x,y);this.distance+=distanceMetres(this.point,next);this.point=next;this.moving=true;return true;
 }
}
