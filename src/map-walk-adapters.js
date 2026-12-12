import {offsetMetres} from './map-motion.js';
const markerHTML='<img src="./assets/koriyo-sculpt/map-marker.png" alt=""><span>코리요</span>';
export function basicWalkAdapter({map,leaf,lib}){
 let marker=null,element=null,model=null,latest=null,generation=0,eyeActive=false,previousPitch=70,previousGroundClamp=true;
 let removeTour=()=>{};
 function stop(){removeTour();removeTour=()=>{};generation++;model?.remove();model=null;marker?.remove?.();marker=null;element=null;}
 return {
  itinerary(points,roads){
   const key=([x,y])=>Math.floor(x*250)*100000+Math.floor(y*250);
   const cells=new Set();
   for(const p of points)for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)cells.add(key(p)+a*100000+b);
   const streets=roads.edges.filter(e=>cells.has(key(roads.points[e.a]))).map(e=>[roads.points[e.a],roads.points[e.b]]);
   if(map){
    const ids=[];
    removeTour=()=>{for(const id of ids.reverse()){if(map.getLayer(id))map.removeLayer(id);if(map.getSource(id))map.removeSource(id);}};
    for(const [id,coordinates,color,width] of [['sight-streets',streets,'#829b95',2.4],['sight-line',[points],'#007e66',7]]){
     map.addSource(id,{type:'geojson',data:{type:'Feature',properties:{},geometry:{type:'MultiLineString',coordinates}}});
     map.addLayer({id,source:id,type:'line',layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':color,'line-width':width,'line-opacity':id==='sight-line'?1:.64}});
     ids.push(id);
    }
   }else{
    const flip=([x,y])=>[y,x];
    const line=window.L.polyline(points.map(flip),{interactive:false,color:'#007e66',weight:6}).addTo(leaf);
    const nearby=window.L.polyline(streets.map(seg=>seg.map(flip)),{interactive:false,color:'#829b95',weight:2,opacity:.65}).addTo(leaf).bringToBack();
    removeTour=()=>{line.remove();nearby.remove();};
   }
  },
  start(state){stop();latest=state;element=document.createElement('div');element.className='koriyo-map-marker';element.setAttribute('aria-label','코리요 위치');element.innerHTML=markerHTML;if(state.vehicle){element.classList.add('is-car');element.querySelector('img').src='./assets/sportscar/top.png';element.querySelector('span').textContent='코리요 스포츠카';}
   if(map){marker=new lib.Marker({element,subpixelPositioning:true,anchor:state.vehicle?'top-left':'bottom',offset:state.vehicle?[-40,-40]:[0,0]}).setLngLat(state.point).addTo(map);const token=generation;
    if(!document.body.classList.contains('sight-mode'))import(new URL('./map-koriyo-3d.js?v=20261210-drive-hd',document.baseURI).href).then(m=>{if(token!==generation)return;model=m.addMapKoriyo(map,lib,()=>eyeActive?null:latest);}).catch(()=>{/* The rendered character marker remains available without a 3D model. */});
   }else{marker=window.L.marker([state.point[1],state.point[0]],{icon:window.L.divIcon({html:element,className:'koriyo-leaf-marker',iconSize:state.vehicle?[80,100]:[60,94],iconAnchor:state.vehicle?[40,40]:[30,94]}),interactive:false,zIndexOffset:1000}).addTo(leaf);}
  },
  track(state){
   if(!map)return false;
   const bearing=map.getBearing(),delta=state.heading-bearing*Math.PI/180;
   const dt=Math.max(0,state.time-latest.time);
   const gain=latest.moving?1-Math.exp(-9*dt):1;
   map.jumpTo({center:state.point,bearing:bearing+Math.atan2(Math.sin(delta),Math.cos(delta))*gain*180/Math.PI,pitch:48,zoom:16});
   state.tracked=true;
   return true;
  },
  update(state){latest=state;if(!marker)return;if(map)marker.setLngLat(state.point);else marker.setLatLng([state.point[1],state.point[0]]);if(state.vehicle)element.querySelector('img').style.transform=state.tracked?'none':'rotate('+((state.heading*180/Math.PI)-(map?.getBearing?.()||0))+'deg)';element.classList.toggle('is-moving',state.moving);element.classList.toggle('is-boosting',Boolean(state.boost&&state.moving));element.classList.toggle('model-visible',Boolean(model?.rendered&&map.getZoom()>=17.5));if(model)map.triggerRepaint();},
  focus(point,car=false){if(map)map.flyTo({center:point,zoom:car?17.5:19,pitch:55,duration:500});else leaf.flyTo([point[1],point[0]],car?17:18,{duration:.4});},
  follow(point,car=false){
   if(map&&car&&document.body.classList.contains('sight-mode')){
    map.jumpTo({center:point,bearing:latest.heading*180/Math.PI,pitch:48,zoom:16});return;
   }
   if(map)map.easeTo({center:point,...(car?{bearing:latest.heading*180/Math.PI,pitch:62,zoom:18}:{}),duration:100,easing:t=>t});else leaf.panTo([point[1],point[0]],{animate:false});},
  eye:map?(state,yaw,tilt)=>{
   if(!eyeActive){
    previousPitch=map.getMaxPitch();
    previousGroundClamp=map.getCenterClampedToGround();
    map.setMaxPitch(106);
    map.setCenterClampedToGround(false);
    eyeActive=true;
   }
   element?.classList.add('koriyo-eye-hidden');
   const angle=state.heading+yaw*Math.PI/180;
   const ground=map.queryTerrainElevation(state.point)??0;
   const height=ground+(state.vehicle?1.25:1.65);
   const pitch=88+tilt;
   // Aim in world coordinates while keeping the camera at the same height.
   const distance=36;
   const target=offsetMetres(state.point,Math.sin(angle)*distance,Math.cos(angle)*distance);
   const altitude=height-distance*Math.tan((90-pitch)*Math.PI/180);
   map.jumpTo(map.calculateCameraOptionsFromTo(state.point,height,target,altitude),{koriyoEye:true});
  }:null,
  exitEye(){
   if(!eyeActive)return;
   eyeActive=false;
   map.setCenterClampedToGround(previousGroundClamp);
   map.setMaxPitch(previousPitch);
   element?.classList.remove('koriyo-eye-hidden');
  },
  bearing:()=>map?.getBearing?.()||0,stop
 };
}
export function vworldWalkAdapter(viewer,C,onPick){
 let entity=null,handler=null,state=null;
 function stop(){if(handler){handler.destroy();handler=null;}if(entity)viewer.entities.remove(entity);entity=null;}
 return {
  start(initial){stop();state=initial;const model={uri:state.vehicle?'./assets/sportscar/sportscar.glb':'./assets/koriyo-sculpt/koriyo.glb',scale:1,minimumPixelSize:64,maximumScale:20,heightReference:C.HeightReference.CLAMP_TO_GROUND};
   if(!state.vehicle&&C.CallbackProperty&&C.Quaternion&&C.Cartesian3.UNIT_X){model.nodeTransformations={};for(const [name,phase,factor] of [['Left hip',0,.32],['Right hip',Math.PI,.32],['Left shoulder',Math.PI,.35],['Right shoulder',0,.35]])model.nodeTransformations[name]={rotation:new C.CallbackProperty(()=>C.Quaternion.fromAxisAngle(C.Cartesian3.UNIT_X,state.moving?Math.sin(state.time*8+phase)*factor:0),false)};}
   entity=viewer.entities.add({id:'sia-map-koriyo',name:state.vehicle?'코리요 스포츠카':'코리요',position:C.Cartesian3.fromDegrees(...state.point,0),model,label:{text:state.vehicle?'코리요 스포츠카':'코리요',font:'bold 14px sans-serif',fillColor:C.Color.WHITE,outlineColor:C.Color.BLACK,outlineWidth:3,style:C.LabelStyle.FILL_AND_OUTLINE,pixelOffset:new C.Cartesian2(0,-50),heightReference:C.HeightReference.CLAMP_TO_GROUND}});
   handler=new C.ScreenSpaceEventHandler(viewer.scene.canvas);handler.setInputAction(click=>{const ray=viewer.camera.getPickRay(click.position),point=ray&&viewer.scene.globe.pick(ray,viewer.scene);if(!point)return;const cart=C.Cartographic.fromCartesian(point);onPick([C.Math.toDegrees(cart.longitude),C.Math.toDegrees(cart.latitude)]);},C.ScreenSpaceEventType.LEFT_CLICK);
  },
  update(next){state=next;if(!entity)return;const position=C.Cartesian3.fromDegrees(...state.point,0);entity.position=position;if(C.Transforms?.headingPitchRollQuaternion)entity.orientation=C.Transforms.headingPitchRollQuaternion(position,new C.HeadingPitchRoll(state.heading-(state.vehicle?Math.PI/2:0),0,0));viewer.scene.requestRender?.();},
  focus(point,car=false){const cart=C.Cartographic.fromDegrees(...point),height=viewer.scene.globe.getHeight(cart)||0;viewer.camera.flyToBoundingSphere(new C.BoundingSphere(C.Cartesian3.fromDegrees(...point,height),1),{offset:new C.HeadingPitchRange(0,C.Math.toRadians(-50),car?220:90),duration:1});},
  follow(point,car=false){
   const heading=car?state.heading:0;
   const distance=car?36:64;
   const behind=offsetMetres(point,-Math.sin(heading)*distance,-Math.cos(heading)*distance);
   const ground=viewer.scene.globe.getHeight(C.Cartographic.fromDegrees(...behind))||0;
   viewer.camera.setView({destination:C.Cartesian3.fromDegrees(...behind,ground+(car?17:90)),orientation:{heading,pitch:C.Math.toRadians(car?-23:-55),roll:0}});
  },
  eye(next,yaw,tilt){
   if(entity)entity.show=false;
   const terrain=viewer.scene.globe.getHeight(C.Cartographic.fromDegrees(...next.point))||0;
   viewer.camera.setView({destination:C.Cartesian3.fromDegrees(...next.point,terrain+(next.vehicle?1.25:1.65)),
    orientation:{heading:next.heading+C.Math.toRadians(yaw),pitch:C.Math.toRadians(tilt),roll:0}});
  },
  exitEye(){if(entity)entity.show=true;},
  bearing:()=>C.Math.toDegrees(viewer.camera.heading||0),stop
 };
}
