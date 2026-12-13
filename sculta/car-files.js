import {Vector3,Quaternion,Euler} from '../src/game/three.module.js'
// Shared by the studio's Walk clip and live pedestrians.
export function legAngles(s,p,effort=1){
 const step=Math.sin(p)*effort,z=s*.16*step,dy=.456-.032*step**2-.073*Math.max(0,s*Math.cos(p)*effort)**2
 const a=Math.hypot(.22,.018),b=Math.hypot(.236,.018)
 const knee=Math.acos(Math.min(1,(dy*dy+z*z-a*a-b*b)/(2*a*b)))
 const hip=-Math.atan2(z,dy)-Math.atan2(b*Math.sin(knee),a+b*Math.cos(knee))+Math.atan2(.018,.22)
 return [hip,knee-Math.atan2(.018,.22)-Math.atan2(.018,.236)]
}
// buildCar bakes each material batch in the same local coordinates.
export function glb(root){
 const chunks=[],g={asset:{version:'2.0',generator:'SIA Studio'},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[],buffers:[],bufferViews:[],accessors:[]}
 let offset=0
 function buffer(data,target,bounds={}){
  const bufferView=g.bufferViews.push({buffer:0,byteOffset:offset,byteLength:data.byteLength,target})-1
  chunks.push(new Uint8Array(data.buffer,data.byteOffset,data.byteLength))
  offset+=Math.ceil(data.byteLength/4)*4
  const vector=target===34962
  return g.accessors.push({bufferView,componentType:vector?5126:data.BYTES_PER_ELEMENT===2?5123:5125,count:data.length/(vector?3:1),type:vector?'VEC3':'SCALAR',...bounds})-1
 }
 for(const {geometry:o,material:m,name} of root.children){
  o.computeBoundingBox()
  const i=g.nodes.length,b=o.boundingBox
  g.scenes[0].nodes.push(i);g.nodes.push({name,mesh:i})
  const material={name,doubleSided:true,pbrMetallicRoughness:{baseColorFactor:[...m.color.toArray(),1],metallicFactor:m.metalness,roughnessFactor:m.roughness},emissiveFactor:m.emissive.toArray()}
  if(m.clearcoat){
   g.extensionsUsed=['KHR_materials_clearcoat']
   material.extensions={KHR_materials_clearcoat:{clearcoatFactor:m.clearcoat,clearcoatRoughnessFactor:m.clearcoatRoughness}}
  }
  g.materials.push(material)
  g.meshes.push({primitives:[{attributes:{POSITION:buffer(o.attributes.position.array,34962,{min:b.min.toArray(),max:b.max.toArray()}),NORMAL:buffer(o.attributes.normal.array,34962)},indices:buffer(o.index.array,34963),material:i}]})
  if(o.attributes.color)g.meshes[i].primitives[0].attributes.COLOR_0=buffer(o.attributes.color.array,34962)
 }
 // Preserve the static mesh coordinates for STL, with local pivots in glTF.
 if(root.userData.joints){
  const joints=root.userData.joints,ids={},unit=root.userData.figure.unit
  const diff=(a,b)=>a.map((x,i)=>x-b[i])
  g.scenes[0].nodes=[]
  for(const [name,{p,parent}] of Object.entries(joints)){
   const id=ids[name]=g.nodes.length
   g.nodes.push({name,children:[],translation:parent?diff(p,joints[parent].p):p})
   if(parent)g.nodes[ids[parent]].children.push(id)
   else g.scenes[0].nodes.push(id)
  }
  root.children.forEach((m,i)=>{
   const key=m.userData.joint
   g.nodes[i].translation=joints[key].p.map(x=>-x)
   g.nodes[ids[key]].children.push(i)
  })
  function samples(values,type,bounds){
   const data=new Float32Array(values),view=g.bufferViews.push({buffer:0,byteOffset:offset,byteLength:data.byteLength})-1
   chunks.push(new Uint8Array(data.buffer));offset+=data.byteLength
   return g.accessors.push({bufferView:view,componentType:5126,count:values.length/({SCALAR:1,VEC3:3,VEC4:4}[type]),type,...bounds})-1
  }
  const tau=2*Math.PI
  g.animations=['Idle','Walk','Wave'].map(name=>{
   const walk=name==='Walk',wave=name==='Wave',duration=walk?1.2:wave?2.5:5
   const times=Array.from({length:Math.round(duration*20)+1},(_,i)=>i/20)
   const input=samples(times,'SCALAR',{min:[0],max:[duration]}),channels=[],samplers=[]
   function track(key,path,fn){
    const values=times.flatMap(t=>fn(t*tau/duration,t))
    const output=samples(values,path==='rotation'?'VEC4':'VEC3')
    channels.push({sampler:samplers.length,target:{node:ids[key],path}})
    samplers.push({input,output,interpolation:'LINEAR'})
   }
   function turn(key,fn){
    track(key,'rotation',p=>new Quaternion().setFromEuler(new Euler(...fn(p))).toArray())
   }
   const sway=p=>Math.sin(p/2)**2
   turn('Head',p=>[.025*Math.sin(p*2),.07*Math.sin(p),wave?-.115*sway(p):.028*Math.sin(p)])
   if(walk)track('Body','translation',p=>[.013*Math.cos(p)*unit,(.56-.032*Math.sin(p)**2)*unit,0])
   else turn('Body',p=>[.015*Math.sin(p),.032*Math.sin(p),0])
   for(const side of ['L','R']){
    const s=side==='L'?1:-1
    if(!walk)track('Eye'+side,'scale',(_,t)=>[1,Math.min(1,Math.max(.1,Math.abs(t-(wave?1.35:4.9))*10)),1])
    if(wave&&s<0){
     turn('ShoulderR',p=>[-.34*sway(p),0,-1.62*sway(p)])
     turn('ElbowR',p=>[0,0,(-1.08+.38*Math.sin(4*p))*sway(p)])
    }else turn('Shoulder'+side,p=>[walk?s*.44*Math.sin(p):.04*Math.sin(p),0,s*.035])
    if(walk){
     // Solve the two leg links for a flat supporting foot and lifted swing foot.
     const angles=p=>legAngles(s,p)
     turn('Hip'+side,p=>[angles(p)[0],0,0])
     turn('Knee'+side,p=>[angles(p)[1],0,0])
     turn('Foot'+side,p=>[-angles(p).reduce((a,b)=>a+b),0,0])
    }
   }
   return {name,channels,samplers}
  })
 }
 g.buffers.push({byteLength:offset})
 const json=new TextEncoder().encode(JSON.stringify(g)),size=Math.ceil(json.length/4)*4
 const out=new Uint8Array(28+size+offset),v=new DataView(out.buffer)
 let pos=0
 function word(n){v.setUint32(pos,n,true);pos+=4}
 word(0x46546c67);word(2);word(out.length);word(size);word(0x4e4f534a)
 out.fill(32,pos,pos+size);out.set(json,pos);pos+=size
 word(offset);word(0x004e4942)
 chunks.forEach((c,i)=>out.set(c,pos+g.bufferViews[i].byteOffset))
 return out
}
export function stl(root){
 const count=root.children.reduce((n,m)=>n+m.geometry.index.count/3,0)
 const out=new DataView(new ArrayBuffer(84+50*count))
 out.setUint32(80,count,true)
 let j=84
 const a=new Vector3(),b=new Vector3(),c=new Vector3(),u=new Vector3(),v=new Vector3()
 for(const {geometry:g} of root.children){
  const p=g.attributes.position,i=g.index.array
  for(let l=0;l<i.length;l+=3){
   a.fromBufferAttribute(p,i[l]);b.fromBufferAttribute(p,i[l+1]);c.fromBufferAttribute(p,i[l+2])
   u.subVectors(b,a).cross(v.subVectors(c,a)).normalize()
   for(const point of [u,a,b,c])for(const x of point){out.setFloat32(j,x,true);j+=4}
   j+=2
  }
 }
 return out.buffer
}

