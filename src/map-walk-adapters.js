const markerHTML='<img src="./assets/koriyo-sculpt/map-marker.png" alt=""><span>코리요</span>';
export function basicWalkAdapter({map,leaf,lib}){
 let marker=null,element=null,model=null,latest=null,generation=0;
 function stop(){generation++;model?.remove();model=null;marker?.remove?.();marker=null;element=null;}
 return {
  start(state){stop();latest=state;element=document.createElement('div');element.className='koriyo-map-marker';element.setAttribute('aria-label','코리요 위치');element.innerHTML=markerHTML;if(state.vehicle){element.classList.add('is-car');element.querySelector('img').src='./assets/sportscar/top.png';element.querySelector('span').textContent='코리요 스포츠카';}
   if(map){marker=new lib.Marker({element,anchor:state.vehicle?'top-left':'bottom',offset:state.vehicle?[-40,-40]:[0,0]}).setLngLat(state.point).addTo(map);const token=generation;
    import(new URL('./map-koriyo-3d.js?v=20261210-car-1',document.baseURI).href).then(m=>{if(token!==generation)return;model=m.addMapKoriyo(map,lib,()=>latest);}).catch(()=>{/* The rendered character marker remains available without a 3D model. */});
   }else{marker=window.L.marker([state.point[1],state.point[0]],{icon:window.L.divIcon({html:element,className:'koriyo-leaf-marker',iconSize:state.vehicle?[80,100]:[60,94],iconAnchor:state.vehicle?[40,40]:[30,94]}),interactive:false,zIndexOffset:1000}).addTo(leaf);}
  },
  update(state){latest=state;if(!marker)return;if(map)marker.setLngLat(state.point);else marker.setLatLng([state.point[1],state.point[0]]);if(state.vehicle)element.querySelector('img').style.transform='rotate('+((state.heading*180/Math.PI)-(map?.getBearing?.()||0))+'deg)';element.classList.toggle('is-moving',state.moving);element.classList.toggle('is-boosting',Boolean(state.boost&&state.moving));element.classList.toggle('model-visible',Boolean(model?.rendered&&map.getZoom()>=17.5));if(model)map.triggerRepaint();},
  focus(point,car=false){if(map)map.flyTo({center:point,zoom:car?17.5:19,pitch:55,duration:500});else leaf.flyTo([point[1],point[0]],car?17:18,{duration:.4});},
  follow(point){if(map)map.easeTo({center:point,duration:100,easing:t=>t});else leaf.panTo([point[1],point[0]],{animate:false});},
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
  update(next){state=next;if(!entity)return;const position=C.Cartesian3.fromDegrees(...state.point,0);entity.position=position;if(C.Transforms?.headingPitchRollQuaternion)entity.orientation=C.Transforms.headingPitchRollQuaternion(position,new C.HeadingPitchRoll(state.heading,0,0));viewer.scene.requestRender?.();},
  focus(point,car=false){const cart=C.Cartographic.fromDegrees(...point),height=viewer.scene.globe.getHeight(cart)||0;viewer.camera.flyToBoundingSphere(new C.BoundingSphere(C.Cartesian3.fromDegrees(...point,height),1),{offset:new C.HeadingPitchRange(0,C.Math.toRadians(-50),car?220:90),duration:1});},
  follow(point,car=false){const altitude=viewer.scene.globe.getHeight(C.Cartographic.fromDegrees(...point))||0,height=car?160:90;viewer.camera.setView({destination:C.Cartesian3.fromDegrees(point[0],point[1]-height/Math.tan(55*Math.PI/180)/111195,altitude+height),orientation:{heading:0,pitch:C.Math.toRadians(-55),roll:0}});},
  bearing:()=>C.Math.toDegrees(viewer.camera.heading||0),stop
 };
}
