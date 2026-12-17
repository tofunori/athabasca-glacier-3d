"""Ajuster une caméra fixe sur des repères connus. Un seul recadrage par fichier.
Colonnes CSV requises : east_m,north_m,alt_m,x_px,y_px,role
role = fit ou check. Origine au centre du relief et altitude absolue du MNT.
Les coordonnées d’image sont celles de la photographie non recadrée.
"""
import numpy as np
from scipy.optimize import least_squares
from scipy.spatial.transform import Rotation
import argparse, json

def project(theta, points, centre, size):
    q=Rotation.from_rotvec(theta[:3]).apply(points-centre)
    xy=q[:,:2]/np.maximum(.001,q[:,2:])
    return size/2+np.exp(theta[3])*xy, q[:,2]

def solve(world, pixels, train, centre, size):
    for a in (world,pixels,centre,size):
        if not np.isfinite(a).all(): raise ValueError('coordonnée manquante')
    if train.sum()<6 or (~train).sum()<4: raise ValueError('6 repères et 4 contrôles indépendants au minimum')
    if np.any(size<=0) or np.any(pixels<0) or np.any(pixels>size): raise ValueError('dimensions incompatibles')
    if len(np.unique(world,axis=0))!=len(world): raise ValueError('repère dupliqué')
    direction=world[train]-centre
    direction/=np.linalg.norm(direction,axis=1)[:,None]
    rays=np.column_stack(((pixels[train]-size/2)/size[0],np.ones(train.sum())))
    rays/=np.linalg.norm(rays,axis=1)[:,None]
    initial=Rotation.align_vectors(rays,direction)[0].as_rotvec()
    def residual(theta):
        return (project(theta,world[train],centre,size)[0]-pixels[train]).ravel()
    fit=least_squares(residual,np.r_[initial,np.log(size[0])],loss='soft_l1',f_scale=3)
    xy,depth=project(fit.x,world,centre,size)
    if not fit.success or np.any(depth<=0):raise ValueError('pose non résolue')
    error=np.linalg.norm(xy-pixels,axis=1)*1920/size[0]
    orientation=Rotation.from_rotvec(fit.x[:3]).inv()
    direction,up=orientation.apply([[0.,0.,1.],[0.,-1.,0.]])
    def scene(v):return [float(v[0]),float(v[2]),float(-v[1])]
    median,tail=np.percentile(error[~train],[50,95])
    return dict(position=scene((centre-[0,0,1867])/1000),direction=scene(direction),up=scene(up),
       vfov_deg=float(np.rad2deg(2*np.arctan(size[1]/(2*np.exp(fit.x[3]))))),
       fit_n=int(train.sum()),check_n=int((~train).sum()),check_median_px_1920=median,check_p95_px_1920=tail,
       residuals_px_1920=error.tolist(),target_met=bool(median<10))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("csv")
    p.add_argument("--centre",type=float,nargs=3,required=True)
    p.add_argument("--size",type=int,nargs=2,required=True)
    a=p.parse_args()
    r=np.genfromtxt(a.csv,names=True,dtype=None,delimiter=",",encoding="utf-8")
    if not set(r['role'])<={'fit','check'}:raise ValueError('rôle inconnu')
    cols=lambda keys:np.column_stack([r[k] for k in keys]).astype(float)
    print(json.dumps(solve(cols(['east_m','north_m','alt_m']),cols(['x_px','y_px']),
           r['role']=='fit',np.array(a.centre),np.array(a.size)),indent=2))
