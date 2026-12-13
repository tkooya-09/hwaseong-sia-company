// UVs for the non-interleaved, Y-up, single-buffer meshes exported by Sculta 0.4.6.
export function surface(k,c){
 if(k<10)return ['39677d','49798e','82b7c9','183f68','36434e','a9b2b4','ffdf9e','427588','76a7b8','86bdca','254875','233849','a8bec5','f6da97','ffbe48','dc4040'].includes(c)?null:'wall'
 if(k>=40&&k<65)return ['72b891','a2642e','edab33','ddcebf','d96473','101215','211d20','ffffff','e59285','eda332','b95e17','dc8422','eb9024','ede1bd','202d42','ffbc3e','efac9e','edb49c','e45042','d56f87'].includes(c)?null:'pile'
 if(k>=78&&k<90)return ["245431","427835","639641","8cab52","315c32","65914a","436f51","215f4a","548531","9cbc72"].includes(c)?"leaf":null
 if(k>=65&&k<90)return ['915331','745039','413932','ac7448','e1ddd0','716d64'].includes(c)?'wood':'leaf'
 return null
}
const cache=new Map()
export function photoURL(key){return new URL('./photos/'+key+'.jpg',import.meta.url)}
// Shift the photographic luminance toward white so the authored colour remains readable.
export async function detailMap(key){
 const res=await fetch(photoURL(key))
 if(!res.ok)throw Error('재질 사진을 읽지 못했습니다.')
 const img=await createImageBitmap(await res.blob())
 const canvas=document.createElement('canvas')
 canvas.width=img.width;canvas.height=img.height
 const ctx=canvas.getContext('2d')
 ctx.drawImage(img,0,0);img.close()
 const pixels=ctx.getImageData(0,0,canvas.width,canvas.height),data=pixels.data
 let sum=0,sq=0
 for(let i=0;i<data.length;i+=4){
  const y=.299*data[i]+.587*data[i+1]+.114*data[i+2]
  sum+=y;sq+=y*y
 }
 const mean=sum*4/data.length,sigma=Math.sqrt(Math.max(1,sq*4/data.length-mean*mean))
 for(let i=0;i<data.length;i+=4){
  const y=.299*data[i]+.587*data[i+1]+.114*data[i+2]
  data[i]=data[i+1]=data[i+2]=Math.max(133,226+(y-mean)/sigma*(key==='wall'?19:key==='pile'?10:26))
 }
 ctx.putImageData(pixels,0,0)
 const jpg=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.84))
 return new Uint8Array(await jpg.arrayBuffer())
}
function load(key){
 if(!cache.has(key))cache.set(key,detailMap(key).catch(e=>{cache.delete(key);throw e}))
 return cache.get(key)
}
export async function textured(bytes,k,get=load){
 if(k>=10&&(k<40||k>=90))return bytes
 const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.length),len=v.getUint32(12,true)
 const g=JSON.parse(new TextDecoder().decode(bytes.subarray(20,20+len)))
 const start=len+28,bin=bytes.subarray(start,start+g.buffers[0].byteLength)
 const chunks=[],textures=new Map()
 let length=0
 function add(a){
  const byteOffset=length
  chunks.push([length,a]);length+=Math.ceil(a.byteLength/4)*4
  return g.bufferViews.push({buffer:0,byteOffset,byteLength:a.byteLength})-1
 }
 chunks.push([0,bin]);length=Math.ceil(bin.length/4)*4
 g.images=[];g.textures=[]
 for(const m of g.materials){
  const key=surface(k,m.name.slice(1))
  if(!key)continue
  if(!textures.has(key)){
   const jpg=await get(key)
   const image=typeof jpg==='string'?{uri:jpg}:{bufferView:add(jpg),mimeType:'image/jpeg'}
   textures.set(key,g.textures.push({source:g.images.push(image)-1})-1)
  }
  m.pbrMetallicRoughness.baseColorTexture={index:textures.get(key)}
 }
 if(!g.images.length)return bytes
 function floats(i){
  const a=g.accessors[i],b=g.bufferViews[a.bufferView]
  if(a.componentType!==5126||a.type!=='VEC3'||b.byteStride&&b.byteStride!==12)throw Error('지원되지 않는 모형 좌표')
  return new Float32Array(bin.buffer,bin.byteOffset+(b.byteOffset||0)+(a.byteOffset||0),a.count*3)
 }
 for(const mesh of g.meshes)for(const p of mesh.primitives){
  if(!g.materials[p.material].pbrMetallicRoughness.baseColorTexture)continue
  const a=p.attributes,pos=floats(a.POSITION),normal=floats(a.NORMAL),bounds=g.accessors[a.POSITION]
  const span=bounds.max.map((x,i)=>Math.max(.00001,x-bounds.min[i]))
  const uv=new Float32Array(pos.length/3*2)
  for(let i=0,j=0;i<pos.length;i+=3){
   const x=(pos[i]-bounds.min[0])/span[0],y=(pos[i+1]-bounds.min[1])/span[1],z=(pos[i+2]-bounds.min[2])/span[2]
   const nx=Math.abs(normal[i]),ny=Math.abs(normal[i+1]),nz=Math.abs(normal[i+2])
   if(k<10){
    const u=nx>nz?2:0,t=ny>Math.max(nx,nz)?2:1
    uv[j++]=pos[i+u]/4;uv[j++]=-pos[i+t]/4
   }else{
    // Continuous oblique projection prevents a hard seam across the face.
    const repeat=k<65?2.4:1
    uv[j++]=repeat*(.87*x+.42*z);uv[j++]=repeat*(1-y+.35*z)
   }
  }
  a.TEXCOORD_0=g.accessors.push({bufferView:add(new Uint8Array(uv.buffer)),componentType:5126,count:uv.length/2,type:'VEC2'})-1
 }
 g.buffers[0].byteLength=length
 g.asset.extras={textures:'Poly Haven CC0 · '+[...textures.keys()].join(', ')}
 const json=new TextEncoder().encode(JSON.stringify(g)),n=Math.ceil(json.length/4)*4
 const result=new Uint8Array(28+n+length),out=new DataView(result.buffer)
 for(const [off,x] of [[0,0x46546c67],[4,2],[8,result.length],[12,n],[16,0x4e4f534a],[20+n,length],[24+n,0x004e4942]])out.setUint32(off,x,true)
 result.fill(32,20,20+n);result.set(json,20)
 for(const [off,a] of chunks)result.set(a,28+n+off)
 return result
}

// Reuse one decoded surface per scene. Start with a white texel until the photo arrives.
const maps=new Map()
export function gameMap(T,key,repeat=1){
 const id=key+':'+repeat
 if(maps.has(id))return maps.get(id)
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1
 const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,1,1)
 const tex=new T.CanvasTexture(canvas)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(repeat,repeat);tex.anisotropy=4
 tex.colorSpace=T.SRGBColorSpace
 maps.set(id,tex)
 load(key).then(jpeg=>createImageBitmap(new Blob([jpeg],{type:'image/jpeg'}))).then(img=>{
  canvas.width=img.width;canvas.height=img.height;ctx.drawImage(img,0,0);img.close()
  tex.dispose();tex.needsUpdate=true
 }).catch(err=>console.warn('사진 재질 로딩 실패',key,err))
 return tex
}
