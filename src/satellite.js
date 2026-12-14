// CC BY 4.0 EOxCloudless 2016/17. Project WMTS Web Mercator edges to the game's local metre grid.
const lon=(x,n)=>x/n*360-180
const lat=(y,n)=>Math.atan(Math.sinh(Math.PI*(1-2*y/n)))*180/Math.PI
export function edges(x,y,z){
 const n=2**z
 return [(lon(x,n)-127.097)*88600,(37.2-lat(y,n))*111195]
}
export const credit='<a href="https://cloudless.eox.at" target="_blank" rel="noopener">EOxCloudless</a> by <a href="https://eox.at" target="_blank" rel="noopener">EOX IT Services GmbH</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a><br>Contains modified Copernicus Sentinel data 2016 &amp; 2017 · 게임용 재투영'
const layers=[]
const observers=new Set()
let started=false
export function satellite(notify){
 observers.add(notify)
 if(started){for(const tile of layers)notify(tile);return}
 started=true
 const queue=[]
 // First cover the city, then its surroundings. These are display tiles only.
 for(const [z,left,top,cols,rows] of [[9,434,197,5,4],[11,1743,794,5,4]]){
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const x=left+i,y=top+j
   const [a,b]=edges(x,y,z),[u,v]=edges(x+1,y+1,z)
   const distance=Math.hypot((a+u)/2+22500,(b+v)/2-4500)
   queue.push({x,y,z,a,b,u,v,rank:distance+(z===11?45500:0)})
  }
 }
 queue.sort((a,b)=>a.rank-b.rank)
 function next(){
  const tile=queue.shift()
  if(!tile)return
  const {x,y,z}=tile
  const image=new Image()
  image.crossOrigin='anonymous';image.referrerPolicy='no-referrer'
  image.onload=()=>{
   tile.image=image;layers.push(tile)
   for(const fn of observers)fn(tile)
   next()
  }
  image.onerror=next
  image.src='https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/'+z+'/'+y+'/'+x+'.jpg'
 }
 for(let i=0;i<4;i++)next()
}
export function satelliteMesh(T,group,terrain){
 let count=0
 satellite(({image,a,b,u,v,z})=>{
  const tex=new T.Texture(image)
  tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true
  const mat=new T.MeshBasicMaterial({map:tex,toneMapped:false,depthWrite:false,fog:false})
  const mesh=new T.Mesh(new T.PlaneGeometry(u-a,v-b),mat)
  mesh.rotation.x=-Math.PI/2;mesh.position.set((a+u)/2,-.4,(b+v)/2)
  mesh.renderOrder=z===9?-8.8:-8.6
  group.add(mesh);count++
 })
 const caption=document.createElement('div')
 caption.id='satSources';caption.innerHTML=credit
 caption.style.cssText='position:fixed;z-index:6;bottom:calc(var(--base,12px) + 74px);left:8px;max-width:min(62vw,340px);padding:4px 6px;border-radius:6px;background:#112a37d9;color:#fff;font:10px/1.25 system-ui'
 caption.querySelectorAll('a').forEach(a=>a.style.color='white')
 caption.hidden=true;document.body.append(caption)
 return (show,height)=>{
  caption.hidden=!show||!count
  if(terrain.material.fog!==(height<13000)){terrain.material.fog=height<13000;terrain.material.needsUpdate=true}
 }
}
