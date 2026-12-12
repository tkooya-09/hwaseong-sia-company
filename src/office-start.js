// Northbound carriageway beside Dongtan district office, just before the lights.
export const officeStart=[127.09618600454571,37.19678043448666];
export const nearStart=([lon,lat])=>Math.hypot((lon-officeStart[0])*88600,(lat-officeStart[1])*111195)<14;
export function officeRoute(network,driver,goal){
 const start=driver.position;
 if(!nearStart(driver.point)||Math.cos(driver.heading)<.94||driver.reverse)
  return network.route(start,goal,Infinity);
 const legs=[];
 let edge=start.edge,sign=driver.sign,travel=0;
 for(let i=0;i<10;i++){
  const from=i?(sign===1?0:1):start.t;
  const end=sign===1?1:0;
  if(edge===goal.edge&&(goal.t-from)*sign>=0)return [...legs,{edge,sign,end:goal.t}];
  legs.push({edge,sign,end});
  travel+=Math.abs(end-from)*edge.length;
  const exits=network.outgoing[sign===1?edge.b:edge.a].filter(e=>e.edge!==edge);
  if(travel>=100&&exits.length>1){
   const rest=network.route({edge,t:end},goal,Infinity);
   if(rest&&rest[0]?.edge!==edge)return legs.concat(rest);
  }
  const north=e=>Math.cos(e.edge.heading)*e.sign;
  const next=exits.sort((a,b)=>north(b)-north(a))[0];
  if(!next||north(next)<.84)break;
  edge=next.edge;sign=next.sign;
 }
 return network.route(start,goal,Infinity);
}
