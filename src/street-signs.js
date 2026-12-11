// Korean neighbourhood-commercial signage for buildings without photographed shopfronts.
// Names are generic trade categories with invented prefixes (no real tenants, brands or logos):
// the scene shows what such a street looks like, not who rents each unit.
const GROUND=[
 ['약국','#1f8a4c','#ffffff'],['편의점','#1d6fb3','#ffffff'],['카페','#3b2a20','#f3e2c2'],['베이커리','#f4e6cf','#7a3f17'],
 ['치킨','#f2c230','#b3261e'],['분식','#e94e3c','#ffffff'],['김밥','#ffffff','#d23a2a'],['국밥','#2c2a28','#f2d79a'],
 ['중화요리','#b5121b','#ffd966'],['숯불구이','#1e1e1e','#ff8a3d'],['초밥','#f6f1e6','#173f6b'],['생맥주','#14365a','#ffd34d'],
 ['공인중개사','#0f5c7a','#ffffff'],['미용실','#f7d6e0','#8a2c4f'],['네일','#fbe6ef','#a3315f'],['세탁소','#e8f3fb','#1b5d8c'],
 ['정육점','#9e1b1b','#ffffff'],['반찬가게','#fff6dc','#6b4a12'],['꽃집','#eaf6e4','#2f6b2a'],['안경원','#ffffff','#1b3d6d'],
 ['휴대폰','#ff6a00','#ffffff'],['문구','#fff2a8','#3a3a3a'],['과일','#ffe8d6','#c0392b'],['떡집','#fdf3e1','#8c4a1f'],
 ['동물병원','#e3f4f1','#17766b'],['아이스크림','#fde2ec','#c2185b'],['마트','#0d7a3e','#ffffff'],['수선','#ffffff','#5d4037']
];
const UPPER=[
 ['수학학원','#203a70','#ffffff'],['영어학원','#0c5ca8','#ffffff'],['피아노','#ffffff','#7a3d8f'],['태권도','#c8102e','#ffffff'],
 ['내과','#ffffff','#1d5fa8'],['치과','#ffffff','#0f8a8a'],['소아청소년과','#ffffff','#e0602f'],['한의원','#6b3e1f','#f6e7c8'],
 ['정형외과','#ffffff','#2c5aa0'],['피부과','#fff0f3','#b0306a'],['이비인후과','#ffffff','#1f7a4d'],['안과','#ffffff','#174f8c'],
 ['스터디카페','#222831','#f9d56e'],['필라테스','#f3ece4','#6d4c41'],['헬스','#111111','#f5c400'],['요가','#eef5ea','#3d6b35'],
 ['키즈카페','#fff3c4','#e65100'],['독서실','#1f3b2d','#ffffff'],['노래연습장','#2a0a4a','#ff5fd2'],['세무회계','#ffffff','#263238'],
 ['법무사','#ffffff','#37474f'],['코딩학원','#0f2027','#4fc3f7'],['미술학원','#fffde7','#e64a19'],['논술','#ffffff','#2e7d32']
];
// Other building types. Names are generic (no real tenants); apartment numbers are painted on gable walls.
const VILLA_PRE=['그린','하늘','e편한','삼성','청솔','대원','한빛','늘푸른','동산','현대'],VILLA_SUF=['빌라','하우스','맨션','빌'];
const VILLA=VILLA_PRE.flatMap(p=>VILLA_SUF.map(sfx=>[p+sfx,'#f3efe4','#5a4632']));
const CHURCH=['새생명교회','은혜교회','사랑교회','소망교회','하늘교회','동탄교회'].map(n=>[n,'#ffffff','#1f3f8a']);
const KINDER=['햇살어린이집','숲속어린이집','꿈나무어린이집','새싹유치원','별빛유치원','무지개어린이집'].map(n=>[n,'#fff6d6','#e0602f']);
const FACTORY=['한성산업','대진정밀','동탄테크','화성물류센터','성우기계','우진식품','한국부품','세진전자','태광금속','신영포장'].map(n=>[n,'#1d3b57','#ffffff']);
const FACILITY=['관리사무소','경로당','작은도서관','주민공동시설','피트니스','어린이집'].map(n=>[n,'#2f6b4f','#ffffff']);
const DONG=Array.from({length:40},(_,k)=>[(101+k)+'동','paint','#3d4b50']);
const PREFIX=['','','','새봄','햇살','푸른','다온','라온','바른','하늘','동탄','오산천','숲속','새솔','한빛','늘봄','튼튼','미소','온누리','초록'];

