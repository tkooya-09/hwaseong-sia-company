import {createTrainRoute} from './loop-train.js';
import {DONGTAN_TOWERS} from './district-plan.js';
import * as T from './three.module.js';
import {toWorld,MAP} from './layout.js';
export function createCityDetails({scene,town,architecture:a,group,block,label,lamp,tree,beginStructure}){
 // Skyline massing uses photo references, not a survey of individual properties.
 for(const [x,y,h,w,d]of DONGTAN_TOWERS){const p=group(x,y),finish=beginStructure(p);a.apartment(p,{h,w,d,accent:x%2?'#697c85':'#526e7f'});block(x,y,w,d,h+1);finish()}
 // Freed footprints stay open as lawns and pedestrian space.
 const dynamic=new T.Group();dynamic.name='city-landmark-animation';scene.add(dynamic);
 const lake=toWorld(1125,535),fountain=new T.Group();fountain.position.set(lake.x,.25,lake.z);dynamic.add(fountain);
 const jets=[],jetGeo=new T.CylinderGeometry(.045,.075,1,6),colors=['#91d6f0','#a58bea','#c6abf7'];
 for(let i=-10;i<=10;i++){const m=new T.MeshStandardMaterial({color:'#d3edf2',emissive:colors[(i+12)%3],emissiveIntensity:.15,transparent:true,opacity:.8,roughness:.2});const jet=new T.Mesh(jetGeo,m);jet.position.x=i*.34;jet.userData.phase=i*.8;fountain.add(jet);jets.push(jet)}
 const globe=new T.Mesh(new T.SphereGeometry(.9,16,12),new T.MeshBasicMaterial({color:'#a7cad7',wireframe:true,transparent:true,opacity:.6}));globe.position.set(0,1.6,0);fountain.add(globe);
 const ring=new T.Mesh(new T.TorusGeometry(1.05,.035,6,40),new T.MeshBasicMaterial({color:'#aecce2'}));ring.rotation.x=-Math.PI/2;ring.position.y=.15;fountain.add(ring);
 // Continuous game-only district railway; flush rails do not block walking.
 const route=createTrainRoute(),track=new T.Group();track.name='dongtan-loop-track';town.add(track);
 for(let distance=0;distance<route.total;distance+=.65){const q=route.sample(distance),tie=new T.Group();tie.position.set(q.x,0,q.z);tie.rotation.y=q.yaw;track.add(tie);a.box(tie,'#a5a797',0,.025,0,1.25,.04,.13)}
 for(let i=1;i<route.points.length;i++){const p=route.points[i-1],q=route.points[i],len=Math.hypot(q.x-p.x,q.z-p.z),part=new T.Group();part.position.set((p.x+q.x)/2,0,(p.z+q.z)/2);part.rotation.y=Math.atan2(q.x-p.x,q.z-p.z);track.add(part);for(const x of [-.45,.45])a.box(part,'#89938d',x,.055,0,.055,.06,len+.025)}
 const stop=group(1204,320),finishStop=beginStructure(stop);a.canopy(stop,4,1.7,0,2.8);a.box(stop,'#c1c8c2',0,.14,0,4,.28,1.7);label(stop,'동탄 순환기차',0,2.5,1,8,'#637579');finishStop();
 const tram=new T.Group();tram.name='dongtan-loop-train';dynamic.add(tram);const cars=[];
 for(let j=-1;j<=1;j++){const car=new T.Group();car.position.x=j*2.6;tram.add(car);cars.push(car);const shell=new T.Mesh(new T.BoxGeometry(2.4,1.65,1.3),new T.MeshStandardMaterial({color:'#e9eeeb',roughness:.38,metalness:.18}));shell.position.y=1.1;car.add(shell);for(const z of [-.66,.66]){a.box(car,'#304f60',0,1.35,z,2.05,.76,.035);for(const x of [-.58,.58])a.box(car,'#a7b9b9',x,1.35,z,.06,.76,.055)}a.box(car,'#748b8e',0,2.03,0,1.4,.17,.8);a.box(car,'#758e9b',0,.4,0,2.3,.13,1.34);for(const x of [-.65,.65])for(const z of [-.6,.6]){const wheel=new T.Mesh(new T.CylinderGeometry(.22,.22,.15,10),a.material('#35444a'));wheel.rotation.x=Math.PI/2;wheel.position.set(x,.25,z);car.add(wheel)}}
 // Sculpted, uneven coastal rocks and a sandy foreshore; scenery stays out of walking routes.
 const coast=group(110,477);coast.name='jebu-coastal-rocks';const rock=new T.IcosahedronGeometry(1,1);
 for(const [x,z,h,w]of [[0,0,5,1.3],[2,1,3.3,1.1],[-1.8,-1,2.4,.9],[3.5,3,1.1,.7]]){const m=new T.Mesh(rock,a.material('#a39b87'));m.position.set(x,h*.43,z);m.scale.set(w,h*.57,w*.8);m.rotation.set(.13*x,.8*x,.1*x);coast.add(m)}
 label(group(100,505),'제부도 해안 바위',0,2,0,8,'#586e74');
 for(const [x,y]of [[1042,450],[1100,450],[1280,450],[1270,480],[1040,510]]){tree(x,y,1.05,false,true,true);lamp(x+8,y)}
 let night=false;
 function setNight(value){night=!!value;for(let i=0;i<jets.length;i++){jets[i].material.color.set(night?colors[i%3]:'#d3edf2');jets[i].material.emissiveIntensity=night?1.4:.15}globe.material.color.set(night?'#d0aaff':'#a7cad7');ring.material.color.set(night?'#b7a2ff':'#aecce2')}
 function animate(t,reduced){const time=reduced?0:t;for(let i=0;i<jets.length;i++){const h=.55+(1-Math.abs(i-10)/12)*1.8+.35*Math.sin(time*1.7+i*.6);jets[i].scale.y=h;jets[i].position.y=h/2}cars.forEach((car,i)=>{const q=route.sample(time*2.1-i*2.7+25);car.position.set(q.x,.12,q.z);car.rotation.y=q.yaw+Math.PI/2});globe.rotation.y=reduced?0:time*.06}
 animate(0,true);return {setNight,animate};
}
