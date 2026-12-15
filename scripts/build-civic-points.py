"""Run from repository root with a local parking-info.json from the pinned snapshot."""
import json
import sys
from pathlib import Path

SOURCE = 'https://github.com/gitdevhj-hub/chadding-data/blob/72f310e0b5fd9c7ef34f8edb99759c7c1b974fd3/parking-info.json'
src = json.loads(Path(sys.argv[1]).read_text(encoding='utf8'))
ring = json.loads(Path('data/hwaseong-boundary.geojson').read_text(encoding='utf8'))['geometry']['coordinates'][0]


def inside(x, y):
    if not (126.5 < x < 127.25 and 36.9 < y < 37.35):
        return False
    return sum((ay > y) != (by > y) and x < (bx-ax)*(y-ay)/(by-ay)+ax
               for (ax, ay), (bx, by) in zip(ring, ring[1:]+ring[:1])) % 2


def points(key):
    values = src[key]
    assert len(values) % 2 == 0
    for i, (lat, lon) in enumerate(zip(values[::2], values[1::2])):
        if inside(lon, lat):
            yield lon, lat, i


# The mirror groups multiple enforcement types. These are candidates only.
assert src['updatedAt'] == '2026-12-02'
assert len(src['cameraAttrs'])*2 == len(src['cameras'])
school = sorted(set((x, y) for x, y, _ in points('schoolZones')))
camera = [[x, y, src['cameraAttrs'][i].split('|', 2)[2]]
          for x, y, i in points('cameras') if src['cameraAttrs'][i].startswith('P-|0|')]
assert len(school) == 194 and len(camera) == len(set((x,y) for x,y,_ in camera)) == 106
result = dict(snapshot=src['updatedAt'], source=SOURCE, school=school, camera=camera)
Path('data/civic-points.json').write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':')), encoding='utf8')
