import * as T from './game/three.module.js';
import {loadSculpt,createSculptRig} from './game/sculpt-models.js';
import {GLTFLoader} from './game/vendor/loaders/GLTFLoader.js';
let carTemplate;
function loadCar(){if(!carTemplate){carTemplate=fetch('./assets/sportscar/sportscar.glb',{signal:AbortSignal.timeout(25000)}).then(r=>{if(!r.ok)throw Error('Car unavailable');return r.arrayBuffer();}).then(bytes=>new Promise((resolve,reject)=>new GLTFLoader().parse(bytes,'',g=>resolve(g.scene),reject)));carTemplate.catch(()=>{carTemplate=null;});}return carTemplate;}
// Loaded only on exploration. Shares MapLibre's WebGL context.
export function addMapKoriyo(map,lib,getState){
 const id='sia-koriyo-model';let renderer,scene,camera,disposed=false,renderedMode=null;
 const models=new Map(),attempted=new Set();
 function prepare(mode){if(attempted.has(mode))return;attempted.add(mode);(mode==='sportscar'?loadCar():loadSculpt('koriyo')).then(template=>{if(disposed)return;const visual=template.clone(true);scene.add(visual);models.set(mode,{visual,rig:mode==='koriyo'?createSculptRig(visual):null});map.triggerRepaint();}).catch(()=>{/* The rendered marker remains visible if downloading a model fails. */});}
 const layer={id,type:'custom',renderingMode:'3d',
  onAdd(_,gl){camera=new T.Camera();scene=new T.Scene();scene.add(new T.HemisphereLight('#fff8ef','#889c78',2.5));const sun=new T.DirectionalLight('#fff3d9',2);sun.position.set(-4,8,5);scene.add(sun);renderer=new T.WebGLRenderer({canvas:map.getCanvas(),context:gl,antialias:false});renderer.autoClear=false;prepare(getState()?.vehicle||'koriyo');},
  render(gl,args){if(disposed)return;const state=getState(),m=args.defaultProjectionData?.mainMatrix||args.modelViewProjectionMatrix;if(!state||!m)return;const mode=state.vehicle||'koriyo';prepare(mode);for(const [name,model] of models)model.visual.visible=name===mode;const current=models.get(mode);if(!current)return;
   const altitude=map.queryTerrainElevation({lng:state.point[0],lat:state.point[1]})||0;
   const c=lib.MercatorCoordinate.fromLngLat(state.point,altitude),s=c.meterInMercatorCoordinateUnits();
   const local=new T.Matrix4().makeTranslation(c.x,c.y,c.z).scale(new T.Vector3(s,-s,s)).multiply(new T.Matrix4().makeRotationX(Math.PI/2));
   current.visual.rotation.y=state.vehicle?Math.PI-state.heading:state.heading;current.visual.scale.setScalar(state.vehicle?1.6:2);current.rig?.animate(state.time,state.moving,state.time*8);
   camera.projectionMatrix.fromArray(m).multiply(local);renderer.resetState();renderer.render(scene,camera);renderedMode=mode;
  },
  onRemove(){disposed=true;renderer?.dispose();scene?.clear();}
 };
 map.addLayer(layer);
 return {get rendered(){return renderedMode===(getState()?.vehicle||'koriyo');},remove(){disposed=true;if(map.getLayer(id))map.removeLayer(id);}};
}
