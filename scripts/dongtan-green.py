"""Sample game vegetation inside mapped Dongtan land cover; one occupied cell = one plant group."""
from collections import Counter, defaultdict
import gzip, json, math, random, sys
from pathlib import Path
import numpy as np
import osmium
import shapely
from shapely.geometry import Polygon,LineString,box
from shapely.ops import polygonize,unary_union
from shapely.strtree import STRtree

root=Path(__file__).resolve().parents[1]
source=sys.argv[1]
city=json.load(gzip.open(root/'data/dongtan-game.gz'))
xy=lambda lon,lat:(round((lon-127.097)*88600),round((37.2-lat)*111195))
for rel in osmium.FileProcessor(source).with_filter(osmium.filter.EntityFilter(osmium.osm.RELATION)):
    if rel.id==13354995:
        outer={m.ref for m in rel.members if m.type=='w' and m.role=='outer'}
        inner={m.ref for m in rel.members if m.type=='w' and m.role=='inner'}
        break
lines={}; patches=[]
for w in osmium.FileProcessor(source).with_locations().with_filter(osmium.filter.EntityFilter(osmium.osm.WAY)):
    if w.id in outer or w.id in inner:
        lines[w.id]=LineString([xy(n.lon,n.lat) for n in w.nodes])
    t=w.tags;kind=t.get('natural') or t.get('landuse') or t.get('landcover')
    if kind not in ('forest','wood','scrub','grass','grassland','meadow','orchard') or len(w.nodes)<4:continue
    p=w.nodes[0]
    if not p.location.valid() or not (127.025<p.lon<127.17 and 37.125<p.lat<37.26):continue
    if w.nodes[0].ref!=w.nodes[-1].ref or not all(n.location.valid() for n in w.nodes):continue
    poly=Polygon([xy(n.lon,n.lat) for n in w.nodes]).buffer(0)
    if not poly.is_empty:patches.append((w.id,kind,poly))
assert set(lines)==outer|inner
area=unary_union(list(polygonize([lines[i] for i in outer]))).intersection(box(-5550,-5700,5390,7050))
if inner:area=area.difference(unary_union(list(polygonize([lines[i] for i in inner]))))
barriers=[Polygon(b[0]).buffer(3) for b in city['buildings']]
barriers += [Polygon(r).buffer(2) for r in city['water']]
barriers += [LineString([city['points'][i] for i in ids]).buffer(w/2+4) for _,ids,w,*_ in city['roads']]
barriers += [LineString([a,b]).buffer((width or 3)/2+2) for a,b,_,_,width in json.load(gzip.open(root/'data/dongtan-active-paths.json.gz'))]
tree=STRtree(barriers)
def jitter(x,z):
    h=(x*73856093 ^ z*19349663)&0xffffffff
    return (h%3)-1,((h>>10)%3)-1
used=set();candidates=[]
for osm,kind,raw in sorted(patches,key=lambda p:p[2].area):
    poly=raw.intersection(area).buffer(-1.5)
    if poly.is_empty:continue
    x0,z0,x1,z1=poly.bounds
    cells=[(x,z) for x in range(math.ceil(x0/4),math.floor(x1/4)+1) for z in range(math.ceil(z0/4),math.floor(z1/4)+1) if (x,z) not in used]
    if not cells:continue
    pts=shapely.points([(4*x+jitter(x,z)[0],4*z+jitter(x,z)[1]) for x,z in cells])
    ok=shapely.contains(poly,pts)
    blocked=tree.query(pts,predicate='intersects')[0]
    ok[blocked]=False
    for i in np.flatnonzero(ok):
        key=cells[i];used.add(key);candidates.append((osm,kind,*key))
assert len(candidates)>=100010,len(candidates)
chosen=random.Random(83159).sample(candidates,100010)
rows=defaultdict(list)
for osm,kind,x,z in chosen:rows[osm,kind,z].append(x)
# A run represents adjacent four-metre cells in the same source polygon and row.
groups=defaultdict(list)
for (osm,kind,z),xs in sorted(rows.items()):
    ranges=[]
    for x in sorted(xs):
        if ranges and ranges[-1][0]+ranges[-1][1]==x:ranges[-1][1]+=1
        else:ranges.append([x,1])
    groups[osm,kind].append([z,*[v for pair in ranges for v in pair]])
out=[[osm,kind,rows] for (osm,kind),rows in groups.items()]
allowed=np.flatnonzero(shapely.covers(area,shapely.points(city['points']))).tolist()
ranges=[]
for i in allowed:
    if ranges and ranges[-1][0]+ranges[-1][1]==i:ranges[-1][1]+=1
    else:ranges.append([i,1])
out={'patches':out,'nodes':ranges}
(root/'data/dongtan-green.json.gz').write_bytes(gzip.compress(json.dumps(out,separators=(',',':')).encode(),mtime=0))
print('source polygons',len(groups),'placed',Counter(row[1] for row in chosen),'eligible',len(candidates))
