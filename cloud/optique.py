"""Generate a scenario table from the pinned public BioSNICAR source in a cloud runtime.
Provide the extracted source directory as an argument. No automatic dependency installation.
"""
from pathlib import Path
import hashlib,json,os,sys
import numpy as np
revision="fe74eeef2999fd285f3dc06c47b0f0e1a36a17a6"
src=Path(sys.argv[1]).resolve()
out=Path("src/biosnicar.json").resolve()
os.chdir(src)
sys.path.insert(0,str(src))
from biosnicar import run_model
indices=[15,25,35,45,55,65,85,105,125,145,165,195]
table=dict(revision=revision,configSHA256=hashlib.sha256((src/'biosnicar/inputs.yaml').read_bytes()).hexdigest(),
           solver='adding-doubling',density=350,depths_m=[.02,1.],rows=[])
for z in [30,50,70]:
    for radius in [100,250,500,1000]:
        ref=None
        for ppb in [0,10,50,100,500]:
            result=run_model(solzen=z,direct=1,incoming=0,rds=radius,layer_type=0,shp=0,
                rho=350,dz=[.02,1.],black_carbon=[ppb,0],solver='adding-doubling')
            if ref is None:ref=result.BBA
            assert 0 < result.BBA <= ref <= 1 and np.isfinite(result.albedo).all()
            table["nm"]=[round(float(result._wavelengths[j])*1000) for j in indices]
            table['rows'].append([z,radius,ppb,round(float(result.BBA),7),
                *[round(float(result.albedo[j]),5) for j in indices]])
out.write_text(json.dumps(table,separators=(',',':'))+'\n')
print('BioSNICAR',len(table['rows']),'scenarios',out.stat().st_size,'bytes')
