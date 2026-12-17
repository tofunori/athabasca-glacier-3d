"""Check Canadian 1 m HRDEM footprint before any elevation raster download."""
import sqlite3,hashlib,tempfile
from pathlib import Path
from pyproj import Transformer
import requests
import struct, numpy as np
from shapely.geometry import box, Polygon,Point
from shapely.ops import unary_union
def intersections(conn,layer,bounds):
    roi=box(*bounds)
    hits=[]
    for row in conn.execute("select geometry from "+layer):
        blob=row[0]
        assert blob[:2]==b'GP' and blob[3]&1
        off=8+[0,32,48,48,64][blob[3]>>1&7]
        assert struct.unpack_from('<BI',blob,off)==(1,6)
        polys=struct.unpack_from('<I',blob,off+5)[0]
        off+=9
        for p in range(polys):
            endian,kind,count=struct.unpack_from('<BII',blob,off)
            assert endian==1 and kind==3
            off+=9
            rings=[]
            for j in range(count):
                size=struct.unpack_from('<I',blob,off)[0]
                off+=4
                uv=np.frombuffer(blob,dtype='<f8',offset=off,count=2*size).reshape(-1,2)
                off+=16*size
                if uv[:,0].max()>=bounds[0] and uv[:,0].min()<=bounds[2] and uv[:,1].max()>=bounds[1] and uv[:,1].min()<=bounds[3]:
                    rings.append(uv)
            if rings:
                a=Polygon(rings[0],rings[1:]).intersection(roi)
                if not a.is_empty:hits.append(a)
    return unary_union(hits)

if __name__=="__main__":
    coords=(-117.36,52.14,-117.17,52.26)
    url='https://canelevation-dem.s3.ca-central-1.amazonaws.com/hrdem-mosaic-1m/3_4-mosaic-1m-coverage.gpkg'
    bounds=Transformer.from_crs(4326,3979,always_xy=True).transform_bounds(*coords)
    with tempfile.TemporaryDirectory() as temp:
        file=Path(temp)/'coverage.gpkg'
        digest=hashlib.sha256()
        with requests.get(url,stream=True,timeout=90) as resp, file.open('wb') as f:
            resp.raise_for_status()
            for chunk in resp.iter_content(262144):
                f.write(chunk)
                digest.update(chunk)
        print("SHA256",digest.hexdigest())
        conn=sqlite3.connect(f"file:{file}?mode=ro",uri=True)
        for layer in ('dtm','dsm'):
            row=conn.execute("SELECT srs_id,geometry_type_name FROM gpkg_geometry_columns WHERE table_name=?",(layer,)).fetchone()
            if row!=(3979,"MULTIPOLYGON"):raise ValueError(row)
            area=intersections(conn,layer,bounds).area
            print(layer,area,'m²')
        conn.close()
