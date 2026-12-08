import * as T from './three.module.js';
// Models are recreated geometry from the supplied photographs, not embedded photos.
export function buildPhotoBuilding(parent,kind,{box,orb,label}){
 const stone='#d7d7d0',trim='#efeee7',glass='#467b80',dark='#425c60';
 const root=new T.Group();root.name=kind==='cityhall'?'cityhall-photo-campus':'ai-center-photo-four-floors';parent.add(root);
 const materials=new Map();const mat=c=>{if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.67}));return materials.get(c)};
 function cylinder(p,c,x,y,z,r,h){const m=new T.Mesh(new T.CylinderGeometry(r,r,h,40),mat(c));m.position.set(x,y,z);p.add(m);return m}
 function footprint(p,points,y,h,color){const shape=new T.Shape();points.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();const geo=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false});geo.rotateX(-Math.PI/2);const m=new T.Mesh(geo,mat(color));m.position.y=y;p.add(m);return m}
 function stripe(p,x,z,w,y,h=1.1){box(p,glass,x,y,z,w,h,.09);for(let xx=x-w/2;xx<=x+w/2;xx+=1.15)box(p,'#b6c2ba',xx,y,z+.07,.055,h,.06);box(p,trim,x,y+h/2+.13,z+.08,w+.12,.18,.18)}
 function parking(p,x,z,cols=9,rows=2){box(p,'#9ba6a3',x,.04,z,cols*1.4+.6,.06,rows*2.8);for(let row=0;row<rows;row++)for(let i=0;i<=cols;i++)box(p,'#f3eedb',x-cols*.7+i*1.4,.09,z+(row-(rows-1)/2)*2.8,.035,.03,2.3);for(let i=0;i<cols;i+=2){const zz=z+(i%3===0?1:-1)*(rows-1)*1.4;box(p,i%3?'#eef0e8':'#7b969b',x-cols*.7+i*1.4+.7,.4,zz,.9,.6,1.8);box(p,'#456e79',x-cols*.7+i*1.4+.7,.77,zz,.8,.22,.9)}}
 if(kind==='cityhall'){
  root.scale.setScalar(.62);
  box(root,'#ccd4c4',0,-.07,3,49,.14,46);
  // Broad terraced main building, central tower and green horizontal glazing.
  const outline=[[-21,-8],[21,-8],[16,-1],[8,1],[3,2],[-3,2],[-8,1],[-16,-1]];
  footprint(root,outline,0,8.6,stone);
  for(let f=0;f<5;f++){const y=.95+f*1.55;const storey=new T.Group();storey.name='cityhall-storey-'+(f+1);root.add(storey);for(const side of [-1,1]){
   stripe(storey,side*9,1.05,11.5,y,.95);stripe(storey,side*17,-.8,3.2,y,.95);
   box(storey,trim,side*11,y+.75,.9,17,.22,.5);
  }}
  for(const side of [-1,1])for(let step=0;step<4;step++)box(root,trim,side*(16+step*1.45),8.8-step*.62,-5.1+step*.7,2.1,.3,7-step*.8);
  box(root,'#e9e8e1',0,5.2,-.2,5.2,10.4,7.2);stripe(root,0,3.45,2.4,4.8,6.2);
  box(root,trim,0,10.6,-.2,6,.45,7.7);const crest=cylinder(root,'#6e9692',0,10.92,-.2,.65,.07);crest.name='cityhall-roof-emblem';
  box(root,'#bfc9be',0,1,4.2,4,2,3.2);box(root,trim,0,2.2,5.7,6,.25,3.2);for(const x of [-2.5,2.5])box(root,trim,x,1.05,6.8,.25,2.1,.25);
  label(root,'화성특례시청',0,9.5,3.55,7.7,'#244c4b');
  // Civil-service west wing at an angle, council east wing with a curved face.
  const civil=new T.Group();civil.name='cityhall-civil-wing';civil.position.set(-18,0,5.2);civil.rotation.y=-.55;root.add(civil);
  box(civil,stone,0,2.8,0,9.5,5.6,7.2);for(let f=0;f<3;f++)stripe(civil,0,3.66,7.8,1+f*1.65,1.05);box(civil,trim,0,5.8,0,10,.3,7.8);label(civil,'민원동',0,5,3.8,5);
  const council=new T.Group();council.name='cityhall-council-wing';council.position.set(18,0,5.4);root.add(council);
  const pts=[[-4,-4],[2,-4]];for(let i=0;i<=20;i++){const a=-Math.PI/2+i*Math.PI/20;pts.push([2+4*Math.cos(a),4*Math.sin(a)])}pts.push([-4,4]);footprint(council,pts,0,5.8,stone);box(council,trim,0,6,0,9,.3,9);stripe(council,1,4.2,6.5,3.3,4.2);box(council,trim,-3.1,3.3,4.35,.4,5,.3);label(council,'의회동',0,5.3,4.4,5);
  // Rear annex and daycare, matching the arrangement in the supplied campus plan.
  box(root,stone,9,2.2,-14,17,4.4,4);for(let f=0;f<3;f++)stripe(root,9,-11.95,15,.8+f*1.25,.8);label(root,'별관동',9,5,-14,7);
  box(root,'#e8e1cd',12,1.5,-20,12,3,4.6);box(root,'#a7b784',12,3.15,-20,12.6,.3,5);label(root,'직장어린이집',12,3.8,-20,8);
  box(root,'#e1e2d6',0,.02,12,11,.05,24);box(root,'#bfc9ba',0,.04,12,2.2,.04,24);
  parking(root,-10,15,8,2);parking(root,12,15,7,2);parking(root,-8,-15,8,1);
  cylinder(root,'#dce2d8',0,.18,13,3.4,.36);cylinder(root,'#7e9690',0,1.8,13,.45,3.1);const ring=new T.Mesh(new T.TorusGeometry(1.15,.17,8,32),mat('#d5d8cf'));ring.position.set(0,3.5,13);root.add(ring);
  for(const x of [-2,0,2]){cylinder(root,'#b8c1b7',x,.2,9.2,.45,.4);cylinder(root,'#a5b4b2',x,4,9.2,.045,7.5);box(root,x===0?'#fbfaf2':'#8ab1c0',x+.45,7.1,9.2,.9,.65,.025)}
  for(const x of [-22,-6,6,23])for(const z of [10,20]){cylinder(root,'#8b7d64',x,.9,z,.13,1.8);orb(root,'#719568',x,2.1,z,1.6,1.5,1.5)}
  label(root,'시청 중앙광장',0,.2,22,8);
  return {w:29,d:13,h:7,entrance:{x:0,z:5.4},blocks:[{x:0,z:-2,w:26,d:7,h:7},{x:-11.2,z:3.2,w:7,d:6,h:4},{x:11.2,z:3.3,w:7,d:6,h:4},{x:5.6,z:-8.7,w:11,d:3,h:3}]};
 }
 // Grey masonry with one rounded corner, four readable levels, narrow slots and top ribbon windows.
 const w=12,d=8.2,r=2.1,h=10.8,shape=new T.Shape();
 shape.moveTo(-w/2,-d/2);shape.lineTo(w/2,-d/2);shape.lineTo(w/2,d/2);shape.lineTo(-w/2+r,d/2);shape.quadraticCurveTo(-w/2,d/2,-w/2,d/2-r);shape.closePath();
 function shell(y,height,color){const geo=new T.ExtrudeGeometry(shape,{depth:height,bevelEnabled:false,curveSegments:20});geo.rotateX(Math.PI/2);const m=new T.Mesh(geo,mat(color));m.position.y=y+height;root.add(m);return m}
 for(let f=0;f<4;f++){const level=shell(f*2.7,2.68,stone);level.name='ai-center-storey-'+(f+1);shell(f*2.7+.06,.09,'#a4aaa7')}
 // Camera approaches +z; the rounded southwest corner is visible from the entrance.
 for(let f=0;f<3;f++)for(const x of [-2.9,-.2,2.6,4.8]){box(root,dark,x,1.45+f*2.7,4.12,.46,1.55,.05);box(root,'#90adb6',x+.06,1.45+f*2.7,4.16,.19,1.4,.025);box(root,'#edefe7',x-.27,1.45+f*2.7,4.18,.08,1.8,.12)}
 stripe(root,.8,4.14,10.1,9.45,1.7);
 for(let i=0;i<=14;i++){const a=i*Math.PI/2/14;const x=-3.9-2.12*Math.sin(a),z=2+2.12*Math.cos(a);const window=box(root,glass,x,9.45,z,.34,1.7,.07);window.rotation.y=-a;const mullion=box(root,'#abb6b3',x,9.45,z,.04,1.8,.1);mullion.rotation.y=-a}
 for(let f=0;f<3;f++)for(const z of [-2.9,-.6,1.1]){const m=box(root,dark,-6.06,1.5+f*2.7,z,.06,1.5,.45);m.name='narrow-side-window'}
 shell(10.8,.35,'#c1c5bf');shell(11.15,.25,'#d9d9d1');
 box(root,'#4f6469',1.3,1.25,4.22,3.6,2.5,.12);box(root,'#cbd3cc',1.3,2.9,5.1,7,.35,2.5);for(const x of [-1.9,4.5])box(root,'#b5bdb7',x,1.4,5.9,.24,2.8,.28);
 for(let step=0;step<5;step++)box(root,'#c5cac1',1.3,.12+step*.1,7-step*.35,4,.2+step*.2,.5);
 const ramp=box(root,'#b5beb5',5,.3,6.7,1.5,.15,4.6);ramp.rotation.x=-.12;for(const x of [4.2,5.8]){box(root,'#717e7d',x,1.1,6.7,.05,.05,4.8);for(const z of [4.7,6.7,8.7])box(root,'#8d9996',x,.6,z,.04,1.1,.04)}
 label(root,'AI혁신센터',.2,10.65,4.22,7.7,'#334c53');label(root,'스마트도시 통합운영센터',.5,3.4,5.3,6.4,'#4c6667');
 box(root,'#d7dcd1',0,-.08,2,15,.15,16);parking(root,-.5,10.2,8,1);
 const bus=new T.Group();bus.name='yellow-campus-bus';bus.position.set(-8.7,0,6.5);root.add(bus);box(bus,'#ddbd44',0,1.05,0,2.1,1.5,5);box(bus,'#5a8288',0,1.6,.1,2.14,.55,3.8);for(const z of [-1.6,1.6])for(const x of [-1,1])cylinder(bus,'#334548',x,.4,z,.35,.25).rotation.z=Math.PI/2;
 return {w:12.5,d:9,h:11.5,entrance:{x:1.3,z:8.1},blocks:[{x:0,z:0,w:12.5,d:8.5,h:11.5}]};
}
