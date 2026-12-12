import {facilities} from '../src/facilities.js';
import assert from 'node:assert/strict';
import {architecture,palettes,streetElevation} from '../src/public-architecture.js';
import {civic} from '../src/civic-places.js';
import {sights} from '../src/sights.js';
import {closeDetails} from '../src/walk-details.js';
import * as T from '../src/game/three.module.js';
const valid=(...args)=>assert.ok(args.flat().every(a=>typeof a!=='number'||Number.isFinite(a)));
for(const site of [...civic,...facilities]){
 assert.ok(palettes[site.id]);
 let panels=0;
 streetElevation(site.id,24,14,(color,coords,d)=>{valid(...coords,d);panels++;});
 assert.ok(panels>10);
 if(site.id==='stadium')continue;
 const labels=[];
 architecture(site,{box:valid,line:valid,ball:valid,disk:valid,roof:valid,textSign:(label,...args)=>{labels.push(label);valid(...args);}});
 assert.ok(labels.includes(site.name));
}
for(const s of sights){
 const scene=new T.Scene(),anim=[];
 let count=0;
 const shape=(...args)=>{valid(...args);count++;};
 closeDetails(s.id,{box:shape,rock:shape,cyl:shape,ball:shape,line:shape,disk:shape,scene,anim,rand:()=>.42});
 for(const f of anim)f(.56);
 assert.ok(count>10,s.id);
}
console.log(civic.length+facilities.length,'public sites,',sights.length,'tourist scenes');
