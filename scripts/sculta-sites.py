"""Regenerate the fictional SIA overlay from bundled local metre maps. Requires Shapely 2."""
import json,gzip,math,random,os
from shapely.geometry import Polygon,LineString,Point
from shapely import STRtree
random.seed(1312)
def read(file):
 return json.load((gzip.open if file.endswith('.gz') else open)('data/'+file))
def index(polys):
 tree=STRtree(polys)
 return lambda geom:len(tree.query(geom,predicate='intersects'))>0
sites={}
for east in [True,False]:
 key='dongtan' if east else 'byeongjeom'
 d=read('dongtan-game.gz' if east else 'byeongjeom-city.gz')
 meta=read('dongtan-buildings.json' if east else 'byeongjeom-buildings/details.gz')
 rows=d['buildings'];pts=d['points']
 if east:
  lanes=read('station-lanes.json')
  for r,v in lanes['lanes'].items():d['roads'][int(r)][2]=max(3.5,3.25*v)
 else:
  for file in read('byeongjeom-buildings/index.json')['parts']:
   for ring,h,info,holes in read('byeongjeom-buildings/'+file):
    meta[str(len(rows))]=info
    rows.append([ring,h,0])
 survey=read('district-survey/'+key+'.json.gz')
 import base64
 for idx,offset in survey['refined']:
  rows[idx][0]=[[x+((v>>4)-7)/10,z+((v&15)-7)/10] for (x,z),v in zip(rows[idx][0],base64.b64decode(offset))]
 original=len(rows)
 for group in [survey['buildings']]+[read('district-survey/'+part) for part in survey.get('parts',[])]:
  for entry in group:rows.append([entry[0],entry[1],1])
 catalog=read('retail/'+key+'-names.json.gz')
 blocked=set(map(int,catalog['apartments']))|{r[2] for r in catalog['stores']}|{r.get('building') for r in read('retail/frontages.json') if r['region']==key}
 for signs in read('retail/extra-signs.gz')[key]:blocked.update(map(int,signs))
 if east:
  blocked.update(i for _,group in read('dongtan-apartment-names.json') for i,*_ in group)
  blocked.update([890,891,892,1075,922,8287])
 else:blocked.update(map(int,read('byeongjeom-buildings/apartment-labels.json')))
 roads=[];segs=[]
 for _,ids,w,*_rest in d['roads']:
  line=[pts[i] for i in ids]
  if len(line)<2:continue
  roads.append(LineString(line).buffer(w/2+1.2,quad_segs=3))
  if 4<=w<=24:
   for a,b in zip(line,line[1:]):
    if math.dist(a,b)>=12:segs.append((a,b,w))
 if east:roads.extend(LineString(line).buffer(3) for line in lanes['busways'] if len(line)>1)
 onroad=index(roads)
 water=index([Polygon(p).buffer(.5) for p in d['water'] if len(p)>=3])
 allb=[];options=[]
 for i,(ring,h,hidden,*_) in enumerate(rows):
  if len(ring)<3:continue
  poly=Polygon(ring).buffer(0);allb.append(poly)
  info=meta.get(str(i)) or ['','']
  if i in blocked or hidden or not 6<=h<=90 or len(info)>1 and info[1] or info[0] not in ('','yes','commercial','apartments','residential','retail','office','school'):continue
  if not 115<=poly.area<=2400:continue
  x,z=poly.centroid.coords[0]
  if (x< -3200 if east else x>=-3450) or math.hypot(x+12,z-308)<180 or math.hypot(x+5406,z+976)<115:continue
  rect=poly.minimum_rotated_rectangle
  if poly.area<.91*rect.area or onroad(rect) or water(rect):continue
  v=list(rect.exterior.coords)
  p,q,r=v[:3]
  if math.dist(p,q)<math.dist(q,r):p,q,r=v[1:4]
  W,D=math.dist(p,q),math.dist(q,r)
  if D<7 or W/D>4.3:continue
  X,Z=rect.centroid.coords[0]
  options.append((i,X,Z,-math.atan2(q[1]-p[1],q[0]-p[0]),W,D,h,info[0]))
 print(key,len(options),flush=True)
 bound=index(allb)
 avoid=index([Point(u[:2]).buffer(5) for u in (read('dongtan-boarding.json') if east else d.get('signals',[])+d.get('lamps',[]))])
 result=[];used=set();order=range(35) if east else range(35,50)
 for k in [4,3,7,9,8,2,1,6,5,0]:
  for n in order:
   def score(v):
    i,x,z,y,w,l,h,kind=v
    match=kind=={4:'apartments',3:'school',7:'retail',9:'office'}.get(k,'commercial')
    return (0 if match else 1 if kind in ('','yes') else 4)+abs(math.log((w/l)/2))+.25*abs(math.log(h/(3*([5,3,4,4,12,3,6,2,9,7][k]+n%10))))+.22*random.random()
   row=min((v for v in options if v[0] not in used),key=score)
   i,x,z,y,w,l,h,_=row;used.add(i)
   result.append([k*50+n,i,x,z,y,w,l])
 random.shuffle(segs)
 near=[];taken=[]
 for a,b,w in segs:
  yaw=-math.atan2(b[1]-a[1],b[0]-a[0])
  for side in [1,-1]:
   x=(a[0]+b[0])/2+side*math.sin(yaw)*(w/2+6)
   z=(a[1]+b[1])/2+side*math.cos(yaw)*(w/2+6)
   if (x< -3200 if east else x>=-3450) or math.hypot(x+12,z-308)<100 or math.hypot(x+5406,z+976)<100:continue
   area=Point(x,z).buffer(4.15)
   if not (onroad(area) or bound(area) or water(area) or avoid(area)):
    near.append([x,z,yaw+(math.pi if side==1 else 0)]);break
 near.sort(key=lambda v:math.hypot(v[0]-(0 if east else -5700),v[1])*.15+random.random()*900)
 for n in order:
  for k in range(10,20):
   while near:
    x,z,y=near.pop(0)
    if all(math.hypot(x-X,z-Z)>18 for X,Z in taken):break
   else:raise ValueError('insufficient clear verges')
   taken.append((x,z));result.append([k*50+n,-1,x,z,y])
 sites[key]=[[round(a,4) for a in r] for r in result]
 print(len(result),flush=True)
assert sorted(v[0] for group in sites.values() for v in group)==list(range(1000))
open('src/sculta-sites.js','w').write('// Generated by scripts/sculta-sites.py\nexport const sites='+json.dumps(sites,separators=(',',':'))+'\n')
