import * as T from './game/three.module.js';

const west=(127.032-127.097)*88600,north=(37.2-37.252)*111195;
const width=(127.158-127.032)*88600,depth=(37.252-37.136)*111195;
export const imageryBounds={west,north,width,depth};

export function imageryUV(x,z){return [(x-west)/width,1-(z-north)/depth];}
export function covered(ring){
 return ring.every(([x,z])=>x>=west&&x<=west+width&&z>=north&&z<=north+depth);
}

export async function loadImagery(renderer){
 const loader=new T.ImageLoader(),folder='./assets/dongtan/satellite/';
 const canvas=document.createElement('canvas');
 const cap=Math.min(renderer.capabilities.maxTextureSize,matchMedia('(max-width:650px)').matches?2048:4096);
 const scale=Math.min(1,cap/3425);
 canvas.width=Math.round(2920*scale);canvas.height=Math.round(3425*scale);
 const ctx=canvas.getContext('2d');
 await Promise.all(Array.from({length:16},async (_,i)=>{
  const row=i>>2,col=i%4,img=await loader.loadAsync(folder+row+'-'+col+'.webp');
  const x=Math.round(Math.floor(col*2920/4)*scale),y=Math.round(Math.floor(row*3425/4)*scale);
  const right=Math.round(Math.floor((col+1)*2920/4)*scale),bottom=Math.round(Math.floor((row+1)*3425/4)*scale);
  ctx.drawImage(img,x,y,right-x,bottom-y);
 }));
 const texture=new T.CanvasTexture(canvas);
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const response=await fetch(folder+'relief.i16.gz');
 if(!response.ok)throw Error('동탄 고도 자료');
 const heights=new Int16Array(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 if(heights.length!==384*384)throw Error('동탄 고도 자료 크기');
 const altitude=(u,v)=>heights[T.MathUtils.clamp(Math.round(v*384-.5),0,383)*384+T.MathUtils.clamp(Math.round(u*384-.5),0,383)]*.5;
 return {texture,canvas,altitude};
}

export function terrain(scene,imagery){
 const geo=new T.PlaneGeometry(width,depth,192,192);geo.rotateX(-Math.PI/2);
 geo.translate(west+width/2,0,north+depth/2);
 const pos=geo.attributes.position;
 for(let i=0;i<pos.count;i++)pos.setY(i,imagery.altitude((pos.getX(i)-west)/width,(pos.getZ(i)-north)/depth));
 geo.computeVertexNormals();
 const focus={value:new T.Vector3()},mat=new T.MeshLambertMaterial({map:imagery.texture});
 // Fade in the measured skyline outside the flat driving and building simulation.
 mat.onBeforeCompile=shader=>{
  shader.uniforms.dongtanFocus=focus;
  shader.vertexShader='uniform vec3 dongtanFocus;\n'+shader.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\ntransformed.y=(position.y-dongtanFocus.y)*smoothstep(1050.,2000.,distance(position.xz,dongtanFocus.xz))-.025;');
 };
 const ground=new T.Mesh(geo,mat);ground.frustumCulled=false;ground.receiveShadow=true;scene.add(ground);
 return (x,z)=>focus.value.set(x,imagery.altitude((x-west)/width,(z-north)/depth),z);
}
