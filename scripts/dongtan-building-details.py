"""Collect recorded OSM facade attributes for buildings in the exported game district."""
import gzip, json, sys
import osmium
data=json.load(gzip.open('data/dongtan-game.gz'))
lookup={tuple(map(tuple,ring)):i for i,(ring,h,extra) in enumerate(data['buildings']) if not extra}
details={}
for w in osmium.FileProcessor(sys.argv[1]).with_locations().with_filter(osmium.filter.KeyFilter('building')).with_filter(osmium.filter.EntityFilter(osmium.osm.WAY)):
    if len(w.nodes)<4 or not w.nodes[0].location.valid():continue
    p=w.nodes[0]
    if not (127.032<p.lon<127.158 and 37.136<p.lat<37.252):continue
    if not all(n.location.valid() for n in w.nodes):continue
    ring=tuple((round((n.lon-127.097)*88600),round((37.2-n.lat)*111195)) for n in w.nodes)
    i=lookup.get(ring[:-1])
    if i is None:continue
    t=w.tags
    vals=[t.get('building',''),t.get('name:ko') or t.get('name',''),t.get('building:colour',''),t.get('roof:colour',''),t.get('building:material','')]
    if vals[0]!='yes' or any(vals[1:]):details[i]=vals
with open('data/dongtan-buildings.json','w') as f:json.dump(details,f,ensure_ascii=False,separators=(',',':'))
print(len(details),sum(bool(row[1]) for row in details.values()))
