// Keep original edge indices for surveyed facades. Only trim repeated points
// and immediate out-and-back spikes from the copy used for roof triangles.
export function roofOutline(ring){
 const same=(a,b)=>a[0]===b[0]&&a[1]===b[1]
 const clean=ring.filter((p,i)=>!same(p,ring[(i+1)%ring.length]))
 for(let i=0;clean.length>4&&i<clean.length;i++){
  if(!same(clean[i],clean[(i+2)%clean.length]))continue
  if(i===clean.length-1)clean.splice(0,2)
  else clean.splice(i,2)
  i=-1
 }
 return clean
}
