import {buildingFor,roomsFor,zonesFor} from './company-data.js';
import {GEO_LOCATIONS} from './game/geo-locations.js';
import {floorStyle,roomUse} from './building-design.js';
// Separate model geometry from geographical reference data. No live sensor values are invented.
export function buildingRecord(id){
 const b=buildingFor(id),geo=GEO_LOCATIONS[id];if(!b)return null;
 return {
  schemaVersion:1,id:'sia:building:'+id,name:b.name,
  model:{kind:'illustrative-interior',surveyed:false,liveData:false,layoutVersion:3},
  location:{address:geo.address,latitude:geo.lat,longitude:geo.lon,crs:'EPSG:4326',accuracy:'public-address-reference',source:geo.source,coordinatesSource:geo.coordinatesSource},
  floors:b.levels.map((label,index)=>({id:id+':floor:'+index,label,index,style:floorStyle(index).name,zoneCount:zonesFor(id,index).length,roomsPerZone:6})),
  rooms:roomsFor(id).map(r=>({id:id+':room:'+r.id,name:r.name,floor:r.floor,zone:r.zone,slot:r.slot,use:roomUse(r),sourceLocation:r.location,sourceFloor:r.sourceFloor??null}))
 };
}
