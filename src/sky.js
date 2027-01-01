import {syncSky} from './atmosphere84.js'
import * as T from './game/three.module.js'
import {selector} from './daily.js'
import {precipitation} from './race-weather.js?v=sky7'
export const seasons=['spring','summer','autumn','winter']
export const skies=['clear','cloud','rain','snow','fog']
export const seasonIndex=(m)=>Math.floor((m%12)/3+3)%4
// Keep the green leaf texture in automatic winter lighting. Explicit winter retains frost.
export const canopySeason=(i,auto)=>auto&&i===3?1:i
export const foliage={value:1}
const breeze={value:0}
export function tintTrees(material){
 material.onBeforeCompile=shader=>{
  shader.uniforms.siaSeason=foliage
  shader.uniforms.canopyTime=breeze
  shader.vertexShader='uniform float canopyTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   #ifdef USE_INSTANCING
    vec2 loc=instanceMatrix[3].xz;
    float sway=sin(canopyTime*1.63+dot(loc,vec2(.083,.052)))+.32*sin(canopyTime*3.6+loc.y);
    transformed.x+=.009*sway*smoothstep(.12,.48,position.y);
   #endif
  `)
  shader.fragmentShader='uniform float siaSeason;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec3 leaf=diffuseColor.rgb;
   float mask=smoothstep(.001,.04,leaf.g-leaf.b);
   float tone=dot(leaf,vec3(.29,.59,.12));
   vec3 tint=siaSeason<.5?mix(leaf*vec3(1.22,1.24,.93),vec3(1.,.48,.56)*sqrt(tone),smoothstep(.105,.28,tone)):
    siaSeason<1.5?leaf:siaSeason<2.5?vec3(2.5,.72,.12)*tone+vec3(.09,.014,0.):vec3(.78,.89,1.)*sqrt(tone);
   diffuseColor.rgb=mix(leaf,tint,mask);
  `)
 }
}
// Seamless value noise. Each pixel of the sky samples the same small repeating field.
function noise(){
 let seed=5319
 const a=new Uint8Array(256*256)
 for(let i=0;i<a.length;i++){seed=(Math.imul(1664525,seed)+1013904223)>>>0;a[i]=seed>>>24}
 const tex=new T.DataTexture(a,256,256,T.RedFormat)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter
 tex.generateMipmaps=true;tex.needsUpdate=true;return tex
}
const fragment=`
uniform sampler2D field;
uniform vec3 highSky,lowSky,body,lit,shade,halo;
uniform float seconds,cover,night,veil,wind,terrainView;
varying vec3 ray;
float n(vec2 p){return texture2D(field,p/256.).r;}
float vapor(vec2 p){
 mat2 m=mat2(1.64,1.21,-1.21,1.64);
 float f=.48*n(p);p=m*p+11.;
 f+=.25*n(p);p=m*p-7.;
 f+=.14*n(p);p=m*p;
 f+=.08*n(p);p=m*p;
 return f+.05*n(p);
}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){
 vec3 d=normalize(ray);
 float y=max(0.,d.y);
 float dist=length(d-body);
 float glow=exp(-dist*4.8);
 vec3 sky=mix(lowSky,highSky,1.-exp(-y*3.55));
 sky+=halo*(glow*.52+exp(-dist*18.)*.54);
 vec2 arc=vec2(atan(d.x,d.z),asin(clamp(y,0.,1.)));
 vec2 s=arc*153.;
 vec2 id=floor(s);
 float star=hash(id);
 vec2 center=vec2(hash(id+3.1),hash(id-5.2))*.7+.15;
 float point=1.-smoothstep(0.,.21,length(fract(s)-center));
 sky+=night*smoothstep(.06,.32,y)*step(.976,star)*point*(.73+.27*sin(seconds*1.55+star*2011.));
 float radius=mix(.023,.038,night);
 float disc=1.-smoothstep(radius-.0018,radius+.0018,dist);
 vec3 moon=vec3(.78,.88,1.)*(.76+.36*vapor(d.xy*161.));
 sky=mix(sky,mix(vec3(1.,.988,.85),moon,night),disc);
 vec2 flow=vec2(seconds*wind,seconds*.008);
 vec2 p=d.xz/(y+.115);
 float cirrus=vapor(p*vec2(1.5,8.)+flow*.45);
 sky=mix(sky,lit,.29*smoothstep(.50,.73,cirrus));
 vec2 q=p*2.35+flow;
 float f=vapor(q+vapor(q*.43)*.93);
 float edge=.60-cover;
 float alpha=smoothstep(edge-.055,edge+.06,f)*smoothstep(.0,.125,y);
 float relief=vapor(q+normalize(body.xz)*.115)-f;
 float light=clamp(.89+relief*2.45-(f-edge)*2.5+glow*.4,0.,1.);
 vec3 clouds=mix(shade,lit,light)+halo*glow*(.23+.25*light);
 // Silver edge facing the sun, fading into haze near the horizon.
 float silver=4.*alpha*(1.-alpha)*smoothstep(.08,.55,y)*glow;
 clouds+=halo*silver*(1.-night)*.66;
 // A second, higher cloud bank moves with independent shear.
 vec2 upper=p*vec2(1.42,1.91)+flow*.37+vec2(9.,3.);
 float billow=vapor(upper+.32*cirrus);
 float cover2=smoothstep(.54-cover*.42,.72-cover*.42,billow)*smoothstep(.01,.18,y);
 sky=mix(sky,mix(shade,lit,.76)+halo*glow*.24,cover2*.61);
 clouds+=halo*pow(glow,.7)*smoothstep(.15,.5,alpha)*(1.-smoothstep(.53,.9,alpha))*.25;
 sky=mix(sky,clouds,alpha);
 float sundown=(1.-smoothstep(.12,.27,body.y))*(1.-night);
 sky+=sundown*exp(-abs(y-.105)*8.)*(1.-alpha*.65)*(vec3(.23,.043,.024)+vec3(.6,.2,.026)*exp(-dist*2.8));
 sky+=night*vec3(.066,.034,.059)*exp(-y*9.)*(.5+.5*cos(arc.x*7.));
 sky+=halo*glow*(1.-night)*exp(-y*9.)*.21;
 sky=mix(lowSky,sky,smoothstep(-.035,.074,d.y)*(1.-veil));
 // The driving map supplies actual elevation samples instead of procedural towers.
 float air=exp(-y*12.)*(1.-night)*(1.-veil);
 sky+=halo*air*pow(max(dot(d,body),0.),6.)*.18;
 if(d.y<.08&&terrainView<.5){
  vec2 r=d.xz*8.;
  float farHill=.013+.082*(vapor(r)-.35)+.01*n(r*16.);
  float nearHill=-.014+.065*(vapor(r*1.35+23.)-.32)+.009*n(r*24.);
  vec3 haze=mix(lowSky,shade,.45);
  vec3 ridge=mix(haze,vec3(.14,.19,.27),.54+night*.3)*(1.-.72*night);
  sky=mix(sky,haze,(1.-smoothstep(farHill-.003,farHill,d.y))*(1.-veil));
  sky=mix(sky,ridge,(1.-smoothstep(nearHill-.002,nearHill,d.y))*(1.-veil));
  float city=arc.x*58.;
  float tower=hash(vec2(floor(city),9.));
  float roof=-.057+.062*tower;
  float silhouette=(1.-smoothstep(roof-.002,roof,d.y))*step(.045,fract(city));
  vec3 wall=mix(ridge,haze,.09+.25*tower);
  vec2 windows=vec2(city*4.,d.y*380.);
  float lamp=step(.74,hash(floor(windows)))*step(.53,fract(windows.x))*step(.47,fract(windows.y));
  wall+=night*lamp*vec3(.7,.5,.24);
  sky=mix(sky,wall,silhouette*(1.-veil));
  sky=mix(sky,lowSky,.65*smoothstep(.03,.21,-d.y));
 }
 sky+=.003*(hash(gl_FragCoord.xy)-.5);
 gl_FragColor=vec4(sky,1.);
}`
// Palette entries use display RGB. The dome bypasses the driving camera's filmic exposure.
const palettes=[
 ['417ec0','ffd1a3','fff5d5','b18e93','ffb565'],
 ['1262b9','d5eeff','fffefe','849bb5','ffefd4'],
 ['343471','ff9a63','ffb771','664569','ff8537'],
 ['030922','263960','41597f','0c152e','668bd1']
]
const rgb=h=>new T.Color('#'+h).convertLinearToSRGB()
export function skyView(day,shop=false){
 const params=new URLSearchParams(location.search)
 const uniforms={field:{value:noise()},body:{value:new T.Vector3()}}
 for(const key of ['highSky','lowSky','lit','shade','halo'])uniforms[key]={value:new T.Color()}
 for(const key of ['seconds','cover','night','veil','wind'])uniforms[key]={value:0}
 uniforms.terrainView={value:0}
 const dome=new T.Mesh(new T.SphereGeometry(1,40,24),new T.ShaderMaterial({uniforms,side:T.BackSide,depthWrite:false,toneMapped:false,
  vertexShader:'varying vec3 ray;void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}',fragmentShader:fragment}))
 dome.frustumCulled=false;dome.renderOrder=-9999;dome.name='화성 하늘'
 const control=document.createElement('div')
 control.id='skyPanel'
 control.innerHTML='<div id="skyDrag"></div><div class="skyControls"><strong>화성의 하늘</strong><button id="skyExit">돌아가기</button><div id="skyChoices"></div><span>화면을 밀어 둘러보세요</span></div>'
 const btn=document.createElement('button');btn.hidden=document.documentElement.classList.contains('racing');btn.id='skyOpen';btn.textContent='하늘 보기'
 document.body.append(btn,control)
 const drag=control.firstChild,choices=control.querySelector('#skyChoices')
 const dial=selector(day)
 day.listen(()=>{if(shop)document.querySelector('.line select').value=day.mode})
 choices.append(dial)
 function select(values,labels,title){
  const el=document.createElement('select');el.setAttribute('aria-label',title)
  values.forEach((v,i)=>el.add(new Option(labels[i],v)))
  choices.append(el);return el
 }
 const season=select(['auto',...seasons],['현재 계절','봄','여름','가을','겨울'],'계절')
 const weather=select(shop?skies:['auto',...skies],shop?['맑음','구름','비','눈','안개']:['자동 날씨','맑음','구름','비','눈','안개'],'하늘 날씨')
 const main=document.getElementById('weather')
 weather.value=main?.value||(skies.includes(params.get('weather'))?params.get('weather'):'clear')
 season.value=seasons.includes(params.get('season'))?params.get('season'):'auto'
 const actualSeason=()=>season.value==='auto'?seasonIndex(new Date(Date.now()+32400000).getUTCMonth()+1):seasons.indexOf(season.value)
 if(main){
  main.addEventListener('change',()=>weather.value=main.value)
  weather.onchange=()=>{main.value=weather.value;main.dispatchEvent(new Event('change'))}
  const label=document.createElement('label'),copy=season.cloneNode(true)
  label.textContent='계절';label.append(copy);copy.value=season.value
  main.closest('label').after(label)
  copy.onchange=()=>season.value=copy.value
  season.onchange=()=>copy.value=season.value
 }
 let active=false,yaw=0,pitch=.28,down,last='',az=0,alt=0
 function center(){yaw=az;pitch=Math.max(.25,alt-.025)}
 function show(on){
  active=on;document.body.classList.toggle('skyLook',on)
  if(on){center();control.querySelector('button').focus()}
  else{down=null;btn.focus()}
 }
 btn.onclick=()=>show(true)
 control.querySelector('button').onclick=()=>show(false)
 window.addEventListener('keydown',e=>{if(active&&e.key==='Escape'){e.preventDefault();show(false)}})
 drag.onpointerdown=e=>{drag.setPointerCapture(e.pointerId);down=[e.clientX,e.clientY,yaw,pitch]}
 drag.onpointermove=e=>{if(down){yaw=down[2]+(down[0]-e.clientX)*.005;pitch=Math.max(-.14,Math.min(1.53,down[3]+(e.clientY-down[1])*.005))}}
 drag.onlostpointercapture=()=>down=null
 drag.ondblclick=center
 const particles={},leaves=flurries()
 function falling(scene,mode,camera,t){
  for(const k in particles)particles[k].group.visible=false
  if(mode!=='rain'&&mode!=='snow')return
  if(!particles[mode]){
   const group=new T.Group()
   particles[mode]={group,step:precipitation(group,mode==='snow')}
  }
  const {group,step}=particles[mode]
  if(group.parent!==scene)scene.add(group)
  group.visible=true
  group.position.y=active?camera.position.y-3:0
  step({x:camera.position.x,z:camera.position.z},t)
  if(shop&&!active){
   const coords=group.children[0].geometry.attributes.position.array
   const stride=mode==='rain'?6:3
   for(let j=0;j<coords.length;j+=stride)if(coords[j+2]<.4){
    coords[j+1]=-40
    if(stride===6)coords[j+4]=-40
   }
  }
 }
 const body=uniforms.body.value
 function update(scene,camera,phase,mode,t,sun,ambient,street=true){
  if(dome.parent!==scene)scene.add(dome)
  const i=actualSeason()
  foliage.value=canopySeason(i,season.value==='auto')
  const dark=phase===3,wet=mode==='rain'||mode==='snow',fog=mode==='fog'
  const key=[phase,i,mode].join()
  if(last!==key){
   last=key
   if(!shop)document.body.dataset.skyWeather=mode
   dial.options[0].text='자동 · '+['아침','낮','저녁','밤'][phase]
   az=[1.31,2.89,-1.38,-.64][phase]
   alt=[.23,.82,.105,.48][phase]+[0,.084,-.025,-.058][i]
   body.set(Math.sin(az)*Math.cos(alt),Math.sin(alt),-Math.cos(az)*Math.cos(alt))
   if(active)center()
   const colors=palettes[phase].map(rgb)
   colors[0].lerp(rgb(['8cb5e3','0057c4','2657a5','adcde0'][i]),dark?.012:.16)
   if(mode!=='clear'){
    const dim=dark?['040918','192742','3d4c64','0e182b']:mode==='rain'?['283e5c','96aec3','9aabb9','344a60']:['768da6','d3dee5','f3f6fd','96acbb']
    colors.forEach((color,j)=>color.lerp(rgb(dim[j]||'000000'),mode==='cloud'?.48:.96))
   }
   ;['highSky','lowSky','lit','shade','halo'].forEach((k,j)=>uniforms[k].value.copy(colors[j]))
   uniforms.cover.value=fog?.19:wet?.26:mode==='cloud'?.132:[.003,.027,-.017,-.029][i]
   uniforms.veil.value=fog?.92:wet?.16:0
   uniforms.night.value=dark?1:0;uniforms.wind.value=wet?.09:[.029,.021,.04,.034][i]
  }
  if(!shop)syncSky(uniforms,phase,mode)
  uniforms.seconds.value=t
  uniforms.terrainView.value=scene.userData.hasTerrainHorizon?1:0
  breeze.value=t
  if(scene.fog){
   scene.fog.color.copy(uniforms.lowSky.value).convertSRGBToLinear()
   if(shop){scene.fog.near=fog?3:26;scene.fog.far=fog?28:wet?56:82}
  }
  if(sun){
   sun.position.copy(sun.target.position).addScaledVector(body,shop?21:192)
   sun.position.y=Math.max(sun.position.y,sun.target.position.y+(shop?5:51))
   sun.shadow.radius=wet||fog?3:mode==='cloud'?2:1
   sun.shadow.normalBias=alt<.3?.075:.045
   sun.intensity=(dark?.32:[2.07,2.42,1.56][phase])*(wet||fog?.39:mode==='cloud'?.67:1)
  }
  if(!shop){
   const fill=scene.children.find(v=>v.isHemisphereLight)
   if(fill){
    fill.color.set(dark?0x94b8ff:phase===2?0xffdeb9:0xe2f0ff)
    fill.groundColor.set(dark?0x697eae:0xe4d1b9)
    fill.intensity=(dark?.65:[1.13,1.22,.93][phase])*(wet?.86:1)
   }
  }
  if(ambient&&shop)ambient.intensity=[1.54,1.97,.79,.29][phase]*(wet?.8:1)
  if(active){
   if(shop)camera.position.set(0,8.8,5)
   else camera.position.y+=67
   camera.rotation.set(pitch,-yaw,0,'YXZ')
  }
  leaves(scene,camera.position,i,t,shop,!active&&street&&!wet&&!fog)
  if(shop||active)falling(scene,mode,camera,t)
  else for(const k in particles)particles[k].group.visible=false
 }
 if(params.get('sky')==='1')show(true)
 return {update,get active(){return active},get season(){return actualSeason()},get weather(){return weather.value}}
}
// A small instanced layer for windblown petals and leaves near the viewer.
function flurries(){
 const geometry=new T.SphereGeometry(1,7,4)
 const material=new T.MeshLambertMaterial({side:T.DoubleSide})
 const mesh=new T.InstancedMesh(geometry,material,60),obj=new T.Object3D()
 mesh.frustumCulled=false
 const wrap=(v,n)=>v-n*Math.floor(v/n)
 let old
 return (scene,cam,i,t,shop,enabled)=>{
  mesh.visible=enabled&&(i===0||i===2)
  if(!mesh.visible)return
  if(mesh.parent!==scene)scene.add(mesh)
  const spring=i===0
  let count=0
  for(let k=0;k<60;k++){
   const f=t*.93+k*47
   const x=wrap(77.23*k+t*1.1-cam.x,22)-11+cam.x+.5*Math.cos(f)
   const z=wrap(43.75*k+t*.38-cam.z,24)-12+cam.z+.3*Math.sin(f)
   if(shop&&z<.5)continue
   const y=wrap(3.95*k-t*(spring?.72:1.08),11)+Math.max(0,cam.y-4)
   obj.position.set(x,y,z)
   obj.rotation.set(f*2.1,.63*f,.75*Math.sin(f))
   const r=(spring?.037:.069)*(1+.22*Math.cos(k))
   obj.scale.set(r,.055*r,.51*r);obj.updateMatrix()
   mesh.setMatrixAt(count++,obj.matrix)
  }
  if(old!==i){
   old=i
   const colors=spring?[0xffbfd7,0xffefed,0xffafbc]:[0xc04d12,0xe7901e,0xe5bd28]
   for(let k=0;k<60;k++)mesh.setColorAt(k,new T.Color(colors[k%3]))
   mesh.instanceColor.needsUpdate=true
  }
  mesh.count=count;mesh.instanceMatrix.needsUpdate=true
 }
}
