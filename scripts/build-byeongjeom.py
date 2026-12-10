"""Export surface streets and mapped building footprints within Byeongjeom-gu."""
import gzip, json, sys
from pathlib import Path
import osmium
from shapely.geometry import Point, Polygon, LineString
from shapely.ops import polygonize, unary_union
from shapely.prepared import prep

source=sys.argv[1]
class Boundary(osmium.SimpleHandler):
    def relation(self,r):
        if r.id==20186288:self.members={m.ref:m.role for m in r.members if m.type=='w'}
class Outline(osmium.SimpleHandler):
    def way(self,w):
        if w.id in boundary.members:
            lines.setdefault(boundary.members[w.id],[]).append(LineString([(n.lon,n.lat) for n in w.nodes]))
boundary=Boundary();boundary.apply_file(source)
lines={}; Outline().apply_file(source,locations=True)
poly=unary_union(list(polygonize(lines['outer'])))
if lines.get('inner'):poly=poly.difference(unary_union(list(polygonize(lines['inner']))))
bounds=poly.bounds; area=prep(poly)
print('bounds',bounds,flush=True)
def inside(n):
    return n.location.valid() and bounds[0]<=n.lon<=bounds[2] and bounds[1]<=n.lat<=bounds[3] and area.covers(Point(n.lon,n.lat))
def xy(n):return [round((n.lon-127.097)*88600),round((37.2-n.lat)*111195)]
points=[];ids={};roads=[];names=[];buildings=[];parks=[];water=[];crossings=[];signals=[];lamps=[];dest={}
widths=dict(motorway=18,trunk=16,primary=14,secondary=12,tertiary=10,residential=7,service=5,unclassified=7,living_street=5)
def nodeid(n):
    if n.ref not in ids:ids[n.ref]=len(points);points.append(xy(n))
    return ids[n.ref]
class City(osmium.SimpleHandler):
    def node(self,n):
        t=n.tags; tag=t.get('highway'); station=t.get('railway') in ('station','halt')
        if (tag in ('crossing','traffic_signals','street_lamp') or station) and inside(n):
            if station and t.get('name'):dest[t.get('name')]=[n.lon,n.lat]
            if tag in ('crossing','traffic_signals','street_lamp'):
                {'crossing':crossings,'traffic_signals':signals,'street_lamp':lamps}[tag].append(xy(n))
    def way(self,w):
        t=w.tags;kind=t.get('highway','').removesuffix('_link');b=t.get('building');wet=t.get('natural')=='water';park=t.get('leisure')=='park' or t.get('landuse') in ('forest','grass')
        if not(kind in widths or b or wet or park) or len(w.nodes)<2:return
        ns=list(w.nodes)
        if not any(n.location.valid() and bounds[0]<=n.lon<=bounds[2] and bounds[1]<=n.lat<=bounds[3] for n in (ns[0],ns[len(ns)//2],ns[-1])):return
        name=t.get('name:ko') or t.get('name') or ''
        if kind in widths and t.get('area')!='yes' and t.get('tunnel','no')=='no':
            oneway=t.get('oneway');d=-1 if oneway=='-1' else int(oneway in ('1','true','yes') or (oneway is None and (kind=='motorway' or t.get('junction')=='roundabout')))
            access=next((t[k] for k in ('motorcar','motor_vehicle','vehicle','access') if k in t),'')
            usable=int(access not in ('no','private','customers','delivery','agricultural','forestry') and t.get('service')!='driveway' and '택시 전용' not in name and '버스전용' not in name and '버스 전용' not in name)
            lane=t.get('lanes','');lanes=int(lane) if lane.isdigit() and 0<int(lane)<16 else None
            seg=[]
            def finish():
                if len(seg)>1:
                    road=[d,seg.copy(),lanes*3.35 if lanes else widths[kind],usable]
                    if lanes:road.append(lanes)
                    roads.append(road);names.append(name)
                seg.clear()
            prev=None
            for n in ns:
                if inside(n):
                    if prev is not None and not area.covers(LineString([prev,(n.lon,n.lat)])):finish()
                    seg.append(nodeid(n));prev=(n.lon,n.lat)
                else:finish();prev=None
            finish()
        elif w.is_closed() and len(ns)>3 and all(inside(n) for n in ns):
            ring=[xy(n) for n in ns[:-1]]
            if b and b!='no':
                try:h=float(t.get('height','').split(' m')[0])
                except ValueError:
                    try:h=float(t.get('building:levels',''))*3.1
                    except ValueError:h=48 if b=='apartments' else 9
                buildings.append([ring,round(min(250,max(3,h))),0])
                if name and (name.endswith('구청') or name in ('병점역','병점도서관')):dest[name]=[ns[0].lon,ns[0].lat]
            elif wet or park:
                (water if wet else parks).append(ring)
                if name.endswith('공원') and len(dest)<35:dest[name]=[ns[0].lon,ns[0].lat]
City().apply_file(source,locations=True)
station=next(v for k,v in dest.items() if k in ('병점','병점역'))
data=dict(points=points,roads=roads,buildings=buildings,parks=parks,water=water,names=names,crossings=crossings,signals=signals,lamps=lamps,destinations=sorted(dest.items()),spawn=station,paths=[],boarding=[],green=dict(patches=[],nodes=[[0,len(points)]]),bounds=bounds)
# Start on the nearest named public street to the station, away from taxi queues.
station_xy=Point((station[0]-127.097)*88600,(37.2-station[1])*111195)
candidates=[LineString([points[j] for j in r[1]]) for r,name in zip(roads,names) if r[3] and name.endswith(('로','길')) and '전용' not in name]
street=min(candidates,key=station_xy.distance)
start=street.interpolate(street.project(station_xy))
data['spawn']=[127.097+start.x/88600,37.2-start.y/111195]
out=Path('data/byeongjeom-city.gz');out.write_bytes(gzip.compress(json.dumps(data,separators=(',',':'),ensure_ascii=False).encode(),mtime=0))
print({k:len(v) for k,v in data.items()},station,out.stat().st_size)
