"""Extract actual OSM outlines near SIA walking routes. python scripts/build-walk-city.py south-korea.osm.pbf"""
import json, gzip, sys, subprocess, math
from pathlib import Path
import osmium, shapely as sh
from shapely.geometry import LineString, Point, Polygon
from scipy.spatial import cKDTree
root=Path(__file__).resolve().parents[1]
data=root/'data'
routes=json.loads((data/'walk-links.json').read_text())
sights=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {sights} from './src/sights.js';import {visits} from './src/town-guide.js';import {civic} from './src/civic-places.js';import {facilities} from './src/facilities.js';console.log(JSON.stringify([...sights,...civic,...visits,...facilities]))"],cwd=root))
def xy(x,y):return round((x-127)*88600),round((37.2-y)*111195)
anchors=[xy(*s['point']) for s in sights]
for r in routes.values():
    line=LineString([(x*.886,22239-y*1.11195) for x,y in r['line']])
    anchors.extend(sh.segmentize(line,40).coords)
centers=cKDTree(anchors[:len(sights)])
tree=cKDTree(anchors)
paths=[[] for s in sights]
def nearby(x,y,limit=160):
    return 126.56<x<127.23 and 37.02<y<37.36 and (tree.query(xy(x,y),distance_upper_bound=limit)[0]<limit or centers.query(xy(x,y))[0]<730)
def name(t):
    return t.get('name:ko') or t.get('name') or t.get('brand') or ''
def business(t):
    return (t.get('shop') or t.get('amenity') in ('restaurant','fast_food','cafe','pharmacy','bank','bar','convenience','bakery'))
class City(osmium.SimpleHandler):
    def node(self,n):
        if business(n.tags) and name(n.tags) and nearby(n.location.lon,n.location.lat):
            shops.append([xy(n.location.lon,n.location.lat),name(n.tags)])
    def way(self,w):
        if w.tags.get('highway') in {'footway','pedestrian','path','living_street','residential'} and w.tags.get('foot',w.tags.get('access')) not in ('private','no','customers') and len(w.nodes)>1 and w.nodes[0].location.valid():
            p=w.nodes[0]
            if 126.56<p.lon<127.23 and 37.02<p.lat<37.36:
                d,i=centers.query(xy(p.lon,p.lat))
                if d<650:
                    line=LineString([xy(n.lon,n.lat) for n in w.nodes if n.location.valid()])
                    if 24<line.length<750:
                        for j in centers.query_ball_point(xy(p.lon,p.lat),600):
                            paths[j].append((line,w.tags.get('highway')))
        if len(w.nodes)<4 or not w.is_closed() or not w.nodes[0].location.valid():return
        t=w.tags;b=t.get('building')
        if not b or b in ('no','construction','ruins','roof') or not nearby(w.nodes[0].lon,w.nodes[0].lat,240):return
        p=Polygon([xy(n.lon,n.lat) for n in w.nodes if n.location.valid])
        if not p.is_valid:p=p.buffer(0)
        if p.geom_type!='Polygon' or p.area<16 or p.area>80000 or (tree.query(p.centroid.coords[0])[0]>165 and centers.query(p.centroid.coords[0])[0]>730):return
        p=p.simplify(.8)
        try:h=float(t.get('height','').split(' m')[0])
        except ValueError:
            try:h=float(t.get('building:levels',''))*3.1
            except ValueError:h=0
        kind=1 if b in ('apartments','residential','dormitory') else 2 if b in ('commercial','office','retail','supermarket','hotel') or business(t) else 3 if b in ('industrial','warehouse','factory') else 0
        shapes.append(p);records.append([kind,round(h) if math.isfinite(h) else 0,name(t),[name(t)] if business(t) and name(t) else []])
shapes,records,shops=[],[],[]
City().apply_file(sys.argv[1],locations=True,idx='flex_mem',filters=[osmium.filter.KeyFilter('building','shop','amenity','highway')])
print('buildings',len(records),'stores',len(shops),flush=True)
index=sh.STRtree(shapes)
if len(sys.argv)>2:
    import sqlite3
    from pyproj import Transformer
    c=sqlite3.connect('file:'+sys.argv[2]+'?immutable=1',uri=True)
    table,col,_,srid,*_=c.execute('select * from gpkg_geometry_columns').fetchone()
    tr=Transformer.from_crs(4326,srid,always_xy=True)
    back=Transformer.from_crs(srid,4326,always_xy=True)
    l,b,r,t=tr.transform_bounds(126.56,37.02,127.23,37.36)
    for blob,k,area in c.execute(f'select geom,ArcheType,NetArea_gf_m2 from "{table}" where fid in (select id from "rtree_{table}_geom" where minx<? and maxx>? and miny<? and maxy>?)',(r,l,t,b)):
        g=sh.from_wkb(blob[8+[0,32,48,48,64][(blob[3]>>1)&7]:])
        for geom in getattr(g,'geoms',[g]):
            if not nearby(*back.transform(*geom.exterior.coords[0][:2])):continue
            poly=Polygon([xy(*pair) for pair in zip(*back.transform(*geom.exterior.coords.xy))])
            if not poly.is_valid or poly.area<20 or len(index.query(poly,predicate='intersects')):continue
            high=k=='MF-WL-high'
            n=round((area or 0)/poly.area)
            shapes.append(poly.simplify(.8));records.append([1 if high else 0,round(n*3.1) if 1<=n<=40 else 0,'',[]])
    index=sh.STRtree(shapes)
for district in ('dongtan','byeongjeom'):
    def read(s):return json.load(gzip.open(data/f'retail/{district}-{s}.json.gz'))
    addr=dict(read('addresses'))
    for title,address,_ in read('names')['stores']:
        if address in addr and title and nearby(*addr[address]):shops.append([xy(*addr[address]),title])
for pt,title in shops:
    point=Point(pt)
    i=index.nearest(point)
    if shapes[i].distance(point)>1.6:continue
    names=records[i][3]
    if title not in names and len(names)<2 and len(title)<30:names.append(title)
out=[]
for p,(kind,h,title,names) in zip(shapes,records):
    x,y=map(round,p.centroid.coords[0])
    ring=[v for a,b in list(p.exterior.coords)[:-1] for v in (round(a-x),round(b-y))]
    out.append([x,y,kind,h,title,names,*ring])
out.sort()
with gzip.GzipFile(str(data/'walk-city.gz'),'wb',mtime=0) as file:file.write(json.dumps(out,ensure_ascii=False,separators=(',',':')).encode())
print('names',sum(len(r[5]) for r in out))

local={}
for i,s in enumerate(sights):
    options=[]
    for line,kind in paths[i]:
        around=index.query(line,predicate='dwithin',distance=72)
        stores=sum(bool(records[j][3]) for j in around)
        score=min(stores,5)*30+min(20,len(around))*4+min(240,line.length)*.4-line.distance(Point(anchors[i]))*(.25 if i<12 else 1.5)+(0 if kind=='residential' else 55)
        options.append((score,line))
    if not options:print('missing',s['id']);continue
    line=max(options,key=lambda v:v[0])[1]
    coords=list(line.coords)
    if i>=12 and math.dist(coords[-1],anchors[i])<math.dist(coords[0],anchors[i]):coords.reverse()
    local[s['id']]=coords
(data/'walk-local.json').write_text(json.dumps(local,separators=(',',':')))
print('local',len(local))
