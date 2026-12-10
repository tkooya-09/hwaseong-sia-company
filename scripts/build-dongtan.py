"""Build the self-contained Dongtan game district from the South Korea OSM extract."""
import gzip
import json
import math
import random
import sys
import osmium
from shapely.geometry import Polygon, LineString, box
from shapely.strtree import STRtree

rng = random.Random(37)
points, ids, roads, buildings, parks, water, zones = [], {}, [], [], [], [], []
blocked = []
widths = dict(motorway=18,trunk=16,primary=14,secondary=12,tertiary=10,residential=7,service=5,unclassified=7,living_street=5)
def xy(n):
    return [round((n.lon-127.097)*88600),round((37.2-n.lat)*111195)]
def idx(n,p):
    if n.ref not in ids:
        ids[n.ref]=len(points)
        points.append(p)
    return ids[n.ref]
names, crossings = [], []
class District(osmium.SimpleHandler):
    def node(self,n):
        if n.tags.get('highway')=='crossing' and n.location.valid() and 127.032<n.lon<127.158 and 37.136<n.lat<37.252:
            crossings.append(xy(n))
    def way(self,w):
        t=w.tags
        highway=t.get('highway','')
        kind=highway.removesuffix('_link')
        building=t.get('building')
        land=t.get('landuse')
        wet=t.get('natural')=='water'
        green=land in ('forest','grass','recreation_ground') or t.get('leisure')=='park'
        zone=land in ('residential','commercial','retail','industrial')
        if not (kind in widths or building or wet or green or zone) or len(w.nodes)<2:return
        first=w.nodes[0]
        if not first.location.valid() or not (127.032<first.lon<127.158 and 37.136<first.lat<37.252):return
        ns=list(w.nodes)
        if any(not n.location.valid() for n in ns):return
        ring=[xy(n) for n in ns]
        if kind in widths and t.get('area')!='yes':
            d=t.get('oneway')
            direction=-1 if d=='-1' else int(d in ('yes','1','true') or (d is None and (kind=='motorway' or t.get('junction')=='roundabout')))
            width=widths[kind]
            access=next((t[k] for k in ('motorcar','motor_vehicle','vehicle','access') if k in t),'')
            names.append(t.get('name:ko') or t.get('name') or '')
            roads.append([direction,[idx(n,p) for n,p in zip(ns,ring)],width,int(access not in ('no','private','delivery','customers','agricultural','forestry') and t.get('service')!='driveway')])
            blocked.append(LineString(ring).buffer(width/2+4))
        elif len(ring)>3 and ring[0]==ring[-1]:
            geom=Polygon(ring).buffer(0)
            if geom.is_empty:return
            if building and building!='no':
                try:h=float(t.get('height','').split(' m')[0])
                except ValueError:
                    try:h=float(t.get('building:levels',''))*3.1
                    except ValueError:h=rng.randint(15,26)*3 if building=='apartments' else rng.choice([7,10,13,16,21])
                buildings.append([ring[:-1],round(max(3,min(250,h))),0]);blocked.append(geom)
            elif green or wet:
                (water if wet else parks).append(ring[:-1]);blocked.append(geom)
            elif zone:zones.append(geom)
District().apply_file(sys.argv[1],locations=True,idx='flex_mem')
tree=STRtree(blocked)
occupied=set()
for zone in zones:
    x0,y0,x1,y1=zone.bounds
    for x in range(math.ceil(max(-5600,x0)/48)*48,int(min(5300,x1)),48):
        for y in range(math.ceil(max(-5400,y0)/48)*48,int(min(6200,y1)),48):
            if (x,y) in occupied:continue
            poly=box(x-9,y-13,x+9,y+13)
            if zone.covers(poly) and len(tree.query(poly,predicate='intersects'))==0:
                occupied.add((x,y))
                buildings.append([list(poly.exterior.coords)[:-1],rng.choice([10,15,18,27,36]),1])
data=dict(points=points,roads=roads,buildings=buildings,parks=parks,water=water)
with open('data/dongtan-game.gz','wb') as f:f.write(gzip.compress(json.dumps(data,separators=(',',':')).encode(),mtime=0))
print({k:len(v) for k,v in data.items()},'game buildings',len(occupied))

with open('data/dongtan-nav.json','w') as f:
    json.dump(dict(names=names,crossings=crossings),f,ensure_ascii=False,separators=(',',':'))