const hash=n=>{n=Math.imul(n^61,0x45d9f3b);n^=n>>>15;n=Math.imul(n,0x27d4eb2d);return (n^n>>>15)>>>0;};
const pick=(list,seed)=>list[seed%list.length];
// Four name variants per trade keep the shared atlas small (one texture for every block).
const VARIANTS=4;
const variantName=(name,ci,v)=>{const p=PREFIX[(ci*7+v*5)%PREFIX.length];return p&&name.length<6?p+' '+name:name;};
const label=(list,seed)=>{const ci=seed%list.length,[name,background,ink]=list[ci],v=hash(seed+7)%VARIANTS;return {name:variantName(name,ci,v),retail:{background,ink}};};
const pickList=(list,seed)=>label(list,seed);

/**
 * @param building [ring,h,flag,detail,...] from dongtan-game data
 * @param index building index (stable seed)
 * @param push receives sign entries in the renderer's format
 * @returns number of signs added
 */
export function genericSigns(building,index,push,budget){
 const [ring,h,flag,detail]=building,kind=detail?.[0];
 // Buildings with recorded business names (public register) show those real names instead of examples.
 if(building.streetShops?.length||building.stationShop||building.businessNames?.size||budget<=0)return 0;
 const commercial=['commercial','retail','office','hotel','hospital','supermarket'].includes(kind);
 const mixed=kind==='yes';
 if(!commercial&&!(mixed&&h>=6&&h<=22))return 0;
 if(h<4.5)return 0;
 const edges=ring.map((p,j)=>{const q=ring[(j+1)%ring.length];return {a:p,b:q,len:Math.hypot(q[0]-p[0],q[1]-p[1])};});
 const longest=Math.max(...edges.map(e=>e.len));if(longest<7)return 0;
 // Commercial blocks front streets on several sides: every wall of 9 m+ gets ground boards, the two longest also upper-floor boards.
 const faces=edges.filter(e=>e.len>=7&&(e.len===longest||(commercial&&e.len>=9))).sort((p,q)=>q.len-p.len).slice(0,commercial?4:1);
 const named=!!detail?.[1],levels=Math.max(1,Math.floor(h/3.4));let added=0,seed=hash(index*131+17);
 const seg=(e,t0,t1)=>{const dx=(e.b[0]-e.a[0])/e.len,dz=(e.b[1]-e.a[1])/e.len;return [e.a[0]+dx*t0,e.a[1]+dz*t0,e.a[0]+dx*t1,e.a[1]+dz*t1];};
 for(const [fi,e] of faces.entries()){
  // Ground floor: one board per bay above the shop doors.
  const bays=Math.max(1,Math.min(commercial?4:2,Math.floor(e.len/6.5)));
  for(let k=0;k<bays&&added<budget;k++){
   const w=e.len/bays,s=pickList(GROUND,hash(seed+k*7+fi*31));
   push({front:seg(e,k*w+w*.07,(k+1)*w-w*.07),h,ring,...s,boardY:3.02,boardH:.82,outset:.24});added++;
  }
  if(fi>1||(!commercial&&!mixed))continue;
  // Upper floors: one long board per floor, the typical stacked-sign facade of a Korean 근린상가.
  const top=Math.min(levels,commercial?(h>32?3:6):3);
  for(let f=named?3:2;f<=top&&added<budget;f++){
   const s=pickList(UPPER,hash(seed+f*13+fi*29));
   const width=e.len*(.55+(hash(seed+f)%30)/100),off=(e.len-width)*((hash(seed+f*5)%100)/100);
   push({front:seg(e,off,off+width),h,ring,...s,boardY:(f-1)*3.4+1.05,boardH:.72,outset:.2});added++;
  }
  // Vertical blade sign at the corner of the main face.
  if(fi===0&&levels>=3&&added<budget){
   const s=pickList(UPPER,hash(seed+99)),bh=Math.min(3.4*Math.min(levels-1,3)-.6,h-4.6);
   if(bh>2){const [x,z]=seg(e,.9,1);push({front:[x,z,x,z],h,ring,...s,blade:{y:4.1,height:bh,depth:.85,dir:[(e.b[0]-e.a[0])/e.len,(e.b[1]-e.a[1])/e.len]}});added++;}
  }
 }
 return added;
}

