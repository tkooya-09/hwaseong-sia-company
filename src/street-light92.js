// One additive mesh per streamed block. No point lights, extra textures or timers.
export const shopLevel={value:1}
export function shopBrightness(hour){
 return hour>=1&&hour<6 ? .25:hour===0||hour===6 ? .46:hour===23 ? .72:1
}
export function lightBatch(T){
 const position=[],color=[],uv=[],index=[]
 function light(tint,power,kind,a,b,c,d){
  const base=position.length/3,shade=new T.Color(tint)
  for(const [i,p] of [a,b,c,d].entries()){
   position.push(...p)
   color.push(shade.r,shade.g,shade.b,power)
   uv.push(kind*2+Number(i===1||i===2),Number(i>=2))
  }
  index.push(base,base+1,base+2,base,base+2,base+3)
 }
 function attach(scene){
  if(!index.length)return
  const g=new T.BufferGeometry()
  for(const [name,values,n] of [['position',position,3],['color',color,4],['uv',uv,2]])
   g.setAttribute(name,new T.Float32BufferAttribute(values,n))
  g.setIndex(index)
  const m=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,
   side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false,fog:false})
  m.forceSinglePass=true
  m.customProgramCacheKey=()=> 'street-light92'
  m.onBeforeCompile=s=>{
   s.uniforms.shopLevel=shopLevel
   s.vertexShader='varying vec2 patchUV; varying float fadeRange;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
    patchUV=uv;
    fadeRange=1.-smoothstep(95.,320.,-mvPosition.z);`)
   s.fragmentShader='varying vec2 patchUV; varying float fadeRange; uniform float shopLevel;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float kind=floor(patchUV.x*.5);
    float x=patchUV.x-2.*kind,y=patchUV.y;
    float mask=1.;
    if(kind==1.) mask=(.4+.6*y)*(1.-.46*smoothstep(.34,.5,abs(x-.5)));
    if(kind==2.||kind==4.) mask=(1.-smoothstep(.06,.5,abs(x-.5)))*(1.-smoothstep(0.,1.,y));
    diffuseColor.a*=mask*fadeRange*(kind<2.5?shopLevel:1.);`)
  }
  const mesh=new T.Mesh(g,m)
  mesh.name='street-night-light'
  mesh.layers.set(1);scene.add(mesh)
  return mesh
 }
 return {light,attach}
}

// A 90 degree turn from the lamp arm puts the long axis along the carriageway.
export function streetPool(o,x,z,nx,nz){
 o.rotation.x=-Math.PI/2
 o.rotation.z=-Math.atan2(nz,nx)
 o.position.set(x+nx*2.34,.23,z+nz*2.34)
}
