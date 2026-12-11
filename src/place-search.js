// One search box for the drive: road addresses, business names, building and apartment names and mapped places.
// Everything is local data already shipped with the site; an online VWorld lookup is only a fallback.
const toGeo=([x,z])=>[127.097+x/88600,37.2-z/111195];
export const normalize=value=>String(value||'').replace(/^경기도\s*/,'').replace(/^화성(?:특례)?시\s*/,'').replace(/^(동탄구|병점구|만세구|효행구)\s*/,'').replace(/[\s·,()]+/g,'').replace(/(?<!\d)-|-(?!\d)/g,'').toLowerCase();
const centroid=ring=>{let x=0,z=0;for(const p of ring){x+=p[0];z+=p[1];}return toGeo([x/ring.length,z/ring.length]);};
function inRing([x,y],ring){let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [xi,yi]=ring[i],[xj,yj]=ring[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c;}return c;}
const KIND_ORDER={주소:0,아파트:1,건물:2,장소:3,상호:4,목적지:1};

/**
 * @param data drive data (buildings, surveyPlaces, destinations)
 * @param addresses [[roadAddress,[lng,lat]]]
 * @param catalog {stores:[[name,roadAddress,buildingIndex]],apartments:{index:[estate,unit]}}
 * @param ring Hwaseong boundary [[lng,lat]] (optional): entries outside it are dropped
 */
export function buildPlaceIndex(data,addresses=[],catalog=null,ring=null){
 const rows=[],seen=new Set(),addressAt=new Map(addresses.map(([a,c])=>[normalize(a),c]));
 const add=(label,coords,kind,detail='')=>{
  if(!coords||!Number.isFinite(coords[0]))return;
  if(ring&&!inRing(coords,ring))return;
  const key=kind+'|'+normalize(label)+'|'+normalize(detail)+'|'+coords[0].toFixed(4)+','+coords[1].toFixed(4);if(seen.has(key))return;seen.add(key);
  rows.push({label,detail,coords,kind,key:normalize(label+detail),name:normalize(label)});
 };
 for(const [label,coords] of data.destinations||[])add(label,coords,'목적지');
 for(const [address,coords] of addresses)add(address,coords,'주소');
 data.buildings?.forEach((b,i)=>{
  const name=b[3]?.[1],kind=b[3]?.[0];
  if(b.apartmentSign?.[0])add(b.apartmentSign.filter(Boolean).join(' '),centroid(b[0]),'아파트');
  else if(name&&kind!=='apartments'&&!/^\d+$/.test(name))add(name,centroid(b[0]),'건물');
 });
 for(const [[x,z],name] of data.surveyPlaces||[])add(name,toGeo([x,z]),'장소');
 for(const [name,address,index] of catalog?.stores||[]){
  const building=index>=0?data.buildings?.[index]:null;
  add(name,building?centroid(building[0]):addressAt.get(normalize(address)),'상호',address||'');
 }
 return rows;
}

/** All words of the query must appear; exact and prefix matches and addresses come first. */
export function searchPlaces(rows,query,limit=12,origin=null){
 const words=String(query||'').trim().split(/\s+/).map(normalize).filter(Boolean);if(!words.length)return [];
 const whole=words.join(''),numeric=words.map(w=>/^\d+(-\d+)?$/.test(w)?new RegExp('(^|[^0-9-])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^0-9-])'):null);
 const hits=[];
 for(const row of rows){
  // Numbers (building numbers, 1-1) must match whole, so 1-1 never matches inside 31-12.
  if(!words.every((w,k)=>numeric[k]?numeric[k].test(row.key):row.key.includes(w)))continue;
  const rank=(row.name===whole?0:row.name.startsWith(whole)?1:row.key.includes(whole)?2:3)*10+(KIND_ORDER[row.kind]??5);
  const far=origin?Math.hypot((row.coords[0]-origin[0])*88600,(row.coords[1]-origin[1])*111195):row.label.length;
  hits.push([rank,far,row]);
 }
 hits.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 return hits.slice(0,limit).map(h=>origin?{...h[2],meters:Math.round(h[1])}:h[2]);
}

/** Online fallback (VWorld search API 2.0, JSONP). Resolves [] when unavailable. */
export function vworldSearch(query,{key,bbox,timeout=6000}={}){
 if(!key||typeof document==='undefined')return Promise.resolve([]);
 const calls=[['place',''],['address','road'],['address','parcel']];
 return calls.reduce((p,[type,category])=>p.then(found=>found.length?found:jsonp(type,category)),Promise.resolve([]));
 function jsonp(type,category){
  return new Promise(resolve=>{
   const cb='__vw'+Math.random().toString(36).slice(2),script=document.createElement('script');
   const done=items=>{clearTimeout(timer);delete window[cb];script.remove();resolve(items);};
   const timer=setTimeout(()=>done([]),timeout);
   window[cb]=res=>{try{done((res?.response?.result?.items||[]).map(it=>({label:it.title||it.address?.road||it.address?.parcel||query,detail:it.address?.road||it.address?.parcel||'',coords:[Number(it.point.x),Number(it.point.y)],kind:type==='place'?'장소':'주소'})).filter(r=>Number.isFinite(r.coords[0])))}catch{done([])}};
   const params=new URLSearchParams({service:'search',request:'search',version:'2.0',crs:'EPSG:4326',size:'10',page:'1',query:'화성시 '+query,type,format:'json',errorformat:'json',key,domain:location.hostname,callback:cb});
   if(category)params.set('category',category);if(bbox)params.set('bbox',bbox.join(','));
   script.src='https://api.vworld.kr/req/search?'+params;script.onerror=()=>done([]);document.head.append(script);
  });
 }
}
