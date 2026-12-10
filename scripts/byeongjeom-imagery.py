"""Crop Sentinel imagery and Copernicus relief to the district envelope."""
import gzip,json,subprocess,sys,tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
w,s,e,n=map(float,sys.argv[2:]) if len(sys.argv)==6 else json.loads(gzip.decompress(Path('data/byeongjeom-city.gz').read_bytes()))['bounds']
dest=Path('assets/byeongjeom');dest.mkdir(exist_ok=True)
def warp(sources,size,method,path):
    subprocess.run(['gdalwarp','-q','-overwrite','--config','GDAL_DISABLE_READDIR_ON_OPEN','EMPTY_DIR','-t_srs','EPSG:4326','-te',*map(str,(w,s,e,n)),'-ts',str(size),str(size),'-r',method,*['/vsicurl/'+u for u in sources],str(path)],check=True)
with tempfile.TemporaryDirectory() as tmp:
    img=Path(tmp)/'rgb.tif'
    scene=sys.argv[1]
    date=scene.split('_')[2]
    rgb=f'https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/52/S/CG/{date[:4]}/{int(date[4:6])}/{scene}/TCI.tif'
    warp([rgb],1600,'cubic',img)
    image=Image.open(img).convert('RGB')
    for row in range(2):
        for col in range(2):image.crop((col*800,row*800,col*800+800,row*800+800)).save(dest/f'{row}-{col}.webp',quality=85,method=6)
    urls=[]
    for lon in (126,127):
        tile=f'Copernicus_DSM_COG_10_N37_00_E{lon}_00_DEM'
        urls.append(f'https://copernicus-dem-30m.s3.amazonaws.com/{tile}/{tile}.tif')
    warp(urls,384,'bilinear',Path(tmp)/'dem.tif')
    a=np.asarray(Image.open(Path(tmp)/'dem.tif'),dtype='f4')
    assert np.isfinite(a).all() and a.min()>-100
    (dest/'relief.i16.gz').write_bytes(gzip.compress(np.rint(gaussian_filter(a,1.6)*2).astype('<i2').tobytes(),mtime=0))
Path('data/byeongjeom-map.json').write_text(json.dumps(dict(west=(w-127.097)*88600,north=(37.2-n)*111195,width=(e-w)*88600,depth=(n-s)*111195,scene=scene)))
