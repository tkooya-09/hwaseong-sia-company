// Records are keyed by a verified interior point, never nearest parcel or address.
const bins=new Map(),cell=(x,z)=>Math.floor(x/100)*10000+Math.floor(z/100)
export async function loadRegister(){
 try{
  const res=await fetch('./data/register84.json',{cache:'no-cache'})
  if(!res.ok)throw Error('표제부 파일')
  const {records}=await res.json()
  if(!Array.isArray(records))return -1
  bins.clear()
  for(const item of records){
   const [x,z,h,n]=item
   if(![x,z,h,n].every(Number.isFinite)||h<0||h>=1000||n<0||n>200||!Number.isInteger(n)||!(h||n))continue
   const k=cell(x,z)
   if(!bins.has(k))bins.set(k,[])
   bins.get(k).push(item)
  }
  return records.length
 }catch{return -1}
}
function inside(x,z,r){
 let ok=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[c,d]=r[j]
  if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))ok=!ok
 }
 return ok
}
export function applyRegister(row){
 if(!bins.size||row.register)return row
 const ring=row[0]
 if(!ring?.length)return row
 const xx=ring.map(p=>p[0]),zz=ring.map(p=>p[1])
 let match
 for(let i=Math.floor(Math.min(...xx)/100);i<=Math.floor(Math.max(...xx)/100);i++)
 for(let j=Math.floor(Math.min(...zz)/100);j<=Math.floor(Math.max(...zz)/100);j++){
  for(const item of bins.get(i*10000+j)||[]){
   const [x,z]=item
   // Optional geometry signature for a surveyed building in a mixed-use complex.
   const anchor=item[5]
   if(anchor&&(anchor[0]!==ring[0][0]||anchor[1]!==ring[0][1]||anchor[2]!==ring.length))continue
   if(!inside(x,z,ring)||row.holes?.some(h=>inside(x,z,h)))continue
   if(match)return row
   match=item
  }
 }
 if(match){
  const [,,height,floors,use]=match
  row.register={height,floors,use}
  row[1]=height||floors*3.15
 }
 return row
}
