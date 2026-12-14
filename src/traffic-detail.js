import {design} from '../sculta/live.js'

// Keep the working lamps, signal faces and moving gate on their original pivots.
export const fittings=[10,11,12,16,19]
const cache=new Map()
export function fitting(k){
 if(!cache.has(k)){
  const pieces=[]
  design({k,n:1,hd:true},(c,x,y,z,w,h,d,shape)=>{
   if(shape||((k===11||k===12)&&y>1.75))return
   pieces.push([c,x,y,z,w,h,d])
  })
  cache.set(k,pieces)
 }
 return cache.get(k)
}
