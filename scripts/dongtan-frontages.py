"""Select 1,000 mapped buildings near Dongtan Station and their street-facing walls."""
import collections
import csv
import gzip
import json
import math
import sys

import osmium
from pathlib import Path

root = Path(__file__).resolve().parents[1]
with gzip.open(root / 'data/dongtan-game.gz', 'rt') as src:
    city = json.load(src)
details = json.loads((root / 'data/dongtan-buildings.json').read_text())
lanes = json.loads((root / 'data/station-lanes.json').read_text())
hidden = set(map(int, lanes['tunnels']))
roads = collections.defaultdict(list)
for i, (_, ids, *_) in enumerate(city['roads']):
    if i in hidden:
        continue
    for a, b in zip(ids, ids[1:]):
        p, q = city['points'][a], city['points'][b]
        for gx in range(min(p[0], q[0]) // 100, max(p[0], q[0]) // 100 + 1):
            for gz in range(min(p[1], q[1]) // 100, max(p[1], q[1]) // 100 + 1):
                roads[gx, gz].append((p, q))

styles = {k: style for style, kinds in {
    'residence': ['apartments', 'residential', 'dormitory'],
    'shop': ['office', 'retail', 'commercial'],
    'school': ['school', 'college', 'university', 'kindergarten'],
    'workshop': ['industrial', 'warehouse'],
    'house': ['house', 'terrace', 'semidetached_house'],
}.items() for k in kinds}
candidates = []
for key, (kind, name, *_) in details.items():
    index = int(key)
    ring, height, extra = city['buildings'][index]
    if extra or kind not in styles or name == '롯데백화점' or height < 4:
        continue
    x = sum(p[0] for p in ring) / len(ring)
    z = sum(p[1] for p in ring) / len(ring)
    candidates.append((math.hypot(x, z), index, x, z))
rows = []
for _, index, x, z in sorted(candidates):
    ring = city['buildings'][index][0]
    area = sum(a*d-b*c for (a,b),(c,d) in zip(ring, ring[1:]+ring[:1]))
    if not area:
        continue
    best = None
    for j, ((a,b),(c,d)) in enumerate(zip(ring, ring[1:]+ring[:1])):
        dx, dz = c-a, d-b
        length = math.hypot(dx,dz)
        if length < 6:
            continue
        mx, mz = (a+c)/2, (b+d)/2
        gx, gz = math.floor(mx/100), math.floor(mz/100)
        for u in range(gx-1,gx+2):
            for v in range(gz-1,gz+2):
                for (px,pz),(qx,qz) in roads[u,v]:
                    rx, rz = qx-px,qz-pz
                    t = max(0,min(1,((mx-px)*rx+(mz-pz)*rz)/max(1,rx*rx+rz*rz)))
                    ox, oz = px+t*rx-mx,pz+t*rz-mz
                    if (ox*dz-oz*dx)*area <= 0:
                        continue
                    dist = math.hypot(ox,oz)
                    if dist <= 140 and (best is None or (dist,j)<best):
                        best = (dist,j)
    if best is None:
        continue
    kind, name, *_ = details[str(index)]
    rows.append(dict(building=index,face=best[1],style=styles[kind],kind=kind,name=name,
                     lng=round(127.097+x/88600,6),lat=round(37.2-z/111195,6)))
    if len(rows)==1000:
        break
assert len(rows)==1000
(root/'data/dongtan-frontages.json').write_text(json.dumps([[r['building'],r['face'],r['style']] for r in rows],separators=(',',':')))
# Relate each selected footprint back to its original, independently inspectable map feature.
footprints={tuple(map(tuple,city['buildings'][r['building']][0])): r for r in rows}
for way in osmium.FileProcessor(sys.argv[1]).with_locations().with_filter(osmium.filter.KeyFilter('building')).with_filter(osmium.filter.EntityFilter(osmium.osm.WAY)):
    if len(way.nodes)<4 or not way.nodes[0].location.valid():
        continue
    p=way.nodes[0]
    if not (127.032<p.lon<127.158 and 37.136<p.lat<37.252):
        continue
    ring=tuple((round((n.lon-127.097)*88600),round((37.2-n.lat)*111195)) for n in way.nodes if n.location.valid())
    r=footprints.get(ring[:-1])
    if r and way.tags.get('building')==r['kind']:
        r['map']='https://www.openstreetmap.org/way/'+str(way.id)
assert all('map' in r for r in rows)
with (root/'docs/dongtan-frontages.csv').open('w',encoding='utf-8-sig',newline='') as out:
    writer=csv.DictWriter(out,fieldnames=rows[0]);writer.writeheader();writer.writerows(rows)
print(collections.Counter(r['style'] for r in rows))
