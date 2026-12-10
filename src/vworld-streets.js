import {offsetMetres} from './map-motion.js';
import {distanceMetres} from './twin-data.js';

const cellSize = .002;
const cell = n => Math.floor(n / cellSize);

// Sample longer road segments, keeping the decorative fixtures apart.
export function streetGrid({points, ways}) {
  const grid = new Map();
  const occupied = new Set();
  for (const [, nodes] of ways) {
    for (let i = 1; i < nodes.length; i++) {
      const a = points[nodes[i - 1]], b = points[nodes[i]];
      const length = distanceMetres(a, b);
      if (length < 25) continue;
      const angle = Math.atan2((b[0]-a[0])*Math.cos(a[1]*Math.PI/180), b[1]-a[1]);
      const count = Math.max(1, Math.floor(length / 60));
      for (let j = 0; j < count; j++) {
        const t = (j + .5) / count;
        const center = [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t];
        const key = Math.floor(center[0]*1800)+','+Math.floor(center[1]*2100);
        if (occupied.has(key)) continue;
        occupied.add(key);
        const point = offsetMetres(center, 6*Math.cos(angle), -6*Math.sin(angle));
        const bucket = cell(point[0])+','+cell(point[1]);
        if (!grid.has(bucket)) grid.set(bucket, []);
        grid.get(bucket).push({point, angle, key});
      }
    }
  }
  return grid;
}

export function initStreetScene(viewer, C, button) {
  if (!viewer?.scene?.postRender || !C?.Color?.fromCssColorString || !button) return;
  let grid, pending=false, retry=0, last=0, evening=false;
  const visible = new Map(), scene=viewer.scene;
  const pole=C.Color.fromCssColorString('#526166');
  const light=C.Color.fromCssColorString('#fff1b3');
  const layer=scene.imageryLayers?.length ? scene.imageryLayers.get(0) : null;
  const original=layer && {brightness:layer.brightness,contrast:layer.contrast,saturation:layer.saturation};
  const sky=scene.skyAtmosphere;
  const daylight=sky && {hueShift:sky.hueShift,saturationShift:sky.saturationShift,brightnessShift:sky.brightnessShift};
  button.disabled=false;
  button.onclick=()=>{
    evening=!evening;
    button.textContent=evening?'주간 보기':'저녁 연출';
    button.setAttribute('aria-pressed',String(evening));
    if(sky)Object.assign(sky,evening?{hueShift:-.08,saturationShift:.16,brightnessShift:-.25}:daylight);
    if(layer) Object.assign(layer,evening?{brightness:.76,contrast:1.13,saturation:.88}:original);
    for(const items of visible.values()) items[2].point.pixelSize=evening?6:3;
    scene.requestRender?.();
  };
  async function load(){
    pending=true;
    try{
      const r=await fetch('./data/hwaseong-roads.json.gz');
      if(!r.ok)throw Error('road data');
      grid=streetGrid(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json());
      scene.requestRender?.();
    }catch{retry=performance.now()+30000;}finally{pending=false;}
  }
  scene.postRender.addEventListener(()=>{
    const now=performance.now();
    if(now-last<350)return;
    last=now;
    const camera=viewer.camera.positionCartographic;
    if(!camera)return;
    const p=[C.Math.toDegrees(camera.longitude),C.Math.toDegrees(camera.latitude)];
    const height=camera.height-(scene.globe.getHeight(camera)||0);
    const nearby=[];
    if(height<1400){
      if(!grid && !pending && now>=retry)void load();
      if(grid)for(let x=cell(p[0])-2;x<=cell(p[0])+2;x++)for(let y=cell(p[1])-2;y<=cell(p[1])+2;y++){
        for(const lamp of grid.get(x+','+y)||[]){
          const distance=distanceMetres(p,lamp.point);
          if(distance<330)nearby.push({lamp,distance});
        }
      }
    }
    const lamps=nearby.sort((a,b)=>a.distance-b.distance).slice(0,48).map(item=>item.lamp);
    const wanted=new Set(lamps.map(lamp=>lamp.key));
    for(const [key,items] of visible)if(!wanted.has(key)){
      items.forEach(item=>viewer.entities.remove(item));visible.delete(key);
    }
    for(const {key,point,angle} of lamps){
      if(visible.has(key))continue;
      const h=scene.globe.getHeight(C.Cartographic.fromDegrees(...point));
      if(!Number.isFinite(h))continue;
      const tip=offsetMetres(point,-1.9*Math.cos(angle),1.9*Math.sin(angle));
      const pos=(where,z)=>C.Cartesian3.fromDegrees(...where,h+z);
      const shaft=viewer.entities.add({position:pos(point,3.1),cylinder:{length:6.2,topRadius:.09,bottomRadius:.15,material:pole}});
      const arm=viewer.entities.add({polyline:{positions:[pos(point,6.1),pos(tip,6.4)],width:2,material:pole}});
      const bulb=viewer.entities.add({position:pos(tip,6.4),point:{pixelSize:evening?6:3,color:light,outlineColor:light.withAlpha(.25),outlineWidth:3}});
      visible.set(key,[shaft,arm,bulb]);
    }
  });
}
