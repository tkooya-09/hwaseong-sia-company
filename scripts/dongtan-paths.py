"""Export 10,000 previously unrendered Dongtan walking and cycling path segments."""
import csv
import gzip
import io
import json
import math
from pathlib import Path
import sys
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import osmium
from shapely.geometry import LineString, Point
from shapely.ops import polygonize, unary_union
from shapely.prepared import prep

root=Path(__file__).resolve().parents[1]
source=sys.argv[1]
city=json.load(gzip.open(root/'data/dongtan-game.gz'))
street_edges={tuple(sorted((tuple(city['points'][a]),tuple(city['points'][b]))))
              for _,nodes,*_ in city['roads'] for a,b in zip(nodes,nodes[1:])}
for rel in osmium.FileProcessor(source).with_filter(osmium.filter.EntityFilter(osmium.osm.RELATION)):
    if rel.id==13354995:
        outer={m.ref for m in rel.members if m.type=='w' and m.role=='outer'}
        holes={m.ref for m in rel.members if m.type=='w' and m.role=='inner'}
        break
lines={}
ways=[]
allowed={'footway','path','cycleway','pedestrian','steps'}
for w in osmium.FileProcessor(source).with_locations().with_filter(osmium.filter.EntityFilter(osmium.osm.WAY)):
    if w.id in outer|holes:
        lines[w.id]=LineString([(n.lon,n.lat) for n in w.nodes])
    t=w.tags
    if t.get('highway') not in allowed or len(w.nodes)<2:continue
    p=w.nodes[0]
    if not p.location.valid() or not (127.032<p.lon<127.158 and 37.136<p.lat<37.252):continue
    if any(t.get(k,'no')!='no' for k in ('area','tunnel','indoor','bridge','covered')) or t.get('layer','0')!='0' or t.get('level','0')!='0' or t.get('access') in ('no','private') or t.get('footway')=='crossing':continue
    if not all(n.location.valid() for n in w.nodes):continue
    pts=[(n.lon,n.lat) for n in w.nodes]
    ways.append((w.id,t.get('highway'),t.get('surface',''),t.get('width',''),t.get('name:ko') or t.get('name',''),pts))
assert set(lines)==outer|holes
zone=unary_union(list(polygonize([lines[i] for i in outer])))
if holes:zone=zone.difference(unary_union(list(polygonize([lines[i] for i in holes]))))
area=prep(zone)
unique=set()
items=[]
for way,kind,surface,width,name,pts in sorted(ways,key=lambda row:((row[0]*2654435761)%4294967296,row[0])):
    for i,(a,b) in enumerate(zip(pts,pts[1:])):
        if not area.covers(Point(a)) or not area.covers(Point(b)):continue
        xy=lambda p:(round((p[0]-127.097)*88600),round((37.2-p[1])*111195))
        p,q=xy(a),xy(b)
        key=tuple(sorted((p,q)))
        if key in street_edges or key in unique or math.dist(p,q)<3:continue
        unique.add(key)
        try:measured=float(width.removesuffix(' m'))
        except ValueError:measured=0
        items.append((p,q,kind,surface, measured if 0.5<=measured<=10 else 0,way,i,name,*a,*b))
    if len(items)>=10000:break
items=items[:10000]
assert len(items)==10000,len(items)
path=root/'data/dongtan-active-paths.json.gz'
path.write_bytes(gzip.compress(json.dumps([r[:5] for r in items],separators=(',',':')).encode(),mtime=0))
out=io.StringIO();w=csv.writer(out);w.writerow(['osm_way','segment','name','from_lng','from_lat','to_lng','to_lat','kind','surface','width_m_if_recorded','source'])
for p,q,kind,surface,width,way,i,*attrs in items:
    w.writerow([way,i,*attrs,kind,surface,width or '',f'https://www.openstreetmap.org/way/{way}'])
with ZipFile(root/'docs/dongtan-active-paths.zip','w') as z:
    z.writestr(ZipInfo('dongtan-active-paths.csv'),out.getvalue().encode('utf-8-sig'),compress_type=ZIP_DEFLATED)
from collections import Counter
print(Counter(r[2] for r in items),'surface',sum(bool(r[3]) for r in items),'ways',len({r[5] for r in items}))
