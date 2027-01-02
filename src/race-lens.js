import * as T from './game/three.module.js'

// Only the 3D background goes through this pass. Keep the HUD crisp and the
// central chase car clear. Allocate the colour buffer only on fast HD runs.
export function lens(renderer){
 let target,material
 const screen=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const size=new T.Vector2()
 return (scene,eye,speed,enabled)=>{
  if(!enabled||speed<.01){
   renderer.render(scene,eye)
   return
  }
  renderer.getDrawingBufferSize(size)
  if(!target){
   target=new T.WebGLRenderTarget(size.x,size.y,{samples:Math.min(2,renderer.capabilities.maxSamples||0)})
   material=new T.ShaderMaterial({
    uniforms:{source:{value:target.texture},amount:{value:0}},
    depthTest:false,depthWrite:false,
    vertexShader:`varying vec2 st;
     void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`uniform sampler2D source;uniform float amount;varying vec2 st;
     void main(){
      vec2 d=st-vec2(.5,.54);
      float mask=smoothstep(.25,.63,length(d*vec2(1.16,1.)));
      vec2 v=d*mask*amount*.045;
      vec3 rgb=texture2D(source,st).rgb*2.;
      for(int i=1;i<=6;i++){
       rgb+=texture2D(source,clamp(st+v*float(i)/6.,0.,1.)).rgb;
      }
      gl_FragColor=vec4(rgb*(1.-.065*mask)/8.,1.);
      #include <colorspace_fragment>
     }`
   })
   screen.add(new T.Mesh(new T.PlaneGeometry(2,2),material))
  }
  target.setSize(size.x,size.y)
  material.uniforms.amount.value=speed
  renderer.setRenderTarget(target)
  renderer.render(scene,eye)
  renderer.setRenderTarget(null)
  renderer.render(screen,camera)
 }
}
