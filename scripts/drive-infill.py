"""Reuse mapped walking footprints in regional driving scenes, excluding existing lots and roads."""
from pathlib import Path
import gzip,json,math
from shapely import STRtree,Polygon,LineString
root=Path(__file__).resolve().parents[1]/'data'
load=lambda name:json.load(gzip.open(root/name))
old=[]
for i in range(16):
    for x,z,k,h,f,s,*d in load('region/block%d.gz'%i):
        ring=[(x/4,z/4)]
        for u,v in zip(d[::2],d[1::2]):
            x+=u;z+=v;ring.append((x/4,z/4))
        old.append(Polygon(ring))
index=STRtree(old)
roads=load('hwaseong-roads.json.gz')
pts=[((a-127.097)*88600,(37.2-b)*111195) for a,b in roads['points']]
widths={j:w for i,n,w,l in load('region/streets.gz')[0] for j in range(i,i+n)}
lines=[LineString([pts[a] for a in path]) for _,path in roads['ways']]
roadsIndex=STRtree(lines)
result=[]
for x,z,k,h,title,shops,*d in load('walk-city.gz'):
    ring=[(round((x+u-8594.2)*4),4*(z+v)) for u,v in zip(d[::2],d[1::2])]
    poly=Polygon([(a/4,b/4) for a,b in ring])
    if not poly.is_valid or len(index.query(poly,predicate='intersects')):continue
    if any(lines[j].distance(poly)<widths.get(j,8)/2+1 for j in roadsIndex.query(poly,predicate='dwithin',distance=36)):continue
    face=max(range(len(ring)),key=lambda i:math.dist(ring[i],ring[(i+1)%len(ring)]))
    delta=[v for (a,b),(u,w) in zip(ring,ring[1:]) for v in (u-a,w-b)]
    result.append([*ring[0],[0,3,4,2][k],max(1,round(h/3.12)) if h else [2,11,3,2][k],face,[[s,'shop'] for s in shops] or 0,*delta])
print(len(result))
with gzip.GzipFile(str(root/'region/extra.gz'),'wb',mtime=0) as f:f.write(json.dumps(result,ensure_ascii=False,separators=(',',':')).encode())
