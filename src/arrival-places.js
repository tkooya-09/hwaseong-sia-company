import {facilities} from './facilities.js?v=school196';
import {visits} from './town-guide.js?v=school196';
import {civic} from './civic-places.js?v=school196';
import {westernDistricts} from './western-drive.js';
export const aliases={jebudo:'jebu',gungpyeong:'gung'};
export const publicPlaces=[...civic,...facilities,...visits.map(s=>({...s,area:true,description:"인근 도로 · 직접 걷기에서 주변 거리 탐방"})),...westernDistricts.flatMap(d=>d.places).filter(([id])=>!aliases[id]&&!civic.some(s=>s.id===id)).map(([id,name])=>({id,name,area:true}))];
