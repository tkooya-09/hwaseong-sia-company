import {Vector3} from '../src/game/three.module.js'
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
