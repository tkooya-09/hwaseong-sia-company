// OSM relation 2409173, retrieved 2026-12-10. Never use this as a surveyed boundary.
export async function addCityBoundary(map,leaf){
 try {
  const response=await fetch('./data/hwaseong-boundary.geojson');
  if(!response.ok)throw Error('boundary unavailable');
  const data=await response.json();
  if(data.type!=='Feature'||data.geometry?.type!=='Polygon')throw Error('invalid boundary');
  if(map){
   const outside={type:'Feature',properties:{},geometry:{type:'Polygon',coordinates:[[[124,35],[130,35],[130,39],[124,39],[124,35]],data.geometry.coordinates[0]]}};
   map.addSource('city-outside',{type:'geojson',data:outside});
   map.addLayer({id:'city-outside',type:'fill',source:'city-outside',paint:{'fill-color':'#193e39','fill-opacity':0.5}});
   map.addSource('city-boundary',{type:'geojson',data});
   map.addLayer({id:'city-boundary-glow',type:'line',source:'city-boundary',paint:{'line-color':'#fff8d6','line-width':7,'line-opacity':0.85}});
   map.addLayer({id:'city-boundary',type:'line',source:'city-boundary',paint:{'line-color':'#b26d20','line-width':2.5}});
  }else if(leaf&&window.L?.geoJSON){window.L.geoJSON(data,{interactive:false,style:{color:'#b26d20',weight:3,fillOpacity:0.04}}).addTo(leaf);}
  return true;
 }catch(error){console.warn('City boundary:',error.message);return false;}
}
