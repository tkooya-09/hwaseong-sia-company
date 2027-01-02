import * as T from './game/three.module.js'

export function canvasMap(w,h,draw){
 const canvas=document.createElement('canvas')
 canvas.width=w;canvas.height=h
 draw(canvas.getContext('2d'),w,h)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 return map
}
export const fract=n=>n-Math.floor(n)
export const noise=i=>fract(Math.sin(i*12.487+43.47)*43758.5453)
export function reflections(night=false){
 // Static equirectangular light probe. PMREM is shared by every piece of paint/glass.
 const env=canvasMap(1024,512,(g,w,h)=>{
  const sky=g.createLinearGradient(0,0,0,h)
  for(const [i,c] of (night?['#0f1937','#274376','#765370','#0a1124','#141d29']:['#477bb0','#89c1f6','#ffffff','#43494e','#928c82']).entries())
   sky.addColorStop([0,.29,.495,.56,1][i],c)
  g.fillStyle=sky;g.fillRect(0,0,w,h)
  for(let i=0;i<105;i++){
   const x=i*10,y=235-noise(i)*116
   if(noise(i+309)>.73)continue
   g.fillStyle=['#20343e','#354354','#678196','#2e3f48'][i%4];g.fillRect(x,y,28,288-y)
   for(let a=x;a<x+27;a+=7)for(let b=y+3;b<266;b+=9){
    g.fillStyle=noise(b+a)>.79?(night?'#ffde9f':'#d3e8f4'):'#7894a5'
    g.fillRect(a,b,6,6)
   }
  }
  for(let i=0;i<160;i++){
   g.fillStyle=['#254124','#152b23','#537327','#243422'][i%4]
   g.beginPath();g.arc(noise(i)*w,239+noise(i+14)*28,5+noise(i+800)*17,0,Math.PI*2);g.fill()
  }
  g.fillStyle='#fff';for(let i=0;i<5;i++)g.fillRect(i*210+10,110+45*noise(i),80,10)
 })
 env.mapping=T.EquirectangularReflectionMapping
 return env
}

export function daylight(scene,renderer,mode,evening){
 const dark=mode==='night',wet=mode==='rain'||mode==='snow',dusk=!dark&&!wet&&evening
 const sky=dark?['#070f25','#102748','#874e64']:wet?['#5d6b77','#b1c2cf','#cfdae4']:dusk?['#5689cf','#f5baa1','#ffdaa7']:['#156acf','#85c6f6','#edf3ef']
 scene.environment=reflections(dark)
 scene.fog=new T.FogExp2(sky[2],wet?.007:dark?.0035:.0038)
 const light=new T.HemisphereLight(dark?0xa8bdf9:0xd6e8ff,dark?0x886373:0xad9e90,dark?.85:wet?2:1.32)
 const sun=new T.DirectionalLight(dark?0xb3cffb:dusk?0xffbd77:0xffefd1,dark?.58:wet?.8:dusk?3.12:3.51)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-25,right:25,bottom:-29,top:29,near:1,far:175})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.bias=-.00016;sun.shadow.normalBias=.021
 scene.add(light,sun,sun.target)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 const skyDome=new T.Mesh(new T.SphereGeometry(610,48,24),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{zen:{value:new T.Color(sky[0])},mid:{value:new T.Color(sky[1])},low:{value:new T.Color(sky[2])},power:{value:dark?.1:wet?.17:1}},
  vertexShader:`varying vec3 ray;
   void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform vec3 low,mid,zen;uniform float power;varying vec3 ray;
   float h(vec2 p){return fract(sin(dot(p,vec2(43.22,87.613)))*4253.46);}
   float n(vec2 x){
    vec2 u=fract(x),i=floor(x);u=u*u*(3.-2.*u);
    return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+1.),u.x),u.y);
   }
   void main(){
    vec3 d=normalize(ray);
    vec3 sky=mix(mix(low,mid,smoothstep(-.045,.29,d.y)),zen,smoothstep(.16,.95,d.y));
    vec2 cloud=d.xz/max(.055,d.y)*2.1;cloud.y*=1.6;
    float f=.48*n(cloud)+.28*n(cloud*2.07)+.15*n(cloud*4.35)+.09*n(cloud*9.2);
    sky=mix(sky,vec3(.99,.98,.93),.8*power*smoothstep(.52,.78,f)*smoothstep(.04,.17,d.y));
    float v=max(0.,dot(d,normalize(vec3(-.72,.62,-.3))));
    gl_FragColor=vec4(sky+power*vec3(1.,.9,.76)*(.4*pow(v,13.)+.8*pow(v,380.)),1.);
    #include <colorspace_fragment>
   }`
 }))
 skyDome.frustumCulled=false;skyDome.renderOrder=-100
 scene.add(skyDome)
 return (camera,p)=>{
  skyDome.position.copy(camera.position)
  const snap=50/sun.shadow.mapSize.x
  sun.target.position.set(Math.round(p.x/snap)*snap,Math.round(p.y/snap)*snap,Math.round(p.z/snap)*snap)
  sun.position.copy(sun.target.position).add(new T.Vector3(-43,dusk?39:70,14))
 }
}
