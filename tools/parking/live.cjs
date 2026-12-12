// Only expose public occupancy counts. The source does not supply an observation timestamp.
function counts(rows){
 const result={};
 for(const {PARKING_ID:id,OPEN_YN:open,CELL_CNT:total,PARK_COUNT:free} of rows){
  if(open==='Y'&&Number.isInteger(id)&&Number.isInteger(total)&&total>0&&Number.isInteger(free)&&free>=0&&free<=total)result[id]=[free,total];
 }
 return result;
}
module.exports=async function(req,res){
 res.setHeader('Access-Control-Allow-Origin','https://tkooya-09.github.io');
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='GET'||req.url.includes('?'))return res.status(400).end();
 try{
  const response=await fetch('https://smartparking.hscity.go.kr/api/parking/map.json',{signal:AbortSignal.timeout(7000)});
  if(!response.ok)throw Error();
  const available=counts((await response.json()).parkingMapList);
  if(!Object.keys(available).length)throw Error();
  res.setHeader('Vercel-CDN-Cache-Control','public, max-age=60');
  return res.status(200).json({checked:Date.now(),available});
 }catch{return res.status(503).json({available:{}});}
};
module.exports.counts=counts;
