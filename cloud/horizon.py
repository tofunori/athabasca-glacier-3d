"""Fit the 12 Aug 2021 panorama's skyline. Relative orientation only.
Run at the repository root with Python, NumPy and SciPy.
Coordinates (image pixels) were digitised after scaling the archive to 700 × 277.
The x,z plane uses km east and south. The last parameter is height in metres.
"""
from pathlib import Path
import numpy as np
from scipy.ndimage import map_coordinates
from scipy.optimize import least_squares

dem3=np.fromfile(Path('public/data/dem_448.bin'),'<u2').reshape(448,448).astype(float)/65535*1627.4+1867
def hgrid3(x,z):
 return map_coordinates(dem3,[(z+5.5)*447/11,(x+5.5)*447/11],order=1,mode='constant',cval=-9000)
def horizon3(x,z,y,az):
 r=np.arange(.045,12,.025)[:,None];aa=np.deg2rad(az)[None,:]
 h=hgrid3(x+np.sin(aa)*r,z+np.cos(aa)*r)
 return np.arctan(((h-y)/(r*1000)).max(axis=0))
obs3=np.array([(0,76),(13,85),(40,86),(58,88),(70,102),(82,107),(96,105),(125,81),(134,83),(145,73),(165,73),(184,78),(201,76),(222,91),(240,95),(253,91),(269,83),(280,88),(295,85),(305,88),(321,99),(342,92),(356,90),(375,104),(395,105),(424,107),(440,119),(458,132),(470,151),(490,159),(510,164),(532,165),(570,162),(590,153),(620,142),(641,130),(665,115),(684,109),(699,101)])
def estimate3():
 u,v=obs3.T
 ischeck=np.arange(len(u))%4==1
 def loss(p,check=False):
  theta,focal,pitch,x,z,y=p
  X,Y=(u[ischeck],v[ischeck]) if check else (u[~ischeck],v[~ischeck])
  R=(X-350)/focal
  pitch=np.deg2rad(pitch)
  Yhat=(138.5-Y)/focal
  for _ in range(2):
   A=np.cos(pitch)-Yhat*np.sin(pitch)
   a=theta-np.rad2deg(np.arctan(R/A))
   hh=horizon3(x,z,y,a)
   Yhat=(np.tan(hh)*np.hypot(R,A)-np.sin(pitch))/np.cos(pitch)
  return 138.5-Yhat*focal-Y
 def score(p):
  x,z,y=p[-3:]
  ht=hgrid3(np.array([x]),np.array([z]))[0]
  return np.r_[loss(p),(y-ht-12)*.32,(x-2.56)*10,(z+3.17)*10]
 fits=[]
 for ini in [[-6,380,10,2.55,-3.18,2001],[-7,398,10,2.6,-3.19,2010],[-4,375,10.1,2.51,-3.1,1990]]:
  sol=least_squares(score,ini,bounds=([-22,275,2,2.3,-3.48,1960],[1,560,14,2.88,-2.94,2075]),diff_step=1e-5,loss='soft_l1',max_nfev=70)
  fits.append((sol.x,round(np.std(loss(sol.x)),2),np.round(np.percentile(abs(loss(sol.x,True)),[50,95]),2),round(score(sol.x)[-3]/.32,2),sol.cost))
 return fits

if __name__=='__main__':
    fit=min(estimate3(), key=lambda result: result[-1])
    print("angle, focal, pitch, x, z, height",fit[0])
    print("holdout median and p95, vertical pixels",fit[2])
