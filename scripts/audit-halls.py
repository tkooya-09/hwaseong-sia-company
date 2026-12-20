"""Compare four principal building solids with the local projected map, excluding trim.
Requires Python 3, shapely 2, playwright and Chromium. Run from a trusted checkout.
The fitted polygons are not an independent survey or a citywide score.
"""
from playwright.sync_api import sync_playwright
from pathlib import Path
import json,os,shapely as sh
from shapely.geometry import Polygon

root=Path(__file__).resolve().parents[1]/'src'
raw=(root/'site-scale.js').read_text().split('export const footprints=',1)[1]
data=json.JSONDecoder().raw_decode(raw.lstrip())[0]
f={k:data[k] for k in ['cityhall','ai-center','dongtan-office','byeongjeom-office']}
# Address anchors from game/geo-locations.js and civic-places.js, longitude first.
origin=[(126.8314048,37.199565),(126.8299881,37.200207),None,(127.035982,37.208779)]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--allow-file-access-from-files'])
 p=b.new_page()
 p.goto((root/'hall-models.js').as_uri())
 for mode in ['hall-models']:
  scores=[]
  for idx,(id,poly) in enumerate(f.items()):
   u,v=((-25,308) if not origin[idx] else ((origin[idx][0]-127.097)*88600,(37.2-origin[idx][1])*111195))
   ref=Polygon([(u+x/10,v+z/10) for x,z in zip(poly[::2],poly[1::2])])
   shapes=p.evaluate("""async ([mode,id])=>{
    const T=await import('./game/three.module.js'),m=await import('./'+mode+'.js'),model=m.detailedHall(id,true);
    const [x,z,yaw]=m.halls.get(id);
    model.position.set(x,0,z);model.rotation.y=yaw;model.updateMatrixWorld(true);
    const shapes=[];
    model.traverse(o=>{
     if(o.name==='cityhall-footprint'){
      shapes.push(o.geometry.parameters.shapes.getPoints().map(pt=>{const v=new T.Vector3(pt.x,pt.y,0).applyMatrix4(o.matrixWorld);return [v.x,v.z]}));
     }
     if(!o.isInstancedMesh)return;
     const a=new T.Matrix4(),v=new T.Vector3(),s=new T.Vector3(),q=new T.Quaternion();
     for(let i=0;i<o.count;i++){
      o.getMatrixAt(i,a);a.premultiply(o.matrixWorld);a.decompose(v,q,s);
      if(s.y<10||s.x<3||s.z<3||Math.abs(v.y-s.y/2)>.02)continue;
      const pts=[];
      for(const [x,z] of o.geometry.type==='CylinderGeometry'?Array.from({length:28},(_,i)=>[Math.sin(i*Math.PI/14),Math.cos(i*Math.PI/14)]):[[-1,-1],[1,-1],[1,1],[-1,1]]){
       v.set(x*.5,0,z*.5).applyMatrix4(a);pts.push([v.x,v.z]);
      }
      shapes.push(pts)
     }
    });return shapes;
   }""",[mode,id])
   model=sh.union_all([Polygon(shape) for shape in shapes])
   score=100*ref.intersection(model).area/ref.union(model).area
   print(mode,id,len(shapes),round(score,3),round(ref.centroid.distance(model.centroid),3))
   scores.append(score)
  print('mean',sum(scores)/4)
  if mode=='hall-models':assert min(scores)>=98
