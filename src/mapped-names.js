// Public business-register coordinates identify buildings, not individual shop entrances.
export async function readMappedNames(region, root='./'){
 const response=await fetch(root+'data/retail/'+region+'-names.json.gz');
 if(!response.ok)throw Error('상호 자료를 열 수 없습니다.');
 return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
}
export async function applyMappedNames(buildings,region,prepared=readMappedNames(region)){
 const catalog=await prepared;
 if(catalog.count!==buildings.length)throw Error('상호 자료의 건물 버전이 다릅니다.');
 for(const [index,label] of Object.entries(catalog.apartments))buildings[index].apartmentSign=label;
 for(const [name,,index] of catalog.stores){
  if(index<0)continue;
  const building=buildings[index];
  if(building.streetShops?.some(shop=>shop.name===name||shop.text===name))continue;
  (building.businessNames??=new Set()).add(name);
 }
 return catalog.stores
}

// Group many tenants on directory panels. Each panel uses one atlas tile.
export function businessPanels(building,signs){
 if(!building.businessNames?.size)return;
 const [ring,h]=building,names=[...building.businessNames],edges=[];
 for(let i=0;i<ring.length;i++){
  const a=ring[i],b=ring[(i+1)%ring.length],length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  if(length>=3)edges.push({a,b,length});
 }
 edges.sort((a,b)=>b.length-a.length);
 if(edges.length>1&&edges[0].a===building.shopEdge)edges.shift()
 if(!edges.length)return;
 const groups=Array.from({length:Math.ceil(names.length/3)},(_,i)=>names.slice(i*3,i*3+3));
 const used=edges.slice(0,Math.min(4,groups.length));
 for(let i=0;i<used.length;i++){
  const {a,b,length}=used[i],panels=groups.filter((_,j)=>j%used.length===i);
  const columns=Math.min(panels.length,Math.max(1,Math.floor(length/5))),rows=Math.ceil(panels.length/columns);
  const top=Math.min(h-.2,Math.max(4.8,h*.8)),height=Math.min(2.25,(top-.5)/rows);
  panels.forEach((lines,j)=>{
   const col=j%columns,offset=(col+.5)/columns,width=Math.min(11,length*.94/columns);
   const point=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
   signs.push({front:[...point(offset-width/(2*length)),...point(offset+width/(2*length))],ring,h,name:lines[0],lines,boardH:height*.95,boardY:top-height*(1+Math.floor(j/columns)),outset:.85});
  });
 }
}
