"""Join mapped apartment footprints to named residential estates in the game export."""
import gzip
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

import osmium
from shapely import STRtree, from_wkb
from shapely.affinity import affine_transform
from shapely.geometry import Polygon

city = json.load(gzip.open('data/dongtan-game.gz'))
details = json.loads(Path('data/dongtan-buildings.json').read_text())
footprints = {tuple(map(tuple, ring)): i for i, (ring, _, synthetic) in enumerate(city['buildings']) if not synthetic}
zones, names, refs = [], [], {}
factory = osmium.geom.WKBFactory()
processor = osmium.FileProcessor(sys.argv[1]).with_locations().with_areas().with_filter(osmium.filter.EntityFilter(osmium.osm.WAY | osmium.osm.AREA))
for obj in processor:
    tags = obj.tags
    if obj.is_way() and tags.get('building') == 'apartments' and tags.get('ref'):
        first = obj.nodes[0]
        if not first.location.valid() or not (127.03 < first.lon < 127.16 and 37.13 < first.lat < 37.26):
            continue
        ring = tuple((round((n.lon-127.097)*88600), round((37.2-n.lat)*111195)) for n in obj.nodes)
        index = footprints.get(ring[:-1])
        if index is not None:
            refs[index] = tags['ref']
    if not obj.is_area():
        continue
    meta = tags.get('landuse') == 'commercial' and tags.get('name:ko',tags.get('name','')) == '메타폴리스'
    if not (meta or tags.get('landuse') == 'residential' or tags.get('residential') == 'apartments'):
        continue
    name = tags.get('name:ko') or tags.get('name')
    if not name:
        continue
    for ring in obj.outer_rings():
        first = next(iter(ring))
        break
    else:
        continue
    if not first.location.valid() or not (127.025 < first.lon < 127.17 and 37.12 < first.lat < 37.27):
        continue
    poly = affine_transform(from_wkb(factory.create_multipolygon(obj)), [88600,0,0,-111195,-127.097*88600,37.2*111195]).buffer(0)
    if poly.area and (meta or tags.get('residential')=='apartments' or re.search(r'아파트|단지|마을|타운|자이|캐슬|아이파크|푸르지오|래미안|유보라|더샵|힐스테이트|리슈빌|우미린|파라곤|포레|리체|브라운스톤|휴먼시아|센트럴|제일풍경채|사랑으로|예미지|서해그랑블|꿈에그린|호반|반도|행복주택|주공|스위첸|이편한|e편한|베라체|비발디|신안인스빌|에듀|금강펜테리움|그대가 프리미어|SK뷰|오스카빌|로얄듀크|더모스트테라스|하우스디',name,re.I)):
        zones.append(poly)
        names.append(name.strip())
tree = STRtree(zones)
groups = defaultdict(list)
for key, row in details.items():
    if row[0] != 'apartments':
        continue
    i = int(key)
    ring = city['buildings'][i][0]
    poly = Polygon(ring).buffer(0)
    if poly.is_empty or not poly.area:
        continue
    raw = row[1].strip()
    if re.fullmatch(r'\d+ \(오피스텔\)',raw):
        raw = raw.split()[0]
    if raw == '2320ㅡ':
        raw = ''
    match = re.fullmatch(r'(?:(.*?)\s*)?(\d{1,4}|[A-Z가나다라마])동',raw)
    bare = re.fullmatch(r'(?:\d{1,4}|[A-Z가나다라마])',raw)
    name = (match[1] or '').strip() if match else '' if bare else raw
    unit = match[2] if match else bare[0] if bare else refs.get(i,'').removesuffix('동')
    unit = unit+'동' if re.fullmatch(r'\d{1,4}|[A-Z가나다라마]',unit) else ''
    hits = sorted((zones[j].area, names[j]) for j in tree.query(poly) if zones[j].covers(poly.representative_point()) and zones[j].intersection(poly).area >= .9*poly.area)
    if not name and hits:
        name = hits[0][1]
    if name or unit:
        groups[name].append([i,unit,*ring[0]])
out = Path('data/dongtan-apartment-names.json')
out.write_text('[\n'+',\n'.join(json.dumps([name,rows],ensure_ascii=False,separators=(',',':')) for name,rows in sorted(groups.items()))+'\n]\n')
print(len(zones),'boundaries',len(groups)-int('' in groups),'names',sum(len(r) for n,r in groups.items() if n),'named buildings',len(groups.get('',[])),'number only')
