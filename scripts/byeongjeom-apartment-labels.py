"""Match mapped apartment buildings to named OSM residential boundaries in Byeongjeom."""
import osmium,gzip,json,re
from shapely.geometry import Polygon,Point
from shapely import STRtree
from pathlib import Path
import sys
def load(p):return json.loads(gzip.decompress(Path(p).read_bytes()))
build=load('data/byeongjeom-city.gz')['buildings']
det=load('data/byeongjeom-buildings/details.gz')
builds=[(int(k),v[1],Polygon(build[int(k)][0]).representative_point()) for k,v in det.items() if v[0]=='apartments']
manifest=json.loads(Path('data/byeongjeom-buildings/index.json').read_text())
index=len(build)
for filename in manifest['parts']:
 for ring,height,details,holes in load('data/byeongjeom-buildings/'+filename):
  if details[0]=='apartments':builds.append((index,details[1],Polygon(ring,holes).representative_point()))
  index+=1
complexes=[];numbers={}
class Zones(osmium.SimpleHandler):
 def way(self,w):
  t=w.tags;name=t.get('name:ko') or t.get('name') or ''
  eligible=t.get('landuse')=='residential' or t.get('residential')=='apartments'
  unit=t.get('building')=='apartments' and (t.get('ref') or t.get('addr:unit') or t.get('addr:housename'))
  if not ((eligible and name) or unit) or not w.is_closed():return
  p=w.nodes[0]
  if not p.location.valid() or not(126.96<p.lon<127.09 and 37.17<p.lat<37.26):return
  poly=Polygon([((n.lon-127.097)*88600,(37.2-n.lat)*111195) for n in w.nodes]).buffer(0)
  if eligible and name:complexes.append((name,poly))
  if unit:numbers[w.id]=(str(unit),poly)
Zones().apply_file(sys.argv[1],locations=True)
labels={}
for i,name,p in builds:
 candidates=sorted((poly.area,n) for n,poly in complexes if poly.covers(p))
 n=re.fullmatch(r'(.*?)([0-9]{2,4})(?:동)?',name)
 ref=next((ref for ref,poly in numbers.values() if poly.covers(p) and re.fullmatch(r'\d{2,4}동?',ref)),None)
 block=n[2]+'동' if n else (ref.removesuffix('동')+'동' if ref else '')
 complexname=n[1].strip() if n else (name if name and not name.endswith('동') else '')
 if not complexname and candidates:complexname=candidates[0][1]
 if complexname or block:labels[i]=[complexname,block]
Path('data/byeongjeom-buildings/apartment-labels.json').write_text(json.dumps(labels,ensure_ascii=False,separators=(',',':')))
from collections import Counter
print(len(labels),sum(bool(a and b) for a,b in labels.values()),Counter(a for a,b in labels.values()).most_common(12))
