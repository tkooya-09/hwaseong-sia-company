import {landColors} from './district-survey.js';
import * as T from './game/three.module.js';

const west=(127.032-127.097)*88600,north=(37.2-37.252)*111195;
const width=(127.158-127.032)*88600,depth=(37.252-37.136)*111195;
export const imageryBounds={west,north,width,depth};

export function imageryUV(x,z,{west,north,width,depth}=imageryBounds){return [(x-west)/width,1-(z-north)/depth];}
export function covered(ring,{west,north,width,depth}=imageryBounds){
 return ring.every(([x,z])=>x>=west&&x<=west+width&&z>=north&&z<=north+depth);
}

export async function loadImagery(renderer,region){
 const loader=new T.ImageLoader(),folder=region?'./assets/byeongjeom/':'./assets/dongtan/satellite/';
 const [w,h]=region?[1600,1600]:[2920,3425],grid=region?2:4;
 const canvas=document.createElement('canvas');
 const cap=Math.min(renderer.capabilities.maxTextureSize,matchMedia('(max-width:650px)').matches?2048:4096);
 const scale=Math.min(1,cap/Math.max(w,h));
 canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
 const ctx=canvas.getContext('2d');
 await Promise.all(Array.from({length:grid*grid},async (_,i)=>{
  const row=Math.floor(i/grid),col=i%grid,img=await loader.loadAsync(folder+row+'-'+col+'.webp?v=20261122');
  const x=Math.round(Math.floor(col*w/grid)*scale),y=Math.round(Math.floor(row*h/grid)*scale);
  const right=Math.round(Math.floor((col+1)*w/grid)*scale),bottom=Math.round(Math.floor((row+1)*h/grid)*scale);
  ctx.drawImage(img,x,y,right-x,bottom-y);
 }));
 const texture=new T.CanvasTexture(canvas);
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const response=await fetch(folder+'relief.i16.gz');
 if(!response.ok)throw Error('동탄 고도 자료');
 const heights=new Int16Array(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 if(heights.length!==384*384)throw Error('동탄 고도 자료 크기');
 const altitude=(u,v)=>heights[T.MathUtils.clamp(Math.round(v*384-.5),0,383)*384+T.MathUtils.clamp(Math.round(u*384-.5),0,383)]*.5;
 return {texture,canvas,altitude,bounds:region||imageryBounds};
}

// Keep the original image available for navigation and roof textures.
function landCoverTexture(imagery,data){
 const canvas=document.createElement('canvas');
 canvas.width=imagery.canvas.width;canvas.height=imagery.canvas.height;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle='#c6d4ae';ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.globalAlpha=.075;ctx.drawImage(imagery.canvas,0,0);ctx.globalAlpha=1;
 const {west,north,width,depth}=imagery.bounds;
 ctx.scale(canvas.width/width,canvas.height/depth);ctx.translate(-west,-north);
 function polygons(rings,color){
  ctx.fillStyle=color;
  for(const ring of rings){
   if(ring.length<3)continue;
   ctx.beginPath();ctx.moveTo(...ring[0]);
   for(let i=1;i<ring.length;i++)ctx.lineTo(...ring[i]);
   ctx.closePath();ctx.fill();
  }
 }
 for(const [kind,ring] of data.surveyLand||[]){
  polygons([ring],landColors[kind]);
  // Keep the satellite variation clipped to the recorded parcel.
  if(kind==='farmland'||kind==='orchard'||kind==='allotments'){
   ctx.save();ctx.clip();ctx.globalAlpha=.23;
   ctx.drawImage(imagery.canvas,west,north,width,depth);ctx.restore();
  }
 }
 polygons(data.parks,'#9fb58c');
 const vegetation={wood:'#78966e',forest:'#78966e',orchard:'#91a879',scrub:'#99ab82',grass:'#aabf91'};
 for(const [,kind,rows] of data.green.patches){
  if(kind==='wood'||kind==='forest'){
   // Nearby samples belong to the same canopy. Preserve wider clearings.
   for(const [z,...runs] of rows)for(let i=0;i<runs.length;){
    const start=runs[i];let end=start+runs[i+1];i+=2;
    while(i<runs.length&&runs[i]-end<=3){end=runs[i]+runs[i+1];i+=2;}
    for(let x=start;x<end;){
     const next=Math.min(end,x+5);
     const shade=Math.round(7*Math.sin(x*.09+z*.03)+4*Math.cos(z*.12-x*.04));
     ctx.fillStyle='rgb('+(83+shade)+','+(132+shade)+','+(86+shade)+')';
     ctx.fillRect(x*4-3,z*4-3,(next-x)*4+2,6);x=next;
    }
   }
   continue;
  }
  ctx.fillStyle=vegetation[kind]||'#acbb91';
  for(const [z,...runs] of rows)for(let i=0;i<runs.length;i+=2)
   ctx.fillRect(runs[i]*4-2,z*4-2,runs[i+1]*4,4);
 }
 polygons(data.water,'#87acb3');
 const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
 texture.anisotropy=imagery.texture.anisotropy;return texture;
}

// Measure clearance from geometry that still uses the flat driving datum.
function groundClearance(data,bounds,steps){
 const n=steps+1,{west,north,width,depth}=bounds,dx=width/steps,dz=depth/steps;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=n;
 const ctx=canvas.getContext('2d');
 ctx.setTransform(1/dx,0,0,1/dz,.5-west/dx,.5-north/dz);
 ctx.lineJoin=ctx.lineCap='round';
 const margin=2*Math.hypot(dx,dz);
 function mark(points,width,fill=false){
  if(!points.length)return;
  ctx.beginPath();ctx.moveTo(...points[0]);
  for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);
  if(fill){ctx.closePath();ctx.fill();}
  ctx.lineWidth=width+margin;ctx.stroke();
 }
 for(const [,nodes,w] of data.roads)mark(nodes.map(i=>data.points[i]),w||7);
 for(const [ring,,synthetic] of data.buildings)if(!synthetic)mark(ring,0,true);
 for(const ring of data.water)mark(ring,0,true);
 for(const [a,b] of data.paths||[])mark([a,b],3);
 for(const stream of data.streams||[])for(const line of stream.lines)mark(line,stream.width||4);
 const pixels=ctx.getImageData(0,0,n,n).data;
 const dist=new Float32Array(n*n),diag=Math.hypot(dx,dz);
 for(let i=0;i<dist.length;i++)dist[i]=pixels[i*4+3]?0:Infinity;
 for(const dir of [1,-1])for(let k=0;k<dist.length;k++){
  const i=dir===1?k:dist.length-1-k,col=i%n,j=i-dir*n;
  const left=col-dir>=0&&col-dir<n,right=col+dir>=0&&col+dir<n;
  if(left)dist[i]=Math.min(dist[i],dist[i-dir]+dx);
  if(j>=0&&j<dist.length)dist[i]=Math.min(dist[i],dist[j]+dz,left?dist[j-dir]+diag:Infinity,right?dist[j+dir]+diag:Infinity);
 }
 return dist;
}

