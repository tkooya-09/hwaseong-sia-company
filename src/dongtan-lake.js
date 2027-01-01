import {reflectedSky} from './atmosphere84.js'
import * as T from './game/three.module.js';
// © OpenStreetMap contributors, ODbL. Dongtan Lake, simplified to 1 m and
// projected to game coordinates. Both islands are kept as polygon holes.
export const [shore,...islands]=[[[-15.5, 3655.4], [-1.3, 3656.7], [18.5, 3637.0], [25.9, 3636.6], [38.0, 3624.3], [50.9, 3618.2], [81.5, 3616.5], [111.2, 3629.3], [125.0, 3639.4], [173.2, 3624.6], [214.6, 3606.6], [252.0, 3595.4], [300.4, 3590.7], [311.8, 3587.6], [345.3, 3586.7], [429.9, 3573.4], [433.5, 3566.5], [448.4, 3558.5], [484.1, 3552.4], [505.7, 3557.2], [681.3, 3510.6], [698.2, 3504.4], [717.7, 3493.3], [725.5, 3483.3], [741.2, 3469.4], [760.0, 3462.6], [779.7, 3460.2], [794.7, 3456.2], [796.8, 3439.6], [806.6, 3420.5], [809.6, 3404.4], [799.7, 3386.6], [740.5, 3389.4], [720.0, 3392.1], [688.9, 3381.0], [643.3, 3369.6], [621.9, 3367.6], [605.7, 3370.8], [593.7, 3366.6], [577.0, 3355.5], [501.4, 3357.9], [449.9, 3352.9], [415.0, 3357.0], [382.3, 3365.2], [358.1, 3369.0], [344.3, 3364.8], [298.0, 3334.2], [285.5, 3321.8], [280.9, 3309.8], [272.8, 3299.0], [262.0, 3290.0], [255.7, 3269.2], [255.9, 3257.5], [259.8, 3245.5], [260.7, 3225.7], [257.1, 3210.6], [249.1, 3206.4], [242.9, 3211.3], [242.4, 3225.9], [236.7, 3243.7], [217.7, 3248.5], [198.0, 3250.9], [134.0, 3286.0], [83.3, 3329.5], [67.0, 3349.7], [55.4, 3368.7], [-2.2, 3571.6], [-2.5, 3614.4], [-8.3, 3633.7], [-13.7, 3643.5]], [[693.2, 3423.1], [695.3, 3413.6], [708.4, 3404.8], [725.5, 3404.3], [733.1, 3407.4], [737.1, 3412.9], [736.9, 3418.0], [733.0, 3424.0], [725.9, 3429.1], [715.2, 3432.2], [708.5, 3432.9], [701.5, 3431.6], [694.1, 3426.5]], [[733.2, 3452.2], [734.2, 3448.6], [741.2, 3442.7], [745.5, 3442.6], [746.9, 3444.3], [747.5, 3447.9], [742.9, 3452.6], [736.8, 3454.3]]];
const shapeOf=ring=>new T.Shape(ring.map(([x,z])=>new T.Vector2(x,-z)));

