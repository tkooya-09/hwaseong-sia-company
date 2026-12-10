"""Plan texture cells on source-matched building faces and mapped block-paved paths."""
import csv
import gzip
import io
import json
import math
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
from collections import defaultdict, Counter

root=Path(__file__).resolve().parents[1]
read=lambda name:json.load(gzip.open(root/'data'/name))
city=read('dongtan-game.gz')
paths=read('dongtan-active-paths.json.gz')
details=json.loads((root/'data/dongtan-buildings.json').read_text())
def audit(name):
    with ZipFile(root/'docs'/(name+'.zip')) as z:
        return list(csv.DictReader(io.TextIOWrapper(z.open(name+'.csv'),encoding='utf-8-sig')))
refs={int(r['game_index']):int(r['osm_way']) for r in audit('dongtan-district-design') if r['type']=='building'}
with (root/'docs/dongtan-frontages.csv').open(encoding='utf-8-sig') as f:
    refs.update({int(r['building']):int(r['map'].split('/')[-1]) for r in csv.DictReader(f)})
pathrefs=audit('dongtan-active-paths')
assert len(paths)==len(pathrefs)
total=1000100
manifest={'paths':[],'faces':[]}
rows=[]
for i,((a,b,kind,surf,w),ref) in enumerate(zip(paths,pathrefs)):
    if surf not in ('paving_stones','보도블록21'):continue
    width=w or {'cycleway':3,'footway':1.8,'path':1.4,'pedestrian':4,'steps':2}[kind]
    along=max(1,round(math.dist(a,b)/.30));across=max(1,round(width/.18))
    manifest['paths'].append([i,along,across])
    rows.append(('paver',i,ref['segment'],ref['osm_way'],along,across,along*across))
remaining=total-sum(r[-1] for r in rows)
faces=[]
for idx,osm in refs.items():
    ring,h,synthetic=city['buildings'][idx]
    kind,name,*_=details.get(str(idx),['',''])
    if synthetic or name=='롯데백화점' or kind not in ('apartments','residential','dormitory','school','kindergarten','commercial','office','retail'):continue
    floors=int((h-4.8)/3.2)
    if floors<1:continue
    for j,(a,b) in enumerate(zip(ring,ring[1:]+ring[:1])):
        bays=int(math.dist(a,b)/3.2)
        if bays>=1:
            faces.append((idx,j,osm,bays,floors))
# Deterministic order spreads the detail across Dongtan; always finish whole walls.
faces.sort(key=lambda f:((f[2]*2654435761+f[1]*2246822519)&0xffffffff,f[0],f[1]))
for idx,j,osm,bays,floors in faces:
    count=bays*floors
    if count>remaining:continue
    manifest['faces'].append([idx,j,bays,floors]);rows.append(('window',idx,j,osm,bays,floors,count))
    remaining-=count
    if remaining==0:break
assert remaining==0 and sum(r[-1] for r in rows)==total
(root/'data/dongtan-street-finishes.json.gz').write_bytes(gzip.compress(json.dumps(manifest,separators=(',',':')).encode(),mtime=0))
out=io.StringIO();writer=csv.writer(out)
writer.writerow(['design','game_index','face_or_segment','osm_way','columns','rows','design_elements','map'])
writer.writerows([*r,'https://www.openstreetmap.org/way/'+str(r[3])] for r in rows)
with ZipFile(root/'docs/dongtan-street-finishes.zip','w') as zipfile:
    zipfile.writestr(ZipInfo('dongtan-street-finishes.csv'),out.getvalue().encode('utf-8-sig'),compress_type=ZIP_DEFLATED)
for kind in ('paver','window'):
    chosen=[r for r in rows if r[0]==kind]
    print(kind,len(chosen),'faces/segments',len(set(r[3] for r in chosen)),'source ways',sum(r[-1] for r in chosen),'elements')