export function terrain(scene,imagery,data){
 const {west,north,width,depth}=imagery.bounds,steps=384,n=steps+1;
 const clearance=groundClearance(data,imagery.bounds,steps);
 const geo=new T.PlaneGeometry(width,depth,steps,steps);geo.rotateX(-Math.PI/2);
 geo.translate(west+width/2,0,north+depth/2);
 const pos=geo.attributes.position,h=new Float32Array(n*n);
 for(let i=0;i<h.length;i++){
  if(clearance[i]>0){
   const u=(i%n)/steps,v=Math.floor(i/n)/steps,alt=imagery.altitude(u,v);
   let base=alt;
   for(const radius of [300,650,1100])for(let j=0;j<8;j++){
    const angle=j*Math.PI/4;
    base=Math.min(base,imagery.altitude(u+radius*Math.cos(angle)/width,v+radius*Math.sin(angle)/depth));
   }
   h[i]=Math.min(alt-base,clearance[i]*.48);
  }
  pos.setY(i,h[i]-.025);
 }
 geo.computeVertexNormals();
 const mat=new T.MeshLambertMaterial({map:landCoverTexture(imagery,data)});
 const ground=new T.Mesh(geo,mat);ground.receiveShadow=true;scene.add(ground);
 // Interpolate the same two triangles as PlaneGeometry for vegetation and the overview camera.
 return (x,z)=>{
  const u=T.MathUtils.clamp((x-west)/width*steps,0,steps),v=T.MathUtils.clamp((z-north)/depth*steps,0,steps);
  const col=Math.min(steps-1,Math.floor(u)),row=Math.min(steps-1,Math.floor(v)),i=row*n+col;
  const a=u-col,b=v-row;
  return a+b<=1?h[i]*(1-a-b)+h[i+1]*a+h[i+n]*b:h[i+n+1]*(a+b-1)+h[i+1]*(1-b)+h[i+n]*(1-a);
 };
}
