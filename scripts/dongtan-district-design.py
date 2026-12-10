"""Match independent mapped objects in the game's Dongtan district to their OSM ways."""
import collections
import csv
import gzip
import json
import math
from pathlib import Path
import sys

import osmium
from shapely.geometry import LineString, Point
from shapely.ops import polygonize, unary_union
from shapely.prepared import prep

root = Path(__file__).resolve().parents[1]
source = sys.argv[1]
city = json.load(gzip.open(root/'data/dongtan-game.gz','rt'))
prior = {r[0] for r in json.loads((root/'data/dongtan-frontages.json').read_text())}
buildings = {tuple(map(tuple, ring)): i for i,(ring,h,extra) in enumerate(city['buildings']) if not extra and i not in prior}
paths = {tuple(tuple(city['points'][p]) for p in r[1]):i for i,r in enumerate(city['roads'])}
limits = json.loads((root/'data/station-lanes.json').read_text())
omitted = set(limits['tunnels'])
relation = 13354995
for rel in osmium.FileProcessor(source).with_filter(osmium.filter.EntityFilter(osmium.osm.RELATION)):
    if rel.id == relation:
        outer = {m.ref for m in rel.members if m.type=='w' and m.role=='outer'}
        holes = {m.ref for m in rel.members if m.type=='w' and m.role=='inner'}
        break
lines = {}
matches = []
for way in osmium.FileProcessor(source).with_locations().with_filter(osmium.filter.EntityFilter(osmium.osm.WAY)):
    if way.id in outer or way.id in holes:
        lines[way.id] = LineString([(n.lon,n.lat) for n in way.nodes])
    tags = way.tags
    if not ('building' in tags or 'highway' in tags) or len(way.nodes)<2:
        continue
    p = way.nodes[0]
    if not p.location.valid() or not (127.032<p.lon<127.158 and 37.136<p.lat<37.252):
        continue
    coords = [(n.lon,n.lat) for n in way.nodes if n.location.valid()]
    ring = tuple((round((lon-127.097)*88600),round((37.2-lat)*111195)) for lon,lat in coords)
    name = tags.get('name:ko') or tags.get('name','')
    if 'building' in tags and ring[0]==ring[-1] and ring[:-1] in buildings and name!='롯데백화점':
        idx = buildings[ring[:-1]]
        kind = tags['building']
        style = 'tower' if kind in ('apartments','residential','dormitory') else 'glass' if kind in ('commercial','office','retail') else 'metal' if kind in ('industrial','warehouse') else 'campus' if kind in ('school','college','university','kindergarten') else 'masonry'
        matches.append(('building',idx,way.id,kind,name,*coords[0],style,0))
    elif 'highway' in tags and ring in paths and paths[ring] not in omitted and tags.get('tunnel','no')=='no':
        kind = tags['highway']
        style = 'arterial' if kind.removesuffix('_link') in ('motorway','trunk','primary','secondary','tertiary') else 'access' if kind in ('service','living_street') else 'local'
        lanes = tags.get('lanes','')
        matches.append(('road',paths[ring],way.id,kind,name,*coords[0],style,int(lanes) if lanes.isdigit() and 0<int(lanes)<=12 else 0))
assert set(lines)==outer|holes
outline = unary_union(list(polygonize([lines[i] for i in outer])))
if holes:
    outline = outline.difference(unary_union(list(polygonize([lines[i] for i in holes]))))
assert outline.area>0
district = prep(outline)
build = [(*r,-1) for r in matches if r[0]=='building' and district.covers(Point(r[5],r[6]))]
assert len({r[2] for r in build})==len(build)
segments = []
seen = set()
for r in matches:
    if r[0]!='road':
        continue
    nodes=city['roads'][r[1]][1]
    for segment,(a,b) in enumerate(zip(nodes,nodes[1:])):
        key=tuple(sorted((a,b)))
        (x,z),(u,v)=city['points'][a],city['points'][b]
        if key in seen or math.hypot(x-u,z-v)<5:
            continue
        lon,lat=127.097+(x+u)/177200,37.2-(z+v)/222390
        if not district.covers(Point(lon,lat)):
            continue
        seen.add(key)
        segments.append((*r[:5],round(lon,7),round(lat,7),*r[7:],segment))
# Group segments from the same way, in source order, for continuous street finishes.
segments.sort(key=lambda r:((r[2]*2654435761)%4294967296,r[-1]))
chosen=build+segments[:10000-len(build)]
assert len(chosen)==len({(r[0],r[1],r[-1]) for r in chosen})==10000
release='dongtan-district-design'
if '--new-streets' in sys.argv[2:]:
    from zipfile import ZipFile
    from io import TextIOWrapper
    with ZipFile(root/'docs/dongtan-district-design.zip') as old:
        with old.open('dongtan-district-design.csv') as buf:
            previous={int(r['osm_way']) for r in csv.DictReader(TextIOWrapper(buf,encoding='utf-8-sig')) if r['type']=='road'}
    fresh=[r for r in segments if r[2] not in previous]
    fresh.sort(key=lambda r:(not bool(r[8]),not bool(r[4]),(r[2]*2654435761)%4294967296,r[-1]))
    chosen=fresh[:1000]
    assert len({(r[1],r[-1]) for r in chosen})==1000
    build=[]
    release='dongtan-new-streets'
data={'building' :[[r[1],r[7]] for r in build],
      'road':[[r[1],r[-1],r[7],r[8]] for r in chosen if r[0]=='road']}
(root/'data'/f'{release}.json.gz').write_bytes(gzip.compress(json.dumps(data,separators=(',',':')).encode(),mtime=0))
from io import StringIO
from zipfile import ZipFile,ZIP_DEFLATED,ZipInfo
out=StringIO(newline='')
w=csv.writer(out);w.writerow(['type','game_index','osm_way','mapped_type','mapped_name','longitude','latitude','design','mapped_lanes','segment','source'])
for r in chosen:
    w.writerow([*r,'https://www.openstreetmap.org/way/'+str(r[2])])
with ZipFile(root/'docs'/f'{release}.zip','w') as archive:
    archive.writestr(ZipInfo(release+'.csv'),out.getvalue().encode('utf-8-sig'),compress_type=ZIP_DEFLATED)
print('Selected',collections.Counter(r[7] for r in chosen),len(set(r[2] for r in chosen if r[0]=='road')),'road ways')
