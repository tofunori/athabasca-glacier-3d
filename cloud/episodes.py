"""Prepare display textures from Copernicus Sentinel-2 L2A COGs, UTM 11N.
Run in the cloud with numpy, scipy, rasterio and Pillow. Keep the original
2024 texture as a fallback. This visualization does not estimate albedo.
"""
from pathlib import Path
from io import BytesIO
import json
import numpy as np
from scipy.ndimage import gaussian_filter
import rasterio
from PIL import Image

scenes = ['S2A_11UMT_20180905_0_L2A','S2B_11UMT_20210812_0_L2A',
          'S2B_11UMT_20230606_0_L2A','S2A_11UMT_20230820_0_L2A',
          'S2A_11UMT_20230827_0_L2A','S2B_11UMT_20240720_0_L2A']
bounds = (476590,5776922,487590,5787922)
channels = dict(red='B04',green='B03',blue='B02',nir='B08',swir16='B11',scl='SCL')

def read_cog(scene, band):
    date = scene.split('_')[2]
    url = ('https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/'
           f'11/U/MT/{date[:4]}/{int(date[4:6])}/{scene}/{channels[band]}.tif')
    with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',
                      CPL_VSIL_CURL_ALLOWED_EXTENSIONS='.tif',AWS_NO_SIGN_REQUEST='YES'):
        with rasterio.open(url) as src:
            assert src.crs.to_epsg() == 32611
            return src.read(1,window=src.window(*bounds))

def prepare(scene, folder, read=read_cog):
    date = scene.split('_')[2]
    # Earth Search COGs for these six scenes already use the 0-based scale.
    def band(name):
        return read(scene,name).astype('float32')/10000
    def half(a):
        return a.reshape(550,2,550,2).mean((1,3))
    raw = np.stack([band(k) for k in ('red','green','blue')],axis=-1)
    scl = read(scene,'scl')
    b3 = half(raw[:,:,1])
    b11 = band('swir16')
    nir = half(band('nir'))
    red = half(raw[:,:,0])
    ndsi = (b3-b11)/np.maximum(.001,b3+b11)
    ndvi = (nir-red)/np.maximum(.001,nir+red)
    # Do not treat shadowed glacier pixels as water solely on the SCL flag.
    water = (scl==6) & (nir<.12) & (ndvi<-.055)
    plant = np.clip((ndvi-.15)/.48,0,1)*(ndsi<.23)
    mask = np.stack([np.minimum(1.,b3),.5+.5*ndsi,np.where(water,1.,.32*plant)],axis=-1)
    # Suppress the scene-wide haze pedestal before applying simulated smoke.
    base = np.minimum(np.percentile(raw,1,axis=(0,1))*.8,.14).astype('float32')
    linear = np.maximum(raw-base,.001)
    luma = linear.mean(axis=-1,keepdims=True)
    # Compress bright ice while retaining ridges in alpine shadows.
    visual = np.sqrt(np.clip(linear/(.64+.43*luma),0,1))
    visual = visual + .32*(visual-gaussian_filter(visual,(1.25,1.25,0)))
    folder.mkdir(parents=True,exist_ok=True)
    for name,image,quality in [('rgb',visual,82),('surface',mask,91)]:
        im=Image.fromarray(np.rint(np.clip(image,0,1)*255).astype('uint8'))
        im.save(folder/(date+'-'+name+'.webp'),quality=quality,method=5)
    return dict(scene=scene,flagged_pct=round(100*float(np.isin(scl,[0,3,8,9,10]).mean()),2),
                display_subtraction=base.round(4).tolist())

if __name__ == '__main__':
    out = Path('public/data/episodes')
    print(json.dumps([prepare(s,out) for s in scenes],indent=2))
