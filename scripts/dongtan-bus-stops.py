"""Locate mapped bus boarding points outside the game's traffic lanes."""
import gzip,json,sys,math
from pathlib import Path
import osmium
from shapely.geometry import LineString,Point,Polygon
from shapely.strtree import STRtree
from shapely.ops import polygonize,unary_union

root=Path(__file__).resolve().parents[1]
d=json.load(gzip.open(root/'data/dongtan-game.gz'))
roads=[LineString([d['points'][i] for i in ids]) for _,ids,*_ in d['roads']]
width=[r[2] for r in d['roads']]
for i,n in json.loads((root/'data/station-lanes.json').read_text())['lanes'].items():width[int(i)]=max(3.5,n*3.25)
tree=STRtree(roads)
barriers=STRtree([r.buffer(w/2+.45) for r,w in zip(roads,width)]+[Polygon(b[0]).buffer(.3) for b in d['buildings']])
source=sys.argv[1];xy=lambda lon,lat:(round((lon-127.097)*88600),round((37.2-lat)*111195))
for rel in osmium.FileProcessor(source).with_filter(osmium.filter.EntityFilter(osmium.osm.RELATION)):
    if rel.id==13354995:
        outer={m.ref for m in rel.members if m.type=='w' and m.role=='outer'}
        holes={m.ref for m in rel.members if m.type=='w' and m.role=='inner'}
        break
lines={}
for w in osmium.FileProcessor(source).with_locations().with_filter(osmium.filter.EntityFilter(osmium.osm.WAY)):
    if w.id in outer or w.id in holes:lines[w.id]=LineString([xy(n.lon,n.lat) for n in w.nodes])
assert set(lines)==outer|holes
district=unary_union(list(polygonize([lines[i] for i in outer])))
if holes:district=district.difference(unary_union(list(polygonize([lines[i] for i in holes]))))
out=[];seen=set()
for n in osmium.FileProcessor(source).with_filter(osmium.filter.EntityFilter(osmium.osm.NODE)).with_filter(osmium.filter.KeyFilter('public_transport','highway')):
    if not n.location.valid() or not (127.032<n.lon<127.158 and 37.136<n.lat<37.252):continue
    t=n.tags
    if t.get('public_transport')=='stop_position' or not (t.get('highway')=='bus_stop' or (t.get('public_transport')=='platform' and t.get('bus')=='yes')):continue
    x,z=xy(n.lon,n.lat);p=Point(x,z)
    if (x,z) in seen or not district.covers(p) or len(barriers.query(p,predicate='intersects')):continue
    if -145<x<45 and -190<z<240:continue  # bespoke station frontage
    line=roads[tree.nearest(p)]
    if p.distance(line)>35:continue
    q=line.interpolate(line.project(p));yaw=round(math.atan2(q.x-x,q.y-z),3)
    out.append([x,z,yaw,t.get('name:ko') or t.get('name',''),n.id]);seen.add((x,z))
assert out
(root/'data/dongtan-boarding.json').write_text(json.dumps(out,ensure_ascii=False,separators=(',',':')))
print(len(out),'verified boarding points',sum(bool(row[3]) for row in out),'named')
