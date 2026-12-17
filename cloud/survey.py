"""Relative surface details from Armstrong et al., Arctic Data Center, CC0.
No absolute height update across incompatible epochs / vertical datums.
"""
from pathlib import Path
import io, requests
import numpy as np
from scipy.ndimage import map_coordinates, gaussian_filter
from scipy.spatial import cKDTree

def residual(data, dem):
    x,z = data[:,3]-482090, 5782422-data[:,4]
    ref = map_coordinates(dem,[(z/11000+.5)*447,(x/11000+.5)*447],order=1)
    diff = data[:,5]-ref
    # Reject the slowly varying offset before blending at the survey edges.
    sites = np.c_[x,z]
    tree = cKDTree(sites)
    dist,ix = tree.query(sites,k=80)
    w = np.exp(-.5*(dist/60)**2)
    detail = np.clip(diff-(w*diff[ix]).sum(1)/w.sum(1),-3.2,3.2)
    X,Z = np.meshgrid((np.linspace(210,310,401)/447-.5)*11000,
                       (np.linspace(153,263,441)/447-.5)*11000)
    r,j = tree.query(np.c_[X.ravel(),Z.ravel()],k=5)
    weight = np.exp(-.5*(r/11)**2)
    values = (weight*detail[j]).sum(1)/np.maximum(weight.sum(1),1e-8)
    fade = np.clip((40-r[:,0])/30,0,1)
    height = gaussian_filter((values*fade).reshape(X.shape),.65)
    height[[0,-1],:]=0
    height[:,[0,-1]]=0
    return np.rint(height*32).astype('int8')

if __name__=='__main__':
    url='https://arcticdata.io/metacat/d1/mn/v2/object/urn%3Auuid%3A964b83f9-896a-464e-b9cb-32e7766b6d6b'
    r=requests.get(url,timeout=45)
    r.raise_for_status()
    data=np.genfromtxt(io.BytesIO(r.content),delimiter=',',skip_header=1)
    assert data.shape==(3752,7) and np.isfinite(data[:,3:6]).all()
    dem=np.fromfile('public/data/dem_448.bin','<u2').reshape(448,448)/65535*1627.4+1867
    field=residual(data,dem)
    import zlib
    Path('public/data/survey2019.deflate').write_bytes(zlib.compress(field.tobytes(),9))
