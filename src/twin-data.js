import {GEO_LOCATIONS} from './game/geo-locations.js';
export const CITY_BOUNDS=[[126.53,37.00],[127.18,37.36]]; // Viewing extent, not an administrative boundary.
const names={cityhall:'화성시청','ai-center':'AI혁신센터',gibae:'기배동 행정복지센터',stadium:'화성종합경기타운',tomb:'융건릉'};
export const PLACES=Object.entries(GEO_LOCATIONS).map(([id,p])=>({id,name:names[id],center:[p.lon,p.lat],zoom:id==='stadium'?16:17,interior:id!=='tomb',source:p.source,address:p.address})).concat([
 {id:'dongtan-lake',name:'동탄호수공원 일대',center:[127.105,37.171],zoom:15,source:'https://tour.hscity.go.kr/'},
 {id:'hwaseong-lake',name:'화성호 일대',center:[126.733,37.098],zoom:12,source:'https://tour.hscity.go.kr/NEW/1tour/nature11.jsp'}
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
export function initialView(search){const params=new URLSearchParams(search);const place=PLACES.find(p=>p.id===params.get('place'));return {place:place||null,center:place?.center||[126.90,37.20],zoom:place?.zoom||10.5};}
export function interiorUrl(id){return PLACES.some(p=>p.id===id&&p.interior)?'./index.html?building='+encodeURIComponent(id)+'&from=twin':null;}
export function measurementText(m){return m>=1000?(m/1000).toFixed(2)+' km':Math.round(m)+' m';}
export function distanceMetres(a,b){const r=Math.PI/180,dlat=(b[1]-a[1])*r,dlon=(b[0]-a[0])*r,s=Math.sin(dlat/2)**2+Math.cos(a[1]*r)*Math.cos(b[1]*r)*Math.sin(dlon/2)**2;return 6371008.8*2*Math.atan2(Math.sqrt(s),Math.sqrt(Math.max(0,1-s)));}
export function lineDistance(points){return points.slice(1).reduce((d,p,i)=>d+distanceMetres(points[i],p),0);}
export function heightLabel(properties){const h=Number(properties.render_height);return Number.isFinite(h)&&h>0?`지도 표시 높이 ${h.toFixed(1)} m · 추정 포함`:'높이 자료 없음';}
