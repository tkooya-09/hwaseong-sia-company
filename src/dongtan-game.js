import {mapFile, startWarmup, stopWarmup, buildingStage, stage} from './drive-batch.js?v=fast96'
import {lightBatch,shopLevel,shopBrightness,streetPool} from './street-light92.js'
import {windowStacks} from './facade91.js?v=night92'
import {loadRegister,applyRegister} from './register84.js'
import {guardTour} from './tour-clearance84.js?v=realm90'
import {parkView,outsideParkModel} from './yeoul-drive.js?v=83'
import {quality} from './quality79.js'
import {glow as homeGlow} from './courtyard74.js'
import {living,startingSite,towers} from './city-demand71.js?v=town80'
import {flightFor,stairSampler,slopeAt} from './foot-ground.js?v=stride64'
import {crossingsAt,planting,followingLights} from './street60.js?v=ped78'
import {player,garage} from './player57.js?v=friends76'
import {coverage} from './road-coverage.js?v=walk54'
import {palette} from './road-palette.js?v=road2'
import {paint,amber,mode} from './lane-markings.js?v=lines1'
import {highCountry} from './high-country.js?v=50'
import {aerialCamera} from './aerial.js?v=51'
import {repair} from './road-repairs.js?v=46'
import {companion,heroId,wardrobe,heroName} from './cast70.js?v=friends76'
import {cityRelief} from './city-relief.js?v=46'
import {cityAtlas,baseRoads} from './city-atlas.js?v=field94'
import {masonry,roofFits,signCase} from './building-finish.js'
import {roofOutline} from './roof-outline.js'
import {install,identify,works,relief,resetRelief,waterways,ridges,alt} from './landscape4.js?v=realm90'
import {architecture,matchSite,roadTour,tourBounds} from './roadside.js?v=road3'
import {siteReview} from './site-review.js?v=audit287'
import {westStudio,surveyLayer,displayRows} from './west-studio.js?v=mob52'
import {driveModel} from '../sculta/live.js'
import {skyView,tintTrees} from './sky.js?v=race98'
import {commuters} from './commute.js?v=jobs74'
import {dayClock} from './daily.js?v=routine33'
import {assignShops,shopFront} from './shop-map.js?v=city32'
import {shopPicker} from './shop-picker.js?v=46'
import {onFoot,wallDistance} from './on-foot.js?v=city84'
import {stops as outingStops,origin as outingOrigin} from './roam.js?v=city84'
import {outings} from './outing.js?v=visit60'
import {buildingSite} from './building-link.js?v=42'
import {streetLife,sidewalkRun,finishWalkways} from './street-life.js?v=ped78'
import {selectedRun} from './transit55.js'
import {placeCampus} from './workplace55.js'
import {lines,origin as workOrigin} from './work-lines.js'
import {demand} from './mobility.js?v=work54'
import {lifePanel} from './life-panel.js'
import {assignModels,drawModels} from './sculta-overlay.js?v=build42';
const siaURL=new URL(location.href);
const siaEnabled=siaURL.searchParams.get('models')!=='off';
const siaButton=document.getElementById('sia-models');
if(siaButton){
 siaButton.textContent=siaEnabled?'가상 모형 끄기':'가상 모형 켜기';
 siaButton.onclick=()=>{const u=new URL(location.href);u.searchParams.set('models',siaEnabled?'off':'on');location.assign(u)};
}
import {lowBeam} from './night-drive.js?v=light8';
import {halls,detailedHall,entranceView} from './hall-models.js?v=realm90';
import {openView as showOffice} from './sight-view.js?v=campus2';
import {windshield as createWindshield} from './windshield.js?v=live7';
import {travelConditions} from './travel-conditions.js?v=town80';
import {finish,carLight} from './surface-light.js?v=town80';
import {streetElevation} from './public-architecture.js?v=school196';
import {civicBuilding} from './civic-places.js?v=school196';
import {gradeDatum,gradeScene,levelIndex,elevation,slope} from './road-levels.js?v=atlas88';
import {tiltControl} from './tilt.js?v=wheel2';
import {lakeFrontage} from './lake-shops.js';
import {shore,lakePark} from './dongtan-lake.js?v=race98';
import {cityTraffic} from './city-traffic.js?v=jobs74';
import {extraSigns,attachSign} from './extra-signs.js';
import {roadFrame,streetJoins,homeSheet} from './streetscape.js';
import {officeStart} from './office-start.js';
import {lanesFor,roadClearance,curbRuns,setDriveLines} from './drive-layout.js?v=auto12';
import {startDetail} from './dongtan-start.js?v=hd3';
import {simulationStep,roadBends,roundedFrame,sections} from './road-curves.js?v=grade26'
import {addTripSpeed,fastSpeeds} from './trip-speed.js?v=place1';
import {applyMappedNames,businessPanels,readMappedNames} from './mapped-names.js?v=fast96';
import {applyDistrictSurvey,loadSurvey} from './district-survey.js?v=fast96';
import {lowRoof,makeRoofSheet} from './dongtan-lowrise.js?v=finish34';
import {bansongStreet} from './bansong-street.js';
import {nextBlock,bansongTower,towerFace} from './bansong-block.js';
import {initKakaoDrive} from './kakao-drive.js?v=block-view';
import {attachBridges} from './dongtan-bridges.js';
import {streetShop} from './retail-frontage.js?v=night92';
import {sibeomJunction} from './dongtan-sibeom-junction.js';
import {shelters83} from './lake-road83.js';
import {boardingSigns} from './dongtan-boarding.js';
import {imageryBounds,covered,imageryUV,loadImagery,terrain} from './dongtan-imagery.js?v=district-survey';
import {makeSurfaceAtlas} from './dongtan-surface-atlas.js?v=street91';
import {indexGreen,drawGreen} from './dongtan-green.js?v=foot41';
import {finishes,streetFinishes,facadeEdge} from './dongtan-district-design.js';
import {loadRegion,regionalScene} from './regional-drive.js?v=race98';
import * as T from './game/three.module.js';
import {hwaseongTourArea,insideHwaseong} from './hwaseong-limit.js';
import {buildingSigns,signAtlas,realNameBoards} from './street-signs.js';
import {GLTFLoader} from './game/vendor/loaders/GLTFLoader.js';
import {DongtanCar} from './dongtan-car.js?v=joins89';
import {drawFrontage} from './dongtan-frontages.js';
import {stationFrontage} from './station-frontage.js?v=station82';
import {stationTraffic} from './station-traffic.js?v=ped78';
import {makeDriveNetwork,initNavigation} from './dongtan-nav.js?v=coast97';

const $=id=>document.getElementById(id);
const geo=([x,z])=>[127.097+x/88600,37.2-z/111195];
const local=([lng,lat])=>[(lng-127.097)*88600,(37.2-lat)*111195];
const keys=new Set(), touches=new Map();
let cockpit=false,overview=false;
function animateSportsCar(car){
 const studioWheels=car.children.filter(o=>o.name.startsWith('axle'))
 const parts=car.children.filter(part=>/wheel/i.test(part.name));
 const tyres=parts.filter(part=>/^Wheel(?:[._]?\d+)?$/i.test(part.name));
 const lights=new Set();
 car.traverse(part=>{if(part.isMesh&&/rear.?light|Tail lens/i.test(part.name))lights.add(part.material);});
 const wheels=tyres.map(tyre=>{
  const pivot=new T.Group(),axle=new T.Group();
  pivot.position.copy(tyre.position);
  car.add(pivot);pivot.add(axle);
  for(const part of parts){
   if(part.parent===car && part.position.distanceTo(pivot.position)<.35)axle.attach(part);
  }
  return {pivot,axle,front:pivot.position.z>0};
 });
 let steering=0;
 return (travel,angle,braking,dt)=>{
  steering+=(angle-steering)*(1-Math.exp(-10*dt));
  for(const w of studioWheels){
   w.rotation.order='YXZ'
   w.rotation.x=(w.rotation.x+travel/w.userData.radius)%(2*Math.PI)
   if(w.position.z>0)w.rotation.y=-steering
  }
  for(const {pivot,axle,front} of wheels){
   if(front)pivot.rotation.y=-steering;
   axle.rotation.x=(axle.rotation.x+travel/.39)%(Math.PI*2);
  }
  for(const material of lights)material.emissiveIntensity=braking?4:.8;
  return steering;
 };
}
function engineSound(button){
 let ctx,voice,filter,volume,enabled=false;
 if(!window.AudioContext){button.hidden=true;return ()=>{};}
 function off(){
  enabled=false;button.setAttribute('aria-pressed','false');
  button.textContent='엔진음 켜기';
  if(ctx)ctx.suspend().catch(()=>{});
 }
 button.onclick=async()=>{
  if(enabled){off();return;}
  try{
   if(!ctx){
    ctx=new AudioContext();
    voice=ctx.createOscillator();filter=ctx.createBiquadFilter();volume=ctx.createGain();
    voice.setPeriodicWave(ctx.createPeriodicWave(new Float32Array(7),new Float32Array([0,1,.52,.24,.17,.09,.06])));
    filter.type='lowpass';filter.Q.value=.65;volume.gain.value=0;
    voice.connect(filter).connect(volume).connect(ctx.destination);voice.start();
   }
   enabled=true;await ctx.resume();
   if(enabled){button.setAttribute('aria-pressed','true');button.textContent='엔진음 끄기';}
  }catch{off();}
 };
 addEventListener('blur',off);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)off();});
 return (rpm,load)=>{
  if(!enabled||!ctx)return;
  const now=ctx.currentTime;
  voice.frequency.setTargetAtTime(rpm/30,now,.075);
  filter.frequency.setTargetAtTime(240+rpm*.13+load*230,now,.09);
  volume.gain.setTargetAtTime(.027+load*.026,now,.09);
 };
}
function batch(){return {pos:[],uv:[],color:[],index:[]};}
// Roof parapet, rooftop stair/elevator cores and a stone plinth for every mid/high-rise.
// Proportions are typical of Korean apartment and office blocks (estimates, not survey data).
function roofKit(b,ring,h,tint,front,winding,factory,holes){
 const wallTone=tint.clone().multiplyScalar(.9),cap=new T.Color('#d8d5cc'),stone=new T.Color('#8e8b84'),ph=factory?.6:h>=20?1.2:.9;
 for(let j=0;j<ring.length;j++){
  const [x,z]=ring[j],[u,v]=ring[(j+1)%ring.length],len=Math.hypot(u-x,v-z);if(len<.3)continue;
  const nx=(v-z)*winding/len,nz=-(u-x)*winding/len,P=(px,pz,o,y)=>[px+nx*o,y,pz+nz*o];
  quad(b,wallTone,P(x,z,.02,h),P(u,v,.02,h),P(u,v,.02,h+ph),P(x,z,.02,h+ph));
  quad(b,wallTone,P(x,z,-.22,h),P(u,v,-.22,h),P(u,v,-.22,h+ph),P(x,z,-.22,h+ph));
  quad(b,cap,P(x,z,.06,h+ph),P(u,v,.06,h+ph),P(u,v,-.24,h+ph),P(x,z,-.24,h+ph));
  if(!factory)quad(b,stone,P(x,z,.05,0),P(u,v,.05,0),P(u,v,.05,.9),P(x,z,.05,.9));
 }
 if(!front)return;
 const fl=Math.hypot(front[2]-front[0],front[3]-front[1]);if(fl<1)return;
 const ax=[(front[2]-front[0])/fl,(front[3]-front[1])/fl],ay=[-ax[1],ax[0]];
 let s0=Infinity,s1=-Infinity,t0=Infinity,t1=-Infinity;
 for(const [x,z] of ring){const s=x*ax[0]+z*ax[1],t=x*ay[0]+z*ay[1];s0=Math.min(s0,s);s1=Math.max(s1,s);t0=Math.min(t0,t);t1=Math.max(t1,t);}
 const W=s1-s0,D=t1-t0,sc=(s0+s1)/2,tc=(t0+t1)/2;if(W<8||D<6)return;
 if(h<12||factory){
  // Low-rise flat roofs (schools, public and commercial buildings): south-facing solar rows.
  if(W<14||D<10)return;const panel=new T.Color('#2c3c55'),frame=new T.Color('#9aa3a6'),y0=h+.25;
  for(let r=-D*.3;r<=D*.3;r+=2.6)for(let a=-W*.32;a<W*.32-2;a+=4.4){
   const p=(s,t,y)=>[ax[0]*(sc+s)+ay[0]*(tc+t),y,ax[1]*(sc+s)+ay[1]*(tc+t)];
   if(!roofFits(p(a+2,r+.75,0).filter((_,i)=>i!==1),ax,2.22,.95,ring,holes))continue;
   quad(b,panel,p(a,r,y0),p(a+4,r,y0),p(a+4,r+1.5,y0+.55),p(a,r+1.5,y0+.55));
   for(const q of [0,2,3.96])quad(b,frame,p(a+q,r,y0+.018),p(a+q+.04,r,y0+.018),p(a+q+.04,r+1.5,y0+.568),p(a+q,r+1.5,y0+.568))
   quad(b,frame,p(a,r+1.5,y0+.55),p(a+4,r+1.5,y0+.55),p(a+4,r+1.5,h),p(a,r+1.5,h));
  }
  return;
 }
 const cw=Math.min(9,Math.max(3.2,W*.17)),cd=Math.min(6,Math.max(2.6,D*.45)),ch=h>=40?5:3.8;
 const core=tint.clone().multiplyScalar(.95),roof=new T.Color('#b4b4ad'),louver=new T.Color('#5d6466');
 for(const k of W>44?[-.27,.27]:[0]){
  const cs=sc+k*W,cx=ax[0]*cs+ay[0]*tc,cz=ax[1]*cs+ay[1]*tc;
  if(!roofFits([cx,cz],ax,cw/2+.36,cd/2+.36,ring,holes))continue;
  const c=(a,bb,y)=>[cx+ax[0]*a+ay[0]*bb,y,cz+ax[1]*a+ay[1]*bb],hw=cw/2,hd=cd/2,y0=h,y1=h+ch;
  for(const [p,q] of [[[-hw,-hd],[hw,-hd]],[[hw,-hd],[hw,hd]],[[hw,hd],[-hw,hd]],[[-hw,hd],[-hw,-hd]]]){
   quad(b,core,c(...p,y0),c(...q,y0),c(...q,y1),c(...p,y1));
   const m=[(p[0]+q[0])/2,(p[1]+q[1])/2],e=[(q[0]-p[0])*.18,(q[1]-p[1])*.18],o=[m[0]*1.02,m[1]*1.02];
   quad(b,louver,c(o[0]-e[0],o[1]-e[1],y1-1.6),c(o[0]+e[0],o[1]+e[1],y1-1.6),c(o[0]+e[0],o[1]+e[1],y1-.7),c(o[0]-e[0],o[1]-e[1],y1-.7));
  }
  quad(b,roof,c(-hw-.15,-hd-.15,y1),c(hw+.15,-hd-.15,y1),c(hw+.15,hd+.15,y1),c(-hw-.15,hd+.15,y1));
  // Vent grille and inspection hatch on the elevator headhouse.
  for(const t of [-1,1]){
   const z=t*(hd+.06)
   for(let j=0;j<4;j++){
    const y=y1-1.51+j*.21
    quad(b,cap,c(-hw*.35,z,y),c(hw*.35,z,y),c(hw*.35,z,y+.048),c(-hw*.35,z,y+.048))
   }
  }
  quad(b,louver,c(.15,-.52,y1+.04),c(1.22,-.52,y1+.04),c(1.22,.52,y1+.04),c(.15,.52,y1+.04))
  if(h>=20&&k<=0){ // rooftop water tank (octagonal) on the core
   const tank=new T.Color('#c9cdc8'),r=Math.min(1.3,hw*.45),ty=y1+2.1,ox=-hw*.4;
   for(let n=0;n<8;n++){const a0=n*Math.PI/4,a1=a0+Math.PI/4,P=(a,y)=>c(ox+Math.cos(a)*r,Math.sin(a)*r,y);quad(b,tank,P(a0,y1),P(a1,y1),P(a1,ty),P(a0,ty));quad(b,roof,P(a0,ty),P(a1,ty),c(ox,0,ty+.25),c(ox,0,ty+.25));}
  }
 }
}
function vertex(b,x,h,z,u,v,c){b.pos.push(x,h,z);b.uv.push(u,v);b.color.push(c.r,c.g,c.b);}
function quad(b,c,a,d,e,f,uv=[[0,0],[1,0],[1,1],[0,1]]){
 const i=b.pos.length/3;
 for(const [j,p] of [a,d,e,f].entries())vertex(b,...p,...uv[j],c);
 b.index.push(i,i+1,i+2,i,i+2,i+3);
}
function surface(b,ring,h,c,project,holes=[]){
 const pts=ring.map(p=>new T.Vector2(...p)), start=b.pos.length/3;
 for(const loop of [ring,...holes])for(const [x,z] of loop){const uv=project?project(x,z):[x/4,z/4];vertex(b,x,h,z,uv[0],uv[1],c);}
 for(const [a,d,e] of T.ShapeUtils.triangulateShape(pts,holes.map(loop=>loop.map(p=>new T.Vector2(...p)))))b.index.push(start+a,start+e,start+d);
}
// One stable seed per facade, shared by all four corners of its quad.
const NIGHT={value:0},HOME_LIGHTS={value:.36};
function windowGlow(material,g,home=false,residential=false){
 material.customProgramCacheKey=()=>home?"house74":residential?"apt74":"tower34"
 const pos=g.attributes.position,seed=new Float32Array(pos.count);
 for(let i=0;i<pos.count;i+=4){
  const n=Math.sin(pos.getX(i)*.731+pos.getZ(i)*.351)*4731;
  seed.fill(n-Math.floor(n),i,i+4);
 }
 g.setAttribute('faceSeed',new T.BufferAttribute(seed,1));
 material.onBeforeCompile=s=>{
  s.uniforms.dtNight=NIGHT;s.uniforms.siaLit=HOME_LIGHTS;
  s.vertexShader='attribute float faceSeed; varying float buildingSeed;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n buildingSeed=faceSeed;');
  s.fragmentShader='uniform float dtNight; uniform float siaLit; varying float buildingSeed;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 #ifdef USE_MAP
 if(dtNight>.0){
  vec2 q=vMapUv*vec2(4.,${home?'1.':'4.'}),f=fract(q),cell=floor(q);
  float seed=floor(buildingSeed*1024.+.5);
  float h=fract(sin(dot(cell,vec2(12.9898,78.233))+seed*.093)*43758.5453);
  float tone=fract(h*53.4);
  vec2 pane=smoothstep(vec2(.14,.235),vec2(.165,.27),f)*(1.-smoothstep(vec2(.835,.82),vec2(.86,.85),f));
  float frame=.17+.83*smoothstep(.01,.025,abs(f.x-.5));
  float curtain=mix(.27,1.,smoothstep(.02,.09,f.y-.45*tone)*step(.5,f.x)+step(f.x,.49999));
  vec3 tint=mix(vec3(1.,.49,.19),vec3(1.,.84,.58),tone);
  if(tone>.86)tint=vec3(.59,.81,1.);
  float w=pane.x*pane.y*frame*curtain;
  ${residential?`float midrail=smoothstep(.008,.029,abs(f.y-.425));
  float casing=smoothstep(.012,.033,abs(f.x-mix(.28,.70,mod(cell.x,2.))));
  w*=mix(.16,1.,midrail*casing);
  w*=.82+.18*smoothstep(.0,.32,abs(f.x-.5));
  if(tone<.15)tint=vec3(1.,.63,.36);`:''}
  ${home?'w*=1.-step(2.5,cell.x);w*=1.-.93*step(.69,f.y)*step(f.y,.74);':''}
  totalEmissiveRadiance+=w*step(h,${home||residential?'siaLit':'.29+.2*buildingSeed'})*tint*(.42+1.32*fract(h*17.))*(.7+.5*f.y);
 }
 #endif`);
 };
}
function signGlow(material){
 material.onBeforeCompile=s=>{
  s.uniforms.dtNight=NIGHT;
  s.fragmentShader='uniform float dtNight;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 #ifdef USE_MAP
 if(dtNight>0.){
  vec3 ink=sampledDiffuseColor.rgb;
  float peak=max(max(ink.r,ink.g),ink.b);
  totalEmissiveRadiance+=ink*(.86+.64*smoothstep(.12,.76,peak))+.14*max(ink-vec3(.24),vec3(0.));
 }
 #endif`);
 };
}
let SIGNS=null;
// Red neon church crosses: one of the most recognisable sights of a Korean night skyline.
function crossGlow(material){material.onBeforeCompile=s=>{s.uniforms.dtNight=NIGHT;s.fragmentShader='uniform float dtNight;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=dtNight*vec3(1.,.16,.12)*2.2;');};}
function prism(b,c,x,y0,z,w,hgt,d){const X=[x-w/2,x+w/2],Z=[z-d/2,z+d/2],y1=y0+hgt;
 quad(b,c,[X[0],y0,Z[0]],[X[1],y0,Z[0]],[X[1],y1,Z[0]],[X[0],y1,Z[0]]);quad(b,c,[X[1],y0,Z[1]],[X[0],y0,Z[1]],[X[0],y1,Z[1]],[X[1],y1,Z[1]]);
 quad(b,c,[X[0],y0,Z[1]],[X[0],y0,Z[0]],[X[0],y1,Z[0]],[X[0],y1,Z[1]]);quad(b,c,[X[1],y0,Z[0]],[X[1],y0,Z[1]],[X[1],y1,Z[1]],[X[1],y1,Z[0]]);
 quad(b,c,[X[0],y1,Z[0]],[X[1],y1,Z[0]],[X[1],y1,Z[1]],[X[0],y1,Z[1]]);}
