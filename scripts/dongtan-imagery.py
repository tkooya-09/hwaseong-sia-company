"""Build a georeferenced RGB texture and smoothed distant relief for Dongtan."""
from pathlib import Path
from tempfile import TemporaryDirectory
import subprocess
import gzip
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

root=Path(__file__).resolve().parents[1]
dest=root/'assets/dongtan/satellite'
dest.mkdir(parents=True,exist_ok=True)
rgb='https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/52/S/CG/2026/11/S2C_52SCG_20261122_0_L2A/TCI.tif'
tile='Copernicus_DSM_COG_10_N37_00_E127_00_DEM'
dsm=f'https://copernicus-dem-30m.s3.amazonaws.com/{tile}/{tile}.tif'

def export(rgb_file,dsm_file):
    image=Image.open(rgb_file).convert('RGB')
    assert image.size==(2920,3425)
    for row in range(4):
        for col in range(4):
            bounds=(col*2920//4,row*3425//4,(col+1)*2920//4,(row+1)*3425//4)
            image.crop(bounds).save(dest/f'{row}-{col}.webp',quality=82,method=6)
    original=np.asarray(Image.open(dsm_file),dtype='f4')
    assert original.shape==(384,384) and np.isfinite(original).all() and original.min()>-100
    relief=np.rint(gaussian_filter(original,1.6)*2).astype('<i2')
    (dest/'relief.i16.gz').write_bytes(gzip.compress(relief.tobytes(),mtime=0))

if __name__=='__main__':
    with TemporaryDirectory() as folder:
        files=[]
        for url,w,h,method in [(rgb,2920,3425,'cubic'),(dsm,384,384,'bilinear')]:
            path=Path(folder)/f'{w}.tif'
            subprocess.run(['gdalwarp','--config','GDAL_DISABLE_READDIR_ON_OPEN','EMPTY_DIR','-t_srs','EPSG:4326',
                '-te','127.032','37.136','127.158','37.252','-ts',str(w),str(h),'-r',method,'/vsicurl/'+url,str(path)],check=True)
            files.append(path)
        export(*files)
