// Both scenes retain the original building indices used by signs and navigation.
export const landColors={industrial:'#d3d3c9',parking:'#c9c9c0',farmland:'#b7bf89',orchard:'#99b384',allotments:'#b1c48d',construction:'#b5cf96',meadow:'#a5bf89',pitch:'#8ab59b',playground:'#d6bc9b'};

async function readSurvey(name){
 const response=await fetch('./data/district-survey/'+name);
 if(!response.ok)throw Error('구역 공간자료');
 return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
}

export async function loadSurvey(district){
 const survey=await readSurvey(district+'.json.gz');
 const parts=await Promise.all((survey.parts||[]).map(readSurvey));
 return {survey,parts}
}

export async function applyDistrictSurvey(data,district,prepared=loadSurvey(district)){
 const {survey,parts}=await prepared
 if(survey.original!==data.buildings.length)throw Error('건물 지도 버전');
 for(const [index,encoded] of survey.refined){
  const ring=data.buildings[index][0],offsets=atob(encoded);
  if(offsets.length!==ring.length)throw Error('건물 윤곽 버전');
  // Replace the ring instead of mutating coordinates shared with other features.
  data.buildings[index][0]=ring.map(([x,z],i)=>{
   const byte=offsets.charCodeAt(i);
   return [x+((byte>>4)-7)/10,z+((byte&15)-7)/10];
  });
 }
 for(const [ring,height,detail,holes] of survey.buildings.concat(...parts)){
  const building=[ring,height,0,detail];building.holes=holes;data.buildings.push(building);
 }
 for(const [index,color] of survey.roofs||[])data.buildings[index].roofColor=color;
 data.surveyLand=survey.land;data.surveyPlaces=survey.places;
}