// Generic trade signs share one atlas; geometry is a wall board, or a blade sign standing out from the corner.
function placeGeneric(b,trim,{front:[x,z,u,v],ring,name,boardY,boardH,outset=.2,blade}){
 const cell=SIGNS.uv(name,!!blade);if(!cell)return;const [u0,v0,u1,v1]=cell,white=new T.Color('white');
 const area=ring.reduce((s,p,j)=>{const q=ring[(j+1)%ring.length];return s+p[0]*q[1]-p[1]*q[0];},0),side=area>0?1:-1;
 if(blade){
  const [dx,dz]=blade.dir,nx=side*dz,nz=-side*dx,y0=blade.y,y1=blade.y+blade.height,o0=.15,o1=.15+blade.depth;
  for(const t of [-.03,.03]){const P=(o,y)=>[x+nx*o+dx*t,y,z+nz*o+dz*t],mir=t>0;
   quad(b,white,P(o0,y1),P(o1,y1),P(o1,y0),P(o0,y0),mir?[[u0,v0],[u0,v1],[u1,v1],[u1,v0]]:[[u0,v1],[u0,v0],[u1,v0],[u1,v1]]);}
  const p=(r,t,y)=>[x+nx*r+dx*t,y,z+nz*r+dz*t]
  const steel=new T.Color('#374650')
  for(const y of [y0,y1])quad(trim,steel,p(o0,-.04,y),p(o1,-.04,y),p(o1,.04,y),p(o0,.04,y))
  quad(trim,steel,p(o1,-.04,y0),p(o1,.04,y0),p(o1,.04,y1),p(o1,-.04,y1))
  for(const y of [y0+.12,y1-.18])quad(trim,steel,p(0,0,y),p(o0,0,y),p(o0,0,y+.07),p(0,0,y+.07))
  return;
 }
 const len=Math.hypot(u-x,v-z);if(len<.5)return;const dx=(u-x)/len,dz=(v-z)/len;
 const cx=(x+u)/2+side*dz*outset,cz=(z+v)/2-side*dx*outset,r=Math.min(len*.5,boardH*2.6);
 const at=(k,dy)=>[cx-side*dx*k,boardY+dy,cz-side*dz*k];
 signCase(at,r,boardH,side*dz,-side*dx,(c,...pts)=>quad(trim,new T.Color(c),...pts))
 quad(b,white,at(-r,0),at(r,0),at(r,boardH),at(-r,boardH),[[u0,v0],[u1,v0],[u1,v1],[u0,v1]]);
}
function mesh(scene,b,options={},casts=false,glow=false){
 if(!b.index.length)return;
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(b.pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2));g.setAttribute('color',new T.Float32BufferAttribute(b.color,3));g.setIndex(b.index);g.computeVertexNormals();
 const obj=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.94,...options}));if(glow==='sign')signGlow(obj.material);else if(glow==='cross')crossGlow(obj.material);else if(glow)windowGlow(obj.material,g,glow==='home',glow==='residence');
 if(glow===true||glow==='residence')finish(obj.material,'glass');
 else if(options.normalMap)finish(obj.material,'road');
 obj.castShadow=casts;obj.receiveShadow=true;scene.add(obj);
}
// Shared repeating maps keep surface detail independent of the number of road segments.
function streetMap(kind,renderer){
 const el=document.createElement('canvas');el.width=el.height=512;
 const g=el.getContext('2d');
 let seed=557;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const turf=kind==='turf';
 if(kind==='guidance'){
  g.fillStyle='#af8947';g.fillRect(0,0,512,512);
  for(let i=0;i<4;i++){
   g.fillStyle='#e8b43c';g.fillRect(i*128+2,0,124,512);
   for(let j=0;j<3;j++){
    g.fillStyle='#ae7d2e';g.fillRect(i*128+10,j*158+74,110,63);
    g.fillStyle='#ffda68';g.fillRect(i*128+8,j*158+63,110,61);
   }
  }
 }else{
  g.fillStyle=turf?'#98b876':'#ece1cd';g.fillRect(0,0,512,512);
  for(let i=0;i<23500;i++){
   const x=rand()*512,y=rand()*512;
   g.fillStyle=(turf?['#708f4c','#bad689','#8fab68','#769b55']:['#b09778','#fff8dd','#decdb2','#c8ae8e'])[i%4];
   if(turf){
    g.beginPath();g.moveTo(x,y);g.lineTo(x+2,y+1);g.lineTo(x+rand()*7-3,y-3-rand()*7);g.fill();
   }else g.fillRect(x,y,rand()*4,rand()*3);
  }
  for(let i=0;i<(turf?74:28);i++){
   g.save();g.translate(8+rand()*496,8+rand()*496);g.rotate(rand()*6.28);
   g.fillStyle=['#a67b39','#bb954c','#c4aa5c','#855936'][i%4];
   g.beginPath();g.moveTo(-7,0);g.quadraticCurveTo(0,-6,7,0);g.quadraticCurveTo(0,6,-7,0);g.fill();
   g.fillStyle='#775730';g.fillRect(-8,0,12,.8);g.restore();
  }
 }
 const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;
 map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 map.wrapS=map.wrapT=T.RepeatWrapping;return map;
}
async function photoMaterials(renderer){
 const loader=new T.TextureLoader(), maps={};
 await Promise.all(['road','grain','concrete','facade','window-roughness','tree','tree-ginkgo','sky','station-pavers','station-lobby'].map(async name=>{
  let texture
  try{texture=await loader.loadAsync('./assets/dongtan/'+name+'.webp')}
  catch(error){
   console.warn('대체 재질 적용',name,error)
   const chip=document.createElement('canvas');chip.width=chip.height=64
   const g=chip.getContext('2d')
   if(name==='sky'){
    const gradient=g.createLinearGradient(0,0,0,40)
    gradient.addColorStop(0,'#4596db');gradient.addColorStop(.78,'#e5f6ff');gradient.addColorStop(1,'#afc4ab')
    g.fillStyle=gradient
   }else if(name.startsWith('tree')){
    g.fillStyle='#65944a';g.beginPath();g.ellipse(32,28,25,27,0,0,7);g.fill()
    g.fillStyle='#66533a';g.fillRect(30,48,4,16);g.fillStyle='transparent'
   }else g.fillStyle=name==='road'?'#747c82':'#dedcd5'
   g.fillRect(0,0,64,64);texture=new T.CanvasTexture(chip)
  }
  if(!['grain','window-roughness'].includes(name))texture.colorSpace=T.SRGBColorSpace;
  texture.anisotropy=Math.min(12,renderer.capabilities.getMaxAnisotropy());
  if(name==='sky')texture.mapping=T.EquirectangularReflectionMapping;
  else if(!name.startsWith('tree'))texture.wrapS=texture.wrapT=T.RepeatWrapping;
  maps[name]=texture;
 }));
 maps.brick=masonry(T,renderer)
 for(const type of ['residence','office','paver'])maps[type]=makeSurfaceAtlas(T,renderer,type);
 for(const name of ['turf','soil','guidance'])maps[name]=streetMap(name,renderer);
 return maps;
}
// Model the station mall on its mapped perimeter. Dimensions of facade details are estimates.
function stationMall(scene,ring,texture,record){
 const panels=batch(),glass=batch(),shopfront=batch(),roof=batch(),height=record?.height>9?record.height:34;
 const floors=record?.floors||8;
 const pitch=(height-9)/Math.max(1,floors-1);
 const charcoal=new T.Color('#474f54'),silver=new T.Color('#b9c3c6'),blue=new T.Color('#7295a8');
 const area=ring.reduce((sum,[x,z],i)=>{const [u,v]=ring[(i+1)%ring.length];return sum+x*v-u*z;},0);
 surface(roof,ring,height,silver);
 for(let j=0;j<ring.length;j++){
  const [x,z]=ring[j],[u,v]=ring[(j+1)%ring.length],len=Math.hypot(u-x,v-z);
  if(len<.05)continue;
  const dx=(u-x)/len,dz=(v-z)/len,side=Math.sign(area);
  const at=(t,y,out)=>[x+dx*t+dz*out*side,y,z+dz*t-dx*out*side];
  function face(batch,color,a,b,lo,hi,out){
   quad(batch,color,at(a,lo,out),at(b,lo,out),at(b,hi,out),at(a,hi,out));
  }
  face(panels,charcoal,0,len,0,height,0);
  const shops=Math.max(1,Math.round(len/7));
  quad(shopfront,new T.Color('#f0eee2'),at(0,.25,.06),at(len,.25,.06),at(len,5.65,.06),at(0,5.65,.06),[[0,0],[shops,0],[shops,1],[0,1]]);
  for(let t=4;t<len-.45;t+=8)face(panels,silver,t,t+.32,.2,5.85,.22);
  // Full-height glazing and paired entrance frames on the street-facing elevation.
  if(x===-36 && u===-26 && z===-6){
   const mid=len/2;
   for(const shift of [-2.6,0,2.6]){
    face(panels,silver,mid+shift-.07,mid+shift+.07,.1,3.4,.21);
   }
   face(panels,silver,mid-2.7,mid+2.7,3.32,3.48,.22);
   for(const shift of [-3,2.65])face(panels,charcoal,mid+shift,mid+shift+.35,.1,2.5,.28);
  }
  quad(panels,silver,at(0,5.9,0),at(len,5.9,0),at(len,5.9,2.1),at(0,5.9,2.1));
  face(panels,silver,0,len,5.7,5.95,2.1);
  // Thin reveals sit below the projecting fascia. Avoid extending beyond short polygon edges.
  if(len>3){
   face(panels,charcoal,0,len,5.49,5.69,1.97)
   face(panels,new T.Color('#e1ccab'),0,len,5.72,5.78,2.13)
   for(let t=.32;t<len-.2;t+=1.65){
    face(panels,charcoal,t,t+.075,.31,5.52,.16)
    face(panels,silver,t+.075,t+.105,.31,5.52,.17)
   }
   face(panels,charcoal,0,len,3.74,3.85,.15)
  }
  const bays=Math.max(1,Math.round(len/13)),step=len/bays;
  for(let k=0;k<bays;k++){
   const a=k*step,b=a+step*.68;
   face(glass,blue,a,b,7,height-2,.08);
   for(let y=7+pitch;y<height-2.01;y+=pitch){
    quad(panels,charcoal,at(a,y,.15),at(b,y,.15),at(b,y,.55),at(a,y,.55))
    face(panels,silver,a,b,y,y+.055,.56)
   }
   for(let t=a;t<b;t+=2.4)face(panels,silver,t,Math.min(b,t+.12),7,height-2,.19);
   for(let y=7+pitch;y<height-2.01;y+=pitch)face(panels,charcoal,a,b,y,y+.13,.16);
   for(let t=b;t<a+step;t+=.85)face(panels,silver,t,Math.min(len,t+.13),7,height-.9,.22);
  }
  // Pale patterned stone around the station-side corner, with a glazed strip below.
  if(x===-39&&u===-39&&z<=-76){
   face(panels,new T.Color('#dad1bd'),0,len,21,height-.68,.42);
   for(let t=0;t<len;t+=3.4){
    for(let y=21;y<height-1;y+=3.2){
     const shift=(Math.floor((y-21)/3.2)%2)*1.65;
     const a=t+shift,b=Math.min(a+1.45,len);
     if(a>=b)continue;
     quad(panels,new T.Color('#b8ad9c'),at(a,y,.45),at(b,y+.7,.45),at(b,y+.84,.45),at(a,y+.14,.45));
    }
   }
  }
  face(panels,silver,0,len,height-.65,height,.24);
 }
 mesh(scene,shopfront,{map:texture['station-lobby'],roughness:.32,metalness:.2},true);
 mesh(scene,panels,{roughness:.58,metalness:.26},true);
 mesh(scene,glass,{roughness:.18,metalness:.76,envMapIntensity:1.2});
 mesh(scene,roof,{},true);
}
const frontageGlass=new Set(['#263e46','#496972','#526e78','#546e76']);
const pathWidths={cycleway:3,footway:1.8,path:1.4,pedestrian:4,steps:2};
const surfaceColors={asphalt:'#777a78',concrete:'#c4c0b4',wood:'#9e805d',dirt:'#ac9774',clay:'#b38a67',unpaved:'#b39775',paved:'#bbb6a8',paving_stones:'#c1ac95','보도블록21':'#c1ac95'};
function renderPaths(paths,flat,tiled,pavers,soil,pavement){
 for(const [a,b,kind,surface,width,layout] of paths){
  const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
  const radius=(width||pathWidths[kind])/2;
  const at=(t,w,h)=>[a[0]+(t*dx-w*dz)/length,h,a[1]+(t*dz+w*dx)/length];
  const panel=(batch,color,start,end,left,right,h)=>{
   quad(batch,new T.Color(color),at(start,left,h),at(end,left,h),at(end,right,h),at(start,right,h),
    [[0,0],[(end-start)/3,0],[(end-start)/3,(right-left)/3],[0,(right-left)/3]]);
  };
  const color=surfaceColors[surface]||(kind==='cycleway'?'#a87969':kind==='path'?'#ab9c7c':'#c3b8a5');
  const blocks=surface==='paving_stones'||surface==='보도블록21';
  if(layout){
   const [cols,rows]=layout;
   quad(pavers,new T.Color('white'),at(0,-radius,.092),at(length,-radius,.092),at(length,radius,.092),at(0,radius,.092),[[0,0],[cols/4,0],[cols/4,rows/4],[0,rows/4]]);
  }else if(['dirt','clay','unpaved','earth','ground','sand','gravel'].includes(surface)||(!surface&&kind==='path')){
   panel(soil,color,0,length,-radius,radius,.092);
  }else if(surface==='asphalt')panel(pavement,kind==='cycleway'?'#dfaf94':'#cdcdcd',0,length,-radius,radius,.092);
  else panel(blocks?tiled:flat,color,0,length,-radius,radius,.092);
  if(kind==='steps'){
   const f=flightFor([a,b,kind,surface,width])
   if(!f)continue
   for(let i=0;i<f.count;i++){
    const t=i*f.depth,end=t+f.depth,h=.099+f.height(i),prev=.099+f.height(i-1)
    panel(flat,'#c7c4b9',t,end,-radius,radius,h)
    if(h!==prev){
     quad(flat,new T.Color('#776e60'),at(t,-radius,prev),at(t,radius,prev),at(t,radius,h),at(t,-radius,h))
     panel(flat,'#e5cf98',t,t+.055,-radius,radius,h+.003)
    }
    if(h>.1)for(const w of [-radius,radius])
     quad(flat,new T.Color('#938b7e'),at(t,w,.092),at(end,w,.092),at(end,w,h),at(t,w,h))
   }
  }else if(kind==='cycleway'){
   panel(flat,'#d5cabe',0,length,radius-.09,radius,.098);
  }
 }
}
let siteData={}
function city(scene,data,texture){
 towers(data.buildings,true)
 scene.roadClear=data.clear
 const forms=architecture()
 for(const row of data.buildings){
  if(siaEnabled&&placeCampus(scene,row)){row.specialSite=true;row.campus55=true;continue}
  identify(row)
  const match=matchSite(siteData,row[0])
  if(match||civicBuilding(row[0]))row.specialSite=true
  if(match&&match[1]&&match[2]&&!row[3]?.[1]&&!row.apartmentSign&&!row.streetShops?.length&&!row.businessNames?.size){
   row[3]=[row[3]?.[0]||'building',match[1]]
  }
 }
 scene.userData.surveyPlot={buildings:data.buildings,parks:data.parks,water:data.water,fields:data.fields};
 if(siaEnabled&&data.district)westStudio(scene,{...data,buildings:data.buildings.filter(r=>!r.specialSite)});
 drawModels(scene,data.siaModels);
 const illumination=lightBatch(T);
 const offices=batch(),industrial=batch(),bands=batch(),lobbies=batch(),tiled=batch(),signs=[];
 const sidewalk=batch(),pavement=batch(),wall=batch(),flat=batch(),road=batch(),roadNodes=new Map(), trees=[],lamps=[...data.lamps];
 const asphalt=new T.Color(finishRoad[2]||'#bbbbbb'),pave=new T.Color('#b6ada0'),yellow=new T.Color(finishRoad[3]),white=new T.Color(finishRoad[4]),crossingPaint=white.clone();
 const brick=batch(),homes=batch(),lowRoofs=batch(),apartments=batch(),storeys=batch(),pavers=batch(),roofPhotos=batch(),trims=batch(),generic=batch(),crosses=batch();let signBudget=3000,realBudget=320;SIGNS??=signAtlas(T);
 boardingSigns(scene,data.boarding);
 shelters83(scene,data);
 const soil=batch(),turf=batch(),guidance=batch();
 renderPaths(data.paths,flat,tiled,pavers,soil,pavement);
 for(const ring of data.fields||[])surface(flat,ring,.012,new T.Color('#b5b477'));
 for(const ring of data.parks)if(!texture.imagery||!covered(ring,texture.imagery.bounds))surface(turf,ring,.015,new T.Color('#f2f7ef'));
 for(const corners of data.streamQuads)quad(flat,new T.Color('#6fa7b9'),...corners);
 for(const ring of data.water)if(ring!==shore)surface(flat,ring,.025,new T.Color('#6fa7b9'));
 for(const [i,[ring,h,,detail]] of data.buildings.entries()){
  if(data.buildings[i].siaShape||data.buildings[i].campus55)continue;
  const [kind,name]=detail||[];
  const building=data.buildings[i];
  const floorCount=building.register?.floors||building.mappedLevels||Math.max(1,Math.round(h/3.2));
  const baseFloor=Math.min(h*.8,building.streetShops?.length?Math.max(4.1,h/floorCount):h/floorCount);
  const pitch=floorCount>1?(h-baseFloor)/ (floorCount-1):h;
  const civicSite=civicBuilding(ring);
  // The old cadastral address is just outside the L-shaped Bongdam building.
  if(halls.has(civicSite?.id)||ring.some(([x,z])=>Math.abs(x+12201)<.4&&Math.abs(z+998.25)<.4))continue;
  if(!data.buildings[i][2])forms.detail(data.buildings[i],matchSite(siteData,ring),civicSite,data.clear)
  if(kind==='construction'){surface(flat,ring,.035,new T.Color('#a8c980'));continue;}
  const frontage=data.buildings[i][4],holes=data.buildings[i].holes||[];
  if(data.buildings[i][2])continue;
  if(name==='롯데백화점'){stationMall(scene,ring,texture,building.register);continue;}
  const smallHome=['house','detached','semidetached_house','terrace'].includes(kind);
  const glazed=['commercial','office','retail'].includes(kind);
  const factory=kind==='industrial'||kind==='warehouse';
  const style=data.buildings[i][5], finish=finishes[style];
  let mainEdge=0;
  if(finish||factory||smallHome||kind==='residential'||kind==='apartments'||glazed){
   let best=0;
   ring.forEach(([x,z],j)=>{const q=ring[(j+1)%ring.length],sq=(q[0]-x)**2+(q[1]-z)**2;if(sq>best){best=sq;mainEdge=j;}});
  }
  let longest=0,front;
  const facadeSeed=Math.abs(Math.round(ring[0][0]*31+ring[0][1]*17))
  const tint=new T.Color(finish?.wall??['#ece9db','#c6d6db','#ead0bb','#c4c9c7','#d3dbdc'][facadeSeed%5]);
  const stationBlock=Math.hypot(...ring[0])<780;
  const winding=Math.sign(ring.reduce((area,[x,z],j)=>{const q=ring[(j+1)%ring.length];return area+x*q[1]-q[0]*z;},0));
  const area=Math.abs(ring.reduce((sum,[x,z],j)=>{const q=ring[(j+1)%ring.length];return sum+x*q[1]-q[0]*z;},0))/2;
  const lowResidence=kind==='residential'&&h<=13&&area<=400;
  const roofRing=roofOutline(ring)
  let pitched=false
  if(factory||smallHome||lowResidence)pitched=lowRoof(T,lowRoofs,bands,roofRing,holes,h,factory,quad,surface,data.buildings[i].roofColor);
  else if(texture.imagery&&area>=600&&covered(ring,texture.imagery.bounds)){
   surface(roofPhotos,roofRing,h,new T.Color('white'),(x,z)=>imageryUV(x,z,texture.imagery.bounds),holes);
  }else surface(flat,roofRing,h,new T.Color(data.buildings[i].roofColor??finish?.roof??(smallHome?'#8c8580':'#b0b8b6')),null,holes);
  for(let j=0;j<ring.length;j++){
   const [x,z]=ring[j],[u,v]=ring[(j+1)%ring.length],n=Math.max(1,Math.round(Math.hypot(u-x,v-z)/5.6)),levels=floorCount;
   const length=Math.hypot(u-x,v-z);
   if(!length)continue
   if(civicSite&&length>6){
    if(length>longest){longest=length;front=[x,z,u,v];}
    const dx=(u-x)/length,dz=(v-z)/length;
    streetElevation(civicSite.id,length,h,(c,corners,out)=>{
     const pts=corners.map(([t,y])=>[x+dx*t+dz*winding*out,y,z+dz*t-dx*winding*out]);
     quad(bands,new T.Color(c),...pts);
    });
    continue;
   }
   if(finish && length>0){
    const at=(t,y,out)=>[x+(u-x)*t/length+(v-z)*out*winding/length,y,z+(v-z)*t/length-(u-x)*out*winding/length];
    facadeEdge(style,length,h,j===mainEdge,(color,a,b,lo,hi,out)=>{
     quad(bands,new T.Color(color),at(a,lo,out),at(b,lo,out),at(b,hi,out),at(a,hi,out));
    });
   }
   if(frontage && frontage[0]===j){
    const dx=(u-x)/length,dz=(v-z)/length;
    drawFrontage(frontage[1],length,h,(color,corners)=>{
     const world=corners.map(([t,y,out])=>[x+dx*t+out*dz*winding,y,z+dz*t-out*dx*winding]);
     if(frontageGlass.has(color)){
      const repeats=Math.max(1,Math.round((corners[1][0]-corners[0][0])/5));
      quad(lobbies,new T.Color('#ebf2ef'),...world,[[0,0],[repeats,0],[repeats,1],[0,1]]);
     }else quad(bands,new T.Color(color),...world);
    });
   }
   const layout=data.buildings[i][6]?.get(j);
   if(layout){
    const [cols,rows]=layout,dx=(v-z)*winding*.045/length,dz=(x-u)*winding*.045/length;
    const high=h-.4,low=Math.max(.16,building.mappedLevels?baseFloor:high-rows*3.2);
    quad(glazed?storeys:apartments,new T.Color('white'),[x+dx,low,z+dz],[u+dx,low,v+dz],[u+dx,high,v+dz],[x+dx,high,z+dz],
     [[0,0],[cols/4,0],[cols/4,rows/4],[0,rows/4]]);
   }
   if(bansongTower(data.buildings[i]))towerFace(ring[j],ring[(j+1)%ring.length],winding,h,(c,...points)=>quad(bands,new T.Color(c),...points));
   if(length>longest){longest=length;front=[x,z,u,v];}
   if((stationBlock||glazed&&!data.buildings[i].streetShops?.length)&&!smallHome&&!factory&&length>7&&h>=6&&!frontage){
    const dx=(u-x)/length,dz=(v-z)/length;
    const at=(t,y,out)=>[x+t*dx+out*dz*winding,y,z+t*dz-out*dx*winding];
    const top=Math.min(4.1,h*.55),bays=Math.max(1,Math.round(length/6.4));
    quad(lobbies,new T.Color('#faf8ee'),at(0,.22,.07),at(length,.22,.07),at(length,top,.07),at(0,top,.07),[[0,0],[bays,0],[bays,1],[0,1]]);
    const metal=new T.Color(glazed?'#546368':'#7f817e');
    quad(bands,metal,at(0,top,.06),at(length,top,.06),at(length,top,.84),at(0,top,.84));
    quad(bands,metal,at(0,top,.84),at(length,top,.84),at(length,top+.22,.84),at(0,top+.22,.84));
   }
   // Light slab edges and blue recessed ribbon windows, inspired by Namyang shops.
   if(siaEnabled&&glazed&&!name&&!frontage&&!layout&&length>=8&&h>=7&&h<=40){
    const at=(t,y,r)=>[x+(u-x)*t+(v-z)*winding*r/length,y,z+(v-z)*t-(u-x)*winding*r/length]
    const pane=new T.Color('#43667b'),edge=new T.Color('#dfdfd6'),frame=new T.Color('#9aafb5')
    const count=Math.max(1,Math.round((h-4)/3.45)),rise=(h-4)/count
    for(let level=0;level<count;level++){
     const y=4+level*rise,lo=y+.18,hi=y+rise*.77
     quad(bands,pane,at(.04,lo,.068),at(.96,lo,.068),at(.96,hi,.068),at(.04,hi,.068))
     quad(bands,edge,at(.01,hi,.13),at(.99,hi,.13),at(.99,hi+.26,.13),at(.01,hi+.26,.13))
     for(let t=2.6;t<length-.9;t+=2.6){
      const m=t/length
      quad(bands,frame,at(m,lo,.09),at(m+.07/length,lo,.09),at(m+.07/length,hi,.09),at(m,hi,.09))
     }
    }
   }
   if(name?.startsWith('동탄역롯데캐슬오피스텔')&&length>8){
    const at=(f,y)=>[x+(u-x)*f,y,z+(v-z)*f];
    for(const f of [.1,.85])quad(bands,new T.Color('#eee8dc'),at(f,5),at(f+.045,5),at(f+.045,h),at(f,h));
    quad(bands,new T.Color('#c9d7da'),at(0,h-2.8),at(1,h-2.8),at(1,h),at(0,h));
   }
   if(h>=45&&length>9){
    for(let t=1;t<length-.5;t+=10){
     const point=(k,y)=>[x+(u-x)*k/length,y,z+(v-z)*k/length];
     quad(bands,new T.Color('#eeeae0'),point(t,1),point(t+.48,1),point(t+.48,h),point(t,h));
    }
   }
   if((kind==='apartments'||glazed)&&length>8&&h>=6&&!frontage){
    // Place facade joints in the footprint edge's local frame, including rotated towers.
    const point=(t,y,out)=>[x+(u-x)*t+(v-z)*winding*out/length,y,z+(v-z)*t-(u-x)*winding*out/length];
    const band=(c,l,r,y,top,out)=>quad(bands,c,point(l,y,out),point(r,y,out),point(r,top,out),point(l,top,out));
    const stone=new T.Color(kind==='apartments'?'#d6d6cd':'#a8b8be');
    const shadow=new T.Color('#53656b');
    if(kind==='apartments'){
     for(let f=0;f<floorCount-1;f+=2){
      const y=baseFloor+pitch*f;
      if(y+.18<h)band(stone,.002,.998,y,y+.18,.095);
     }
    }
    if(j===mainEdge&&floorCount>1){
     const glass=new T.Color('#476978'),cap=new T.Color('#dfe6e2');
     const sections=Math.min(10,Math.max(2,Math.round(length/(glazed?5.5:8))));
     for(let k=1;k<sections;k++){
      const t=k/sections,half=.15/length;
      band(shadow,t-half,t+half,baseFloor,h,.12);
      band(stone,t-half,t+half*.4,baseFloor,h,.16);
     }
     // Shallow returns, glazed stair core and folded sill on the main elevation.
     if(kind==='apartments'&&length>=12&&pitch>=2.2&&!bansongTower(building)){
      const mid=(Math.floor(sections/2)+.5)/sections,half=Math.min(1.28/length,.35/sections);
      const l=mid-half,r=mid+half;
      windowStacks({length,floors:floorCount,base:baseFloor,top:h-.4,point,columns:layout?.[0],seed:facadeSeed,core:mid,sign:!!building.apartmentSign,entry:!stationBlock&&!building.streetShops?.length&&!building.specialSite},
       (c,...pts)=>quad(bands,new T.Color(c),...pts),(...pts)=>quad(apartments,new T.Color('white'),...pts),illumination.light);
      band(shadow,l,r,baseFloor,h-.32,.19);
      for(const t of [l,r]){
       const edge=t===l?t-.11/length:t+.11/length;
       quad(bands,stone,point(t,baseFloor,.18),point(edge,baseFloor,.39),point(edge,h-.3,.39),point(t,h-.3,.18));
      }
      for(let f=0;f<floorCount-1;f++){
       const y=baseFloor+pitch*f;
       band(glass,l,r,y+pitch*.21,y+pitch*.77,.205);
       band(cap,l,r,y+pitch*.76,y+pitch*.8,.226);
       quad(bands,stone,point(l,y,.19),point(r,y,.19),point(r,y,.39),point(l,y,.39));
      }
     }
     if(glazed&&!layout&&!building.streetShops?.length&&!stationBlock){
      for(let f=0;f<Math.min(18,floorCount-1);f++){
       const y=baseFloor+f*pitch;
       band(glass,.015,.985,y+.12*pitch,y+.74*pitch,.081);
       band(cap,.015,.985,y+.74*pitch,y+.78*pitch,.09);
      }
     }
     band(cap,0,1,h-.29,h,.19);
    }
   }
   if(data.district&&x< -6000&&factory&&j===mainEdge&&length>12&&h>5.5&&!frontage){
    const at=(t,y,r)=>[x+(u-x)*t+(v-z)*winding*r/length,y,z+(v-z)*t-(u-x)*winding*r/length];
    const seam=new T.Color('#dfe4e0'),glass=new T.Color('#578098');
    for(let k=1;k<length-3;k+=4.5){
     const l=k/length,r=(k+2.9)/length;
     quad(bands,glass,at(l,h-1.3,.13),at(r,h-1.3,.13),at(r,h-.54,.13),at(l,h-.54,.13));
     quad(bands,seam,at(l,h-1.36,.16),at(r,h-1.36,.16),at(r,h-1.26,.16),at(l,h-1.26,.16));
    }
   }
   if(factory&&length>4&&!frontage&&h>=4.5){
    works(bands,quad,x,z,u,v,h,winding,data.clear,kind==="warehouse"||/물류|창고|배송/.test(name||""),j!==mainEdge||length<=9)
   }else if(factory&&j===mainEdge&&length>9&&!frontage){
    const at=(t,y)=>[x+(u-x)*t+(v-z)*winding*.07/length,y,z+(v-z)*t-(u-x)*winding*.07/length];
    const top=Math.min(h*.68,4.5),span=Math.min(5/length,.34);
    for(const f of length>28?[.22,.65]:[.30]){
     quad(bands,new T.Color('#596c70'),at(f,.1),at(f+span,.1),at(f+span,top),at(f,top));
     for(let y=.5;y<top;y+=.52)quad(bands,new T.Color('#94a4a4'),at(f,y),at(f+span,y),at(f+span,y+.05),at(f,y+.05));
    }
   }
   if((smallHome||lowResidence)&&!frontage&&!layout){
    const seed=facadeSeed;
    const plaster=['#cfb7a3','#ded9c9','#b7c2bd','#b6947f','#d6cdbb','#a4b0b8'][seed%6];
    const masonryWall=seed%3!==1
    quad(masonryWall?brick:flat,new T.Color(masonryWall?['#c48e72','#e1d7c5','#b4bbba','#ad7968'][seed%4]:plaster),[x,0,z],[u,0,v],[u,h,v],[x,h,z],[[0,0],[length/2.88,0],[length/2.88,h/2.88],[0,h/2.88]]);
    const count=Math.min(8,Math.floor(length/4)),floors=floorCount;
    if(!count)continue;
    const at=(t,y,out=.045)=>[x+(u-x)*t+(v-z)*winding*out/length,y,z+(v-z)*t-(u-x)*winding*out/length];
    const accent=new T.Color('#535c5c');
    // Fold the corner trim around a rainwater downpipe on the long elevation.
    if(length>=6&&h>=3&&j===mainEdge){
     const s=.36/length,t=.49/length,metal=new T.Color('#b4b7af')
     quad(bands,accent,at(s,.32,.05),at(s,.32,.18),at(s,h,.18),at(s,h,.05))
     quad(bands,metal,at(s,.32,.18),at(t,.32,.18),at(t,h,.18),at(s,h,.18))
     quad(bands,accent,at(t,.32,.18),at(t,.32,.05),at(t,h,.05),at(t,h,.18))
     for(let y=1.05;y<h-.2;y+=3.4)quad(bands,accent,at(s-.04/length,y,.19),at(t+.04/length,y,.19),at(t+.04/length,y+.07,.19),at(s-.04/length,y+.07,.19))
    }
    if(h>=6&&length>5){
     const stone=new T.Color('#c6beb0')
     for(let i=1;i<floors;i++){
      const y=i*h/floors
      quad(bands,stone,at(0,y,.06),at(1,y,.06),at(1,y+.13,.06),at(0,y+.13,.06))
     }
    }
    quad(bands,accent,at(0,.12),at(1,.12),at(1,.52),at(0,.52));
    quad(bands,accent,at(0,h-.21),at(1,h-.21),at(1,h),at(0,h));
    for(let level=0;level<floors;level++)for(let k=0;k<count;k++){
     const door=j===mainEdge&&level===0&&k===Math.floor(count/2);
     const lo=door ? .28 : (level+.30)*h/floors,hi=door?Math.min(2.64,h-.3):(level+.79)*h/floors;
     const mid=(k+.5)/count,half=Math.min(door ? .72 : 1.15,length/count*.31)/length;
     const a=mid-half,b=mid+half,slot=door?3:(seed+k+level)%3;
     const l=(slot+.008)/4,r=(slot+.992)/4;
     quad(homes,white,at(a,lo,.075),at(b,lo,.075),at(b,hi,.075),at(a,hi,.075),[[l,0],[r,0],[r,1],[l,1]]);
     if((data.district||building.register)&&j===mainEdge){
      const trim=new T.Color('#eee7d7'),wood=new T.Color('#775846'),r=.09/length;
      for(const side of [a,b])quad(bands,trim,at(side-r,lo,.11),at(side+r,lo,.11),at(side+r,hi,.11),at(side-r,hi,.11));
      if(door){
       quad(bands,wood,at(a,.15,.10),at(b,.15,.10),at(b,.15,.48),at(a,.15,.48));
       quad(bands,wood,at(a,.15,.48),at(b,.15,.48),at(b,.3,.48),at(a,.3,.48));
       quad(bands,trim,at(a,.3,.1),at(b,.3,.1),at(b,.3,.48),at(a,.3,.48));
      }else{
       quad(bands,accent,at(mid-r*.5,lo,.10),at(mid+r*.5,lo,.10),at(mid+r*.5,hi,.10),at(mid-r*.5,hi,.10));
      }
     }
     if(!door&&(j===mainEdge||level===0)){
      const sill=new T.Color('#e1ddd1')
      quad(bands,sill,at(a,lo,.06),at(b,lo,.06),at(b,lo,.23),at(a,lo,.23))
      quad(bands,sill,at(a,lo-.095,.23),at(b,lo-.095,.23),at(b,lo,.23),at(a,lo,.23))
     }
     if(door){
      const d=half*1.32;
      quad(bands,accent,at(mid-d,hi),at(mid+d,hi),at(mid+d,hi,.5),at(mid-d,hi,.5));
      quad(bands,accent,at(mid-d,hi,.5),at(mid+d,hi,.5),at(mid+d,hi+.15,.5),at(mid-d,hi+.15,.5));
     }
    }
    continue;
   }
   quad(factory?industrial:glazed?offices:wall,tint,[x,0,z],[u,0,v],[u,h,v],[x,h,z],[[0,0],[n/2,0],[n/2,levels/4],[0,levels/4]]);
  }
  if(h>=6&&!pitched)roofKit(trims,roofRing,h,tint,front,winding,factory,holes);
  for(const hole of holes)for(let j=0;j<hole.length;j++){
   const [x,z]=hole[j],[u,v]=hole[(j+1)%hole.length];
   quad(wall,tint,[x,0,z],[u,0,v],[u,h,v],[x,h,z],[[0,0],[Math.hypot(u-x,v-z)/9,0],[Math.hypot(u-x,v-z)/9,h/12],[0,h/12]]);
  }
  streetShop(data.buildings[i],(color,...corners)=>quad(bands,new T.Color(color),...corners),signs,illumination.light);
  if(siaEnabled)shopFront(data.buildings[i],(color,...corners)=>quad(bands,new T.Color(color),...corners),signs,scene,data.clear);
  if(siaEnabled){
   const row=data.buildings[i]
   if(winding&&h>=3.3&&area>12){
    const site=buildingSite(row,civicSite)
    if(site)(scene.userData.frontDetails??=[]).push(site)
   }
  }
  businessPanels(data.buildings[i],signs);
  realBudget-=realNameBoards(data.buildings[i],i,e=>signs.push(e),realBudget);
  const apartment=data.buildings[i].apartmentSign;
  if(apartment&&front){
   const label={front,h,outset:bansongTower(data.buildings[i]) ? .76 : .16,name:apartment.filter(Boolean).join(' '),ring,apartment};
   signs.push(label);
   const dx=front[2]-front[0],dz=front[3]-front[1];
   let reverseFace=null,best=5;
   for(let j=0;j<ring.length;j++){
    const [x,z]=ring[j],[u,v]=ring[(j+1)%ring.length],length=Math.hypot(u-x,v-z);
    if(length>best&&(dx*(u-x)+dz*(v-z))<-.7*longest*length){
     best=length;reverseFace=[x,z,u,v];
    }
   }
   if(reverseFace)signs.push({...label,front:reverseFace});
  }
  if(data.buildings[i].stationShop){
   // Street-facing ground floor. Local bay dimensions are estimated from the storefront photographs.
   const [x,z]=ring[12],[u,v]=ring[0],len=Math.hypot(u-x,v-z);
   const dx=(u-x)/len,dz=(v-z)/len;
   const at=(t,y,out=.12)=>[x+dx*t+dz*winding*out,y,z+dz*t-dx*winding*out];
   const panel=(color,l,r,b,t,out)=>quad(bands,new T.Color(color),at(l,b,out),at(r,b,out),at(r,t,out),at(l,t,out));
   const left=len*.36,right=left+7;
   panel('#164267',left,right,.1,3.5,.15);
   panel('#57848c',left+.18,left+4.6,.85,2.95,.18);
   panel('#456775',left+4.85,right-.15,.12,2.96,.18);
   for(const t of [left+.15,left+2.4,left+4.65,right-.14])panel('#f5bf34',t,t+.10,.12,3,.22);
   panel('#f2bd31',left,right,2.95,3.12,.22);
   const a=at(left,0,.27),b=at(right,0,.27);
   signs.push({front:[a[0],a[2],b[0],b[2]],h,name:'빽다방',ring,shop:true});
   const entry=at(2,0,.26),end=at(8,0,.26);
   signs.push({front:[entry[0],entry[2],end[0],end[2]],h,name:'2층  역전당구장',ring,directory:true});
  }
  const named=!!name&&kind!=='apartments';
  if(!apartment&&!data.buildings[i].streetShops?.length&&named&&front&&longest>6)signs.push({front,h,name:name==='동탄 중앙 어울림센터'?'동탄4동 행정복지센터':name,ring});
  {const res=buildingSigns(data.buildings[i],i,e=>placeGeneric(generic,trims,e),signBudget,{hasApartmentSign:!!apartment,named});signBudget-=res.count;
   if(res.cross){const [cx,cz]=res.cross,red=new T.Color('#d7372f');prism(crosses,red,cx,h,cz,.32,6.2,.32);prism(crosses,red,cx,h+3.9,cz,2.3,.32,.32);}}
 }
 // Each streamed block owns a single atlas for the recorded building names.
 for(let start=0;start<signs.length;start+=128){
  const page=signs.slice(start,start+128);
  const cvs=document.createElement('canvas'),cols=page.length>64?8:4,rows=Math.ceil(page.length/cols);
  cvs.width=cols*256;cvs.height=rows*64;
  const g=cvs.getContext('2d'),faces=batch();
  page.forEach(({front:[x,z,u,v],h,name,ring,apartment,shop,directory,retail,lines,boardY,boardH,outset=.16},i)=>{
   const col=i%cols,row=Math.floor(i/cols),a=col*256,b=row*64;
   g.fillStyle=retail?retail.background:shop?'#f6c32e':apartment?'#edf1eb':'#25363c';g.fillRect(a,b,256,64);
   g.fillStyle=retail?retail.ink:shop?'#15477a':apartment?'#234c51':'#faf4db';g.textAlign='center';
   if(lines){
    g.fillStyle=['#184353','#1c524a','#4d385f','#713f35'][Math.abs(Math.round(x+z))%4];g.fillRect(a,b,256,64);
    g.fillStyle='#efb659';g.fillRect(a,b,5,64);g.fillStyle='#fffefa';
    const step=60/lines.length;g.font='bold '+Math.min(40,Math.floor(step*.85))+'px system-ui';
    lines.forEach((text,n)=>g.fillText(text,a+128,b+2+step*(n+.77),246));
   }else if(retail?.emblem){
    g.fillStyle='#237452';g.beginPath();g.ellipse(a+128,b+32,27,27,0,0,Math.PI*2);g.fill();
    g.strokeStyle='#f4eee1';g.lineWidth=2;g.beginPath();g.ellipse(a+128,b+32,22,22,0,0,Math.PI*2);g.stroke();
    g.font='bold 24px system-ui';g.fillStyle='#fff';g.fillText('S',a+128,b+41);
   }else if(apartment?.[0]){
    const [estate,unit]=apartment;
    g.font='bold 22px system-ui';
    if(g.measureText(estate).width>242){
     const mid=Math.ceil(estate.length/2);
     const lines=[estate.slice(0,mid).trim(),estate.slice(mid).trim()];
     g.font='bold 19px system-ui';
     lines.forEach((line,k)=>g.fillText(line,a+128,b+(unit?18:27)+k*20,244));
     if(unit){g.font='bold 24px system-ui';g.fillText(unit,a+128,b+61,244);}
    }else{
     g.fillText(estate,a+128,b+(unit?24:40),244);
     if(unit){g.font='bold 34px system-ui';g.fillText(unit,a+128,b+59,244);}
    }
   }else{g.font=retail?'bold 45px system-ui':'bold 32px system-ui';g.fillText(name,a+128,b+(retail?48:44),240);}
   g.fillStyle='#ffffff36';g.fillRect(a,b,256,2)
   g.fillStyle='#121d3140';g.fillRect(a,b+62,256,2)
   const len=Math.hypot(u-x,v-z);if(len<.01)return
   const dx=(u-x)/len,dz=(v-z)/len;
   const area=ring.reduce((s,p,j)=>{const q=ring[(j+1)%ring.length];return s+p[0]*q[1]-p[1]*q[0];},0);
   const side=area>0?1:-1,cx=(x+u)/2+side*dz*outset,cz=(z+v)/2-side*dx*outset;
   const radius=lines?len*.5:retail?.emblem?1.9:retail?Math.min(len*.5,boardH*Math.max(2,Math.min(5,name.length*.29))):shop?len*.5:Math.min(len*.43,apartment?8:5),y=lines||retail?boardY:shop?3.12:directory?1.7:apartment?Math.min(h*.73,h-4):Math.min(h*.65,5);
   const signHeight=retail?.emblem ? .95 :lines||retail?boardH:apartment?Math.min(5,h*.32):1.25;
   const at=(k,dy)=>[cx-side*dx*k,y+dy,cz-side*dz*k];
   if(!retail?.emblem)signCase(at,radius,signHeight,side*dz,-side*dx,(c,...p)=>quad(trims,new T.Color(c),...p))
   quad(faces,new T.Color('white'),at(-radius,0),at(radius,0),at(radius,signHeight),at(-radius,signHeight),[[col/cols,1-(row+1)/rows],[(col+1)/cols,1-(row+1)/rows],[(col+1)/cols,1-row/rows],[col/cols,1-row/rows]]);
  });
  const atlas=new T.CanvasTexture(cvs);atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=4;atlas.userData.owned=true;
  mesh(scene,faces,{map:atlas},false,'sign');
 }
 mesh(scene,generic,{map:SIGNS.texture,roughness:.55,alphaTest:.5},false,'sign');
 mesh(scene,crosses,{roughness:.5,emissive:new T.Color('#ff2a1f'),emissiveIntensity:0},true,'cross');
 for(const [direction,nodes,width,lanes,style,phase,newStreet,bridge,stationBus,avenue] of data.roads){
  const surfaceColor=style&&!finishRoad[2]?new T.Color(streetFinishes[style]):asphalt;
  for(let j=1;j<nodes.length;j++){
   const a=data.points[nodes[j-1]],b=data.points[nodes[j]],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(!len)continue;
   const nx=-dz/len,nz=dx/len;
   const trimA=data.junctions.get(nodes[j-1])||0,trimB=data.junctions.get(nodes[j])||0;
   const I=nodes[j-1],J=nodes[j]
   const flatFrame=roadFrame(a,b,data.bends?.has(I)?0:data.join(I,J),data.bends?.has(J)?0:data.join(J,I),width)
   const frame=roundedFrame(flatFrame,data.points,I,J,data.bends)
   const pathStart=Math.min(len,trimA),pathEnd=Math.max(0,len-trimB);
   const stationBlock=Math.hypot(a[0],a[1])<780;
   const lakeside=avenue&&a[1]>420&&a[1]<3440&&width>=7;
   const crossA=data.crossings.has(a.join(',')),crossB=data.crossings.has(b.join(','));
   const markedSpan=!bridge&&!texture.levels?.hasSpan(a,b);
   if(markedSpan)(scene.userData.pedRoads??=[]).push({x:(a[0]+b[0])/2,z:(a[1]+b[1])/2,dx:dx/len,dz:dz/len,half:len/2,width})
   function strip(r,h,color,start=0,end=len,offset=0){
    if(color===white||color===yellow){
     start=Math.max(start,pathStart);end=Math.min(end,pathEnd);
     if(end<=start)return;
    }
    const pt=(t,w)=>frame(t,w+offset,h);
    sections(frame,start,end,(start,end)=>{
    const corners=[pt(start,-r),pt(start,r),pt(end,r),pt(end,-r)];
    quad(color===surfaceColor?pavement:color===pave?sidewalk:road,color,...corners,corners.map(([x,,z])=>[x/4,z/4]));
    })
   }
   if(!bridge && width>=(data.district?6.5:7) && len>=18&&!texture.levels?.hasSpan(a,b)){
    for(const t of planting(pathStart,pathEnd,width,crossA,crossB)){
     const x=a[0]+dx*t/len,z=a[1]+dz*t/len,r=width/2+1;
     if(data.open?.(x+nx*r,z+nz*r)!==false&&data.clear(x+nx*r,z+nz*r,.55))trees.push([x+nx*r,z+nz*r]);
     if(data.open?.(x-nx*r,z-nz*r)!==false&&data.clear(x-nx*r,z-nz*r,.3))lamps.push([x-nx*r,z-nz*r,nx,nz]);
    }
   }
   // A raised curb and narrow gutter separate each sidewalk from the driving surface.
   for(const side of [-1,1]){
    if(pathEnd<=pathStart)continue;
    const targetDepth=stationBlock&&width>=9?2.4:1.6;
    const depth=markedSpan&&data.walkSpace?data.walkSpace(a,b,side,width,targetDepth,pathStart,pathEnd):targetDepth;
    if(!depth)continue;
    const runs=bridge?[[pathStart,pathEnd]]:curbRuns(data.clear,a,nx,nz,side,width,depth,pathStart,pathEnd);
    for(const [pathStart,pathEnd] of runs){
     if(siaEnabled&&!bridge&&!texture.levels?.hasSpan(a,b))sidewalkRun(scene,frame,side,width,depth,pathStart,pathEnd);
     if(stationBlock || style==='local'||width>=7){
      const corner=(t,w)=>frame(t,w,.28);
      const near=side*width/2,far=near+side*depth;
      sections(frame,pathStart,pathEnd,(l,r)=>{
      const span=r-l,uv=(l-pathStart)/3
      quad(tiled,new T.Color('#f4f0e8'),corner(l,near),corner(l,far),corner(r,far),corner(r,near),[[uv,0],[uv,depth/3],[uv+span/3,depth/3],[uv+span/3,0]]);
      if(!bridge&&pathEnd-pathStart>5&&depth>2){
       const offset=near+side*1.23,edge=offset+side*.34;
       const point=(t,w)=>frame(t,w,.292);
       quad(guidance,white,point(l,offset),point(l,edge),point(r,edge),point(r,offset),
        [[uv*3/1.36,0],[uv*3/1.36,1],[(r-pathStart)/1.36,1],[(r-pathStart)/1.36,0]]);
      }
      })
     }else strip(depth/2,.28,pave,pathStart,pathEnd,side*(width/2+depth/2));
     // Align warning tiles with the actual clipped crossing and sidewalk interval.
     if(depth>=.56&&markedSpan&&len>6&&(crossA||crossB)&&width>=7){
      for(const [lo,hi] of crossingsAt(crossA,crossB,Math.min(len,trimA),Math.max(0,len-trimB))){
       const left=Math.max(lo,pathStart),right=Math.min(hi,pathEnd);
       if(right-left<.65)continue;
       const tile=new T.Color('#e1b342'),light=new T.Color('#f5d376');
       const n=Math.min(10,Math.floor((right-left)/.31)),start=(left+right-n*.31)/2;
       for(let k=0;k<n;k++){
        const t=start+k*.31;
        strip(.153,.297,tile,t,t+.297,side*(width/2+.38));
        strip(.112,.302,light,t+.137,t+.159,side*(width/2+.38));
       }
      }
     }
     // Keep grates out of the zebra stripes and off elevated spans.
     const gutterStart=pathStart+(crossA?7:2),gutterEnd=pathEnd-(crossB?7:2);
     if(markedSpan&&width>=7&&gutterEnd-gutterStart>6){
      const offset=side*(width/2-.53),frameColor=new T.Color('#818888'),slot=new T.Color('#30373a');
      const count=stationBlock||avenue?Math.min(4,1+Math.floor((gutterEnd-gutterStart)/32)):1;
      for(let i=0;i<count;i++){
       const t=gutterStart+(gutterEnd-gutterStart-.72)*(i+.5)/count;
       strip(.208,.166,frameColor,t,t+.72,offset);
       for(let j=0;j<7;j++)strip(.17,.174,slot,t+.048+j*.094,t+.101+j*.094,offset);
      }
     }
     strip(.14,.285,new T.Color('#c6c7bf'),pathStart,pathEnd,side*(width/2-.14));
     if((stationBlock||avenue)&&width>=7&&markedSpan&&pathEnd-pathStart>4){
     const joint=new T.Color('#838991'),edge=side*(width/2-.14)
     for(let t=pathStart+.92;t<pathEnd-.12;t+=1.45){
      strip(.138,.29,joint,t,t+.024,edge)
      if(depth>2)strip(.45,.287,joint,t,t+.017,side*(width/2+.58))
     }
    }
    const w=side*width/2;
     const curb=(t,y)=>frame(t,w,y);
     sections(frame,pathStart,pathEnd,(l,r)=>quad(sidewalk,pave,curb(l,.13),curb(r,.13),curb(r,.28),curb(l,.28)));
    }
   }
   if(bridge&&pathEnd>pathStart){
    // On divided roads keep the central side clear. The carriageway itself stays driveable.
    for(const side of direction?[direction]:[-1,1]){
     const edge=side*(width/2+(stationBlock&&width>=9?2.4:1.6)-.16);
     const panel=(l,r,low,high,color)=>{
      const pt=(t,y)=>frame(t,edge,y);
      quad(bands,new T.Color(color),pt(l,low),pt(r,low),pt(r,high),pt(l,high));
     };
     panel(pathStart,pathEnd,.15,.46,'#a8a8a1');
     panel(pathStart,pathEnd,.83,.90,'#697676');
     panel(pathStart,pathEnd,1.31,1.41,'#879493');
     for(let t=1;t<pathEnd-.2;t+=12)panel(t,t+.2,.89,1.31,'#f8b537');
     for(let t=pathStart+.15;t<pathEnd;t+=3)panel(t,Math.min(t+.14,pathEnd),.44,1.40,'#596767');
    }
   }
   if(!bridge&&width>=9){
    for(let t=14;t<len-7;t+=30){
     if(t<pathStart+1||t>pathEnd-1)continue;
     for(const side of [-1,1]){
      const offset=side*(width/2-.46);
      strip(.18,.172,new T.Color('#55595b'),t,t+.72,offset);
      for(let slot=0;slot<5;slot++)strip(.135,.175,new T.Color('#2d3335'),t+.08+slot*.13,t+.14+slot*.13,offset);
     }
    }
   }
   if(siaEnabled&&data.district&&!direction&&!bridge&&width>=12&&pathEnd-pathStart>21&&Math.hypot(a[0]+23660,a[1])<920){
    const steel=new T.Color('#434c4c'),reflector=new T.Color('#ffce4f')
    const rail=(from,to,lo,hi,c)=>quad(bands,c,frame(from,0,lo),frame(to,0,lo),frame(to,0,hi),frame(from,0,hi))
    const lo=pathStart+5,hi=pathEnd-5
    for(const y of [.48,.83])rail(lo,hi,y,y+.062,steel)
    for(let t=lo;t<hi;t+=2.6){
     rail(t,t+.11,.16,.99,steel);rail(t,t+.12,.65,.76,reflector)
    }
    if(data.crossings.has(a.join(','))||data.crossings.has(b.join(','))){
     for(let t=lo;t<Math.min(hi-1,lo+14);t+=4)strip(width/2-.58,.157,new T.Color('#9b5350'),t,t+.95)
    }
   }
   strip(width/2,.13,surfaceColor);
   if(stationBus&&markedSpan&&pathEnd>pathStart){
    // Only the dedicated mapped bus carriageway gets blue edge lines.
    const laneBlue=new T.Color('#2479af')
    for(const side of [-1,1])strip(.066,.183,laneBlue,pathStart,pathEnd,side*(width/2-.4))
   }
   if((newStreet||width>=6) && pathEnd>pathStart){
    // Flush asphalt seams along both margins follow the mapped segment.
    for(const side of [-1,1])strip(.10,.162,new T.Color('#777c79'),pathStart,pathEnd,side*(width/2-.19));
   }
   for(const id of [nodes[j-1],nodes[j]])roadNodes.set(id,Math.max(width,roadNodes.get(id)||0));
   if(markedSpan&&len>6)for(const [start,end,near] of crossingsAt(crossA,crossB,pathStart,pathEnd)){
    if(end-start>=1.5){
    const [mx,,mz]=frame((start+end)/2,0,.2)
    const node=Math.abs(Math.round(mx*31+mz*17))
    ;(scene.userData.pedStripes??=[]).push({x:mx,z:mz,width,dx:dx/len,dz:dz/len,node,span:(end-start)/2-.16,edge:{},rule:{axis:Math.abs(dx)>Math.abs(dz)?1:0,offset:node%13}})
    const bansong=[a,b].some(([x,z])=>(x===-2552&&z===200)||(x===-2565&&z===204));
    if(siaEnabled&&!bridge&&width>=6){
     const side=near?-1:1
     const [x,,z]=frame((start+end)/2,side*(width/2+.57),.29)
     if(data.clear(x,z,.28)&&data.open?.(x,z)!==false)
      (scene.userData.footCrossings??=[]).push({x,z,yaw:Math.atan2(dx,dz)+(near?0:Math.PI)})
    }
    // Contrasting tactile pads at both ends of a mapped crossing.
    if(siaEnabled&&width>=5.5){
     const mid=(start+end)/2
     for(const side of [-1,1]){
      const lateral=side*(width/2+.57)
      const [u,,v]=frame(mid,lateral,.30)
      if(!data.clear(u,v,.21)||data.open?.(u,v)===false)continue
      strip(.29,.302,new T.Color('#d7a139'),mid-.69,mid+.69,lateral)
      for(let k=-2;k<=2;k++)strip(.224,.308,new T.Color('#ffe585'),mid+k*.25-.09,mid+k*.25+.09,lateral)
     }
    }
    const paint=bansong?new T.Color('#f2bf3d'):crossingPaint;
    for(let offset=-width/2+1;offset<width/2-.5;offset+=1.1)strip(.30,.205,paint,start,end,offset);
    // Two close crossings must not paint their stop bars over each other.
    const room=crossA&&crossB?pathEnd-pathStart-2*(end-start):pathEnd-pathStart-(end-start);
    if(room<(crossA&&crossB?2.6:1.3))continue;
    const t=near?end+.85:start-1.25;
    if(t>pathStart&&t+.4<pathEnd&&(!direction||direction===(near?-1:1)))
     strip(width/(direction?2:4)-.35,.206,paint,t,t+.4,direction?0:(near?-1:1)*width/4);
    }
   }
   if(lakeside&&markedSpan&&pathEnd-pathStart>5){
    const marker=new T.Color('#f3efcf'),metal=new T.Color('#626f75')
    for(let t=pathStart+2;t<pathEnd-1;t+=8){
     for(const side of [-1,1]){
      const edge=side*(width/2-.35)
      strip(.085,.19,metal,t,t+.24,edge)
      strip(.06,.20,marker,t+.03,t+.15,edge)
     }
    }
   }
   const nLanes=lanesFor(direction,width,lanes);
   // Multiply the original asphalt texture along wheel tracks, below painted markings.
   if(markedSpan&&(stationBlock||avenue||data.district&&len>=22)&&!stationBus&&width>=7&&nLanes<=8&&width/nLanes>=2.65){
    const lo=pathStart+(crossA?7:.4),hi=pathEnd-(crossB?7:.4);
    if(hi-lo>6){
     const worn=surfaceColor.clone().multiplyScalar(data.district ? .91 : .87);
     sections(frame,lo,hi,(l,r)=>{
      for(let lane=0;lane<nLanes;lane++)for(const side of [-1,1]){
       const axis=width*((lane+.5)/nLanes-.5)+side*.79;
       const corners=[frame(l,axis-.17,.154),frame(l,axis+.17,.154),frame(r,axis+.17,.154),frame(r,axis-.17,.154)];
       quad(pavement,worn,...corners,corners.map(([x,,z])=>[x/4,z/4]));
      }
     });
    }
   }
   const crossing=len>6?(data.crossings.has(a.join(','))?1:data.crossings.has(b.join(','))?-1:0):0
   paint({width,length:len,lanes:nLanes,oneWay:!!direction,bridge,phase,start:pathStart,end:pathEnd,crossing,style:markingStyle},
    (kind,x,w,lo,hi)=>strip(w/2,.185,amber(kind)?yellow:white,lo,hi,x))

  }
 }
 for(const [id,width] of roadNodes){
  if(data.bends?.has(id))continue
  const [x,z]=data.points[id];const ring=Array.from({length:10},(_,i)=>[x+Math.cos(i*Math.PI/5)*width/2,z+Math.sin(i*Math.PI/5)*width/2]);
  surface(pavement,ring,.15,asphalt);
 }
 mesh(scene,brick,{map:texture.brick,roughness:.95},true)
 mesh(scene,homes,{map:texture.home,roughness:.47,metalness:.14},false,'home');
 mesh(scene,lowRoofs,{map:texture.roofSheet},true);
 if(texture.imagery)mesh(scene,roofPhotos,{map:texture.imagery.texture,roughness:.92},true);
 illumination.attach(scene);
 mesh(scene,apartments,{map:texture.residence,roughness:.60,metalness:.12},false,'residence');
 mesh(scene,storeys,{map:texture.office,roughness:.43,metalness:.25},false,true);
 mesh(scene,pavers,{map:texture.paver,roughness:.95});
 mesh(scene,lobbies,{map:texture['station-lobby'],roughness:.38,metalness:.18},true);
 mesh(scene,tiled,{map:texture['station-pavers']});
 mesh(scene,offices,{map:texture.facade,roughnessMap:texture['window-roughness'],metalness:.48,roughness:.6},true,true);
 mesh(scene,industrial,{map:texture.concrete},true);
 mesh(scene,bands,{polygonOffset:true,polygonOffsetFactor:-2});
 mesh(scene,trims,{roughness:.88},true);
 mesh(scene,flat);mesh(scene,wall,{map:texture.facade,roughnessMap:texture['window-roughness'],roughness:1,metalness:.18},true,true);
 mesh(scene,turf,{map:texture.turf});
 mesh(scene,soil,{map:texture.soil});
 mesh(scene,guidance,{map:texture.guidance});
 mesh(scene,sidewalk,{map:texture.concrete});
 mesh(scene,pavement,{map:texture.road,roughness:.79,normalMap:texture.grain,normalScale:new T.Vector2(.64,.64)});mesh(scene,road);
 const obj=new T.Object3D();
 function instances(items,geometry,color,transform,options={}){
  if(texture.tunnelFree&&(items===lamps||items===data.canopy||items===data.shrubs))items=items.filter(texture.tunnelFree);
  if(!items.length){geometry.dispose();return;}
  const group=new T.InstancedMesh(geometry,new T.MeshLambertMaterial({color,...options}),items.length);
  if(options.map===texture.tree||options.map===texture["tree-ginkgo"]||items===data.shrubs||items===data.grass)tintTrees(group.material)
  for(const [i,item] of items.entries()){
   obj.rotation.set(0,0,0);obj.scale.set(1,1,1);transform(item,i,obj);obj.updateMatrix();group.setMatrixAt(i,obj.matrix);
  }
  group.castShadow=true;group.receiveShadow=true;scene.add(group);return group;
 }
 const parkCanopy=drawGreen(T,data,texture,instances);
 if(siaEnabled)scene.userData.gardenSites=(data.grass||[]).filter(([x,z,seed])=>seed%3===0&&data.clear(x,z,1)).map(([x,z,seed])=>[x,z,seed,texture.groundHeight(x,z)+.04]);
 const canopy=[{k:76,planes:[]},{k:68,planes:[]}]
 if(siaEnabled)scene.userData.studioTrees=[...canopy,{k:76,planes:parkCanopy,park:true}]
 const streetTrees=texture.tunnelFree?trees.filter(texture.tunnelFree):trees;
 // Low ground contact shadows are batched with the tree row. Keep the same filtered indices.
 instances(streetTrees,new T.CircleGeometry(1,12),0x283d32,([x,z],i,o)=>{
  o.position.set(x,.315,z);o.rotation.x=-Math.PI/2;o.scale.set(.78,.71,1);
 },{transparent:true,opacity:.24,depthWrite:false});
 for(const angle of [0,Math.PI/3,Math.PI*2/3]){
  // Korean streets are usually planted with one species per street: ginkgo or zelkova.
  for(const ginkgo of [false,true]){
   const list=streetTrees.filter(([x,z])=>((Math.floor(x/260)*7+Math.floor(z/260)*3)&1)===Number(ginkgo));
   const sheet=instances(list,new T.PlaneGeometry(1,1),0xffffff,([x,z],i,o)=>{
    const h=(ginkgo?8.6:7.2)+Math.abs((x*13.7+z*7.1)%3)*.55;o.position.set(x,h/2,z);o.scale.set(h*(ginkgo?.56:.86),h,1);o.rotation.y=angle+Math.sin(z);
   },{map:ginkgo?texture['tree-ginkgo']:texture.tree,alphaTest:.44,side:T.DoubleSide});
   if(sheet){
    const color=new T.Color()
    for(let i=0;i<list.length;i++){
     const [x,z]=list[i],v=Math.sin(x*7.31+z*5.13)
     sheet.setColorAt(i,color.setRGB(.92+.08*v,.97+.03*v,.89-.08*v))
    }
    canopy[Number(ginkgo)].planes.push(sheet)
   }
  }
 }
 if(siaEnabled)scene.userData.treeSites=streetTrees
 if(siaEnabled)scene.userData.lampSites=texture.tunnelFree?lamps.filter(texture.tunnelFree):lamps
 instances(lamps,new T.CylinderGeometry(.08,.14,7,6),0x66747a,([x,z],i,o)=>o.position.set(x,3.5,z));
 instances(lamps,new T.CylinderGeometry(.24,.3,.6,8),0x55605f,([x,z],i,o)=>o.position.set(x,.3,z));
 instances(lamps,new T.BoxGeometry(.07,.09,1),0x66747a,([x,z,nx,nz],i,o)=>{o.position.set(x+nx*.45,6.96,z+nz*.45);o.rotation.y=Math.atan2(nx,nz);});
 instances(lamps,new T.BoxGeometry(.48,.19,2.1),0xc4c8bc,([x,z,nx,nz],i,o)=>{o.position.set(x+nx*.85,7,z+nz*.85);o.rotation.y=Math.atan2(nx,nz);});
 const lens=instances(lamps,new T.BoxGeometry(.39,.06,1.7),0xffe6a2,([x,z,nx,nz],i,o)=>{
  o.position.set(x+nx*.85,6.88,z+nz*.85);o.rotation.y=Math.atan2(nx,nz);
 },{emissive:0xffdf99,emissiveIntensity:1.6});
 const halo=instances(lamps,new T.PlaneGeometry(4.4,4.4),0xffebbf,([x,z,nx,nz],i,o)=>{
  o.position.set(x+nx*.85,6.81,z+nz*.85);o.rotation.y=Math.atan2(nx,nz);
 },{map:texture.lampGlow,transparent:true,side:T.DoubleSide,depthWrite:false,opacity:.44,emissive:0xffdcab,blending:T.AdditiveBlending});
 if(halo){
  // Face the viewer from every approach, including along the lamp arm.
  halo.material.onBeforeCompile=s=>{
   s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`
    vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
    mvPosition.xy+=position.xy;
    gl_Position=projectionMatrix*mvPosition;`);
  };
  halo.layers.set(1);halo.castShadow=false;halo.receiveShadow=false;}
 if(lens){lens.layers.set(1);lens.castShadow=false;}
 const glow=instances(lamps,new T.PlaneGeometry(10.8,21.4),0xffe7bf,([x,z,nx,nz],i,o)=>{
  streetPool(o,x,z,nx,nz);
 },{map:texture.lampGlow,transparent:true,opacity:.33,depthWrite:false,emissive:0xffdfae,blending:T.AdditiveBlending});
 if(glow){glow.layers.set(1);glow.castShadow=false;glow.receiveShadow=false;}
 if(siaEnabled)finishWalkways(scene,data,trees,lamps);
 // Cut the newly streamed surface before its first visible frame.
 forms.finish(scene)
 if(texture.gradePatch)scene.traverse(texture.gradePatch);

}
// Keep only nearby blocks on the GPU, sharing one facade atlas across the district.
let detail={fix:{},lots:[]}
function streamCity(scene,data,texture,area){
 towers(data.buildings)
 const bends=roadBends(data,texture.levels),clear=roadClearance(data),join=streetJoins(data.points,data.roads);
 const base=baseRoads(T,scene,data);
 const blocks=new Map(),loaded=new Map(),size=440;
 const degree=new Map(),widthAt=new Map(),junctions=new Map();
 for(const [,nodes,w] of data.roads){
  for(let i=1;i<nodes.length;i++)for(const id of [nodes[i-1],nodes[i]]){
   degree.set(id,(degree.get(id)||0)+1);widthAt.set(id,Math.max(widthAt.get(id)||0,w));
  }
 }
 for(const [id,count] of degree)if(count>=3)junctions.set(id,widthAt.get(id)*.52);
 function block([x,z]){
  const key=Math.floor(x/size)+','+Math.floor(z/size);
  if(!blocks.has(key))blocks.set(key,{clear,join,bends,junctions,crossings:data.crossings,points:data.points,lamps:[],canopy:[],shrubs:[],grass:[],boarding:[],streamQuads:[],roads:[],paths:[],buildings:[],parks:[],water:[]});
  return blocks.get(key);
 }
 if(siaEnabled)scene.userData.siaModels=assignModels(data,area,block);
 for(const stream of data.streams||[])for(const line of stream.missing){
  const margins=line.map(([x,z],i)=>{
   const prev=line[Math.max(0,i-1)],next=line[Math.min(line.length-1,i+1)];
   const dx=next[0]-prev[0],dz=next[1]-prev[1],length=Math.hypot(dx,dz)||1;
   const ox=-dz*stream.width/(2*length),oz=dx*stream.width/(2*length);
   return [[x+ox,.03,z+oz],[x-ox,.03,z-oz]];
  });
  for(let i=1;i<line.length;i++){
   const [left,right]=margins[i-1],[nextLeft,nextRight]=margins[i];
   block(line[i-1]).streamQuads.push([left,right,nextRight,nextLeft]);
  }
 }
 for(const stop of data.boarding)block(stop).boarding.push(stop);
 indexGreen(data.green.patches,block);
 if(siaEnabled&&area==='dongtan')for(const [key,tile] of blocks){
  const [i,j]=key.split(',').map(Number)
  if(i>=-3&&i<=-2&&j>=-1&&j<=1)
   for(const layer of ['canopy','shrubs','grass'])tile[layer]=tile[layer].filter(outsideParkModel)
 }
 for(const path of data.paths)block(path[0]).paths.push(path);
 for(const [x,z] of data.lamps)if(clear(x,z,.12))block([x,z]).lamps.push([x,z,1,0]);
 const visibleBuildings=displayRows(data.buildings,area,detail.fix)
 for(const property of ['parks','water','buildings'])for(const item of (property==='buildings'?visibleBuildings:data[property])){
  const ring=property==='buildings'?item[0]:item;
  if(ring.length>=3)block(ring[0])[property].push(item);
 }
 for(const road of data.roads){
  const [direction,nodes,width,,lanes,segments]=road;
  let phase=0;
  for(let i=1;i<nodes.length;i++){
   const a=data.points[nodes[i-1]],b=data.points[nodes[i]];
   const design=segments?.get(i-1);
   block(a).roads.push([direction,[nodes[i-1],nodes[i]],width,lanes||design?.lanes,design?.style,phase,design?.newStreet,road.bridgeSegments?.get(i-1),road.stationBus,road.lakeRoad]);
   phase+=Math.hypot(b[0]-a[0],b[1]-a[1]);
  }
 }
 let queue=[],previous='';
 return (x,z,visible=true)=>{
  base.visible=visible&&overview;
  for(const group of loaded.values())group.visible=visible;
  const col=Math.floor(x/size),row=Math.floor(z/size),key=col+','+row;
  if(key!==previous){
   previous=key;queue=[];
   const wanted=new Set();
   for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
    const id=(col+a)+','+(row+b);wanted.add(id);
    if(blocks.has(id)&&!loaded.has(id))queue.push({id,d:a*a+b*b});
   }
   queue.sort((a,b)=>b.d-a.d);
   for(const [id,group] of loaded)if(!wanted.has(id)){
    group.traverse(m=>{if(m.isInstancedMesh)m.dispose();if(m.material?.map?.userData.owned)m.material.map.dispose();m.geometry?.dispose();m.material?.dispose();});scene.remove(group);loaded.delete(id);
   }
  }
  if(queue.length){const {id}=queue.pop(),group=new T.Group();city(group,blocks.get(id),texture);group.visible=visible;loaded.set(id,group);scene.add(group);}
 };
}
const racing=document.documentElement.classList.contains('racing');
let vehiclePoint=()=>null
const finishRoad=palette(racing?'base':siaURL.searchParams.get('paving'))
const markingStyle=racing?'off':mode(siaURL.searchParams.get('marking'))
if(!racing&&document.getElementById('marking-info')){
 const panel=document.createElement('dialog')
 panel.id='marking-panel'
 panel.style.cssText='background:#0b2029;border:1px solid #487483;padding:0;border-radius:16px;color:white;width:min(960px,96vw);max-height:90dvh;overflow:auto;overscroll-behavior:contain'
 panel.innerHTML='<button type="button" style="position:sticky;top:0;display:block;margin-left:auto;z-index:4;padding:10px 18px;border:0;background:#a7f0cd;color:#102822;border-radius:0 0 0 12px;font-weight:bold">닫기 ×</button><div></div>'
 const root=panel.lastElementChild.attachShadow({mode:'open'})
 const tag=document.createElement('button')
 tag.id='marking-tag';tag.type='button';tag.textContent='교통 행정 ⓘ'
 tag.setAttribute('aria-label','교육용 차선과 주정차 행정 안내')
 tag.style.cssText='position:fixed;top:calc(var(--top,8px) + 55px);right:var(--edge,10px);z-index:5;font:700 12px system-ui;color:#ffe098;background:#102a3be8;border:1px solid #ffffff38;border-radius:12px;padding:9px 10px'
 const style=document.createElement('style')
 style.textContent='body:is(.toolsOn,.mapOn,.skyLook,.kakao-drive) #marking-tag,body:has(#coastNav) #marking-tag{display:none}#marking-panel::backdrop{background:#041720aa}'
 document.head.append(style)
 document.body.append(panel)
 if(markingStyle!=='off')document.body.append(tag)
 panel.firstElementChild.onclick=()=>panel.close()
 panel.onkeydown=e=>e.stopPropagation()
 tag.onclick=document.getElementById('marking-info').onclick=async()=>{
  panel.dataset.point=JSON.stringify(vehiclePoint())
  if(!root.childElementCount){
   const {mount}=await import('./lane-guide.js?v=road2')
   mount(document,location.href,markingStyle,true,root)
  }
  panel.showModal()
 }
}

