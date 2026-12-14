import {template} from './west-studio.js?v=build42'
self.onmessage=({data:{k,n}})=>{
 try{
  const {g,size}=template(k,n,true)
  const arrays={index:g.index.array}
  for(const name of ['position','normal','color'])arrays[name]=g.attributes[name].array
  self.postMessage({k,n,arrays,size:size.toArray()},Object.values(arrays).map(a=>a.buffer))
 }catch(e){self.postMessage({k,n,error:e.message})}
}
self.postMessage({loaded:true})
