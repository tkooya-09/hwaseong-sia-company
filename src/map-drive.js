import {MapWalker,insideCity,offsetMetres} from './map-motion.js';
import {distanceMetres} from './twin-data.js';
export const SPORT_LIMIT=320/3.6,BOOST_LIMIT=480/3.6;
export class MapDriver extends MapWalker{
 constructor(point,geometry){super(point,geometry);this.speed=0;}
 halt(){this.speed=0;this.target=null;this.moving=false;}
 place(point){const ok=super.place(point);if(ok)this.halt();return ok;}
 targetAt(point){if(!insideCity(point,this.geometry)||distanceMetres(this.point,point)>1500)return false;this.target=[...point];return true;}
 drive(dt,input=[0,0],boost=false,bearing=0,brake=false){
  dt=Math.min(.1,Math.max(0,dt));this.moving=false;if(!dt)return false;
  let [x,y]=input,desired=null,distance=Infinity;
  if(brake)this.target=null;
  if((x||y)&&!brake){this.target=null;const a=bearing*Math.PI/180;desired=Math.atan2(x,y)+a;}
  else if(this.target&&!brake){distance=distanceMetres(this.point,this.target);if(distance<1){this.halt();return false;}desired=Math.atan2((this.target[0]-this.point[0])*Math.cos(this.point[1]*Math.PI/180),this.target[1]-this.point[1]);}
  const limit=boost?BOOST_LIMIT:SPORT_LIMIT;
  if(desired!==null){const delta=Math.atan2(Math.sin(desired-this.heading),Math.cos(desired-this.heading));if(this.speed<1)this.heading=desired;else this.heading+=Math.max(-1.8*dt,Math.min(1.8*dt,delta));
   // Slow for a sharp turn or the selected destination, then accelerate again.
   const turnLimit=limit/(1+Math.abs(delta)*1.8),desiredSpeed=Math.min(limit,turnLimit,Math.sqrt(2*40*Math.max(0,distance-.5)));
   this.speed=Math.max(0,Math.min(desiredSpeed,this.speed+32*dt));
  }else this.speed=Math.max(0,this.speed-(brake?90:28)*dt);
  if(this.speed<.1){this.speed=0;return false;}
  const travel=Math.min(this.speed*dt,distance),count=Math.max(1,Math.ceil(travel));
  // Check every metre so boost cannot jump across a narrow boundary or polygon hole.
  for(let i=0;i<count;i++){
   const next=offsetMetres(this.point,Math.sin(this.heading)*travel/count,Math.cos(this.heading)*travel/count);
   if(!insideCity(next,this.geometry)){this.halt();return false;}
   this.distance+=distanceMetres(this.point,next);this.point=next;
  }
  this.moving=true;return true;
 }
}
