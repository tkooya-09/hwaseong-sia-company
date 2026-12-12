// OSM building and estate polygons with contained shop points. See data/retail/extra-signs.md.
let pending;
export function extraSigns(){
 return pending??=fetch('./data/retail/extra-signs.gz').then(async r=>{
  if(!r.ok)throw Error('간판 자료');
  return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
 }).catch(()=>({}));
}
export function attachSign(row,index,records){
 if(!records)return;
 const [estates,shops]=records;
 if(estates[index]&&!row.apartmentSign)row.apartmentSign=estates[index];
 for(const name of shops[index]||[]){
  if(row.streetShops?.some(s=>s.text===name)||row[3]?.[1]===name)continue;
  (row.businessNames??=new Set()).add(name);
 }
}
