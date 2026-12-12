"""Crop the existing OSM driving graph to local walking scenes."""
from pathlib import Path
import json,gzip
from shapely.geometry import LineString
root=Path(__file__).resolve().parents[1]/'data'
paths=json.loads((root/'walk-local.json').read_text())
roads=json.load(gzip.open(root/'hwaseong-roads.json.gz'))
points=[(round((x-127)*88600),round((37.2-y)*111195)) for x,y in roads['points']]
widths={j:w for i,n,w,l in json.load(gzip.open(root/'region/streets.gz'))[0] for j in range(i,i+n)}
out={}
for name,path in paths.items():
    x,y,u,v=LineString(path).buffer(130).bounds
    out[name]=[[*points[a],*points[b],widths.get(i,8)] for i,(_,way) in enumerate(roads['ways']) for a,b in zip(way,way[1:]) if x<=points[a][0]<=u and y<=points[a][1]<=v]
(root/'walk-streets.json').write_text(json.dumps(out,separators=(',',':')))
