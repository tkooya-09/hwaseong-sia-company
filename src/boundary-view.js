// Makes the Hwaseong city boundary (OSM relation 2409173, simplified) easy to see while driving:
// a light curtain with a bright top band in 3D, a dashed line painted on the ground, "city limit"
// signs where roads cross it, and a shaded outside area on the minimap.
// The line is the public map boundary, not a surveyed legal boundary.
const STEP=15,HEIGHT=9,BAND=.9,COLOR='#e0337a';

function densify(points,step){
 const out=[];
 for(let i=0;i<points.length;i++){
  const [x0,z0]=points[i],[x1,z1]=points[(i+1)%points.length],len=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.ceil(len/step));
  for(let k=0;k<n;k++)out.push([x0+(x1-x0)*k/n,z0+(z1-z0)*k/n]);
 }
 return out;
}

/**
 * @param T three.js namespace
 * @param ring boundary [[lng,lat]]
 * @param local [lng,lat] -> [x,z]
 * @param ground (x,z) -> ground height
 * @param area {minX,maxX,minZ,maxZ}: only this part of the boundary is built
 * @param crossings road points [x,z] where a road meets the boundary
 */
export function boundaryScene(T,scene,ring,local,ground,area,crossings=[]){
 const pts=densify(ring.map(local),STEP),inArea=([x,z])=>x>=area.minX&&x<=area.maxX&&z>=area.minZ&&z<=area.maxZ;
 const curtain=[],band=[],paint=[];
 const quad=(list,a,b,c,d)=>list.push(...a,...b,...c,...a,...c,...d);
 for(let i=0;i<pts.length;i++){
  const p=pts[i],q=pts[(i+1)%pts.length];if(!inArea(p)&&!inArea(q))continue;
  const gp=ground(...p),gq=ground(...q);
  quad(curtain,[p[0],gp,p[1]],[q[0],gq,q[1]],[q[0],gq+HEIGHT-BAND,q[1]],[p[0],gp+HEIGHT-BAND,p[1]]);
  quad(band,[p[0],gp+HEIGHT-BAND,p[1]],[q[0],gq+HEIGHT-BAND,q[1]],[q[0],gq+HEIGHT,q[1]],[p[0],gp+HEIGHT,p[1]]);
  if(i%2===0){ // dashed ground line, 1.2 m wide
   const dx=q[0]-p[0],dz=q[1]-p[1],l=Math.hypot(dx,dz)||1,nx=-dz/l*.6,nz=dx/l*.6;
   quad(paint,[p[0]+nx,gp+.2,p[1]+nz],[q[0]+nx,gq+.2,q[1]+nz],[q[0]-nx,gq+.2,q[1]-nz],[p[0]-nx,gp+.2,p[1]-nz]);
  }
 }
 const group=new T.Group();group.name='hwaseong-boundary';
 const add=(list,material,order)=>{if(!list.length)return;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(list,3));const m=new T.Mesh(g,material);m.renderOrder=order;m.frustumCulled=false;group.add(m);};
 add(curtain,new T.MeshBasicMaterial({color:COLOR,transparent:true,opacity:.24,side:T.DoubleSide,depthWrite:false}),5);
 add(band,new T.MeshBasicMaterial({color:COLOR,side:T.DoubleSide}),6);
 add(paint,new T.MeshBasicMaterial({color:'#ffffff',polygonOffset:true,polygonOffsetFactor:-4}),4);
 // City-limit signs on both sides of every crossing road.
 const signTex=(text,sub)=>{const cv=document.createElement('canvas');cv.width=512;cv.height=192;const c=cv.getContext('2d');
  c.fillStyle='#0f5132';c.fillRect(0,0,512,192);c.strokeStyle='#ffffff';c.lineWidth=8;c.strokeRect(10,10,492,172);
  c.fillStyle='#ffffff';c.textAlign='center';c.font='900 64px "Malgun Gothic","Noto Sans KR",system-ui';c.fillText(text,256,92,470);
  c.font='700 34px "Malgun Gothic","Noto Sans KR",system-ui';c.fillText(sub,256,150,470);
  const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;return t;};
 const welcome=new T.MeshBasicMaterial({map:signTex('화성특례시','어서 오세요')}),bye=new T.MeshBasicMaterial({map:signTex('화성특례시 경계','안녕히 가세요')});
 const plate=new T.PlaneGeometry(4.2,1.6),post=new T.CylinderGeometry(.07,.07,3.4,6),postMat=new T.MeshLambertMaterial({color:'#8a9496'});
 for(const {point:[x,z],inward:[ix,iz]} of crossings){
  if(!inArea([x,z]))continue;const g=ground(x,z),side=[-iz,ix];
  const at=(s,a)=>[x+side[0]*s+ix*a,z+side[1]*s+iz*a];
  for(const [face,offset] of [[welcome,-4],[bye,4]]){ // seen by drivers entering / leaving
   const [px,pz]=at(6,offset),m=new T.Mesh(plate,face);m.position.set(px,g+3.4,pz);m.rotation.y=Math.atan2(face===welcome?-ix:ix,face===welcome?-iz:iz);group.add(m);
   for(const s of [-1.6,1.6]){const p=new T.Mesh(post,postMat);p.position.set(px+Math.cos(m.rotation.y)*s,g+1.7,pz-Math.sin(m.rotation.y)*s);group.add(p);}
  }
 }
 scene.add(group);
 return group;
}

/** Road edges that cross the boundary: point on the line and the direction into Hwaseong. */
export function boundaryCrossings(network,inside,local,minGap=80){
 const out=[];
 for(const e of network.edges){
  const a=network.points[e.a],b=network.points[e.b],ia=inside(a),ib=inside(b);if(ia===ib)continue;
  let lo=ia?a:b,hi=ia?b:a; // lo inside, hi outside
  for(let k=0;k<12;k++){const m=[(lo[0]+hi[0])/2,(lo[1]+hi[1])/2];if(inside(m))lo=m;else hi=m;}
  const p=local(lo),q=local(ia?a:b),o=local(ia?b:a),dx=q[0]-o[0],dz=q[1]-o[1],l=Math.hypot(dx,dz)||1;
  if(out.some(c=>Math.hypot(c.point[0]-p[0],c.point[1]-p[1])<minGap))continue;
  out.push({point:p,inward:[dx/l,dz/l]});
 }
 return out;
}

/** Minimap: shade everything outside Hwaseong and draw the boundary as a bold dashed line. */
export function drawBoundary(ctx,points,scale,view){
 if(!points?.length)return;
 ctx.save();
 ctx.beginPath();ctx.rect(view[0],view[1],view[2]-view[0],view[3]-view[1]);
 ctx.moveTo(...points[0]);for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);ctx.closePath();
 ctx.fillStyle='rgba(40,52,58,.28)';ctx.fill('evenodd');
 ctx.beginPath();ctx.moveTo(...points[0]);for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);ctx.closePath();
 ctx.lineJoin='round';ctx.strokeStyle='#ffffff';ctx.lineWidth=7/scale;ctx.stroke();
 ctx.strokeStyle=COLOR;ctx.lineWidth=4/scale;ctx.setLineDash([10/scale,6/scale]);ctx.stroke();
 ctx.restore();
}
