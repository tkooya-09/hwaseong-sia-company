import {Window} from 'happy-dom';
import {sightPicker} from '../src/sight-picker.js';
import {driveSights as sights} from '../src/sights.js';
import assert from 'node:assert/strict';
const win=new Window({url:'https://example.org/dongtan.html'});
for(const name of ['document','location','window','Event','localStorage'])globalThis[name]=win[name];
globalThis.Option=function(label,value){const el=document.createElement('option');el.textContent=label;el.value=String(value);return el;};
document.body.innerHTML='<select><option value="">목적지</option><option value="0">동탄역</option></select>';
const select=document.querySelector('select'),destinations=[['동탄역',[127.097,37.2]]];
const picker=sightPicker({driver:{point:[127.096,37.197]},select,destinations,district:'dongtan'});
assert.equal(select.querySelectorAll('optgroup option').length,sights.length);
let count=0;
select.onchange=()=>count++;
for(const sight of sights){
 document.querySelector('#sight-quick').click();
 document.querySelector('[data-spot="'+sight.id+'"]').click();
 assert.equal(picker.local.get(Number(select.value)).id,sight.id);
 assert.equal(picker.wide(Number(select.value)),sight.district==="dongtan"?false:"ride");
 assert.equal(destinations[Number(select.value)][0],sight.name);
}
assert.equal(count,15);
document.querySelector('#sight-quick').click();
document.querySelector('#wide-map').checked=true;
document.querySelector('#jebu-drive').click();
assert.equal(picker.local.get(+select.value).id,'jebu');
assert.equal(picker.wide(+select.value),'ride');
assert.equal(count,sights.length+1);
assert.equal(location.search,'');
assert.equal(localStorage.length,0);
const area=document.getElementById("area-drive");
assert.equal(area.options.length,33);
for(const opt of Array.from(area.options).slice(1)){
 area.value=opt.value;area.dispatchEvent(new Event("change"));
 assert.equal(select.value,opt.value);assert.equal(picker.wide(+select.value),"ride");
 picker.progress(+select.value,1234);picker.arrive(+select.value);
 assert(document.getElementById("sight-hud").textContent.includes(opt.textContent));
}
assert.equal(count,sights.length+area.options.length);
const offices=document.getElementById("civic-drive");
assert.equal(offices.options.length,37);
const groups=[...offices.querySelectorAll('optgroup')].slice(1);
assert.deepEqual(groups.map(g=>[g.label,g.children.length]),[['만세구',11],['효행구',6],['병점구',6],['동탄구',10]]);
for(const group of groups)assert.equal(group.firstElementChild.textContent,group.label+'청');
assert.equal(new Set([...offices.options].filter(o=>o.textContent.endsWith('행정복지센터')).map(o=>o.textContent)).size,29);
for(const opt of Array.from(offices.options).slice(1)){
 offices.value=opt.value;offices.dispatchEvent(new Event("change"));
 assert.equal(select.value,opt.value);assert.equal(picker.wide(+select.value),"ride");
 picker.arrive(+select.value);assert(document.getElementById("sight-hud").textContent.includes(opt.textContent));
}
assert.equal(count,sights.length+area.options.length+offices.options.length-1);
document.querySelector("#sight-view")?.remove();
document.querySelector("#sight-quick").click();
const toggle=document.querySelector('#orgToggle');
toggle.click();
const orgRows=()=>[...document.querySelectorAll('#orgRows [data-spot]')];
assert.equal(orgRows().length,36);
const types=[...document.querySelectorAll('#orgTypes button')];
assert.equal(types.length,9);
for(const [i,b] of types.entries()){
 b.click();
 for(let p=0;p<10;p++){const more=document.querySelector('#orgRows > button');if(!more)break;more.click();}
 assert.equal(new Set(orgRows().map(x=>x.dataset.spot)).size,[296,111,51,34,12,35,21,7,25][i]);
}
types[1].click();
const query=document.querySelector('#orgQuery');
query.value='다올초';query.dispatchEvent(new Event('input'));
assert.equal(orgRows()[0].dataset.spot,'school-다올초등학교');
types[0].click();
query.value='협성대';query.dispatchEvent(new Event('input'));
assert.equal(orgRows().length,1);
orgRows()[0].click();
assert.equal(destinations[+select.value][0],'협성대학교');
assert.equal(picker.wide(+select.value),'ride');
document.querySelector("#sight-quick").click();
assert(document.querySelector('#orgPanel').hidden);
globalThis.fetch=async()=>({ok:true,json:async()=>({checked:Date.now(),available:{25:[12,312],361:[0,29],2:[0,157]}})});
document.querySelector("#parking-open").click();
await new Promise(resolve=>setTimeout(resolve,10));
assert(document.querySelector("#parking .full").textContent.includes("만차"));
assert(document.querySelector("#parking .free").textContent.includes("12 / 312"));
const outdoor=document.querySelector("[data-lot=park-115]");
assert(outdoor);
const lakeLot=Array.from(document.querySelectorAll("[data-lot]")).find(b=>b.textContent.includes("동탄호수공원(지하)"));
assert(outdoor.textContent.includes('대체 출발'));
outdoor.click();
assert.equal(picker.parkingAt(+select.value).portalId,25);
assert.equal(picker.wide(+select.value),"ride");
assert.equal(picker.parkingAt(+select.value).spaces,312);
picker.arrive(+select.value);
assert(document.querySelector("#lot-arrival").textContent.includes("동탄호수공원 산책하기"));
document.querySelector("#lot-arrival > button").click();
assert(document.querySelector("#sight-view iframe").src.includes("id=lake&walk=1"));
await win.happyDOM.close();
console.log('PASS: quick picker, 15 destinations, no visit credit for selection');
