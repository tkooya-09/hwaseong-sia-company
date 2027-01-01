import * as T from './game/three.module.js'
const unit=x=>Math.max(0,Math.min(1,x))

// A single draw call. Each puff stays where it left the rear tyre.
export function tyreCloud(group,wet,reduced){
 const size=reduced?24:84,geo=new T.BufferGeometry()
 const pos=new T.BufferAttribute(new Float32Array(size*3),3)
 const life=new T.BufferAttribute(new Float32Array(size),1)
 geo.setAttribute('position',pos);geo.setAttribute('life',life)
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,
  uniforms:{density:{value:wet?.17:.31}},
  vertexShader:`attribute float life; varying float fade;
  void main(){
   vec4 eye=modelViewMatrix*vec4(position,1.);
   gl_Position=projectionMatrix*eye;
   gl_PointSize=clamp((1.15-life)*670./max(1.,-eye.z),1.,135.);
   fade=life*smoothstep(1.,3.,-eye.z);
  }`,
  fragmentShader:`varying float fade;uniform float density;
  void main(){
   vec2 p=gl_PointCoord*2.-1.;
   float a=max(0.,1.-dot(p,p));
   gl_FragColor=vec4(.86,.89,.93,density*fade*a*a);
  }`})
 const cloud=new T.Points(geo,mat);cloud.frustumCulled=false;cloud.visible=false;group.add(cloud)
 let cursor=0,carry=0
 return (dt,p,height,r)=>{
  let live=false
  for(let j=0;j<size;j++){
   if(life.getX(j)<=0)continue
   life.setX(j,Math.max(0,life.getX(j)-dt*1.6))
   pos.setY(j,pos.getY(j)+dt*(.54+.18*(j%4)))
   live=true
  }
  const slip=unit((Math.abs(r.drift)-.12)*1.7)*unit((r.v-7)/14)
  carry+=dt*slip*(reduced?14:55)
  const h=p.h+r.drift*.39,c=Math.cos(h),s=Math.sin(h)
  while(carry>=1){
   carry--
   for(const sign of [-1,1]){
    const x=sign*.82+Math.random()*.24-.12,z=1.55+Math.random()*.45
    pos.setXYZ(cursor,p.x+c*x-s*z,height+.27,p.z+s*x+c*z)
    life.setX(cursor,.82+.18*Math.random());cursor=(cursor+1)%size;live=true
   }
  }
  cloud.visible=live
  if(live)pos.needsUpdate=life.needsUpdate=true
 }
}

export function drivetrain(speed,top,gear,ev){
 const speedRatio=unit(speed/top),limits=[.22,.38,.54,.7,.86,1]
 if(ev)return {gear:1,rpm:700+speedRatio*9800}
 while(gear<6&&speedRatio>limits[gear-1])gear++
 while(gear>1&&speedRatio<limits[gear-2]-.048)gear--
 return {gear,rpm:920+unit(speedRatio/limits[gear-1])*6540}
}

// Synthesized mechanical effects. No external samples.
export function motor(index,top){
 let ctx,master,base,harmonic,filter,wind,skid,thud,gear=1,lastHit=0,enabled=false
 const ev=index===5,rate=[2,2,4,3,1.5,1,2,4,3,5][index]
 function init(){
  ctx=new AudioContext()
  master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination)
  filter=ctx.createBiquadFilter();filter.frequency.value=430;filter.connect(master)
  function voice(type,level){
   const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;g.gain.value=level
   o.connect(g);g.connect(filter);o.start();return o.frequency
  }
  base=voice(ev?'sine':'sawtooth',.23);harmonic=voice('triangle',.12)
  const buffer=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),data=buffer.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  const noise=ctx.createBufferSource();noise.loop=true;noise.buffer=buffer;noise.start()
  function band(hz,q){
   const f=ctx.createBiquadFilter(),g=ctx.createGain()
   f.type='bandpass';f.frequency.value=hz;f.Q.value=q;g.gain.value=0
   noise.connect(f);f.connect(g);g.connect(master);return g.gain
  }
  wind=band(670,.6);skid=band(2650,4);thud=band(125,.6)
 }
 function mute(){
  if(!master)return
  master.gain.cancelScheduledValues(ctx.currentTime)
  master.gain.setTargetAtTime(0,ctx.currentTime,.012)
 }
 return {
  toggle(){
   if(enabled){enabled=false;mute();return false}
   try{if(!ctx)init();ctx.resume().catch(mute);enabled=true;return true}
   catch{return null}
  },mute,
  update(r,gas){
   const drive=drivetrain(r.v,top,gear,ev),shift=gear!==drive.gear
   gear=drive.gear
   if(!enabled){lastHit=r.hits;return gear}
   const now=ctx.currentTime,rev=drive.rpm/60,load=r.boosting?1:gas?.82:.36
   const to=(p,v,t=.045)=>p.setTargetAtTime(v,now,t)
   to(base,rev*rate);to(harmonic,rev*(ev?4.01:rate*1.505))
   to(filter.frequency,220+rev*(ev?6:4)*load+(r.boosting?780:0))
   to(master.gain,shift?.045:.17+.12*load,shift?.003:.04)
   to(wind,.32*unit(r.v/82)**2+(r.boosting?.18:0))
   to(skid,Math.abs(r.drift)*unit(r.v/18)*.56)
   if(lastHit!==r.hits){
    thud.cancelScheduledValues(now);thud.setValueAtTime(.4+r.impact,now);to(thud,0,.072);lastHit=r.hits
   }
   return gear
  }
 }
}
