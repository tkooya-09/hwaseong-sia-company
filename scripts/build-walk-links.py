"""python scripts/build-walk-links.py south-korea.osm.pbf (osmium, scipy, node)."""
import json, sys, subprocess, pathlib, math
import osmium, numpy as np
from scipy.spatial import cKDTree
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra
root=pathlib.Path(__file__).resolve().parents[1]
points={}
coords=[]
edges={}
crossings=set()
allowed={'footway','pedestrian','path','steps','living_street','residential','unclassified','service','track'}
class Ways(osmium.SimpleHandler):
    def node(self,n):
        if n.tags.get('highway')=='crossing': crossings.add(n.id)
    def way(self,w):
        road=w.tags.get('highway')
        if not road or w.tags.get('area')=='yes' or w.tags.get('motorroad')=='yes':return
        foot=w.tags.get('foot',w.tags.get('access',''))
        if foot in {'private','no','customers','delivery','agricultural','forestry'}:return
        sidewalk=any(w.tags.get(k) in {'yes','both','left','right'} for k in ['sidewalk','sidewalk:left','sidewalk:right'])
        if road not in allowed and not (road in {'primary','secondary','tertiary','primary_link','secondary_link','tertiary_link'} and sidewalk) and not (road=='cycleway' and foot in ('yes','designated','permissive')):return
        prev=None
        for n in w.nodes:
            if not n.location.valid() or not(126.53<n.lon<127.23 and 37.02<n.lat<37.36):
                prev=None
                continue
            i=points.setdefault(n.ref,len(coords))
            if i==len(coords):coords.append((n.lon,n.lat))
            if prev is not None and prev!=i:
                factor=1 if road in ('footway','pedestrian','steps','path','cycleway') else 1.45
                edges[prev,i]=edges[i,prev]=factor
            prev=i
Ways().apply_file(sys.argv[1],locations=True,idx='flex_mem',filters=[osmium.filter.KeyFilter('highway')])
print('graph',len(coords),len(edges),flush=True)
xy=np.asarray(coords)*[88600,111195]
tree=cKDTree(xy)
a,b=np.array(list(edges)).T
g=csr_matrix((np.linalg.norm(xy[a]-xy[b],axis=1)*list(edges.values()),(a,b)),shape=(len(coords),)*2)
cross={points[i] for i in crossings if i in points}
lots,sights=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""import {lots} from './src/parking-data.js';import {sights} from './src/sights.js';console.log(JSON.stringify([lots,sights]))"""],cwd=root))
def nearby(p,lim):
    q=np.array(p)*[88600,111195]
    return [(d,i) for d,i in zip(*tree.query(q,100)) if d<lim]
out={}
for sight in sights:
    seeds=nearby(sight['point'],400)
    if not seeds:continue
    # Add one virtual destination vertex to prefer short endpoint gaps.
    from scipy.sparse import vstack,hstack
    tail=csr_matrix(([d*3 for d,i in seeds],([0]*len(seeds),[i for d,i in seeds])),shape=(1,len(coords)))
    graph=hstack([vstack([g,tail]),csr_matrix((len(coords)+1,1))]).tocsr()
    dist,pred=dijkstra(graph,indices=len(coords),return_predecessors=True)
    for lot in lots:
        options=nearby(lot['point'],200)
        if not options:continue
        score,i=min((dist[i]+3*d,i) for d,i in options)
        if not math.isfinite(score) or score>=out.get(lot['id'],{}).get('score',float('inf')):continue
        path=[]
        while i!=len(coords):
            path.append(i)
            i=pred[i]
        if len(path)<2:continue
        length=np.linalg.norm(np.diff(xy[path],axis=0),axis=1).sum()
        if length<10:continue
        out[lot['id']]=dict(score=score,gap=[round(np.linalg.norm(xy[path[0]]-np.array(lot['point'])*[88600,111195])),round(np.linalg.norm(xy[path[-1]]-np.array(sight['point'])*[88600,111195]))],id=sight['id'],m=round(length),line=[[round((coords[i][0]-127)*1e5),round((coords[i][1]-37)*1e5)] for i in path],cross=[j for j,i in enumerate(path) if i in cross])
for v in out.values():del v['score']
print('destinations',set(v['id'] for v in out.values()))
print('routes',len(out),'missing',[l['name'] for l in lots if l['id'] not in out])
(root/'data/walk-links.json').write_text(json.dumps(out,separators=(',',':')))
