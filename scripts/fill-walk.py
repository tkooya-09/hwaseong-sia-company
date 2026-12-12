"""Approximate game-only sidewalks for offices without a mapped path."""
import json, gzip, math, subprocess
from pathlib import Path
root=Path(__file__).resolve().parents[1]
data=root/'data'
routes=json.loads((data/'walk-local.json').read_text())
roads=json.load(gzip.open(data/'hwaseong-roads.json.gz'))
nodes=[((x-127)*88600,(37.2-y)*111195) for x,y in roads['points']]
for s in json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {civic} from './src/civic-places.js';import {facilities} from './src/facilities.js';console.log(JSON.stringify([...civic,...facilities]))"],cwd=root)):
    if s['id'] in routes:continue
    lon,lat=s['point'];q=((lon-127)*88600,(37.2-lat)*111195)
    edges=[]
    for _,way in roads['ways']:
        for a,b in zip(way,way[1:]):
            x,y=nodes[a];u,v=nodes[b]
            if math.dist(q,(x,y))>400:continue
            d=math.hypot(u-x,v-y)
            if d<38:continue
            k=(1 if (q[1]-y)*(u-x)>(q[0]-x)*(v-y) else -1)*6/d
            line=[[round(i-(v-y)*k,1),round(j+(u-x)*k,1)] for i,j in ((x,y),(u,v))]
            line.sort(key=lambda p:math.dist(q,p))
            edges.append((math.dist(q,line[0])-.25*min(180,d),line))
    routes[s['id']]=min(edges)[1]
(data/'walk-local.json').write_text(json.dumps(routes,separators=(',',':')))
