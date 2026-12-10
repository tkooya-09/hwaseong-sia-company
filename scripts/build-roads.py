"""Build the game road network from Geofabrik's South Korea OpenStreetMap PBF.

Usage: python scripts/build-roads.py south-korea-latest.osm.pbf
Requires osmium and shapely.
"""
import gzip
import json
import sys
from pathlib import Path

import osmium
from shapely.geometry import LineString, shape
from shapely.prepared import prep

ROOT = Path(__file__).resolve().parents[1]
boundary = shape(json.loads((ROOT / 'data/hwaseong-boundary.geojson').read_text())['geometry'])
city = prep(boundary)
west, south, east, north = boundary.bounds
highways = {
    'motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'unclassified',
    'residential', 'living_street', 'service', 'motorway_link', 'trunk_link',
    'primary_link', 'secondary_link', 'tertiary_link',
}
blocked = {'no', 'private', 'customers', 'delivery', 'agricultural', 'forestry'}
points, point_ids, ways = [], {}, []


def add_point(key, xy):
    if key not in point_ids:
        point_ids[key] = len(points)
        points.append(xy)
    return point_ids[key]


class Roads(osmium.SimpleHandler):
    def way(self, way):
        tags = way.tags
        highway = tags.get('highway')
        access = next((tags[k] for k in ('motorcar', 'motor_vehicle', 'vehicle', 'access') if k in tags), '')
        if highway not in highways or access in blocked or tags.get('area') == 'yes' or tags.get('service') == 'driveway':
            return
        oneway = next((tags[k] for k in ('oneway:motorcar', 'oneway:motor_vehicle', 'oneway') if k in tags), None)
        if oneway in {'reversible', 'alternating'}:
            return
        direction = -1 if oneway == '-1' else int(
            oneway in {'yes', 'true', '1'}
            or (oneway is None and (tags.get('junction') in {'roundabout', 'circular'} or highway == 'motorway'))
        )
        nodes = [(n.ref, (n.lon, n.lat)) for n in way.nodes if n.location.valid()]
        if not any(west - .02 <= x <= east + .02 and south - .02 <= y <= north + .02 for _, (x, y) in nodes):
            return
        for i, ((a_id, a), (b_id, b)) in enumerate(zip(nodes, nodes[1:])):
            if a == b:
                continue
            line = LineString([a, b])
            if city.covers(line):
                ways.append([direction, [add_point(a_id, a), add_point(b_id, b)]])
            elif city.intersects(line):
                clipped = boundary.intersection(line)
                for j, piece in enumerate(getattr(clipped, 'geoms', [clipped])):
                    if piece.geom_type != 'LineString' or piece.is_empty:
                        continue
                    first, last = piece.coords[0], piece.coords[-1]
                    if (first[0] - last[0]) * (a[0] - b[0]) + (first[1] - last[1]) * (a[1] - b[1]) < 0:
                        first, last = last, first
                    ids = [
                        add_point(a_id if first == a else (way.id, i, j, 0), first),
                        add_point(b_id if last == b else (way.id, i, j, 1), last),
                    ]
                    ways.append([direction, ids])


Roads().apply_file(sys.argv[1], locations=True, idx='flex_mem')
output = ROOT / 'data/hwaseong-roads.json.gz'
encoded = json.dumps({'points': points, 'ways': ways}, separators=(',', ':')).encode()
output.write_bytes(gzip.compress(encoded, mtime=0))
print(f'{len(ways):,} road segments, {len(points):,} nodes, {output.stat().st_size:,} bytes')