const byeongjeom=new URLSearchParams(location.search).get('district')==='byeongjeom';
// Midpoints on the connected road graph, facing down the departure street.
const workHour=Number(siaURL.searchParams.get('hour')??Math.floor(Date.now()/3600000+9)%24)
const atlasStart=!racing&&!byeongjeom&&outingStops.find(s=>s.id===siaURL.searchParams.get('explore'))
const outingStop=!racing&&!byeongjeom&&outingStops.find(s=>s.id===siaURL.searchParams.get('outing'))
const chosenBus=!racing&&!byeongjeom?await selectedRun(siaURL.searchParams).catch(e=>{console.warn(e);return null}):null
const residence=startingSite(siaURL.searchParams.get('home71'))
import {courses as scenic98,itinerary,tourRoads} from './coast97.js'
import {approach as reach97} from './field-route94.js'
import {roadside as gallery97} from './mini97.js'
const trip97=racing?scenic98[Number(siaURL.searchParams.get('race'))-40]:!byeongjeom&&siaURL.searchParams.get('drive')==='1'&&itinerary(siaURL.searchParams)
const first97=trip97?.stops?.[0]
const startStop=first97?{name:first97.label,point:first97.coords}:outingStop||atlasStart
const arrival=startStop?.id==='yeoul'?geo([-786,-7]):startStop?.point
const westStart=residence|| (chosenBus?chosenBus.entry:startStop?[startStop.name,...arrival,0]:!byeongjeom&&new Map([
 ...lines.filter(r=>r.out===(workHour>=15)).map(r=>[r.id,workOrigin(r)]),
 ['jebu',['제부항',126.62701129,37.17549350,0.27830]],
 ['beach',['제부도 해안',126.61774492,37.16479158,-0.12435]],
 ['cable',['제부도 바닷길',126.63672912,37.17636584,-2.14751]],
 ['bridge',['수영교',126.95114221,37.24063132,-0.09990]],
 ['tunnel',['구봉터널',126.70359142,37.19029633,1.95223]],
 ['flyover',['병점육교',127.03240632,37.20991951,-2.00304]],
 ['port',['전곡항',126.65318510,37.18720266,-2.49284]],
 ['mud',['전곡항 갯벌',126.6527,37.1872,-2.49]],
 ['works',['산업시설 탐방',126.9737004,37.1325466,-.357]],
 ['ai-center',['AI혁신센터',126.8299881,37.200207,.84]],
 ['cityhall',['화성시청',126.8298665,37.2005537,.84]],
 ['manse',['만세구청',126.9246158,37.135046,1.60]],
 ['hyohaeng',['효행구청',126.9588832,37.2089634,2.21]]
]).get(new URLSearchParams(location.search).get('office')));
const regionName=westStart?westStart[0]:byeongjeom?'병점구':'동탄';

