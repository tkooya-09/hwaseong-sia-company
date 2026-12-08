// Six offices, three on each side of a central corridor and stairwell.
export const ROOMS_PER_ZONE=6;
export const ROOM_SCALE=.65;
export const ROOM_ROWS=[-18,0,18];
export const INDOOR_BOUNDS={minX:-17.3,maxX:17.3,minZ:-26.3,maxZ:26.3};
export const EYE_HEIGHT=1.72;
export const STAIR_RISE=4.4;
export const STAIR_LENGTH=8.8;
export const STAIR_X=1.15;
export const CORRIDOR_SPAWN={x:0,z:24};
export function layoutFor(id){return id==='cityhall'?{halfWidth:16,back:-17,front:9,centerX:11.8,rows:[-23,0,23],halfX:24,halfZ:35,bounds:{minX:-23.3,maxX:23.3,minZ:-34.3,maxZ:34.3},spawn:{x:0,z:32},gateZ:33}:{halfWidth:12,back:-13,front:7,centerX:8.6,rows:ROOM_ROWS,halfX:18,halfZ:28,bounds:INDOOR_BOUNDS,spawn:CORRIDOR_SPAWN,gateZ:25.5}}
export function roomPose(room){const l=layoutFor(room.buildingId);return {x:room.side?l.centerX:-l.centerX,z:l.rows[room.row??0],yaw:room.side?-Math.PI/2:Math.PI/2}}
export function roomPoint(room,x,z){const p=roomPose(room),c=Math.cos(p.yaw),s=Math.sin(p.yaw);return {x:p.x+(c*x+s*z)*ROOM_SCALE,z:p.z+(-s*x+c*z)*ROOM_SCALE}}
export function roomLocal(room,x,z){const p=roomPose(room),c=Math.cos(p.yaw),s=Math.sin(p.yaw),dx=(x-p.x)/ROOM_SCALE,dz=(z-p.z)/ROOM_SCALE;return {x:c*dx-s*dz,z:s*dx+c*dz}}
export function roomObstacle(room,o){const p=roomPoint(room,o.x,o.z);return {...p,w:o.d*ROOM_SCALE,d:o.w*ROOM_SCALE}}
export function stairHeight(x,z,floor,levels){
 if(Math.abs(z)>4.4)return 0;
 if(x<-.22&&x>-2.08&&floor<levels-1)return (4.4-z)/STAIR_LENGTH*STAIR_RISE;
 if(x>.22&&x<2.08&&floor>0)return -(z+4.4)/STAIR_LENGTH*STAIR_RISE;
 return 0;
}
export function stairTransition(x,z,floor,levels){
 if(x<-.22&&x>-2.08&&z< -4.15&&z> -4.8&&floor<levels-1)return 1;
 if(x>.22&&x<2.08&&z>4.15&&z<4.8&&floor>0)return -1;
 return 0;
}
export function stairRoute(direction){const x=direction>0?-STAIR_X:STAIR_X;return {entry:{x,z:direction>0?5.3:-5.3},end:{x,z:direction>0?-4.3:4.3}}}
