import * as T from './game/three.module.js';
import {headlights} from './road-levels.js?v=sky6';

export function beamStrength(previous,dt,edge,height,night,weather,wet){
 if(edge?.level<0||headlights(night,height,weather)||wet||weather==='fog'||weather==='snow')return 1;
 return Math.max(0,previous-dt/0.85);
}

// A single low beam follows the pitch and yaw even when the cockpit hides the car.
export function lowBeam(car,indicator){
 const lamp=new T.SpotLight(0xfff3df,0,46,.37,.62,1.65);
 const mount=new T.Group();
 lamp.position.set(0,.66,2.15);
 lamp.target.position.set(.35,-.83,19);
 mount.add(lamp,lamp.target);
 let power=0;
 return (scene,dt,edge,height,night,weather,wet)=>{
  if(mount.parent!==scene)scene.add(mount);
  power=beamStrength(power,dt,edge,height,night,weather,wet);
  mount.position.copy(car.position);mount.quaternion.copy(car.quaternion);
  lamp.intensity=power*(night?175:230);
  indicator.hidden=!power;
  return power;
 };
}