function recovery(message,openMap){
 document.body.classList.add('drive-error')
 const box=$('msg')
 box.hidden=false
 box.classList.add('drive-recovery')
 box.textContent=message
 const controls=document.createElement('div')
 const add=(name,action)=>{
  const b=document.createElement('button')
  b.type='button';b.textContent=name;b.onclick=action
  controls.append(b)
 }
 if(openMap)add('화성시 지도 열기',()=>openMap())
 add('다시 시도',()=>location.reload())
 add('출발지 선택',()=>location.assign('./index.html'))
 box.append(controls)
}
async function start(){
 const loadExtra=path=>fetch('./data/'+path+'.json?v='+(path==='tour-area'?'walk54':'road3')).then(r=>r.ok?r.json():{}).catch(()=>({}))
 const landscape=Promise.all(['sia-relief','sia-places','sia-rivers'].map(loadExtra))
 const places=loadExtra('roadside'),limits=loadExtra('tour-area')
 if(westStart){
  if(!racing)document.title='단무지 MCP · '+regionName;
  $('reset').textContent=regionName;
  $('road-name').textContent=regionName;
  $('msg').textContent=regionName+' 인근 3D 도로를 준비하고 있어요…';
 }

 if(byeongjeom){
  if(!racing)document.title='단무지 MCP · 병점구';
  $('road-name').textContent='병점구';$('msg').textContent='병점구 도로와 건물을 준비하고 있어요…';
  $('district-link').href='./dongtan.html?travel=1';$('district-link').textContent='동탄으로';
  for(const el of document.querySelectorAll('button'))el.textContent=el.textContent.replace(/동탄역|동탄구청/,'병점역');
 }
 if(byeongjeom)startWarmup()
 const region=byeongjeom?await (await mapFile('./data/byeongjeom-map.json')).json():null;
 let renderer;
 try{renderer=new T.WebGLRenderer({canvas:$('world'),antialias:true,powerPreference:'high-performance'})}
 catch(error){

  stopWarmup()
  const boundary=await fetch('./data/hwaseong-boundary.geojson').then(r=>r.json()).catch(()=>null);
  const open=cityAtlas($('world'),boundary?.geometry?.coordinates?.[0],local,()=>[NaN,NaN],()=>loadRegion(local),()=>{},()=>{},()=>false);
  recovery('3D 그래픽(WebGL)을 시작할 수 없어요. 다른 3D 탭을 닫고 다시 시도하거나 2D 지도로 둘러보세요.',open);
  if(siaURL.searchParams.has('view'))await open(siaURL.searchParams.get('view'));return;
 }
 const phone=matchMedia('(max-width:900px)').matches;const sampleQuality=quality(renderer,Math.min(devicePixelRatio,phone?(racing?1.2:1.5):2));renderer.outputColorSpace=T.SRGBColorSpace;
 startWarmup()
 const registry=loadRegister()
 const district=byeongjeom?'byeongjeom':'dongtan';
 const signsReady=extraSigns()
 const surveyReady=loadSurvey(district)
 const namesReady=readMappedNames(district)
 surveyReady.catch(()=>{})
 namesReady.catch(()=>{})
 // Regional roads do not depend on the city meshes. Keep early errors handled
 // until the normal recovery path consumes them.
 const regionalReady=westStart||racing ? loadRegion(local) : null
 regionalReady?.catch(()=>{})

 const [texture,imagery]=await Promise.all([photoMaterials(renderer),loadImagery(renderer,region).catch(()=>null)]);
 texture.imagery=imagery;texture.roofSheet=makeRoofSheet(T);texture.home=homeSheet(T);
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.27;
 const scene=new T.Scene();scene.background=texture.sky;scene.environment=texture.sky;scene.fog=new T.FogExp2('#c2cfda',imagery ? .00049 : .00083);
 const skyLight=new T.HemisphereLight(0xe2f0ff,0xe4d1b9,1.22);scene.add(skyLight);
 const sun=new T.DirectionalLight(0xffeccf,2.42);sun.castShadow=true;sun.shadow.mapSize.setScalar(phone?(racing?768:1024):2048);
 Object.assign(sun.shadow.camera,{left:-72,right:72,top:72,bottom:-72,near:1,far:480});sun.shadow.camera.updateProjectionMatrix();
 sun.shadow.bias=-.00025;sun.shadow.normalBias=.045;scene.add(sun,sun.target);
 const ground=new T.Mesh(new T.PlaneGeometry(25000,25000),new T.MeshLambertMaterial({color:0x9eaf8d}));ground.rotation.x=-Math.PI/2;ground.position.y=imagery?-450:0;ground.renderOrder=-10;ground.material.depthWrite=false;ground.receiveShadow=true;scene.add(ground);

 buildingStage(regionName+' · 도로와 건물을 배치하고 있어요…')
 const response=await mapFile(byeongjeom?'./data/byeongjeom-city.gz':'./data/dongtan-game.gz');if(!response.ok)throw Error('지도 데이터');
 const data=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
 if(byeongjeom)repair(data);
 let navigation,records;
 if(byeongjeom){
  const {loadDistrictBuildings}=await import('./byeongjeom-buildings.js?v=signs');
  await loadDistrictBuildings(data.buildings);
  data.destinations.push(['미라클프라자 · 빽다방 병점역점',[127.0342861,37.207012]],['화남아파트 101동',[127.0367348,37.2131391]]);
  navigation={names:data.names};records={signals:data.signals,lamps:data.lamps};
  data.crossings=new Set(data.crossings.map(p=>p.join(',')));
 }else{
 const navResponse=await mapFile('./data/dongtan-nav.json');
 if(!navResponse.ok)throw Error('도로명 데이터');
 navigation=await navResponse.json();
 const responseDetails=await mapFile('./data/dongtan-buildings.json');
 if(responseDetails.ok){
  const details=await responseDetails.json();
  for(const [index,info] of Object.entries(details))data.buildings[index][3]=info;
 }
 const aptResponse=await mapFile('./data/dongtan-apartment-names.json');
 if(aptResponse.ok){
  for(const [estate,members] of await aptResponse.json())for(const [id,unit,x,z] of members){
   const building=data.buildings[id];
   if(building?.[3]?.[0]==='apartments'&&building[0][0][0]===x&&building[0][0][1]===z)building.apartmentSign=[estate,unit];
  }
 }
 const frontages=await mapFile('./data/dongtan-frontages.json');
 if(frontages.ok){
  for(const [index,face,style] of await frontages.json())data.buildings[index][4]=[face,style];
 }
 for(const dataset of ['dongtan-district-design','dongtan-new-streets']){
  const districtResponse=await mapFile('./data/'+dataset+'.json.gz');
  if(districtResponse.ok){
   const district=await new Response(districtResponse.body.pipeThrough(new DecompressionStream('gzip'))).json();
   for(const [i,style] of district.building)data.buildings[i][5]=style;
   for(const [i,segment,style,lanes] of district.road){
    const r=data.roads[i];
    (r[5]??=new Map()).set(segment,{style,lanes,newStreet:dataset==='dongtan-new-streets'});
   }
  }
 }
 const pathResponse=await mapFile('./data/dongtan-active-paths.json.gz');
 data.paths=pathResponse.ok?await new Response(pathResponse.body.pipeThrough(new DecompressionStream('gzip'))).json():[];
 const finishResponse=await mapFile('./data/dongtan-street-finishes.json.gz');
 if(finishResponse.ok){
  const layout=await new Response(finishResponse.body.pipeThrough(new DecompressionStream('gzip'))).json();
  for(const [i,cols,rows] of layout.paths)if(data.paths[i])data.paths[i][5]=[cols,rows];
  for(const [i,j,cols,rows] of layout.faces)(data.buildings[i][6]??=new Map()).set(j,[cols,rows]);
 }
 const greenResponse=await mapFile('./data/dongtan-green.json.gz');
 if(!greenResponse.ok)throw Error('동탄 녹지 자료');
 data.green=await new Response(greenResponse.body.pipeThrough(new DecompressionStream('gzip'))).json();
 const stopResponse=await mapFile('./data/dongtan-boarding.json');
 data.boarding=stopResponse.ok?await stopResponse.json():[];
 data.crossings=new Set(navigation.crossings.map(p=>p.join(',')));
 data.roads.forEach((r,i)=>{r.lakeRoad=navigation.names[i]==='동탄대로'||navigation.names[i]==='산척교'})
 const {lanes:laneTotals,busways}=await (await mapFile('./data/station-lanes.json')).json();
 for(const [i,lanes] of Object.entries(laneTotals)){
  data.roads[i][4]=lanes;
  data.roads[i][2]=Math.max(3.5,lanes*3.25);
 }

 const [bridgeResponse,streamResponse]=await Promise.all([mapFile('./data/dongtan-bridges.json'),mapFile('./data/dongtan-streams.json')]);
 data.streams=streamResponse.ok?await streamResponse.json():[];
 data.bridges=bridgeResponse.ok?attachBridges(data,await bridgeResponse.json()):[];
 // Visible paired lane dividers on the photographed northbound school crossing approach.
 const schoolApproach=data.roads[3165];
 if(schoolApproach&&data.points[schoolApproach[1].at(-1)].join(',')==='-2568,179'){
  const layout=schoolApproach[5]??=new Map();
  for(let j=schoolApproach[1].length-4;j<schoolApproach[1].length-1;j++)layout.set(j,{...layout.get(j),lanes:3});
 }

 for(const ring of busways){
  const ids=ring.map(point=>data.points.push(point)-1);
  const busLane=[1,ids,3.5,0,1];busLane.stationBus=true;data.roads.push(busLane);
  navigation.names.push('동탄역로 버스전용');
 }


 records=await (await mapFile('./data/station-traffic.json')).json();
 }
 const catalogLink=$('store-index');
 catalogLink.href='./docs/retail.html?region='+district;
 const shopResponse=await mapFile('./data/retail/frontages.json');
 if(shopResponse.ok){
  const shops=await shopResponse.json();
  data.streetShops=shops.filter(s=>s.region===district);
  for(const shop of data.streetShops){
   if(shop.status)continue;
   const building=data.buildings[shop.building],p=building?.[0]?.[0];
   if(p&&p[0]===shop.anchor[0]&&p[1]===shop.anchor[1]){
    (building.streetShops??=[]).push(shop);
   }
  }
 }
 if(!byeongjeom){
  bansongStreet(scene,data.boarding);
  // The supplied northbound street image shows a signal above this approach.
  records.approaches=[{point:[-2568,179],from:[-2552,200]}];
 }
 await applyDistrictSurvey(data,district,surveyReady);
 await registry;data.buildings.forEach(applyRegister)
 const storeRows=await applyMappedNames(data.buildings,district,namesReady);
 const recordsForWalk=assignShops(data.buildings,district,storeRows);
 const extra=await signsReady;
 data.buildings.forEach((row,i)=>attachSign(row,i,extra[district]));
 data.lamps=records.lamps;
 const glowCanvas=document.createElement('canvas');glowCanvas.width=glowCanvas.height=64;
 const gc=glowCanvas.getContext('2d'),gradient=gc.createRadialGradient(32,32,0,32,32,32);
 gradient.addColorStop(0,'#fff');gradient.addColorStop(.14,'rgba(255,255,255,.64)');gradient.addColorStop(.53,'rgba(255,255,255,.21)');gradient.addColorStop(1,'rgba(255,255,255,0)');gc.fillStyle=gradient;gc.fillRect(0,0,64,64);
 texture.lampGlow=new T.CanvasTexture(glowCanvas);
 if(!byeongjeom){stationFrontage(scene,NIGHT);sibeomJunction(scene);}
 if(!byeongjeom){
  lakeFrontage(data.buildings);
  const office=data.buildings[8287];
  if(office&&civicBuilding(office[0])?.id==='dongtan-office'){
   office[1]=21;office[3]=['public','동탄구청 · 그린파킹파크'];
  }
 }
 const officeMeshes=new Map();
 function drawHalls(parent,x,z){
  for(const [id,[east,south,yaw]] of halls){
   let mesh=officeMeshes.get(id);
   if(Math.hypot(east-x,south-z)>970){if(mesh?.parent)mesh.removeFromParent();continue;}
   if(!mesh){
    mesh=detailedHall(id,true);mesh.position.set(east,.17,south);mesh.rotation.y=yaw;
    officeMeshes.set(id,mesh);
   }
   if(mesh.parent!==parent)parent.add(mesh);
  }
 }
 try{
  const r=await mapFile('./data/sia-detail.json?v=audit287')
  if(r.ok)detail=await r.json()
 }catch(e){console.warn('도로 점검 자료',e)}
 siteData=await places
 install(await landscape)
 const sampleSteps=stairSampler(data.paths)
 const drawRivers=waterways()
 const localRidges=ridges(scene)
 texture.ridges=ridges
 const stops=data.boarding.slice()
 const drawSurvey=siaEnabled?surveyLayer(detail.lots,stops):null;
 const drawLake=lakePark();
 const levels=levelIndex(await (await mapFile('./data/road-levels.json')).json());
 texture.levels=levels;
 const drawGrades=gradeScene(local,levels);
 texture.gradePatch=drawGrades.patch;
 data.water.push(shore);
 texture.groundHeight=imagery?terrain(scene,imagery,data):()=>0;
 const showYeoul=siaEnabled&&!byeongjeom?parkView(scene,texture.groundHeight):null;
 const stream=streamCity(scene,data,texture,district);
 // The two district exports share the same metre coordinates. Only render
 // the western part of Byeongjeom to avoid duplicate streets in the overlap.
 const detailedCoverage=coverage(data)
 let westCoverage,westStream,westLoading=false,previousDistrict='';
 async function loadWest(){
  westLoading=true;
  try{
   const res=await fetch('./data/byeongjeom-city.gz');
   if(!res.ok)throw Error('병점구 지도');
   const west=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).json();
   const {loadDistrictBuildings}=await import('./byeongjeom-buildings.js?v=signs');
   repair(west);await loadDistrictBuildings(west.buildings);
   await applyDistrictSurvey(west,'byeongjeom').then(()=>applyMappedNames(west.buildings,'byeongjeom')).then(rows=>recordsForWalk.push(...assignShops(west.buildings,'byeongjeom',rows))).catch(e=>console.warn('병점 상가',e));
   west.buildings.forEach(applyRegister)
   west.buildings.forEach((row,i)=>attachSign(row,i,extra.byeongjeom));
   west.crossings=new Set(west.crossings.map(p=>p.join(',')));
   const group=new T.Group();
   const westernGround=new T.Mesh(new T.PlaneGeometry(7400,7200,32,32),new T.MeshLambertMaterial({color:0x9eaf8d,depthWrite:false}));
   westernGround.rotation.x=-Math.PI/2;
   westernGround.position.set(-8200,-.04,-1100);westernGround.renderOrder=-11;
   group.add(westernGround);
   westCoverage=coverage(west)
   const draw=streamCity(group,west,texture,'byeongjeom');
   scene.add(group);
   westStream=(x,z,visible)=>{group.visible=visible;draw(x,z);};
  }catch(e){console.warn('병점 상세 지도 대신 광역 도로를 사용합니다.',e);}
 }
 const network=makeDriveNetwork(data,navigation.names,geo);
 setDriveLines(data,network);
 network.tourArea=new Uint8Array(network.points.length);
 for(const [first,n] of data.green.nodes)network.tourArea.fill(1,first,first+n);
 // Auto tour stays on Hwaseong roads only; neighbouring Osan/Suwon/Yongin roads remain for manual driving.
 let hwaseongRing=null;
 try{const boundary=await (await mapFile('./data/hwaseong-boundary.geojson')).json();hwaseongRing=boundary.geometry.coordinates[0];network.tourArea=hwaseongTourArea(network.points,network.edges,hwaseongRing);}catch(e){console.warn('화성시 경계를 불러오지 못해 기존 탐방 구역을 사용합니다.',e);}
 const compareJunction=!byeongjeom&&new URLSearchParams(location.search).get('view')==='junction';
 const approach=new URLSearchParams(location.search).get('approach');
 const approaches=byeongjeom?{shops:[-5595,-785,-.45]}:{industry:[-2141,-2398,-.416],homes:[-2360,1440,-.949],bansong:[-2543,231,-.35],left:[-42,-167,-Math.PI/2],right:[-87,-152,Math.PI/2]};
 const sourceBridge=data.bridges?.find(b=>String(b.osm)===new URLSearchParams(location.search).get('bridge'));
 const line=sourceBridge?.lines[0];
 // ?at=x,z,heading opens the drive at a local map point (shareable spots, screenshots).
 const at=(new URLSearchParams(location.search).get('at')||'').split(',').map(Number),atStart=at.length>=2&&at.every(Number.isFinite)&&network.nearest(geo([at[0],at[1]]),400)?[at[0],at[1],at[2]||0]:null;
 const stationStart=!byeongjeom&&siaURL.searchParams.get('station')==='1'
 // The foot route starts farther south, clear of the crossing and its waiting pedestrians.
 const stationWalk=stationStart&&siaURL.searchParams.get('drive')!=='1'
 const lakeCourse=stationStart&&!stationWalk&&siaURL.searchParams.get('go')==='lake'
 const start=lakeCourse?[-73,-60,Math.PI]:stationStart?[-63,stationWalk?100:83,0]:line?[(line[0][0]+line[1][0])/2,(line[0][1]+line[1][1])/2,Math.atan2(line[1][0]-line[0][0],line[0][1]-line[1][1])]:Object.hasOwn(approaches,approach)?approaches[approach]:atStart;
 const requestedEstate=new URLSearchParams(location.search).get('estate');
 const estate=requestedEstate&&data.buildings.find(b=>b.apartmentSign?.[0]===requestedEstate);
 const businessId=new URLSearchParams(location.search).get('businessBuilding');
 const business=businessId!==null&&/^\d+$/.test(businessId)&&data.buildings[Number(businessId)];
 const target=business&&(business.businessNames?.size||business.streetShops?.length)?business:estate;
 const nearbyRoad=target&&network.nearest(geo(target[0][0]),500);
 const fromOffice=byeongjeom&&new URLSearchParams(location.search).get('office')==='1';
 if(fromOffice){
  const road=network.nearest([127.0355167,37.2087928],150);
  if(road){
   data.spawn=network.point(road.edge,Math.min(.9,Math.max(.1,road.t)));
   $('reset').textContent='병점구청';
  }
 }
 stage(regionName+' · 이동 경로를 연결하고 있어요…')
 const roads=regionalReady?await regionalReady:network;
 if(roads.regional&&!tourBounds(roads,await limits)&&hwaseongRing)roads.tourArea=hwaseongTourArea(roads.points,roads.edges,hwaseongRing)
 if(roads.regional)guardTour(roads)
 const show97=trip97&&gallery97(roads,local,trip97.stops)
 const safe97=trip97&&tourRoads(roads)
 const westRoad=trip97?reach97(safe97,safe97.nearest([127.097,37.2],100),arrival,500):startStop?outingOrigin(roads,arrival):westStart&&roads.nearest(westStart.slice(1,3),residence?1200:120);
 if(westStart&&!westRoad)throw Error('청사 인근 차도를 찾을 수 없습니다.');
 const spawn=westRoad?roads.point(westRoad.edge,startStop&&!trip97?Math.max(.1,Math.min(.9,westRoad.t)):westRoad.t):nearbyRoad?network.point(nearbyRoad.edge,nearbyRoad.t):start?geo(start):byeongjeom?data.spawn:compareJunction?geo([172,345]):officeStart;
 let driver=new DongtanCar(spawn,null,roads,westStart?.[3]??start?.[2]??0);
 // A shared ?at= link may point off the drivable network: start at the station instead of failing.
 if(!driver.position&&atStart)driver=new DongtanCar(officeStart,null,network,0);
 if(!driver.position)throw Error('출발 차도');
 const scan=siaEnabled&&!racing?roadTour(siteData,driver):null
 const day=dayClock(),workers=racing?null:commuters(scene,data,day)
 vehiclePoint=()=>driver.point
 const visitShop=racing?null:shopPicker(recordsForWalk,()=>local(driver.point),day,workers);
 const startNode=driver.sign>0?driver.position.edge.b:driver.position.edge.a;
 const moveTraffic=cityTraffic(local,stops,chosenBus);
 const hourPicker=$('traffic-hour'),report=$('mobility')
 const showCycle=lifePanel($('life-panel'),h=>{
  hourPicker.value=String(h)
  hourPicker.dispatchEvent(new Event('change'))
 })
 let mobility,zone,panelId
 function updateMobility(x,z){
  const hour=hourPicker.value==='auto'?Math.floor(Date.now()/3600000+9)%24:+hourPicker.value
  const id=[Math.floor(x/25),Math.floor(z/25),hour,stops.length].join('/')
  if(id===zone)return
  zone=id
  mobility=living(demand(x,z,hour,stops))
  driver.mobility=mobility
  const {town,pop,dir,station,bus,car}=mobility
  if(panelId!==town+hour){
   panelId=town+hour
   showCycle(town,hour,pop)
   $('life-more').href='./life.html?town='+encodeURIComponent(town)+'&hour='+hour
  }
  report.hidden=false
  report.textContent=[chosenBus?.entry[0],mobility.site?.route.name,mobility.site?.route.line&&mobility.site.route.line+'번',town+' 인근 · '+pop.toLocaleString('ko-KR')+'명',dir>0?'출근':dir<0?'퇴근':hour>=22||hour<6?'심야':'일상',station,mobility.express?'광역버스 생활권':bus?'버스 정류장':'',car?'공영주차장':'',mobility.parking!=null?'모의 주차 수요 '+mobility.parking+'% · 30분 소비 '+Math.round(mobility.retail/10000).toLocaleString()+'만원':''].filter(Boolean).join(' · ')
 }
 hourPicker.addEventListener('change',()=>{
  const h=+hourPicker.value
  if(!racing)day.set(hourPicker.value==='auto'?'auto':h<6||h>=22?'3':h<10?'0':h<17?'1':'2')
  const foot=walking?.state
  if(!racing)updateMobility(...(foot?[foot.x,foot.z]:local(driver.point)))
 })
 const eastTraffic=stationTraffic(scene,network,data.points,records,racing||westStart||approach==='bansong'?null:startNode,byeongjeom||approach==='bansong'?local(spawn):[0,0]);
 const lightGroup=new T.Group();
 // A local overhead location board uses the road tangent and clears both lanes.
 function placeBoard([x,z],heading,width){
  const group=new T.Group(),d=25;
  group.position.set(x+d*Math.sin(heading),0,z-d*Math.cos(heading));
  group.rotation.y=-heading;
  const pole=width*.5+.64,steel=new T.MeshStandardMaterial({color:0x64787e});
  function part(geometry,material,x,y,z){
   const obj=new T.Mesh(geometry,material);
   obj.position.set(x,y,z);group.add(obj);
  }
  part(new T.CylinderGeometry(.09,.15,7,10),steel,pole,3.5,0);
  part(new T.BoxGeometry(pole+1.8,.14,.16),steel,(pole-1.8)/2,6.82,0);
  part(new T.BoxGeometry(pole+1.8,.09,.12),steel,(pole-1.8)/2,5.61,0);
  const c=document.createElement('canvas');c.width=960;c.height=416;
  const ctx=c.getContext('2d');
  ctx.fillStyle='#04604e';ctx.fillRect(0,0,960,416);
  ctx.strokeStyle='#e7fff6';ctx.lineWidth=10;ctx.strokeRect(10,10,940,396);
  ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font='bold 166px system-ui';ctx.fillText(regionName,480,147,870);
  ctx.font='bold 76px system-ui';ctx.fillText(['화성시청','AI혁신센터'].includes(westStart[0])?'남양읍':westStart[0]==='만세구청'?'향남읍':'봉담읍',480,319);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  part(new T.BoxGeometry(4.2,1.82,.12),steel,0,6.14,.15);
  part(new T.PlaneGeometry(4.2,1.82),new T.MeshBasicMaterial({map,toneMapped:false}),0,6.14,.22);
  lightGroup.add(group);
 }
 const followLights=followingLights()
 let baseTraffic=eastTraffic;
 const updateTraffic=(t,c,render)=>followLights.active?followLights.read(t,c,render):baseTraffic(t,c,render);
 if(westRoad){
  const origin=local(spawn),points=roads.streetIndex.points,signals=[];
  if(['화성시청','AI혁신센터','효행구청','만세구청'].includes(regionName))placeBoard(origin,driver.heading,westRoad.edge.width);
  // Game signals at nearby multi-way junctions. Keep adjacent split nodes together.
  for(let i=0;i<roads.outgoing.length;i++){
   const exits=roads.outgoing[i],p=points[i];
   if(exits.length<3||Math.hypot(p[0]-origin[0],p[1]-origin[1])>520)continue;
   if(!exits.some(v=>v.edge.width>=7)||signals.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<32))continue;
   signals.push(p);
  }
  const westTraffic=stationTraffic(lightGroup,roads,points,{signals},null,origin);
  baseTraffic=(time,car,render)=>Math.abs(car.point[0]-spawn[0])<.012&&Math.abs(car.point[1]-spawn[1])<.01?westTraffic(time,car,render):eastTraffic(time,car,render);
  $('tour').disabled=false;
  $('next-block').disabled=true;
 }
 let clock=0;
 const custom=siaEnabled&&!racing
 const original98=custom?driveModel(20,{n:1,color:'빨강'}):(await new GLTFLoader().loadAsync('./assets/sportscar/sportscar.glb')).scene;
 const selected98=racing?(await import('./race-career.js?v=race98')).read().car:0
 const car=selected98>=4?(await import('./race-model98.js')).build(selected98):original98
 car.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});scene.add(car);
 if(custom){car.userData.studioKind=20;car.name='SIA HD 20'}
 if(!byeongjeom||racing)startDetail(T,scene,car,byeongjeom?[]:data.buildings);
 const raceModel=racing?original98.clone(true):null;
 const animateCar=animateSportsCar(car),fleet=racing?null:garage(car,animateSportsCar),lightCar=carLight(car),beam=lowBeam(car,$('auto-beam'));
 const cityLife=siaEnabled?streetLife():null
 let studioFrame
 if(!racing&&siaURL.searchParams.has('studio')){
  import('./studio-drive.js?v=library36').then(m=>m.useStudio(car,siaURL.searchParams)).then(fn=>{studioFrame=fn}).catch(console.warn)
 }
 const camera=new T.PerspectiveCamera(57,1,.15,5500);
 let night=false;
 let lastPhase=-1
 $('night').onclick=()=>day.set(night?'1':'3')
 function lighting(){
  const phase=day.phase()
  const hour=hourPicker.value==='auto'?Math.floor(Date.now()/3600000+9)%24:+hourPicker.value
  const simulated=hour>=17||hour<7?hour:21
  shopLevel.value=shopBrightness(simulated)
  HOME_LIGHTS.value=homeGlow(simulated*2,mobility?.away??0,1)
  if(phase===lastPhase)return
  lastPhase=phase
  night=phase===3;document.body.classList.toggle("night-mode",night);skyLight.intensity=night?.46:1.22;renderer.toneMappingExposure=night?1.08:1.27;
  if(night)camera.layers.enable(1);else camera.layers.disable(1);
  scene.backgroundIntensity=night?.047:1;
  scene.environmentIntensity=night?.25:1;
  NIGHT.value=night?1:0;scene.fog.density=night?.00078:(imagery?.00049:.00083);
  scene.fog.color.set(night?'#253448':'#c2cfda');sun.color.set(night?0xa6caff:0xffeccf);sun.intensity=night?.29:2.42;
  if(phase===0||phase===2){
   sun.color.set(phase===0?0xffe3b6:0xffad72)
   scene.fog.color.set(phase===0?'#e3dace':'#d99e8e')
   scene.backgroundIntensity=phase===0?.92:.54
   skyLight.intensity=phase===0?1.13:.87
  }
  $('night').setAttribute('aria-pressed',String(night));$('night').textContent=night?'낮 보기':'야간 보기';
 };
 function resize(){const {clientWidth:w,clientHeight:h}=$('world');renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}resize();new ResizeObserver(resize).observe($('world'));
 let hintUntil=0;
 const windshield=$('world');
 const cityBounds={west:-53000,north:-13000,width:59500,depth:35500};
 const panBounds=westStart?{west:-54000,north:-14200,width:62000,depth:38000}:imagery?.bounds||region||imageryBounds;
 let mapCenter=null;
 const centerButton=$('map-recenter');
 function recenter(){aerial.reset();mapCenter=null;drag=null;snapCamera=true;}
 centerButton.onclick=recenter;
 let gazeYaw=0,gazePitch=0,drag=null;
 const views=document.createElement('div')
 views.id='sideViews'
 views.setAttribute('role','group')
 views.setAttribute('aria-label','현재 위치에서 건물 둘러보기')
 if(!racing)document.body.append(views)
 function markView(){
  for(const b of views.children)b.setAttribute('aria-pressed',String(Math.abs(gazeYaw-Number(b.value))<.04))
 }
 function faceForward(){mapCenter=null;gazeYaw=0;gazePitch=0;drag=null;snapCamera=true;markView()}
 for(const [side,label] of [[-1,'왼쪽'],[0,'정면'],[1,'오른쪽']]){
  const b=document.createElement('button')
  b.textContent=label;b.value=side*Math.PI/2
  b.setAttribute('aria-label',side?label+' 건물 보기':'정면으로 돌아가기')
  b.onclick=()=>{
   driver.lakeLook=driver.beachLook=false
   faceForward()
   gazeYaw=Number(b.value);gazePitch=side?.15:0
   markView()
  }
  views.append(b)
 }
 markView()
 windshield.addEventListener('pointerdown',e=>{
  if((racing&&!cockpit&&!overview)||!e.isPrimary||e.button!==0)return;
  if(overview){
   mapCenter??=local(driver.point);
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,center:[...mapCenter]};
   windshield.setPointerCapture(e.pointerId);return;
  }
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:gazeYaw,pitch:gazePitch};
  windshield.setPointerCapture(e.pointerId);
 });
 windshield.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  if(overview&&drag.center){
   const metres=2*Math.hypot(aerial.offset,aerial.height)*Math.tan(camera.fov*Math.PI/360)/windshield.clientHeight;
   const right=(drag.x-e.clientX)*metres;
   const down=(drag.y-e.clientY)*metres*Math.hypot(aerial.offset,aerial.height)/aerial.height;
   mapCenter=[T.MathUtils.clamp(drag.center[0]+right*.8-down*.6,cityBounds.west,cityBounds.west+cityBounds.width),
    T.MathUtils.clamp(drag.center[1]+right*.6+down*.8,cityBounds.north,cityBounds.north+cityBounds.depth)];
   snapCamera=true;return;
  }
  if(Math.hypot(drag.x-e.clientX,drag.y-e.clientY)<5&&!drag.moved)return
  drag.moved=true
  driver.lakeLook=driver.beachLook=false
  const sensitivity=Math.PI/Math.max(320,windshield.clientWidth);
  gazeYaw=T.MathUtils.clamp(drag.yaw+(drag.x-e.clientX)*sensitivity,-Math.PI,Math.PI);
  gazePitch=T.MathUtils.clamp(drag.pitch+(e.clientY-drag.y)*sensitivity,-.62,1.23);
  markView()
 });
 windshield.addEventListener('lostpointercapture',()=>{drag=null;});
 windshield.addEventListener('dblclick',()=>overview?recenter():faceForward());
 function signal(key){
  if(key==='brake'&&cruise)brakeToStop=true;
  if(key==='w'||key==='s')brakeToStop=false;
  if(key==='brake'||key==='s'){setCruise(false);driver.requestTurn(0);}
  if((driver.loadingTrip||driver.destinationDrive)&&key!=='shift')$('trip-stop').click();
  if(blockTrip&&key!=='shift')stopBlock();
  if(driver.touring && key!=='shift')setTour(false);
  if(key==='a'||key==='d'){
   driver.requestTurn(key==='a'?-1:1);
   hintUntil=performance.now()+3500;
  }
 }
 const moves={w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};
 function panStep(key){
  const [right,down]=moves[key], [x,z]=mapCenter||local(driver.point);
  mapCenter=[T.MathUtils.clamp(x+72*aerial.scale*(right*.8-down*.6),cityBounds.west,cityBounds.west+cityBounds.width),
   T.MathUtils.clamp(z+72*aerial.scale*(right*.6+down*.8),cityBounds.north,cityBounds.north+cityBounds.depth)];
  snapCamera=true;
 }
 for(const button of document.querySelectorAll('[data-key]')){
  button.onpointerdown=e=>{if(overview&&moves[button.dataset.key]){panStep(button.dataset.key);return;}signal(button.dataset.key);button.setPointerCapture(e.pointerId);touches.set(e.pointerId,button.dataset.key);};
  button.onlostpointercapture=button.onpointercancel=button.onpointerup=e=>touches.delete(e.pointerId);
 }
 let snapCamera=true,regionView,visualHeading;
 const cameraGoal=new T.Vector3(),lookGoal=new T.Vector3(),lookPoint=new T.Vector3();
 const alias={ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d',' ':'brake'};
 let walking=null
 onkeydown=e=>{if(walking?.state||document.querySelector('#city-atlas[open]'))return;if(e.target.closest?.("#siteReview"))return;if(document.querySelector("#market[open]"))return;if(e.target.closest?.('select,input,textarea')||(e.key===' '&&driver.speed<.1&&!driver.pendingTurn&&e.target.closest?.('button,a')))return;const k=alias[e.key]||e.key.toLowerCase();if(overview&&e.key.startsWith("Arrow")&&moves[k]){e.preventDefault();panStep(k);return;}if(['w','a','s','d','shift','brake'].includes(k)){e.preventDefault();if(!e.repeat)signal(k);keys.add(k);}else if(!e.repeat&&k==='n')$('night').click();else if(!e.repeat&&k==='v')$('view').click();};
 onkeyup=e=>keys.delete(alias[e.key]||e.key.toLowerCase());onblur=()=>{keys.clear();touches.clear();if(document.querySelector('#sight-view[open]'))return;driver.requestTurn(0);driver.halt();};
 let notice=0,areaCheckAt=0;
 $('reset').onclick=()=>{if(driver.roads.regional){const u=new URL(location.href);u.searchParams.delete('go');u.searchParams.delete('travel');location.assign(u);return;}faceForward();driver.heading=start?.[2]??0;driver.place(spawn);snapCamera=true;};
 $('turn').onclick=()=>{if(!driver.turnAround()){notice=performance.now()+2000;$('msg').hidden=false;$('msg').textContent='양방향 도로에서 정차 후 유턴하세요.';}};
 if(compareJunction||start||nearbyRoad){cockpit=true;$('instruments').hidden=false;$('view').textContent='위에서 보기';}
 function changeView(next){
  driver.lakeLook=driver.beachLook=false;
  faceForward();views.hidden=next==='map';overview=next==='map';cockpit=next==='cockpit';snapCamera=true;
  centerButton.hidden=!overview;windshield.classList.toggle('map-pan',overview);
  $('pan-label').hidden=!overview;$('overhead').setAttribute('aria-pressed',String(overview));
  $('overhead').textContent=overview?'주행 화면':'지도 이동';
  for(const button of document.querySelectorAll('.pad button')){
   button.dataset.driveLabel??=button.getAttribute('aria-label');
   button.setAttribute('aria-label',overview?'지도 '+({w:'위로',s:'아래로',a:'왼쪽으로',d:'오른쪽으로'}[button.dataset.key]):button.dataset.driveLabel);
  }
  $('instruments').hidden=!cockpit;
  $('view').textContent=cockpit?'위에서 보기':overview?'차량 뒤':'운전석';
 }
 $('view').onclick=()=>changeView(cockpit?'map':overview?'chase':'cockpit');
 $('overhead').onclick=()=>changeView(overview?'chase':'map');
 $('destination').addEventListener('change',()=>document.activeElement.blur());
 const review=racing||!document.getElementById('reviewOpen')?null:siteReview(driver);
 const syncRoadview=initKakaoDrive(driver,()=>({yaw:gazeYaw,pitch:gazePitch}),()=>{
  changeView('cockpit');
 });
 data.hwaseongRing=hwaseongRing;
 if(westStart)data.officeOrigin={name:regionName,point:local(spawn)};
 if(showYeoul){
  data.destinations??=[]
  data.destinations.push(['여울공원 전시온실 · 놀이터 앞 도로',geo([-786,-7])],['여울공원 국제작가정원 앞 도로',geo([-788,373])])
 }
 const atlasButton=document.getElementById('atlas83')
 if(atlasButton)atlasButton.onclick=()=>{location.href='./explore.html#'+(startStop?.id||'')}
 let openFieldMap
 performance.mark('danmuji-navigation')
 const drawNav=initNavigation(data,navigation.names,roads,driver,local,westStart?null:imagery?.canvas,panBounds,data.destinations,{cityNetwork,openPin:pin=>openFieldMap({pin:{...pin,geo}})});
 const hallButton=document.createElement('button');
 hallButton.id='hall-preview';hallButton.type='button';hallButton.hidden=true;
 const access=document.createElement('div'),frontButton=document.createElement('button');
 access.id='hall-access';frontButton.type='button';frontButton.id='hall-front';access.hidden=true;
 access.append(hallButton,frontButton);document.body.append(access);
 let front=null,requestFront=siaURL.searchParams.get('front')==='1';
 function showFront(id){
  if(front||id)faceForward();
  front=id;
  frontButton.textContent=id?'주행 화면':'정문 보기';
  frontButton.setAttribute('aria-pressed',String(!!id));
  document.body.classList.toggle('hallFront',!!id);
 }
 frontButton.onclick=()=>showFront(front?null:viewedHall);
 addEventListener('keydown',e=>{if(front&&e.key==='Escape')showFront(null)});
 windshield.addEventListener('pointerdown',()=>{if(front)showFront(null)},true);
 let viewedHall=null;
 hallButton.onclick=()=>{
  if(!viewedHall)return;
  const id=viewedHall;
  if(front)showFront(null);
  showOffice({id,name:halls.get(id)[5]},place=>{
   const item=Array.from($('destination').options).find(o=>o.text===place.name);
   if(item){$('destination').value=item.value;$('destination').dispatchEvent(new Event('change'));}
  },false,true);
 };
 function nearHall(x,z){
  let best=335,id=null;
  if(driver.speed<.25&&!driver.destinationDrive&&!driver.touring&&!overview&&!cruise&&!blockTrip){
   for(const [key,[a,b]] of halls){
    if(westStart?.[0]===halls.get(key)[5]&&Math.hypot(x-data.officeOrigin.point[0],z-data.officeOrigin.point[1])<12){id=key;break;}
    const d=Math.hypot(x-a,z-b);
    if(key==='dongtan-office'&&d>148)continue;
    if(d<best){id=key;best=d;}
   }
  }
  if(id===viewedHall)return;
  viewedHall=id;access.hidden=hallButton.hidden=!id;
  showFront(requestFront?id:null);requestFront=false;
  if(id)hallButton.textContent=halls.get(id)[5]+' 주차 · 하차';
 }
 const tripSpeed=addTripSpeed($('trip-controls'),120);
 const limit=$('speed-limit');
 for(const speed of fastSpeeds){
  if(!Array.from(limit.options).some(o=>Number(o.value)===speed))
   limit.add(new Option(speed+' km/h',speed),Array.from(limit.options).find(o=>Number(o.value)>speed)||null);
 }
 const tripQuick=tripSpeed.cloneNode(true);
 tripQuick.id='trip-quick';tripQuick.value=tripSpeed.value;
 tripQuick.setAttribute('aria-label','관광지 주행 최고 속도');
 const turnGuide=document.createElement('span');
 turnGuide.id='turn-guide';turnGuide.hidden=true;
 turnGuide.innerHTML='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6"><path d="M5 21v-8q0-6 6-6h9M15 2l5 5-5 5"/></svg><span></span>';
 const turnLabel=turnGuide.lastElementChild;
 $('auto-bar').append(turnGuide,tripQuick);
 tripQuick.onchange=()=>{
  tripSpeed.value=tripQuick.value;tripSpeed.onchange();tripQuick.blur();
 };
 tripSpeed.addEventListener('change',()=>{tripQuick.value=tripSpeed.value;});
 try{
  const saved=localStorage.getItem('dongtan-speed-limit');
  if([...limit.options].some(option=>option.value===saved))limit.value=saved;
 }catch{}
 driver.speedLimitKmh=Number(limit.value);
 limit.onchange=()=>{
  quickLimit.value=limit.value;
  if(fastSpeeds.includes(Number(limit.value))){
   tripSpeed.value=tripQuick.value=limit.value;tripSpeed.onchange();
  }
  if(driver.touring){savedLimit=limit.value;}
  driver.speedLimitKmh=Number(limit.value);
  try{localStorage.setItem('dongtan-speed-limit',limit.value);}catch{}
  limit.blur();
 };
 const tilt=tiltControl();
 const sound=engineSound($('engine-sound'));
 let gear=1,rpm=850;
 let cruise=false,brakeToStop=false;
 const quick=$('auto-speed'),quickLimit=$('auto-limit');
 quickLimit.innerHTML=limit.innerHTML;
 quickLimit.value=limit.value;
 quickLimit.onchange=()=>{limit.value=quickLimit.value;limit.onchange();quickLimit.blur();};
 quick.onclick=()=>$('cruise').click();
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&cruise){setCruise(false);driver.halt();}});
 function setCruise(on){
  if(on&&driver.reverse&&driver.speed>.1){notice=performance.now()+2000;$('msg').hidden=false;$('msg').textContent='후진을 멈춘 뒤 자동 주행을 켜세요.';return;}
  if(on)brakeToStop=false;
  if(!on&&cruise)driver.requestTurn(0);
  cruise=on;quick.setAttribute('aria-pressed',String(on));quick.textContent=on?'Ⅱ 해제':'▶ 자동';$('cruise').setAttribute('aria-pressed',String(on));$('cruise').textContent=on?'정속 해제':'정속 주행';}
 driver.continuousTour=true;
 const tourKey=(roads.regional?'region-v2':byeongjeom?'byeongjeom':'dongtan')+'-fresh-nodes-v1-'+roads.points.length+'-'+roads.edges.length;
 function mergeTourHistory(value){
  if(driver.roads.regional&&driver.roads!==roads)return;
  const ids=JSON.parse(value||'[]');
  if(!Array.isArray(ids))return;
  driver.visitedNodes??=new Set();
  for(const id of ids)if(Number.isInteger(id)&&id>=0&&id<roads.points.length)driver.visitedNodes.add(id);
 }
 try{mergeTourHistory(localStorage.getItem(tourKey));}catch{}
 let savedCount=driver.visitedNodes?.size||0,nextSave=0;
 function saveTour(){
  if(driver.roads.regional&&driver.roads!==roads)return;
  if(!driver.visitedNodes||driver.visitedNodes.size===savedCount)return;
  try{mergeTourHistory(localStorage.getItem(tourKey));localStorage.setItem(tourKey,JSON.stringify([...driver.visitedNodes]));savedCount=driver.visitedNodes.size;}catch{}
 }
 addEventListener('pagehide',saveTour);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)saveTour();});
 addEventListener('storage',event=>{
  if(event.key!==tourKey||!event.newValue)return;
  try{mergeTourHistory(event.newValue);}catch{}
 });
 const tourDistance=document.createElement('span');
 tourDistance.id='tour-distance';tourDistance.hidden=true;
 tourDistance.style.cssText='color:white;font:700 13px system-ui;padding:0 7px;white-space:nowrap';
 $('auto-bar').append(tourDistance);
 let tourStart=0,nextReading=0;
 let savedLimit=limit.value;
 function setTour(on){
  if(on===Boolean(driver.touring))return;
  if(on){
   savedLimit=limit.value;setCruise(false);
   try{mergeTourHistory(localStorage.getItem(tourKey));}catch{}
   if(!driver.beginTour()){
    driver.touring=false;notice=performance.now()+4500;$('msg').hidden=false;$('msg').textContent='이 위치에서 연결되는 주행 경로가 없어요.';return;
   }
   tourStart=driver.distance;nextReading=0;
   const endpoint=driver.sign>0?driver.position.edge.b:driver.position.edge.a;
   const confined=driver.regions&&driver.regions.best[driver.regions.group[endpoint]]<=3;
   limit.value='200';notice=performance.now()+(confined?7000:3500);$('msg').hidden=false;
   $('msg').textContent=confined?'연결이 짧은 구간입니다. 메뉴에서 다른 출발지를 선택할 수 있어요.':'화성시 안의 도로만 골라 탐방해요.';
   const dest=$('destination');dest.value='';dest.dispatchEvent(new Event('change'));
  }else{
   driver.touring=false;driver.requestTurn(0);limit.value=savedLimit;saveTour();
  }
  driver.speedLimitKmh=Number(limit.value);quickLimit.value=limit.value;
  showRate();$('tour').setAttribute('aria-pressed',String(on));
  $('tour').textContent=on?'탐방 종료':'자동 탐방 · 점검';
 }
 const rate=$('tour-rate'),inlineRate=rate.cloneNode(true)
 inlineRate.id='drive-rate';inlineRate.setAttribute('aria-label','자동주행 배속')
 $('auto-bar').append(inlineRate)
 let normalRate='1',tourRate=rate.value
 function showRate(){inlineRate.value=rate.value=driver.touring?tourRate:normalRate}
 for(const select of [rate,inlineRate])select.onchange=()=>{
  normalRate=tourRate=select.value;showRate();select.blur()
 }
 showRate()
 $('tour').onclick=()=>setTour(!driver.touring);
 if(!racing&&siaURL.searchParams.get('patrol')==='1')setTour(true);
 $('cruise').onclick=()=>{setTour(false);setCruise(!cruise);};
 $('turn').addEventListener('click',()=>setCruise(false));
 $('reset').addEventListener('click',()=>setTour(false));
 $('destination').addEventListener('tripstart',()=>{if(overview)changeView('chase');stopBlock();setTour(false);setCruise(false);keys.clear();touches.clear();});
 addEventListener('blur',()=>setTour(false));
 addEventListener('blur',()=>setCruise(false));$('reset').addEventListener('click',()=>setCruise(false));
 let blockTrip=null;
 const blockButton=$('next-block');
 blockButton.hidden=byeongjeom;
 function stopBlock(label='한 블록 주행'){
  if(blockTrip)driver.halt();
  blockTrip=null;blockButton.textContent=label;blockButton.setAttribute('aria-pressed','false');
 }
 blockButton.onclick=()=>{
  if(blockTrip){stopBlock();return;}
  setTour(false);setCruise(false);driver.requestTurn(0);
  if(driver.reverse){blockButton.textContent='전진 기어에서 시작';return;}
  blockTrip=nextBlock(driver);
  blockButton.textContent=blockTrip?'블록 주행 정지':'앞쪽 교차로 없음';
  blockButton.setAttribute('aria-pressed',String(Boolean(blockTrip)));
 };
 for(const id of ['tour','cruise','reset','turn'])$(id).addEventListener('click',()=>stopBlock(),true);
 addEventListener('blur',()=>stopBlock());
 for(const id of ['tour','cruise','reset','turn','next-block'])$(id).addEventListener('click',()=>{if(driver.loadingTrip||driver.destinationDrive)$('trip-stop').click();},true);
 addEventListener('blur',()=>{if(driver.loadingTrip||driver.destinationDrive)$('trip-stop').click();});
 const race=racing?(await import('./race-ui.js?v=fx99')).raceUI(Number(new URLSearchParams(location.search).get('race')),driver,raceModel,local,geo,car,changeView,texture):null;
 const wipe=createWindshield();
 const climate=race?null:travelConditions(scene,sun,skyLight,renderer,driver);
 const panorama=race&&!trip97?null:skyView(day)
 $('conditions-open').hidden=!!race;
 if(race?.weather==='night')day.set('3');else if((!race&&new URLSearchParams(location.search).get('night')==='1'))$('night').click();
 let prev=performance.now();$('msg').hidden=true;
 const padButtons=[...document.querySelectorAll('[data-key]')];
 const coastalViews=[
  ['제부도등대',-42036,18,2338,-42083,5,2289],
  ['제부 마리나',-41759,23,2584,-41674,2,2517],
  ['해상 케이블카',-40991,51,2639,-40868,39,2537],
  ['전곡항',-39476,23,1422,-39418,1,1341],
  ['갯벌',-39416,75,2013,-39219,0,1902],
  ['제부 해변',-42518,21,4912,-42439,7,4842]]
 let scenic=!racing&&westStart&&['jebu','beach','cable','port','mud'].includes(siaURL.searchParams.get('office'))&&siaURL.searchParams.get('view')==='shore'
 let vista=({mud:4,beach:5,port:3,cable:2})[siaURL.searchParams.get('office')]||0
 const coastNav=document.createElement('div');coastNav.id='coastNav'
 if(scenic){
  coastNav.style.cssText='position:fixed;z-index:12;bottom:calc(102px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;gap:4px;background:#102e3eee;border-radius:15px;padding:5px;white-space:nowrap'
  const button=(label,action)=>{const b=document.createElement('button');b.textContent=label;b.onclick=action;b.style.cssText='padding:7px clamp(5px,1.5vw,11px);border-radius:10px;color:white;font:600 14px system-ui;background:#214859;border:0;min-height:40px';coastNav.append(b);return b}
  function jump(dir){vista=(vista+dir+coastalViews.length)%coastalViews.length;title.textContent=coastalViews[vista][0]}
  button('‹ 이전',()=>jump(-1))
  const title=button(coastalViews[vista][0],()=>jump(1));title.style.background='#047768'
  button('다음 ›',()=>jump(1))
  button('주행',()=>{scenic=false;coastNav.remove();setTour(true)})
  document.body.append(coastNav)
 }
 let atlasRoads,atlasPending,atlasRetry=0,backdrop;
 function cityNetwork(){
  if(driver.roads.regional)return Promise.resolve(driver.roads);
  return atlasPending??=loadRegion(local).then(async net=>{
   if(!tourBounds(net,await limits)&&hwaseongRing)net.tourArea=hwaseongTourArea(net.points,net.edges,hwaseongRing)
   guardTour(net)
   return net
  }).catch(e=>{atlasPending=null;throw e});
 }
 const aerial=aerialCamera(windshield,()=>overview,
  ()=>!racing&&!walking?.state&&!document.body.matches('.skyLook,.kakao-drive,.hallFront')&&!document.querySelector('dialog[open]'),
  ()=>changeView('map'),()=>{drag=null});
 let residentsFrame
 if(!racing&&siaEnabled){
  import('./citizens-10000.js?v=town80').then(({install})=>{
   residentsFrame=install({
    picker:hourPicker,ground:()=>0,shops:recordsForWalk,
    async enter(start){
     const canView=()=>!walking?.state&&driver.speed<.1&&!driver.touring&&!driver.destinationDrive&&!cruise&&!document.body.matches('.skyLook,.kakao-drive,.hallFront')
     if(!canView())return
     const net=await cityNetwork()
     if(!canView()||!$('conditions').open)return
     atlasRoads=net
     hourPicker.value=String(Math.floor(start/60))
     hourPicker.dispatchEvent(new Event('change'))
     $('conditions').close()
     if(document.body.classList.contains('toolsOn'))$('pocketTools')?.click()
     changeView('map');aerial.atHeight(32)
     mapCenter=local(driver.point)
     return mapCenter
    }
   })
   moveTraffic.residents=residentsFrame
  }).catch(error=>console.warn('생활 시민을 불러오지 못했습니다.',error))
 }
 const zoomPad=document.createElement('div')
 zoomPad.id='street-zoom';zoomPad.hidden=true
 zoomPad.innerHTML='<button type="button" aria-label="지도 축소">−</button><output></output><button type="button" aria-label="지도 확대">＋</button>'
 const [outBtn,altimeter,inBtn]=zoomPad.children
 outBtn.onclick=()=>aerial.zoom(1.6)
 inBtn.onclick=()=>aerial.zoom(.625)
 document.body.append(zoomPad)
 // Keep the camera clear of mapped roofs while inspecting a building or its side street.
 let checkedAt=-Infinity,checkedX=Infinity,checkedZ=Infinity,roof=0
 function clearance(scene,x,z,t){
  if(t-checkedAt<350&&Math.hypot(x-checkedX,z-checkedZ)<.4)return roof
  checkedAt=t;checkedX=x;checkedZ=z;roof=0
  function visit(o){
   if(!o.visible)return
   const plot=o.userData.surveyPlot
   if(plot){
    for(const [ring,h,skip] of plot.buildings){
     if(skip||!(h>6)||h+6<=roof)continue
     const [a,b]=ring[0]
     if(Math.abs(a-x)>450||Math.abs(b-z)>450)continue
     const d=wallDistance(ring,x,z)
     if(d<14)roof=Math.max(roof,(h+6)*(1-T.MathUtils.smoothstep(d,2,14)))
    }
   }else if(o.isGroup||o.isScene)for(const c of o.children)visit(c)
  }
  visit(scene);return roof
 }
 if(!racing){
 const openAtlas=cityAtlas(windshield,hwaseongRing,local,()=>local(driver.point),cityNetwork,
  (center,net)=>{if(walking?.state)return;changeView('map');mapCenter=center;atlasRoads=net},
  ()=>{drag=null;keys.clear();touches.clear()},()=>!walking?.state,
  (ring,net,refresh,visible)=>cityRelief(T,renderer,ring,net,data,refresh,visible,alt),alt);
 openFieldMap=openAtlas
 const atlasButton=document.createElement('button')
 atlasButton.id='city-overview';atlasButton.textContent='화성시 전체'
 atlasButton.onclick=()=>{if(document.body.classList.contains('toolsOn'))$('pocketTools')?.click();openAtlas()}
 const seaButton=document.createElement('button')
 seaButton.id='sea-view';seaButton.textContent='제부도 바다'
 const cityButton=document.createElement('button')
 cityButton.id='city-flight';cityButton.textContent='50km 상공'
 async function showSea(city=false){
  if(document.body.classList.contains('toolsOn'))$('pocketTools')?.click()
  const button=city?cityButton:seaButton;button.disabled=true;button.textContent='준비 중'
  try{
   atlasRoads=driver.roads.regional?driver.roads:await cityNetwork()
   if(walking?.state||document.querySelector('dialog[open]'))return
   changeView('map')
   if(city){
    const height=Number(siaURL.searchParams.get('height'))
    if(!cityButton.dataset.opened&&siaURL.searchParams.get('view')==='flight'&&height>=12&&height<50000){
     cityButton.dataset.opened='1';mapCenter=null;aerial.atHeight(height)
    }else{mapCenter=[-25300,5100];aerial.frameCity()}
    return
   }
   mapCenter=[-42220,3550]
   aerial.frameSea(windshield.clientWidth/Math.max(1,windshield.clientHeight))
  }catch(e){
   $('msg').hidden=false;$('msg').textContent='서해안 도로를 불러오지 못했습니다. 다시 눌러 주세요.';notice=performance.now()+3500
  }finally{button.disabled=false;button.textContent=city?'50km 상공':'제부도 바다'}
 }
 seaButton.onclick=()=>showSea()
 cityButton.onclick=()=>showSea(true)
 $('overhead').after(cityButton,seaButton,atlasButton)
 if(siaURL.searchParams.get('view')==='sea')void showSea()
 if(siaURL.searchParams.get('view')==='flight')void showSea(true)
 }
 const koriyo=companion();
 let walkingScene=scene,previousView,outing
 const outingNote=text=>{notice=performance.now()+4200;$('msg').hidden=false;$('msg').textContent=text}
 walking=race?null:onFoot(windshield,()=>{
  previousView=cockpit?'cockpit':'chase'
  signal('brake');setCruise(false);setTour(false);stopBlock()
  keys.clear();touches.clear();brakeToStop=false
  driver.halt();driver.assistUntil=0;driver.requestTurn(0)
  showFront(null);changeView('chase')
  const [x,z]=local(driver.point)
  return {x,z,net:driver.roads,position:{...driver.position},yaw:driver.heading,scene:walkingScene,level:elevation(driver.position.edge,driver.position.t)}
 },(resume,metres)=>{
  keys.clear();touches.clear();driver.halt();changeView(previousView)
  if(resume)outing?.resume(metres)
  else outing?.cancel()
 },visitShop,day,recordsForWalk,{clock:()=>clock,notice:outingNote,interrupt:()=>outing?.cancel(),elevation,
  terrain:(x,z,rise)=>({...slopeAt(alt,x,z),...(previousDistrict==='local'&&Math.abs(rise)<.2?sampleSteps(x,z):{})}),
  wardrobe,heroName,player,select:k=>fleet.select(k),kind:()=>fleet.kind,
  arrive:(net,g)=>{
   driver.halt()
   driver.roads=net;driver.position={edge:g.edge,t:g.t}
   driver.sign=g.sign;driver.heading=g.yaw;driver.reverse=false
   driver.lastCorner=null;driver.pendingTurn=0;driver.steer=0;driver.turnHint=''
   driver.alignLane();snapCamera=true
   if(net.regional){$('tour').disabled=false;$('next-block').disabled=true}
  },
  network:()=>driver.roads.regional?driver.roads:atlasRoads||driver.roads,
  fit:q=>previousDistrict==='local'?detailedCoverage.fit(q):previousDistrict==='west'?westCoverage.fit(q):q})
 if(!race)outing=outings({driver,walking,setTour,notice:outingNote,selected:outingStop})
 const query=siaURL.searchParams
 let beginWalk=query.get('drive')!=='1'&&walking&&!query.has('neighbor')&&!chosenBus&&!outingStop&&!['go','race','view','patrol','front','civic','studio','approach','bridge','at','businessBuilding','estate','outing','line','paving','marking'].some(k=>query.has(k))&&
   (!westStart||['cityhall','manse','hyohaeng','ai-center'].includes(query.get('office'))||query.has('walk'))
 if(query.get('drive')==='1'||(beginWalk&&query.get('travel')==='1'))document.querySelector('#sights[open]')?.close()
 function frame(t){
  if(walking?.choosing||walking?.life?.paused||walking?.life?.render(renderer,t)){prev=t;requestAnimationFrame(frame);return}
  if(document.querySelector('#drive-purpose[open],#outing-panel[open],#marking-panel[open],#city-atlas[open],#market[open],#conditions[open],#sight-view[open],#sights[open],#lot-arrival[open]')){prev=t;requestAnimationFrame(frame);return;}
  if(!racing||lastPhase!==-1||day.mode!=="auto")lighting()
  if(driver.speed<.01||driver.destinationDrive||driver.touring||blockTrip)brakeToStop=false;
  const held=k=>(k==='brake'&&brakeToStop)||keys.has(k)||Array.from(touches.values()).includes(k);
  for(const button of padButtons)button.classList.toggle('held',held(button.dataset.key));
  if((held('s')||held('brake'))&&cruise)setCruise(false);
  sampleQuality(t-prev)
  const dt=Math.max(.001,Math.min(.1,(t-prev)/1000));
  outing?.frame(t)
  walking?.move(dt,t,walkingScene)
  const foot=walking?.state
  const startDistance=driver.distance,startYaw=driver.heading;
  const manual=held('d')||held('a');
  const lean=tilt(overview||driver.loadingTrip||driver.destinationDrive||driver.touring||blockTrip||!$('kakao-panel').hidden||held('brake')||manual||driver.pendingTurn);
  if(race)race.update(dt);
  const steering=race?race.steering:manual?Number(held('d'))-Number(held('a')):lean;
  $('auto-bar').hidden=!!(blockTrip||overview||race);
  tourDistance.hidden=!driver.touring;
  if(driver.touring&&t>=nextReading){
   tourDistance.textContent=((driver.distance-tourStart)/1000).toFixed(2)+' km';
   nextReading=t+250;
  }
  inlineRate.hidden=!(cruise||driver.destinationDrive||driver.touring)
  const onTrip=Boolean(driver.destinationDrive);
  quick.hidden=quickLimit.hidden=!!(onTrip||driver.touring);tripQuick.hidden=!onTrip;
  const frameClock=clock;
  const auto=(driver.touring||onTrip||cruise)&&!manual&&!held('brake')&&!held('s')&&!driver.loadingTrip
  const factor=auto?Number(rate.value):1
  const {steps,slice}=simulationStep(dt,factor,race||panorama?.active||review?.paused)
  const accelerated=steps>1
  const tripStart=driver.destinationDrive
  if(!racing)updateMobility(...(foot?[foot.x,foot.z]:local(driver.point)))
  let traffic,waiting;
  for(let step=0;step<steps;step++){
   clock+=slice
   if(accelerated)moveTraffic.advance(driver,slice,clock)
   traffic=updateTraffic(clock,driver,!accelerated);
   waiting=traffic && traffic.color!=='green' && !driver.reverse;
   const blockGap=blockTrip?Math.max(0,blockTrip.end-driver.distance):Infinity;
   driver.signalGap=Math.min(outing?.gap()??Infinity,waiting?traffic.gap:Infinity,blockGap,driver.destinationDrive?Math.max(0,driver.destinationEnd-driver.distance)+.001:Infinity);
   driver.tripLimitKmh=Number(tripSpeed.value);
   const avoid=(cruise||driver.destinationDrive||driver.touring||blockTrip)&&!steering&&!held('brake')&&!held('s');
   driver.followLimit=avoid?moveTraffic.followLimit(driver,driver.heading):Infinity;
   if(!foot)driver.pedals(slice,steering,held('w')||cruise||driver.touring||Boolean(blockTrip),held('s'),held('brake'),held('shift'),cruise,!lean,avoid?moveTraffic.avoid:null);
   if(blockTrip&&(blockTrip.end-driver.distance<.12||driver.blocked)){const name=blockTrip.name;stopBlock();notice=t+5500;$('msg').hidden=false;$('msg').textContent=name+' 앞 정차 · 같은 위치에서 실사 주행으로 전환할 수 있어요.';}
   if(driver.blocked||driver.tourRelocated||(tripStart&&(!driver.target||!driver.destinationDrive||driver.distance>=driver.destinationEnd)))break;
  }
  if(accelerated){
   traffic=updateTraffic(clock,driver,true)
   waiting=traffic&&traffic.color!=='green'&&!driver.reverse
  }
  if(driver.tourRelocated){
   driver.tourRelocated=false;snapCamera=true;
   notice=t+3000;$('msg').hidden=false;$('msg').textContent='다음 미탐방 도로에서 새 구간을 시작합니다.';
  }
  if(t>nextSave){nextSave=t+5000;saveTour();}
  prev=t;
  const turn=driver.nextTurn;
  turnGuide.hidden=!driver.destinationDrive||!driver.target||!turn;
  if(!turnGuide.hidden){
   const metres=Math.max(0,Math.round(turn.gap/5)*5);
   const guide=(turn.side>0?'우회전':'좌회전')+(metres?'  '+metres+' m':'');
   if(turnLabel.textContent!==guide){
    turnLabel.textContent=guide;
    turnGuide.firstElementChild.style.transform=turn.side>0?'':'scaleX(-1)';
   }
   turnGuide.classList.toggle('near',metres<=50);
  }
  const badge=$('traffic-state');badge.hidden=!traffic;
  if(traffic){
   badge.dataset.color=traffic.color;
   badge.textContent=traffic.color==='green'?'● 진행':traffic.color==='amber'?'● 감속':traffic.gap<.25?'● 정지':'● '+Math.ceil(traffic.gap)+' m';
  }
  if(driver.gearMessage){notice=t+1000;$('msg').hidden=false;$('msg').textContent=driver.gearMessage;}
  if(driver.blocked && (held('w')||cruise||driver.touring)){
   if(cruise)setCruise(false);
   const exhausted=driver.touring;
   if(exhausted)setTour(false);
   notice=t+3500;$('msg').hidden=false;$('msg').textContent=exhausted?'이 위치에서 연결되는 주행 경로가 없어요.':'연결된 진행 차도가 끝났어요. 출발 지점에서 다시 출발할 수 있어요.';
  }
  const regional=driver.roads.regional;
  // The city and regional networks share the Dongtan street geometry.
  // Keep the detailed city until the car leaves it, without replacing the route.
  aerial.tick(dt)
  const elevated=overview&&aerial.height>1450
  if(elevated&&!mapCenter&&aerial.height>28000&&!foot){
   mapCenter=local(driver.point)
   mapCenter.autoFrame=true
  }
  if(overview&&mapCenter?.autoFrame){
   const [u,v]=local(driver.point),f=T.MathUtils.smoothstep(aerial.height,28000,50000)
   mapCenter[0]=u+(-25300-u)*f;mapCenter[1]=v+(5100-v)*f
   if(aerial.height<=28000)mapCenter=null
  }
  residentsFrame?.center(overview&&!foot?mapCenter:null)
  const browsing=overview&&mapCenter&&!foot;
  const [east,south]=foot?[foot.x,foot.z]:browsing?mapCenter:local(driver.point);
  if((browsing||foot||elevated)&&!regional&&!atlasRoads&&!atlasPending&&t>atlasRetry&&(foot||elevated||east< -4350||east>3200||Math.abs(south)>2500||byeongjeom))
   cityNetwork().then(net=>{atlasRoads=net}).catch(()=>{atlasRetry=performance.now()+15000});
  const sceneRoads=regional?driver.roads:(browsing||foot||elevated)?atlasRoads:null;
  if(sceneRoads&&!byeongjeom&&!westLoading&&east<500&&east> -11500)void loadWest();
  const westActive=sceneRoads&&!byeongjeom&&westStream&&east< -5330&&east> -9950&&south> -3980&&south<1050&&westCoverage(east,south,previousDistrict==='west');
  const inDongtan=byeongjeom?(east< -2400&&east> -9950&&south> -3980&&south<1050):east>=-5330&&east<3987&&Math.abs(south)<3447;
  const nearSteps=foot&&!byeongjeom&&sampleSteps.near(east,south,previousDistrict==='local'?45:32)
  const inDetail=nearSteps||inDongtan&&(!sceneRoads||detailedCoverage(east,south,previousDistrict==='local'))
  const wideScene=sceneRoads&&!inDetail&&!westActive;
  previousDistrict=wideScene?'region':westActive?'west':'local'
  if(westStream)westStream(east,south,Boolean(westActive));
  const prepareRegion=sceneRoads&&(wideScene||east< -8350||south>2600||east>3200||south< -2600||east< -4750&&south>300);
  if(prepareRegion&&!regionView)regionView=regionalScene(sceneRoads,local,scene,car,sun,city,texture);
  if(prepareRegion&&!wideScene)regionView(east,south);
  if(!regional||snapCamera||factor>1)visualHeading=driver.heading;
  else{
   const d=driver.heading-visualHeading;
   visualHeading+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-12*dt));
  }
  const [x,z]=local(driver.point),dx=Math.sin(visualHeading),dz=-Math.cos(visualHeading);
  if(scenic&&(gazeYaw||gazePitch||driver.speed>.05||driver.touring||overview||cockpit||driver.destinationDrive)){scenic=false;coastNav.remove()}
  const view=scenic?coastalViews[vista]:null
  const [focusX,focusZ]=foot?[foot.x,foot.z]:view?[view[1],view[3]]:overview&&mapCenter?mapCenter:[x,z];

  const activeScene=wideScene?regionView(focusX,focusZ,overview?aerial.height:0):scene;
  if(show97)show97(activeScene,x,z)
  const flight=elevated&&sceneRoads&&!foot
  if(flight&&!backdrop)backdrop=highCountry(T,sceneRoads,alt,hwaseongRing?.map(local),local,aerial)
  document.body.classList.toggle('flight-map',!!flight)
  if(!flight)backdrop?.userData.hide()
  walkingScene=activeScene
  if(westRoad&&lightGroup.parent!==activeScene)activeScene.add(lightGroup);
  // Keep signal geometry in the scene currently displaying the vehicle.
  const nearHome=westRoad&&Math.abs(driver.point[0]-spawn[0])<.012&&Math.abs(driver.point[1]-spawn[1])<.01;
  const signalScene=regional&&!nearHome&&!race&&(wideScene||westActive||Math.hypot(x,z)>1050);
  followLights.update(signalScene?activeScene:null,driver.roads,x,z);
  if(car.parent!==activeScene)activeScene.add(car,sun,sun.target);
  if(!wideScene)localRidges?.(focusX,focusZ,overview)
  drawRivers(activeScene,focusX,focusZ,t*.001)
  drawSurvey?.(activeScene,focusX,focusZ);
  review?.frame(activeScene,focusX,focusZ);
  scan?.(activeScene,focusX,focusZ);
  drawHalls(activeScene,focusX,focusZ);
  drawLake(activeScene,focusX,focusZ,clock,night);
  if(activeScene===scene)showYeoul?.(focusX,focusZ,clock);
  drawGrades(activeScene,driver.roads,focusX,focusZ,clock,night,driver.conditions?.weather);
  const surface=elevation(driver.position.edge,driver.position.t);
  const pitch=slope(driver.position.edge,driver.position.t,driver.sign)*(driver.reverse?-1:1);
  if(race)race.draw(activeScene,dt);else moveTraffic(activeScene,driver,x,z,visualHeading,clock-frameClock,clock,undefined,accelerated);
  if(!wideScene)stream(focusX,focusZ, !westActive);
  workers?.render(focusX,focusZ,clock)
  cityLife?.(activeScene,focusX,focusZ,clock,overview||Math.abs(surface)>1.2,mobility);
  if(residentsFrame){
   try{residentsFrame.draw(activeScene,focusX,focusZ,clock,overview,overview?aerial.height:0,!overview&&Math.abs(surface)>1.2)}
   catch(error){residentsFrame.dispose();residentsFrame=moveTraffic.residents=null;console.warn('생활 시민 표시 중단',error)}
  }
  const sx=Math.round(x/4)*4,sz=Math.round(z/4)*4;sun.target.position.set(browsing||foot?focusX:sx,0,browsing||foot?focusZ:sz);sun.position.set(sun.target.position.x-122,135,sun.target.position.z+70);
  const looking=!overview&&!view&&!!(gazeYaw||gazePitch)
  const eye=cockpit||looking
  document.body.classList.toggle("inspectSide",looking&&driver.speed<.05)
  car.visible=!eye;car.position.set(x,.23+surface,z);car.rotation.set(-pitch,Math.PI-visualHeading-(race?.slide||0),0,'YXZ');
  const wet=climate?.(activeScene,night,overview,foot?.x??x,foot?.z??z,surface,t*.001);
  const rain=(race?.weather??driver.conditions?.weather)==='rain';
  const power=beam(activeScene,dt,driver.position.edge,surface,night,race?.weather??driver.conditions?.weather,wet);
  lightCar(activeScene,power>.5,held('brake')||waiting||(held('s')&&!driver.reverse));
  const travel=driver.distance-startDistance;
  const deltaYaw=Math.atan2(Math.sin(driver.heading-startYaw),Math.cos(driver.heading-startYaw));
  const wheelAngle=travel>.01?Math.atan(2.7*deltaYaw/travel)*(driver.reverse?-1:1):0;
  const frontAngle=animateCar(travel*(driver.reverse?-1:1),T.MathUtils.clamp(wheelAngle+steering*.16,-.52,.52),held('brake')||waiting||(held('s')&&!driver.reverse),dt);
  fleet?.draw(foot,travel,frontAngle,held('brake')||waiting,dt)
  studioFrame?.(activeScene,x,z,dx,dz,surface,travel*(driver.reverse?-1:1),frontAngle,held('brake')||waiting||(held('s')&&!driver.reverse))
  const kmh=driver.speed*3.6;
  if(driver.reverse||kmh<1)gear=1;
  else if(gear<4&&kmh>gear*14+3)gear++;
  else if(gear>1&&kmh<(gear-1)*14-2)gear--;
  const load=Number((held('w')||held('s')||cruise||driver.assistUntil>driver.distance)&&!held('brake'));
  const ratio=[0,155,93,66,52][gear];
  const targetRpm=850+kmh*ratio+load*230;
  rpm+=(targetRpm-rpm)*(1-Math.exp(-4*dt));
  sound(rpm,load);
  if(cockpit){
   $('steering-ring').style.transform='rotate('+frontAngle*6+'rad)';
   $('transmission').textContent=driver.reverse?'R':'D'+gear;
   $('tach').textContent=Math.round(rpm/50)*50+' rpm';
  }
  const speedFraction=Math.min(driver.speed/(race?62:16.67),1);
  const distance=looking&&!cockpit?0:cockpit?-1:(camera.aspect<.8?9.7:7.8)+speedFraction*2.2;
  cameraGoal.set(x-dx*distance,cockpit?1.6:looking?2.2:(camera.aspect<.8?3.16:3.35)+speedFraction*.55,z-dz*distance);
  const ahead=eye?18:4+speedFraction*3;
  lookGoal.set(x+dx*ahead,cockpit?1.5:.95,z+dz*ahead);
  cameraGoal.y+=surface-distance*Math.tan(pitch);
  lookGoal.y+=surface+ahead*Math.tan(pitch);
  if(looking){
   const yaw=visualHeading+gazeYaw;
   lookGoal.set(cameraGoal.x+Math.sin(yaw)*ahead,cameraGoal.y+Math.tan(gazePitch)*ahead,cameraGoal.z-Math.cos(yaw)*ahead);
  }
  const clip=overview?Math.max(.35,aerial.height*.06):.15
  const far=overview?Math.max(5500,aerial.height*2.6):5500
  if(camera.near!==clip||camera.far!==far){camera.near=clip;camera.far=far;camera.updateProjectionMatrix()}
  if(overview&&aerial.height>140)camera.layers.disable(2);else camera.layers.enable(2);
  zoomPad.hidden=!overview||!!flight||!!foot
  if(!zoomPad.hidden){
   const label=Math.round(aerial.height)+' m'
   if(altimeter.textContent!==label)altimeter.textContent=label
   inBtn.disabled=aerial.closest
  }
  if(overview){
   const hill=wideScene||westActive?0:texture.groundHeight(focusX,focusZ);
   const cx=focusX-.6*aerial.offset,cz=focusZ+.8*aerial.offset
   const floor=aerial.height<300?clearance(activeScene,cx,cz,t):0
   const lift=Math.max(0,floor-hill-aerial.height)
   cameraGoal.set(cx,aerial.height+hill+lift,cz);lookGoal.set(focusX,hill+lift,focusZ);
  }
  if(driver.speed>.05||driver.destinationDrive||driver.loadingTrip||overview)driver.lakeLook=driver.beachLook=false;
  if(driver.lakeLook&&Math.hypot(x-840,z-3405)<200){
   cameraGoal.set(793,48,3413);lookGoal.set(471,3,3451);
  }
  if(driver.beachLook&&Math.hypot(x+42428,z-3962)<230){
   cameraGoal.set(-42464,23,3884);lookGoal.set(-42499,1,4005);
  }
  if(!race&&!foot)nearHall(x,z);
  if(front&&(driver.speed>.05||overview||scenic||driver.loadingTrip||driver.lakeLook||driver.beachLook||document.body.classList.contains('kakao-drive')))showFront(null);
  if(front){entranceView(front,camera.aspect,cameraGoal,lookGoal);car.visible=false;snapCamera=true}
  if(view){cameraGoal.set(view[1],view[2],view[3]);lookGoal.set(view[4],view[5],view[6]);car.visible=false}
  const panoLocation=syncRoadview.comparePosition?.();
  wipe(rain&&cockpit&&surface> -6.15&&!panoLocation&&!document.body.classList.contains('kakao-drive'),t*.001,driver.speed,driver.rainHeavy);
  if(cockpit&&panoLocation){
   const [photoX,photoZ]=local(panoLocation);
   lookGoal.x+=photoX-cameraGoal.x;lookGoal.z+=photoZ-cameraGoal.z;
   cameraGoal.x=photoX;cameraGoal.z=photoZ;
  }
  if(foot){
   const a=foot.approach
   car.visible=!!a||foot.parked
   if(a){
    car.position.set(a.x,.23+elevation(a.edge,a.t),a.z)
    car.rotation.set(0,Math.PI-a.yaw,0,'YXZ')
   }
  }
  if(!foot)koriyo(null,0,0,0,0,false)
  let closeup=false
  if(foot&&walking.life.bus){
   walking.life.draw(activeScene,cameraGoal,lookGoal,koriyo,t)
   snapCamera=true
  }else if(foot){
   const px68=foot.x+(foot.offsetX||0),pz68=foot.z+(foot.offsetZ||0)
   const rise=foot.rise+(foot.cameraLift||0)
   const back=walking.followDistance()
   const show=koriyo(activeScene,px68,.21+(foot.air||0)+.23*(foot.sit||0)+foot.rise+(foot.ground||0),pz68,foot.bodyYaw,back>=1.2,foot.neck,foot,dt)
   cameraGoal.set(px68,1.83+rise,pz68)
   lookGoal.set(px68+Math.sin(foot.yaw),cameraGoal.y+Math.tan(foot.pitch),pz68-Math.cos(foot.yaw))
   if(show){
    const ux=Math.sin(foot.yaw),uz=-Math.cos(foot.yaw)
    closeup=heroId()!=='koriyo'&&Math.cos(foot.yaw-foot.facing)<-.88&&!(foot.pace>.1)&&!foot.air
    if(closeup){
     const dist=Math.min(back,2.05),height=1.04+foot.rise+(foot.ground||0)
     cameraGoal.set(px68-ux*dist,height+.095,pz68-uz*dist)
     lookGoal.set(px68,height+Math.tan(foot.pitch)*dist,pz68)
    }else{
     cameraGoal.set(px68-ux*back,1.73+rise+back*.26,pz68-uz*back)
     lookGoal.set(px68+ux*1.45,rise+1.2-Math.max(0,3.3-back)*.53+Math.tan(foot.pitch)*(back+1.45),pz68+uz*1.45)
    }
   }
   snapCamera=true
  }
  if(factor>1||snapCamera||eye||regional||surface||driver.lakeLook||driver.beachLook){camera.position.copy(cameraGoal);lookPoint.copy(lookGoal);}
  else{
   camera.position.lerp(cameraGoal,1-Math.exp(-6*dt));
   lookPoint.lerp(lookGoal,1-Math.exp(-10*dt));
  }
  camera.lookAt(lookPoint);snapCamera=false;
  $('street-photo').href='https://map.kakao.com/link/roadview/'+driver.point[1].toFixed(6)+','+driver.point[0].toFixed(6);
  $('speed').textContent=(driver.reverse?'R · ':'')+Math.round(driver.speed*3.6)+' km/h';
  if(hwaseongRing&&t>areaCheckAt){areaCheckAt=t+500;const inside=insideHwaseong(driver.point,hwaseongRing),chip=$('area-chip');if(chip.dataset.inside!==String(inside)){chip.dataset.inside=String(inside);chip.textContent=inside?'화성시':'화성시 밖';chip.hidden=false;}}
  // A little wider view at speed, like real peripheral blur, only behind the car.
  const wideAngle=2*Math.atan(Math.max(.81,.54/camera.aspect))*180/Math.PI
  const fov=overview?57+(Math.min(134,wideAngle)-57)*T.MathUtils.smoothstep(aerial.height,26000,50000):(closeup?Math.max(37,Math.min(76,42/Math.min(1,camera.aspect))/Math.sqrt(foot.zoom||1)):foot?walking.viewAngle:cockpit?57:57+speedFraction*7)+(race?.lens??0);if(Math.abs(camera.fov-fov)>.05){camera.fov=overview||foot?fov:camera.fov+(fov-camera.fov)*Math.min(1,dt*3);camera.updateProjectionMatrix();}
  if(elevated)$('speed').textContent=(aerial.height/1000).toFixed(1)+' km'
  $('signal').textContent=driver.pendingTurn?(driver.pendingTurn<0?'↰ 좌회전':'↱ 우회전')+' '+Math.max(0,Math.ceil(driver.turnAt-driver.distance))+' m':t<hintUntil?driver.turnHint:'';
  if(!race&&!foot){drawNav(t);syncRoadview(t);}
  if(notice&&t>notice){notice=0;$('msg').hidden=true;}
  const baseY=camera.position.y
  panorama?.update(activeScene,camera,day.phase(),driver.conditions?.weather||'clear',t*.001,sun,skyLight,!overview&&surface> -6)
  const terrainPitch=relief(activeScene,camera,foot?.x??x,foot?.z??z,foot?Math.sin(foot.yaw):dx,foot?-Math.cos(foot.yaw):dz,front||scenic||overview||race||driver.lakeLook||driver.beachLook||panoLocation,foot?.terrain)
  const incline=terrainPitch===undefined?undefined:terrainPitch+Math.tan(pitch)
  if(incline!==undefined&&Math.abs(incline)>=.009&&innerWidth>=540)$('speed').textContent+=' '+(incline>0?'↗':'↘')+Math.round(Math.abs(incline)*100)+'%'
  gradeDatum(activeScene)
  const mist=activeScene.fog,originalDensity=mist?.density
  if(overview&&originalDensity)mist.density=originalDensity/Math.max(1,aerial.scale)
  if(flight){
   camera.updateMatrixWorld()
   backdrop.userData.frame(camera,aerial.height,x,z,driver.heading,focusX,focusZ,activeScene)
   renderer.render(backdrop,camera)
  }else if(beginWalk){
   beginWalk=false
   walking.disembark(false,true)
  }else renderer.render(activeScene,camera)
  if(overview&&originalDensity)mist.density=originalDensity
  if(incline!==undefined)resetRelief(activeScene)
  camera.position.y=baseY
  requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
}
start().then(()=>{stopWarmup();if(['patrol','map','zones'].includes(siaURL.searchParams.get('civic')))document.getElementById('marking-info')?.click()}).catch(error=>{stopWarmup();console.error(error);recovery(regionName+' 3D 화면을 열지 못했습니다. 연결 상태를 확인하고 다시 시도해 주세요.');});
