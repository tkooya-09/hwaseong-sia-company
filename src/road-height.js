const clamp=t=>Math.max(0,Math.min(1,t));
export function elevation(e,t){
 if(!e?.rise||!(e.length>0))return 0;
 const left=e.rise[0]+t*e.length,right=e.rise[1]+(1-t)*e.length;
 // Round off the meeting point of the two ramps without altering either endpoint.
 const radius=Math.min(24,(left+right)/2);
 const blend=radius-Math.abs(left-right)/2;
 const d=Math.min(left,right)-(blend>0?blend*blend/(2*radius):0);
 const f=clamp(d/72);
 return e.level*6.6*f*f*(3-2*f);
}
export function slope(e,t,sign){
 if(!(e?.length>0))return 0;
 const delta=Math.min(.1,2/e.length),a=clamp(t-delta),b=clamp(t+delta);
 return Math.atan2(sign*(elevation(e,b)-elevation(e,a)),e.length*(b-a));
}
