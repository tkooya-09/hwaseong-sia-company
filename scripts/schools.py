"""Convert a saved Goehs school directory page to game destinations. Requires pyproj, shapely."""
from pathlib import Path
import sys, re, json
from pyproj import Transformer
import shapely
root=Path(__file__).resolve().parents[1]
city=shapely.from_geojson(json.dumps(json.loads((root/'data/hwaseong-boundary.geojson').read_text())['geometry']))
source=Path(sys.argv[1]).read_text()
fields=[re.findall('name="scholstts'+k+'" value="([^"]*)"',source) for k in ['Lat','Lng','Nm','Div']]
types={'elesch':'초등학교','mskul':'중학교','hgschl':'고등학교'}
convert=Transformer.from_crs(5181,4326,always_xy=True)
schools={}
for x,y,name,level in zip(*fields,strict=True):
    if level not in types:continue
    lon,lat=convert.transform(float(x)/2.5,float(y)/2.5)
    if shapely.contains_xy(city,lon,lat):
        schools[name]=[types[level],round(lon,6),round(lat,6)]
# Opening after the directory snapshot. Campus centre from OpenStreetMap.
schools.setdefault('다올초등학교',['초등학교',127.138117,37.175626])
rows=[json.dumps([name,*schools[name]],ensure_ascii=False) for name in sorted(schools)]
print(len(rows))
(root/'src/schools.js').write_text("""// Goehs directory, municipal boundary and OpenStreetMap. See data/schools.md.
const rows=[
 """+',\n '.join(rows)+"""
];
export const schools=rows.map(([name,kind,x,y],variant)=>({
 id:'school-'+name,name,kind,point:[x,y],school:true,variant,
 description:kind+' · 게임용 교사와 운동장'
}));
""")
