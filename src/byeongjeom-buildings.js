const folder='./data/byeongjeom-buildings/';

async function readFile(name,compressed){
 const response=await fetch(folder+name);
 if(!response.ok)throw Error('병점구 건물 자료 '+name);
 return compressed?new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json():response.json();
}

export async function loadDistrictBuildings(buildings){
 const manifest=await readFile('index.json',false);
 if(buildings.length!==manifest.original)throw Error('병점구 기본 지도 버전');
 const [labels,details,...parts]=await Promise.all([readFile('apartment-labels.json',false),...['details.gz',...manifest.parts].map(name=>readFile(name,true))]);
 const total=parts.reduce((count,part)=>count+part.length,buildings.length);
 if(total!==manifest.total)throw Error('병점구 건물 개수');
 for(const [id,[kind,name,height,holes]] of Object.entries(details)){
  const b=buildings[id];b[1]=height;b[3]=[kind,name];b.holes=holes;
 }
 for(const part of parts)for(const [ring,height,detail,holes] of part){
  const building=[ring,height,0,detail];building.holes=holes;buildings.push(building);
 }
 for(const [id,lines] of Object.entries(labels))buildings[id].apartmentSign=lines;
 // The public facility coordinate for 96-4 Tteokjeongol-ro falls inside this outline.
 const plaza=buildings[249];
 plaza[1]=27.2;plaza[3]=['retail','미라클 프라자'];plaza.stationShop=true;
}