/** One shared canvas atlas: every wall-sign and blade-sign label, drawn once. */
export function signAtlas(T){
 const cells=[];
 for(const [list,blade] of [[GROUND,false],[UPPER,false],[UPPER,true]])list.forEach(([name,background,ink],ci)=>{for(let v=0;v<VARIANTS;v++)cells.push({name:variantName(name,ci,v),background,ink,blade})});
 for(const list of [VILLA,CHURCH,KINDER,FACTORY,FACILITY,DONG])for(const [name,background,ink] of list)cells.push({name,background,ink,blade:false});
 const unique=new Map();for(const c of cells)unique.set(c.name+(c.blade?'|b':'|w'),c);
 const list=[...unique.values()],cols=list.length>480?16:8,rows=Math.ceil(list.length/cols),W=256,H=64;
 const cv=document.createElement('canvas');cv.width=cols*W;cv.height=rows*H;const g=cv.getContext('2d'),index=new Map();
 list.forEach((c,i)=>{
  const col=i%cols,row=Math.floor(i/cols),a=col*W,b=row*H;
  if(c.background==='paint'){g.fillStyle=c.ink;g.textAlign='center';g.textBaseline='middle';g.font='900 50px "Malgun Gothic","Noto Sans KR",system-ui';g.fillText(c.name,a+W/2,b+H/2+3,W-30);index.set(c.name+'|w',[col/cols,1-(row+1)/rows,(col+1)/cols,1-row/rows]);return;}
  g.fillStyle=c.background;g.fillRect(a,b,W,H);g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=3;g.strokeRect(a+1.5,b+1.5,W-3,H-3);
  g.fillStyle=c.ink;g.textAlign='center';g.textBaseline='middle';
  if(c.blade){
   const chars=[...c.name.replace(/\s/g,'')],n=chars.length,size=Math.min(44,(W-20)/n);
   g.font='900 '+size+'px "Malgun Gothic","Noto Sans KR",system-ui';
   chars.forEach((ch,k)=>{g.save();g.translate(a+10+size*(k+.5)+(W-20-size*n)/2,b+H/2);g.rotate(-Math.PI/2);g.fillText(ch,0,2);g.restore();});
  }else{
   g.font='900 40px "Malgun Gothic","Noto Sans KR",system-ui';g.fillText(c.name,a+W/2,b+H/2+2,W-22);
  }
  index.set(c.name+(c.blade?'|b':'|w'),[col/cols,1-(row+1)/rows,(col+1)/cols,1-row/rows]);
 });
 const texture=new T.CanvasTexture(cv);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
 return {texture,uv:(name,blade)=>index.get(name+(blade?'|b':'|w')),count:list.length};
}

const fixed=(list,seed)=>{const [name,background,ink]=list[seed%list.length];return {name,retail:{background,ink}};};
function frame(ring){
 const edges=ring.map((p,j)=>{const q=ring[(j+1)%ring.length];return {a:p,b:q,len:Math.hypot(q[0]-p[0],q[1]-p[1])};}).filter(e=>e.len>.3);
 const main=edges.reduce((m,e)=>e.len>m.len?e:m,edges[0]),ax=[(main.b[0]-main.a[0])/main.len,(main.b[1]-main.a[1])/main.len];
 let s0=Infinity,s1=-Infinity,t0=Infinity,t1=-Infinity;for(const [x,z] of ring){const s=x*ax[0]+z*ax[1],t=-x*ax[1]+z*ax[0];s0=Math.min(s0,s);s1=Math.max(s1,s);t0=Math.min(t0,t);t1=Math.max(t1,t);}
 return {edges,main,long:s1-s0,short:t1-t0};
}
const segOf=(e,f0,f1)=>{const dx=(e.b[0]-e.a[0])/e.len,dz=(e.b[1]-e.a[1])/e.len;return [e.a[0]+dx*e.len*f0,e.a[1]+dz*e.len*f0,e.a[0]+dx*e.len*f1,e.a[1]+dz*e.len*f1];};
/**
 * Every remaining building type gets the sign it would usually carry in Korea.
 * Returns {count, cross} — cross: roof point for a church cross.
 */
