import numpy as np
from calage import solve, project
size=np.array([1920,1080])
centre=np.array([125.,-320.,2010.])
world=centre+np.column_stack([np.linspace(-360,360,14),np.sin(np.arange(14))*145,np.linspace(950,1300,14)])
pixels,_=project(np.array([.025,-.06,.03,np.log(1700)]),world,centre,size)
train=np.arange(14)%3!=0
r=solve(world,pixels,train,centre,size)
assert r['check_p95_px_1920']<.01
pixels[~train]+=np.array([16,0])
b=solve(world,pixels,train,centre,size)
assert not b['target_met'] and abs(b['check_median_px_1920']-16)<.01
print("Calage synthétique et séparation des points de contrôle réussis.")
