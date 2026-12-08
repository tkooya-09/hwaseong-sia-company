// Gameplay district extension, not a cadastral or administrative boundary.
export const DONGTAN_DISTRICT=[[1010,180],[1325,180],[1325,610],[1030,610],[1010,430]];
export const DONGTAN_STREETS=[
 [[980,272],[1310,272]],[[1080,430],[1310,430]],[[950,595],[1310,595]],
 [[1310,272],[1310,595]],[[1195,272],[1195,595]],[[1080,390],[1080,595]],[[980,272],[980,390],[950,595]],
 [[1100,254],[1100,272]],[[1210,269],[1210,272]],[[1148,342],[1148,390]],
 [[1250,386],[1250,430]],[[1235,519],[1195,519]],[[1082,337],[1080,390]],
 [[1080,494],[1195,494]],[[1080,576],[1195,576]],[[1172,535],[1195,535]]
];
export function distanceToSegments(x,y,points){let d=Infinity;for(let i=1;i<points.length;i++){const [a,b]=points[i-1],[c,e]=points[i],dx=c-a,dy=e-b,t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1)));d=Math.min(d,Math.hypot(x-a-t*dx,y-b-t*dy))}return d}
export function onDongtanStreet(x,y,pad=16){return DONGTAN_STREETS.some(p=>distanceToSegments(x,y,p)<pad)}
export function drawDongtanStreets(g){g.save();g.lineCap='round';g.lineJoin='round';for(const pts of DONGTAN_STREETS){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.strokeStyle='#d6d5cb';g.lineWidth=23;g.stroke();g.strokeStyle='#788087';g.lineWidth=13;g.stroke();g.strokeStyle='#eee9d1';g.lineWidth=.8;g.setLineDash([7,9]);g.stroke();g.setLineDash([])}for(const [x,y]of [[1195,430],[1080,430],[1195,494],[1195,576]]){g.fillStyle='#eeeade';for(let i=-3;i<=3;i++)g.fillRect(x-5,y+i*3,10,1.5)}g.restore()}
export function overlapsObstacle(x,z,b,pad=.36){if(b.rx&&b.rz)return ((x-b.x)/(b.rx+pad))**2+((z-b.z)/(b.rz+pad))**2<1;return b.r?Math.hypot(x-b.x,z-b.z)<b.r+pad:Math.abs(x-b.x)<b.w+pad&&Math.abs(z-b.z)<b.d+pad}
// Substeps prevent fast movement from crossing thin walls; axis sliding keeps corners usable.
export function moveOnGround(pos,dx,dz,allowed){const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.18));for(let i=0;i<n;i++){const x=pos.x+dx/n,z=pos.z+dz/n;if(allowed(x,z)){pos.x=x;pos.z=z}else{if(allowed(x,pos.z))pos.x=x;if(allowed(pos.x,z))pos.z=z}}return pos}
