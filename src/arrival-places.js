import {civic} from './civic-places.js';
import {westernDistricts} from './western-drive.js';
export const aliases={jebudo:'jebu',gungpyeong:'gung'};
export const publicPlaces=[...civic,...westernDistricts.flatMap(d=>d.places).filter(([id])=>!aliases[id]&&!civic.some(s=>s.id===id)).map(([id,name])=>({id,name,area:true}))];
