// Uploaded geometry is never treated as verified government data automatically.
export const MAX_FILE_BYTES=10*1024*1024;
export function validateGeoJSON(value){
  if(!value||value.type!=='FeatureCollection'||!Array.isArray(value.features)||!value.features.length)throw Error('비어 있지 않은 GeoJSON FeatureCollection을 선택하세요.');
  if(value.features.length>20000)throw Error('한 번에 최대 20,000개 객체까지 표시할 수 있어요.');
  if(value.crs&&!/CRS84|4326/i.test(value.crs.properties?.name||''))throw Error('WGS84(EPSG:4326, 경도·위도)로 변환한 자료가 필요합니다.');
  let count=0;const bounds=[[180,90],[-180,-90]];
  function position(p){if(!Array.isArray(p)||p.length<2||p.length>3||!p.every(Number.isFinite)||Math.abs(p[0])>180||Math.abs(p[1])>90)throw Error('좌표를 확인하세요. WGS84 경도·위도 순서만 지원합니다.');if(++count>200000)throw Error('좌표가 너무 많습니다. 영역을 나누거나 단순화해 주세요.');bounds[0][0]=Math.min(bounds[0][0],p[0]);bounds[0][1]=Math.min(bounds[0][1],p[1]);bounds[1][0]=Math.max(bounds[1][0],p[0]);bounds[1][1]=Math.max(bounds[1][1],p[1]);return p.slice();}
  function line(c,min){if(!Array.isArray(c)||c.length<min)throw Error('선 또는 면의 좌표 개수가 부족합니다.');return c.map(position);}
  function ring(c){const r=line(c,4),a=r[0],b=r.at(-1);if(a[0]!==b[0]||a[1]!==b[1])throw Error('면의 시작점과 끝점이 일치해야 합니다.');return r;}
  function list(c,fn){if(!Array.isArray(c)||!c.length)throw Error('빈 도형은 표시할 수 없습니다.');return c.map(fn);}
  function geometry(g){if(!g)throw Error('좌표가 없는 객체가 있습니다.');let c;switch(g.type){case 'Point':c=position(g.coordinates);break;case 'MultiPoint':c=list(g.coordinates,position);break;case 'LineString':c=line(g.coordinates,2);break;case 'MultiLineString':c=list(g.coordinates,x=>line(x,2));break;case 'Polygon':c=list(g.coordinates,ring);break;case 'MultiPolygon':c=list(g.coordinates,x=>list(x,ring));break;default:throw Error('점·선·면 GeoJSON만 지원합니다. GeometryCollection은 나누어 주세요.');}return {type:g.type,coordinates:c};}
  const features=value.features.map(f=>{if(f?.type!=='Feature')throw Error('Feature 형식이 올바르지 않습니다.');const props=f.properties||{};return {type:'Feature',properties:{label:String(props.name??props.NAME??props.명칭??props.부서명??'업로드 객체').slice(0,200)},geometry:geometry(f.geometry)};});
  // Catch swapped lat/lon and unrelated datasets before flying away from the project area.
  if(bounds[0][0]<124||bounds[1][0]>132||bounds[0][1]<33||bounds[1][1]>39)throw Error('대한민국 범위의 경도·위도 좌표인지 확인하세요. 좌표 순서가 반대일 수 있습니다.');
  return {data:{type:'FeatureCollection',features},bounds,count};
}
export function initOfficialData({getMap,getLeaf,isReady}){
  const $=id=>document.getElementById(id);if(!$('official-open'))return;
  let current=null,leafLayer=null,visible=true;
  const feedback=t=>$('official-status').textContent=t;
  $('official-open').onclick=()=>$('official-dialog').showModal();
  $('official-close').onclick=()=>$('official-dialog').close();
  function remove(){const map=getMap(),leaf=getLeaf();if(map){for(const id of ['official-points','official-lines','official-fill'])if(map.getLayer(id))map.removeLayer(id);if(map.getSource('official-upload'))map.removeSource('official-upload');}if(leafLayer&&leaf)leaf.removeLayer(leafLayer);leafLayer=null;}
  function draw(){if(!current||!isReady())return;remove();const map=getMap(),leaf=getLeaf();if(map){map.addSource('official-upload',{type:'geojson',data:current.data});map.addLayer({id:'official-fill',type:'fill',source:'official-upload',filter:['==',['geometry-type'],'Polygon'],paint:{'fill-color':'#e39127','fill-opacity':.3}});map.addLayer({id:'official-lines',type:'line',source:'official-upload',filter:['!=',['geometry-type'],'Point'],paint:{'line-color':'#a95600','line-width':3}});map.addLayer({id:'official-points',type:'circle',source:'official-upload',filter:['==',['geometry-type'],'Point'],paint:{'circle-color':'#d98215','circle-radius':6,'circle-stroke-width':2,'circle-stroke-color':'#fff'}});map.fitBounds(current.bounds,{padding:90,maxZoom:17});}else if(leaf){leafLayer=window.L.geoJSON(current.data,{style:{color:'#a95600',weight:3,fillColor:'#e39127',fillOpacity:.3},pointToLayer:(_f,ll)=>window.L.circleMarker(ll,{radius:6,color:'#a95600',fillOpacity:.8}),onEachFeature:(f,l)=>{const el=document.createElement('span');el.textContent=f.properties.label;l.bindPopup(el);}}).addTo(leaf);leaf.fitBounds(current.bounds.map(p=>[p[1],p[0]]),{padding:[60,60],maxZoom:17});}visible=true;$('official-toggle').textContent='자료 숨기기';$('official-toggle').setAttribute('aria-pressed','true');$('official-controls').hidden=false;$('official-badge').hidden=false;$('official-badge').textContent='업로드 자료 · 출처 미검증';}
  $('official-file').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{if(!isReady())throw Error('기본 지도가 준비된 뒤 다시 선택해 주세요.');if(file.size>MAX_FILE_BYTES)throw Error('10MB 이하 GeoJSON 파일을 선택하세요.');const next=validateGeoJSON(JSON.parse(await file.text()));current=next;draw();$('official-dataset').textContent=file.name;feedback(`${next.data.features.length.toLocaleString()}개 객체를 표시했습니다. 파일은 서버에 전송하지 않으며 새로고침하면 지워집니다.`);}catch(err){feedback(err instanceof SyntaxError?'JSON 문법을 확인하세요. SHP는 WGS84 GeoJSON으로 변환한 뒤 선택하세요.':err.message);}finally{e.target.value='';}};
  $('official-toggle').onclick=()=>{visible=!visible;const map=getMap(),leaf=getLeaf();if(map)for(const id of ['official-points','official-lines','official-fill'])map.setLayoutProperty(id,'visibility',visible?'visible':'none');if(leafLayer&&leaf){visible?leafLayer.addTo(leaf):leaf.removeLayer(leafLayer);}$('official-toggle').textContent=visible?'자료 숨기기':'자료 보이기';$('official-toggle').setAttribute('aria-pressed',String(visible));$('official-badge').hidden=!visible;};
  $('official-remove').onclick=()=>{remove();current=null;$('official-controls').hidden=true;$('official-badge').hidden=true;feedback('업로드 자료를 지웠습니다.');};
  return {redraw:draw};
}