export function buildingSigns(building,index,push,budget,{hasApartmentSign=false,named=false}={}){
 const [ring,h,flag,detail]=building,kind=detail?.[0]||'none';
 if(budget<=0)return {count:0};
 const commercialDone=genericSigns(building,index,push,budget);if(commercialDone)return {count:commercialDone};
 if(hasApartmentSign||building.streetShops?.length||building.stationShop||building.businessNames?.size)return {count:0};
 const {edges,main,long,short}=frame(ring),seed=hash(index*977+3);if(!main||main.len<4)return {count:0};
 const gables=[...edges].filter(e=>e.len>=6).sort((p,q)=>p.len-q.len).slice(0,2);
 const paintNumber=()=>{const s=fixed(DONG,seed),bh=Math.min(2.6,Math.max(1.6,h*.06));let n=0;
  for(const e of gables){if(e.len<6||h<12)continue;push({front:segOf(e,.2,.8),h,ring,...s,boardY:h-bh-2.2,boardH:bh,outset:.06});n++;}return n;};
 const plate=(list,y,bh,width=3.6)=>{if(named)return 0;const s=fixed(list,seed),f=Math.min(.5,width/main.len/2);push({front:segOf(main,.5-f,.5+f),h,ring,...s,boardY:Math.min(y,h-bh-.3),boardH:bh,outset:.18});return 1;};
 let count=0,cross=null;
 switch(kind){
  case 'apartments':count=paintNumber();break;
  case 'residential':case 'terrace':case 'semidetached_house':case 'house':case 'detached':case 'dormitory':
   if(h>=6)count=plate(VILLA,3.7,.62,3.2);break;
  case 'church':count=plate(CHURCH,Math.min(5,h*.6),.95,6);cross=centroid(ring);break;
  case 'kindergarten':count=plate(KINDER,Math.min(4.2,h*.6),.9,6);break;
  case 'industrial':case 'warehouse':count=plate(FACTORY,Math.min(h-1.6,6.5),1.3,10);break;
  case 'none':{
   // Untagged in the map data: read the footprint. Long thin slabs are apartment blocks, small ones villas, the rest shops.
   const slab=long/Math.max(1,short)>=2.2&&short<=18;
   if(h>=22||(h>=15&&slab))count=paintNumber();
   else if(h<15&&long*short<260)count=plate(seed%9===0?FACILITY:VILLA,3.7,.62,3.2);
   else count=genericSigns([ring,h,0,['yes'],...building.slice(4)],index,push,budget);
   break;
  }
 }
 return {count,cross};
}
function centroid(ring){let x=0,z=0;for(const p of ring){x+=p[0];z+=p[1];}return [x/ring.length,z/ring.length];}

/**
 * Ground-floor boards with the building's recorded business names (public register).
 * The register locates a business in a building, not a unit, so bays are filled in list order.
 */
export function realNameBoards(building,index,push,budget){
 const names=building.businessNames?[...building.businessNames]:[];if(!names.length||budget<=0)return 0;
 const [ring,h]=building;if(h<3.6)return 0;
 // At most four boards per building, one on each of its four longest walls (so the street side always gets one), so a block's budget reaches every building.
 const edges=ring.map((p,j)=>{const q=ring[(j+1)%ring.length];return {a:p,b:q,len:Math.hypot(q[0]-p[0],q[1]-p[1])};}).filter(e=>e.len>=6).sort((p,q)=>q.len-p.len).slice(0,4);
 let k=0;budget=Math.min(budget,4);
 for(const e of edges){
  const bays=1;const dx=(e.b[0]-e.a[0])/e.len,dz=(e.b[1]-e.a[1])/e.len,w=e.len/bays;
  for(let j=0;j<bays&&k<names.length&&k<budget;j++,k++){
   const name=names[k].length>12?names[k].slice(0,12):names[k],[,background,ink]=GROUND[hash(index*31+k*7)%GROUND.length];
   const t0=j*w+w*.07,t1=(j+1)*w-w*.07;
   push({front:[e.a[0]+dx*t0,e.a[1]+dz*t0,e.a[0]+dx*t1,e.a[1]+dz*t1],h,ring,name,retail:{background,ink},boardY:3.02,boardH:.82,outset:.26});
  }
 }
 return k;
}
