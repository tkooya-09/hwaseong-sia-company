import {GEO_LOCATIONS} from './game/geo-locations.js';
export const CITY_BOUNDS=[[126.495,36.99],[127.175,37.325]]; // Camera padding around OSM relation 2409173; not the boundary itself.
export const CITY_CENTER=[126.835,37.1575];
export const CITY_VIEW={id:'',name:'화성시 전체',center:CITY_CENTER,zoom:10.5};
export const REGIONS=[
 {id:'dongtan',name:'동탄',center:[127.075,37.205],zoom:12.8},
 {id:'east',name:'병점·봉담',center:[126.966,37.216],zoom:12.5},
 {id:'south',name:'향남·남부',center:[126.912,37.098],zoom:11.8},
 {id:'west',name:'남양·서해안',center:[126.727,37.178],zoom:11.2}
]; // Navigation areas, not administrative districts.
const names={cityhall:'화성시청','ai-center':'AI혁신센터',gibae:'기배동 행정복지센터',stadium:'화성종합경기타운',tomb:'융건릉'};
export const PLACES=Object.entries(GEO_LOCATIONS).map(([id,p])=>({id,name:names[id],center:[p.lon,p.lat],zoom:id==='stadium'?16:17,interior:id!=='tomb',source:p.source,address:p.address})).concat([
 {id:'dongtan-lake',name:'동탄호수공원 일대',center:[127.105,37.171],zoom:15,source:'https://tour.hscity.go.kr/'},
 {id:'hwaseong-lake',name:'화성호 일대',center:[126.733,37.098],zoom:12,source:'https://tour.hscity.go.kr/NEW/1tour/nature11.jsp'},
 ...[
 ['dongtan-station','동탄역',127.097,37.200,16],['yeoul','여울공원',127.088,37.205,15],
 ['central-park','동탄 센트럴파크',127.06,37.205,15],['byeongjeom','병점',127.035,37.207,14],
 ['bongdam','봉담',126.95,37.22,14],['hyangnam','향남',126.92,37.13,14],
 ['namyang','남양',126.824,37.21,14],['saesol','새솔동',126.818,37.281,14],
 ['bibong','비봉',126.874,37.235,14],['maesong','매송',126.91,37.25,14],
 ['songsan','송산',126.739,37.217,14],['seosin','서신',126.708,37.166,14],
 ['mado','마도',126.773,37.205,14],['paltan','팔탄',126.904,37.162,14],
 ['jangan','장안',126.832,37.08,14],['ujeong','우정',126.815,37.09,14],
 ['yanggam','양감',126.946,37.082,14],['jeongnam','정남',126.972,37.16,14],
 ['jebudo','제부도',126.621,37.168,14],['gungpyeong','궁평항',126.682,37.116,15],
 ['gukhwado','국화도',126.559,37.06,14],['ipado','입파도',126.538,37.107,14]
 ].map(([id,name,lon,lat,zoom])=>({id,name:name+' 일대',center:[lon,lat],zoom,source:'https://www.openstreetmap.org/',approximate:true})),
 ...REGIONS.map(p=>({...p,name:p.name+' 권역',region:true}))
]);
export const MAP_STYLE='./data/twin-style.json';
export const TERRAIN_SOURCE={type:'raster-dem',url:'https://tiles.mapterhorn.com/tilejson.json',encoding:'terrarium',tileSize:512,maxzoom:12};
export const RASTER_TILES='https://tile.openstreetmap.org/{z}/{x}/{y}.png';
// Preserve real projected coordinates, footprints and metre-valued heights.
// render_height is a cartographic value; its presence does NOT prove a surveyed height.
export function configureStyle(style){
 const result=structuredClone(style);
 for(const l of result.layers){
  if(l.type==='symbol'&&l.layout?.['text-field'])l.layout['text-field']=['coalesce',['get','name:ko'],['get','name'],['get','ref'],''];
  if(l.id==='building-3d')Object.assign(l.paint,{'fill-extrusion-height':['coalesce',['get','render_height'],3],'fill-extrusion-base':['coalesce',['get','render_min_height'],0],'fill-extrusion-opacity':.92,'fill-extrusion-color':'#c9d5cc'});
 }
 return result;
}
export function inCityExtent(lon,lat){return Number.isFinite(lon)&&Number.isFinite(lat)&&lon>=CITY_BOUNDS[0][0]&&lon<=CITY_BOUNDS[1][0]&&lat>=CITY_BOUNDS[0][1]&&lat<=CITY_BOUNDS[1][1];}
export function initialView(search){const params=new URLSearchParams(search);const place=PLACES.find(p=>p.id===params.get('place'));const lon=Number(params.get('lon')),lat=Number(params.get('lat')),z=Number(params.get('zoom'));const point=params.has('lon')&&params.has('lat')&&inCityExtent(lon,lat);return {place:place||null,center:place?.center||(point?[lon,lat]:CITY_CENTER),zoom:place?.zoom||(point?Math.min(19,Math.max(10,z||16)):10.5),point:!place&&point};}
export function viewUrl(page,center,zoom=16){const [lon,lat]=center;if(!inCityExtent(lon,lat))return './'+page;return './'+page+'?'+new URLSearchParams({lon:lon.toFixed(6),lat:lat.toFixed(6),zoom:String(zoom)});}
export function providerLinks(center,name='화성시 지도 선택 위치'){
 const [lon,lat]=center;if(!inCityExtent(lon,lat))return null;
 const point=lat.toFixed(6)+','+lon.toFixed(6);
 return {kakao:'https://map.kakao.com/link/map/'+encodeURIComponent(name)+','+point,roadview:'https://map.kakao.com/link/roadview/'+point,google:'https://www.google.com/maps/@?'+new URLSearchParams({api:'1',map_action:'map',center:point,zoom:'17',basemap:'satellite'}),naver:'https://map.naver.com/p/search/'+encodeURIComponent(name==='화성시 지도 선택 위치'?point:'화성시 '+name.replace(/ 일대$| 권역$/g,''))};
}
export function interiorUrl(id){return PLACES.some(p=>p.id===id&&p.interior)?'./index.html?building='+encodeURIComponent(id)+'&from=twin':null;}
export function measurementText(m){return m>=1000?(m/1000).toFixed(2)+' km':Math.round(m)+' m';}
export function distanceMetres(a,b){const r=Math.PI/180,dlat=(b[1]-a[1])*r,dlon=(b[0]-a[0])*r,s=Math.sin(dlat/2)**2+Math.cos(a[1]*r)*Math.cos(b[1]*r)*Math.sin(dlon/2)**2;return 6371008.8*2*Math.atan2(Math.sqrt(s),Math.sqrt(Math.max(0,1-s)));}
export function lineDistance(points){return points.slice(1).reduce((d,p,i)=>d+distanceMetres(points[i],p),0);}
export function heightLabel(properties){const h=Number(properties.render_height);return Number.isFinite(h)&&h>0?`지도 표시 높이 ${h.toFixed(1)} m · 추정 포함`:'높이 자료 없음';}
