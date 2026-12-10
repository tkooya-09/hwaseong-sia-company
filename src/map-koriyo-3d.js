import * as T from './game/three.module.js';
import {loadSculpt,createSculptRig} from './game/sculpt-models.js';
// Loaded only when a visitor starts walking. Shares MapLibre's WebGL context.
export function addMapKoriyo(map,lib,getState){
 const id='sia-koriyo-model';let renderer,scene,camera,visual,rig,disposed=false,rendered=false;
 const layer={id,type:'custom',renderingMode:'3d',
  onAdd(_,gl){camera=new T.Camera();scene=new T.Scene();scene.add(new T.HemisphereLight('#fff8ef','#889c78',2.5));const sun=new T.DirectionalLight('#fff3d9',2);sun.position.set(-4,8,5);scene.add(sun);renderer=new T.WebGLRenderer({canvas:map.getCanvas(),context:gl,antialias:false});renderer.autoClear=false;
   loadSculpt('koriyo').then(template=>{if(disposed)return;visual=template.clone(true);rig=createSculptRig(visual);scene.add(visual);map.triggerRepaint();}).catch(()=>{/* Keep the existing marker if downloading the model fails. */});
  },
  render(gl,args){if(!visual||disposed)return;const state=getState(),m=args.defaultProjectionData?.mainMatrix||args.modelViewProjectionMatrix;if(!state||!m)return;
   const altitude=map.queryTerrainElevation({lng:state.point[0],lat:state.point[1]})||0;
   const c=lib.MercatorCoordinate.fromLngLat(state.point,altitude),s=c.meterInMercatorCoordinateUnits();
   const local=new T.Matrix4().makeTranslation(c.x,c.y,c.z).scale(new T.Vector3(s,-s,s)).multiply(new T.Matrix4().makeRotationX(Math.PI/2));
   visual.rotation.y=state.heading;visual.scale.setScalar(2);rig.animate(state.time,state.moving,state.time*8);
   camera.projectionMatrix.fromArray(m).multiply(local);renderer.resetState();renderer.render(scene,camera);rendered=true;
  },
  onRemove(){disposed=true;renderer?.dispose();scene?.clear();}
 };
 map.addLayer(layer);
 return {get rendered(){return rendered;},remove(){disposed=true;if(map.getLayer(id))map.removeLayer(id);}};
}
