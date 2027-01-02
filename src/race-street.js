import * as T from './game/three.module.js'
import {canvasMap,noise} from './race-light.js'
import {grove} from './race-grove.js'
import {asphalt,pavement,ribbon} from './race-asphalt.js'
import {build} from './race-model98.js?v=100'
import {ocean} from './race-sea.js'

function towers(night,stone){
 const map=canvasMap(1024,1024,g=>{
  g.fillStyle=stone?'#ccbfaa':'#152d3a';g.fillRect(0,0,1024,1024)
  for(let f=0;f<8;f++)for(let j=0;j<16;j++){
   const x=j*64,y=f*128,n=noise(78*f+j*5),lit=night&&n>.54
   const margin=stone?10:2
   const glass=g.createLinearGradient(x,y,x+7,y+117)
   glass.addColorStop(0,lit?'#fff1c1':night?'#2b495c':n<.31?'#5c8295':'#749fb9')
   glass.addColorStop(.82,lit?'#d99863':night?'#0f192e':n<.31?'#24415a':'#324f63')
   glass.addColorStop(1,lit?'#ffd584':'#203540')
   g.fillStyle=glass;g.fillRect(x+margin,y+5,64-margin*2,stone?96:120)
   if(n>.62){
    g.fillStyle=lit?'#fff3':'#b3bac080';g.fillRect(x+margin,y+5,64-2*margin,n*56)
    g.fillStyle='#0a162922';for(let v=0;v<n*56;v+=4)g.fillRect(x+margin,y+5+v,64-2*margin,1)
   }
   g.fillStyle=stone?'#9b8e7e':'#152633';g.fillRect(x,y+90,64,4)
   g.fillStyle=stone?'#fff8e4':'#bbcedc';g.fillRect(x,y+2,64,2);g.fillRect(x+1,y,1.6,128)
   g.fillStyle='#0003';g.fillRect(x,y+7,64,3)
   if(!stone){g.fillStyle='#0005';g.fillRect(x,y+95,64,32)}
   if(n<.41){g.fillStyle='#0d222a66';g.fillRect(x+35,y+64,14,26)}
  }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping
 const mat=new T.MeshStandardMaterial({map,metalness:stone?.05:.46,roughness:stone?.68:.145,envMapIntensity:stone?.35:1.2})
 if(night){mat.emissiveMap=map;mat.emissive.set(0xc3c5ef)}
 // Scale repeated glass bays in metres instead of stretching a facade over a tower.
 mat.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>', `
   #include <uv_vertex>
   vec2 panels=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
   if(abs(normal.x)>.5)panels.x=length(instanceMatrix[2].xyz);
   vMapUv=uv*max(vec2(.125),floor(panels/3.45+.5)/8.);
   #ifdef USE_EMISSIVEMAP
    vEmissiveMapUv=vMapUv;
   #endif`)
  if(!stone)shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    float r=clamp(.4+normalize(vViewPosition).y*(-1.55),.0,1.);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.82,1.66,1.57),r);
  `)
 }
 mat.customProgramCacheKey=()=>stone?'limestone':'tower'
 return mat
}

function parking(scene){
 const rows=[0,4,6],pool=[],actor=new T.Object3D(),mx=new T.Matrix4(),tint=new T.Color()
 const palette=['#f8f8ee','#426279','#acaeaf','#741915','#26343b','#eee8dc','#196078','#888888']
 for(const id of rows){
  const car=build(id,0xffffff,true),parts=[]
  car.updateMatrixWorld(true)
  car.traverse(o=>{
   if(!o.isMesh||o.name==='Contact shadow')return
   const painted=o.name==='Coach enamel'
   const mesh=new T.InstancedMesh(o.geometry,o.material,24)
   mesh.frustumCulled=false;mesh.receiveShadow=true;mesh.castShadow=painted
   scene.add(mesh);parts.push({mesh,painted,m:o.matrixWorld.clone()})
  })
  pool.push(parts)
 }
 return (start,point,water,under,eco,isTunnel)=>{
  for(const group of pool)for(const {mesh} of group)mesh.count=0
  for(let i=Math.floor(start/8)-2;i<Math.floor(start/8)+(eco?10:19);i++)for(const side of [-1,1]){
   const s=i*8+1,key=i*17+side*101
   if(isTunnel(s)||isTunnel(s-5)||isTunnel(s+5)||water&&side>0||noise(key)<.39||Math.abs(s-32-Math.round((s-32)/96)*96)<7)continue
   const p=point(s,side*6.64)
   under(p,.029,3.31,6.1)
   actor.position.set(p.x,p.y+.01,p.z)
   actor.rotation.set(-p.pitch*side,(side>0?Math.PI:0)-p.h,0,'YXZ');actor.updateMatrix()
   for(const {mesh,m,painted} of pool[Math.floor(noise(key+93)*3)]){
    if(mesh.count>=24)continue
    if(painted)mesh.setColorAt(mesh.count,tint.set(palette[Math.floor(noise(key+117)*8)]))
    mesh.setMatrixAt(mesh.count++,mx.multiplyMatrices(actor.matrix,m))
   }
  }
  for(const group of pool)for(const {mesh} of group){
   mesh.instanceMatrix.needsUpdate=true
   if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
  }
 }
}

export function avenue(scene,race,point,{id,water,forest,mode}){
 const night=mode==='night',tunnel=mode==='tunnel'
 const tree=grove(scene,156),park=parking(scene),sea=water?ocean(scene,night):null
 const road=asphalt(mode),walk=pavement(),kerb=new T.MeshLambertMaterial({color:'#b4b2a8',side:T.DoubleSide})
 const verge=new T.MeshLambertMaterial({color:mode==='snow'?0xebeef3:forest?0x6d893d:0x887e69})
 const strips=[ribbon(scene,road,-7.94,7.94,0,0,32)]
 for(const k of [-1,1]){
  const side=k===1&&water
  strips.push(ribbon(scene,kerb,k*7.94,k*7.96,0,.17),
   ribbon(scene,walk,k===1?7.96: -15,k===1?(side?9:15):-7.96,.17,.17,4,side?.25:1.76))
  if(!side)strips.push(ribbon(scene,verge,k===1?15:-95,k===1?95:-15,.14,.14))
 }
 const box=new T.BoxGeometry(),store=[],obj=new T.Object3D(),shade=new T.Color()
 function batch(mat,count,cast=true){
  const m=new T.InstancedMesh(box,mat,count);m.castShadow=cast;m.receiveShadow=true
  m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(m);store.push(m)
  return m
 }
 const glass=batch(towers(night,false),110,false),brick=batch(towers(night,true),90,false)
 const stone=batch(new T.MeshLambertMaterial(),1500,false),lit=batch(new T.MeshBasicMaterial(),750,false)
 const decals=batch(new T.MeshLambertMaterial(),140,false)
 const mount=new T.CylinderGeometry(.5,.5,1,18).rotateX(Math.PI/2)
 const lights=batch(new T.MeshBasicMaterial(),48,false);lights.geometry=mount
 const lowShadow=canvasMap(128,128,(g,w,h)=>{
  const grad=g.createRadialGradient(64,64,2,64,64,64)
  grad.addColorStop(0,'#090d10d8');grad.addColorStop(.56,'#070b1099');grad.addColorStop(1,'#0e151c00')
  g.fillStyle=grad;g.fillRect(0,0,128,128)
 })
 const occlusion=batch(new T.MeshBasicMaterial({map:lowShadow,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),200,false)
 occlusion.geometry=new T.PlaneGeometry().rotateX(-Math.PI/2)
 const under=(p,y,w,d)=>put(occlusion,p,null,y,w,1,d,p.pitch)
 const boards=['COFFEE','화성  문화 거리','MARS   HOTEL','시아  스튜디오','HWASEONG','늘봄 서점'].map((name,i)=>{
  const map=canvasMap(512,72,g=>{
   g.fillStyle=['#244039','#15565b','#462529','#31414a','#213044','#734f3c'][i];g.fillRect(0,0,512,72)
   g.font='bold 41px system-ui';g.fillStyle='#fff9dc';g.textAlign='center';g.fillText(name,256,51)
  })
  return batch(new T.MeshBasicMaterial({map}),30,false)
 })
 const signs=race.splits.map(({label})=>batch(new T.MeshBasicMaterial({map:canvasMap(768,192,g=>{
  g.fillStyle='#096846';g.fillRect(0,0,768,192)
  g.strokeStyle='white';g.lineWidth=5;g.strokeRect(6,6,756,180)
  g.fillStyle='white';g.font='bold 78px system-ui';g.textAlign='center';g.fillText(label,438,120,570)
  g.font='bold 130px system-ui';g.fillText('↑',80,139)
 })}),6,false))
 function put(mesh,p,tint,y,w,h,d,tilt=0,yaw=0,zrot=0){
  if(mesh.count>=mesh.instanceMatrix.count)return
  obj.position.set(p.x,p.y+y,p.z);obj.rotation.set(tilt,-p.h+yaw,zrot,'YXZ');obj.scale.set(w,h,d)
  obj.updateMatrix()
  mesh.setMatrixAt(mesh.count,obj.matrix)
  if(tint!=null)mesh.setColorAt(mesh.count,shade.set(tint))
  mesh.count++
 }
 const isTunnel=s=>tunnel&&s>36&&s<race.length-28&&((s-36)%455)<314
 function city(base,eco){
  for(const m of store)m.count=0
  for(const strip of strips)strip(base,point)
  park(base,point,water,under,eco,isTunnel)
  let n=0
  for(let i=Math.floor(base/8)-4;i<=Math.floor(base/8)+(eco?23:37);i++){
   const s=i*8
   if(isTunnel(s)){
    const p=point(s)
    put(stone,p,0x343945,7.65,18,1.22,8.85,p.pitch)
    for(const k of [-1,1]){
     const a=point(s,k*8.45)
     put(stone,a,0x525b68,3.5,1.2,7.9,10,p.pitch)
     put(stone,point(s,k*7.49),0x363c46,6.6,1.91,2.28,10,p.pitch,0,-k*.82)
     put(lit,point(s,k*7.83),0xf4a541,.76,.06,.12,9,p.pitch)
     put(lit,point(s,k*4.77),0xe2faff,6.98,.33,.12,5.9,p.pitch)
    }
    continue
   }
   for(const k of [-1,1]){
    const key=i*31+k*5+id*611,u=noise(key),r=noise(key+13)
    const coast=k===1&&water
    if(coast){
     put(stone,point(s,8.68),0xdad9cd,.51,.21,.18,9,point(s).pitch)
     for(let a=-3;a<=3;a+=2)put(stone,point(s+a,8.68),0x616d7b,.49,.12,.76,.15)
     put(stone,point(s,8.74),0xb5b1a6,-1.88,.39,4.2,9.4)
    }else{
     const a=point(s+u*1.6,k*(9.18+u*.75))
     if(!water||u>.15){
      tree.place(n++,a.x,a.y+.12,a.z,(forest?12.6:10.6)+4.65*r,key)
      under(a,.193,2.9,3.2)
      put(stone,a,0x443c2d,.16,1.28,.07,1.28,a.pitch)
     }
     if(forest&&r>.26&&!eco){
      const q=point(s,k*(15+8*u))
      if(s<=base+185)tree.place(n++,q.x,q.y-.2,q.z,15+7*u,key+1)
     }
    }
    if(i%4===2||i%4===-2){
     const b=point(s,k*8.4)
     put(stone,b,0x424c50,3.83,.12,7.65,.12)
     put(stone,b,0x393f44,.45,.26,.8,.26)
     put(stone,point(s,k*7.48),0x465158,7.63,2,.082,.105,0,0,-k*.12)
     put(lit,point(s,k*6.48),night?0xffdd9a:0xccd5d7,7.72,.96,.12,.33)
     if(night)put(lit,point(s,k*6.48),0xfff6dc,7.64,.67,.08,.28)
    }
   }
   if(i%12===4||i%12===-8){
    for(let x=-6.95;x<=7;x+=.92){
     const p=point(s,x);put(decals,p,0xf1eddf,.018,.48,.023,3.45,p.pitch)
    }
    const p=point(s-3)
    put(decals,p,0xe4e1d5,.018,14,.02,.33,p.pitch)
    for(const k of [-1,1]){
     const a=point(s+1.8,k*8.27)
     put(stone,a,0x465454,3.1,.155,6.3,.155)
     put(stone,point(s+1.8,k*5.2),0x414446,6.1,6.32,.109,.125)
     put(stone,point(s+1.8,k*3.08),0x111d22,5.72,1.63,.59,.23)
     for(let j=-1;j<=1;j++)put(lights,point(s+1.66,k*3.08+j*.43),j===1?0x32ff96:0x253035,5.72,.27,.27,.08)
    }
   }
  }
  // Blocks have a glass podium, recessed shops, parapets and a separate tower.
  for(let i=Math.floor(base/28)-1;i<=Math.floor(base/28)+11;i++)for(const k of [-1,1]){
   if(water&&k>0)continue
   const s=28*i+11,key=i*1601+k*31+id*1307,u=noise(key),v=noise(key+69),r=noise(key+7)
   if(isTunnel(s)||forest&&u<.68)continue
   const h=(water||forest?11:27)+Math.floor(r*(water||forest?4:23))*3.5
   const x=k*(21+5*u),p=point(s,x),d=19+5*v,front=x-k*8.6
   const color=[0xe1f6ff,0xbbd1dc,0xefcdc2,0x97b3d7][Math.floor(r*4)]
   put(u>.35?glass:brick,p,color,h*.5-.7,16,h+6,d)
   put(brick,p,0xddd8d0,2.1,16.7,11,d+.3)
   put(stone,p,0xb9b8b0,h+2.65,16.25,.66,d+.2)
   put(stone,p,0x778083,h+4,10,2.9,d*.47)
   put(stone,point(s,front),0xddd7d1,4.9,1.25,.38,d)
   put(glass,point(s,front),0x9fb9c1,1.3,.35,6.2,d)
   for(const a of [-.49,-.25,0,.25,.49]){
    const e=point(s+a*d,front-k*.28)
    put(stone,e,0xe2ddcf,2,.54,6,.42)
   }
   if(u<.56){
    for(let j=2;j*3.6<h;j+=3){
     put(stone,p,0xa0aeb4,j*3.6,16.35,.26,d+.36)
    }
   }
   if(u>.45)for(const j of [-1,1])put(stone,point(s,k*(21+5*u)+j*7.54),0xb9c6cf,h*.5,.58,h+5,d+.25)
   put(boards[Math.floor(v*boards.length)],point(s,front-k*.74),null,4.22,.18,1.1,7.25)
   const back=point(s+11,x*2.26)
   put(r>.38?glass:brick,back,color,h*.57,24,h*1.21,25)
  }
  for(let i=Math.floor(base/260);i<=Math.floor(base/260)+1;i++){
   const s=i*260+77
   if(s<base-16||s>race.length-19||isTunnel(s))continue
   const j=race.splits.findIndex(stop=>stop.s>s)
   if(j<0)continue
   put(stone,point(s,8.12),0x596266,3.9,.17,7.85,.19)
   put(stone,point(s,4.35),0x7f8a91,6.88,7.6,.2,.23)
   put(signs[j],point(s-.2,2.65),null,6.72,6,1.5,.16)
  }
  tree.finish(n)
  for(const m of store){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
 }
 let old=-Infinity,low=false
 return (s,t,eco=false)=>{
  const base=Math.floor(s/8)*8
  if(base!==old||low!==eco){city(base,eco);old=base;low=eco}
  sea?.(s,t,point)
 }
}