// Shared animated ripples for the road scene and tourist dioramas.
export function rippleSurface(geometry,night=false,scale=1){
 const mat=new T.ShaderMaterial({
  side:T.DoubleSide,uniforms:{...reflectedSky,clock:{value:0},night:{value:Number(night)},scale:{value:scale}},
  vertexShader:`varying vec3 wp;
  void main(){vec4 p=modelMatrix*vec4(position,1.0);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
  fragmentShader:`uniform float clock,night,scale; uniform vec3 siaSun,siaSky,siaWeather;
  varying vec3 wp;
  float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float wave(vec2 p){
    vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
    return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+vec2(1,1)),b.x),b.y)*2.-1.;
  }
  void main(){
   vec2 p=wp.xz*scale;
   vec2 r=vec2(dot(p,vec2(.34,.09)),dot(p,vec2(.12,1.7)));
   float w=wave(r+clock*vec2(.28,.75))+.41*wave(r*2.21-clock*.61);
   float fade=1.-smoothstep(.25,2.4,length(fwidth(r)));
   // Filter ripples below pixel size and retain broad swells offshore.
   vec2 q=p*vec2(.013,.042);
   float swell=wave(q+vec2(.055,-.12)*clock)*(1.-smoothstep(.35,2.,length(fwidth(q))));
   w=w*fade+.26*swell;
   if(siaWeather.y>.1){
    vec2 drops=wp.xz*2.3;
    float cycle=fract(clock*1.87+hash(floor(drops)));
    float radius=length(fract(drops)-.5);
    w+=sin((radius-cycle*.49)*53.)*exp(-40.*abs(radius-cycle*.49))*(1.-cycle)*fade*.64;
   }
   vec3 view=normalize(cameraPosition-wp);
   float glint=pow(clamp(.5+.5*w,0.,1.),9.);
   vec3 day=mix(vec3(.015,.21,.235),vec3(.195,.43,.56),clamp(.82-view.y+.17*w,0.,1.));
   vec3 dusk=mix(vec3(.009,.019,.07),vec3(.016,.155,.21),.38+.23*w);
   float horizon=pow(1.-clamp(abs(view.y),0.,1.),4.);
   vec3 reflected=reflect(-view,normalize(vec3(.045*w,1.,.08*swell)));
   float moon=pow(max(dot(normalize(reflected.xz+vec2(.0001)),vec2(.6,-.8)),0.),72.);
   dusk=mix(vec3(.004,.018,.042),dusk,.44+.56*horizon);
   dusk+=vec3(.012,.017,.035)*horizon+vec3(.14,.23,.33)*moon*horizon*(.3+.55*glint+.15*w);
   float detail=1.-smoothstep(.22,2.,fwidth(p.x)*2.73);
   float lamp=pow(.5+.5*cos(p.x*2.73+w*2.5),5.);
   float windows=pow(.5+.5*cos(p.x*1.38+swell*1.7+w),9.);
   dusk+=mix(vec3(.024,.25,.54),vec3(.5,.105,.17),.5+.5*sin(p.x*.35))*windows*detail*(.17+.62*glint);
   dusk+=vec3(.07,.13,.17)*lamp*detail*.58;
   gl_FragColor=vec4(mix(day,dusk,night)+glint*mix(.23,.095,night),1.);
   float spec=pow(clamp(dot(reflected,siaSun),0.,1.),mix(125.,35.,siaWeather.y));
   float streak=pow(max(0.,dot(normalize(reflected.xz+vec2(.001)),normalize(siaSun.xz))),65.);
   vec3 glow=mix(vec3(1.,.95,.78),vec3(1.,.39,.09),siaWeather.x);
   gl_FragColor.rgb=mix(gl_FragColor.rgb,siaSky,.10+.32*horizon);
   gl_FragColor.rgb+=glow*(spec*.85+streak*(.12+.72*glint)*siaWeather.x)*(1.-siaWeather.z)*(1.-night);
   gl_FragColor.rgb+=night*vec3(.98,.51,.21)*lamp*streak*(.15+.38*glint)*detail;
   #include <colorspace_fragment>
  }`
 });
 const m=new T.Mesh(geometry,mat);
 m.rotation.x=-Math.PI/2;
 return m;
}
export function lakePark(){
 const group=new T.Group();group.name='동탄호수공원';
 const shape=shapeOf(shore);
 shape.holes=islands.map(shapeOf);
 const water=rippleSurface(new T.ShapeGeometry(shape));
 water.position.y=.092;group.add(water);
 for(const ring of islands){
  const mesh=new T.Mesh(new T.ShapeGeometry(shapeOf(ring)),new T.MeshLambertMaterial({color:0x84ab68}));
  mesh.rotation.x=-Math.PI/2;mesh.position.y=.21;group.add(mesh);
 }
 const pieces=[],o=new T.Object3D(),c=new T.Color();
 function bar(x,z,y,u,v,h,w,color){
  o.position.set((x+u)/2,y,(z+v)/2);o.rotation.y=Math.atan2(u-x,v-z);
  o.scale.set(w,h,Math.hypot(u-x,v-z)+.1);o.updateMatrix();pieces.push([o.matrix.clone(),color]);
 }
 for(const ring of [shore,...islands])ring.forEach(([x,z],i)=>{
  const [u,v]=ring[(i+1)%ring.length];
  bar(x,z,.22,u,v,.35,.7,0x9b917e);
  if(ring!==shore)return;
  bar(x,z,.42,u,v,.15,3.4,0xb8916a);
  bar(x,z,1.51,u,v,.09,.1,0x614032);
  const count=Math.ceil(Math.hypot(x-u,z-v)/4);
  for(let k=0;k<count;k++){
   const a=x+(u-x)*k/count,b=z+(v-z)*k/count;
   bar(a,b,1,a,b,1.1,.12,0x604a3f);
   if(k%5===0)bar(a,b,1.63,a,b,.2,.19,0xffde96);
  }
 });
 const deck=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),pieces.length);
 pieces.forEach(([m,col],i)=>{deck.setMatrixAt(i,m);deck.setColorAt(i,c.setHex(col));});group.add(deck);
 const grove=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshLambertMaterial(),17);
 for(let i=0;i<17;i++){
  const a=2.4*i,r=3+Math.sqrt(i)*3;
  o.position.set(715+Math.cos(a)*r,2.4,3418+Math.sin(a)*r*.54);
  o.scale.set(3.7,3+i%5,3.7);o.updateMatrix();grove.setMatrixAt(i,o.matrix);
  grove.setColorAt(i,c.setHex([0x426f48,0x658e46,0x59804e][i%3]));
 }
 group.add(grove);
 const jets=new T.InstancedMesh(new T.CylinderGeometry(.12,.52,1,8),new T.MeshBasicMaterial({transparent:true,opacity:.8}),49);
 jets.frustumCulled=false;group.add(jets);
 for(let i=0;i<49;i++)jets.setColorAt(i,c.setHSL(.48+i*.009,.82,.77));
 return (scene,x,z,time,night)=>{
  group.visible=Math.hypot(x-400,z-3440)<1680;
  if(!group.visible)return;
  if(group.parent!==scene)scene.add(group);
  water.material.uniforms.clock.value=time;water.material.uniforms.night.value=Number(night);
  for(let i=0;i<49;i++){
   const k=i-24,h=2+(17+5*Math.cos(k*.28))*(.5+.5*Math.sin(time*1.8+k*.39));
   o.position.set(562+k*.9,h/2,3453+k*1.95);o.scale.set(1,h,1);o.updateMatrix();jets.setMatrixAt(i,o.matrix);
  }
  jets.instanceMatrix.needsUpdate=true;
 };
}
