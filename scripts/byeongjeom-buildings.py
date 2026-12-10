"""Add mapped outlines to the original district using an OSM extract and Seo et al.'s Gyeonggi GeoPackage (Zenodo 19059275)."""
import argparse
import gzip
import json
import subprocess
import tempfile
from statistics import median
from pathlib import Path
import osmium
from shapely import STRtree, from_wkb, make_valid, set_precision
from shapely.affinity import affine_transform
from shapely.geometry import Polygon, shape
from shapely.ops import polygonize, unary_union

def polygons(g):
    if g.geom_type == 'Polygon':
        yield g
    elif g.geom_type in ('GeometryCollection', 'MultiPolygon'):
        for part in g.geoms:
            yield from polygons(part)

def boundary(source):
    class Members(osmium.SimpleHandler):
        def relation(self, r):
            if r.id == 20186288:
                self.roles = {m.ref:m.role for m in r.members if m.type=='w'}
    members=Members()
    members.apply_file(source)
    lines={'outer':[], 'inner':[]}
    class Lines(osmium.SimpleHandler):
        def way(self,w):
            role=members.roles.get(w.id)
            if role in lines:
                lines[role].append([(n.lon,n.lat) for n in w.nodes])
    Lines().apply_file(source,locations=True)
    return unary_union(list(polygonize(lines['outer']))).difference(unary_union(list(polygonize(lines['inner']))))

def osm_features(source, bounds):
    w,s,e,n=bounds
    factory=osmium.geom.WKBFactory()
    for a in osmium.FileProcessor(source).with_areas(osmium.filter.KeyFilter('building')).with_filter(osmium.filter.EntityFilter(osmium.osm.AREA)).with_filter(osmium.filter.KeyFilter('building')):
        if a.tags.get('building')=='no':continue
        rings=list(a.outer_rings())
        if not any(w-.002<=r[0].lon<=e+.002 and s-.002<=r[0].lat<=n+.002 for r in rings):continue
        yield from ((p,dict(a.tags)) for p in polygons(from_wkb(factory.create_multipolygon(a))))

def research_features(path, bounds):
    with tempfile.TemporaryDirectory() as tmp:
        result=Path(tmp)/'buildings.json'
        subprocess.run(['ogr2ogr','-f','GeoJSON',str(result),path,'-spat_srs','EPSG:4326','-spat',*map(str,bounds),'-t_srs','EPSG:4326'],check=True)
        features=json.loads(result.read_text())['features']
        ratios={}
        for f in features:
            geometry=shape(f['geometry'])
            footprint=affine_transform(geometry,[88600,0,0,-111195,-127.097*88600,37.2*111195]).area
            tags=f['properties'];family=tags.get('ArcheType')
            floors=(tags.get('NetArea_gf_m2') or 0)/footprint if footprint else 0
            # Gross area may reflect an entire complex or imputation. Reject
            # implausible ratios instead of turning small outlines into towers.
            low,high={'SF-WL-low':(1,4),'MF-WL-low':(1,6),'MF-WL-high':(5,45)}.get(family,(1,35))
            if low<=floors<=high:
                tags['derived_floors']=floors;ratios.setdefault(family,[]).append(floors)
        for f in features:
            tags=f['properties'];family=tags.get('ArcheType')
            if 'derived_floors' not in tags:
                tags['derived_floors']=median(ratios[family]) if ratios.get(family) else 3
            tags['building']={'SF-WL-low':'house','MF-WL-low':'residential','MF-WL-high':'apartments'}.get(family,'yes')
            yield from ((p,tags) for p in polygons(shape(f['geometry'])))

def nearest_height(tags):
    for key,factor in [('height',1),('building:levels',3.1),('derived_floors',3.1)]:
        try:
            v=float(str(tags[key]).removesuffix(' m'))*factor
            if v>0:return round(max(3,min(v,250)),1)
        except (KeyError,ValueError):pass
    return 48 if tags.get('building')=='apartments' else 9

def ring(r):
    return [[round(x,1),round(y,1)] for x,y in list(r.coords)[:-1]]

def merge(base,district,inputs):
    occupied=[Polygon(b[0]).buffer(0) for b in base]
    details={};additions=[];counts={}
    for label,features in inputs:
        tree=STRtree(occupied)
        pending=[]; grid={}
        for geometry,tags in features:
            if not geometry.intersects(district):continue
            clipped=make_valid(geometry).intersection(district)
            for p in polygons(clipped):
                metres=affine_transform(p,[88600,0,0,-111195,-127.097*88600,37.2*111195])
                for poly in polygons(set_precision(metres,.1)):
                    if poly.area<1:continue
                    indices=tree.query(poly)
                    # Keep the existing geometry when two sources describe the same building.
                    match=next((int(i) for i in indices if poly.intersection(occupied[i]).area>.28*min(poly.area,occupied[i].area)),None)
                    kind=tags.get('building','');name=tags.get('name:ko') or tags.get('name','')
                    if match is not None:
                        if label=='osm' and match<len(base) and poly.intersection(occupied[match]).area>.9*max(poly.area,occupied[match].area):
                            details[match]=[kind,name,nearest_height(tags),[ring(h) for h in poly.interiors]]
                        continue
                    x0,y0,x1,y1=poly.bounds
                    cells=[(x,y) for x in range(int(x0//100),int(x1//100)+1) for y in range(int(y0//100),int(y1//100)+1)]
                    seen={i for cell in cells for i in grid.get(cell,())}
                    if any(poly.intersection(pending[i]).area>.28*min(poly.area,pending[i].area) for i in seen):continue
                    for cell in cells:grid.setdefault(cell,[]).append(len(pending))
                    pending.append(poly)
                    additions.append([ring(poly.exterior),nearest_height(tags),[kind,name],[ring(h) for h in poly.interiors]])
        occupied.extend(pending);counts[label]=len(pending)
    return details,additions,counts

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('osm');parser.add_argument('gpkg');args=parser.parse_args()
    district=boundary(args.osm)
    base=json.loads(gzip.decompress(Path('data/byeongjeom-city.gz').read_bytes()))['buildings']
    changes,added,counts=merge(base,district,[('osm',osm_features(args.osm,district.bounds)),('research',research_features(args.gpkg,district.bounds))])
    out=Path('data/byeongjeom-buildings');out.mkdir(exist_ok=True)
    files=[]
    for offset in range(0,len(added),1400):
        name=f'outlines-{offset//1400}.gz';files.append(name)
        (out/name).write_bytes(gzip.compress(json.dumps(added[offset:offset+1400],ensure_ascii=False,separators=(',',':')).encode(),mtime=0))
    (out/'details.gz').write_bytes(gzip.compress(json.dumps(changes,ensure_ascii=False,separators=(',',':')).encode(),mtime=0))
    (out/'index.json').write_text(json.dumps(dict(parts=files,original=len(base),added=counts,total=len(base)+len(added),details=len(changes)),separators=(',',':')))
    print((out/'index.json').read_text(),flush=True)
