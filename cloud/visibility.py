"""Rebuild from repo root with Python 3.10+, requests and Pillow.
python cloud/visibility.py /path/to/cache [--fetch]
Only descriptive statistics leave the private image cache.
"""
from pathlib import Path
import json, sys, concurrent.futures as cf, time, requests
from PIL import Image
from io import BytesIO
import threading

def collect(meta, root):
    paths=sorted({r["cam"] for ep in meta["episodes"].values() for r in ep["hours"] if r.get("cam")})
    local=threading.local()
    def download(name):
        if not hasattr(local,"http"): local.http=requests.Session()
        path=root/name
        if path.exists(): return True
        path.parent.mkdir(parents=True,exist_ok=True)
        folder,file=name.rsplit("/",1)
        for i in range(3):
            try:
                r=local.http.get(meta["skapingBase"]+"/"+folder+"/small/"+file,timeout=16)
                if r.status_code==404: break
                r.raise_for_status()
                with Image.open(BytesIO(r.content)) as im: im.verify()
                tmp=path.with_suffix(".part")
                tmp.write_bytes(r.content)
                tmp.replace(path)
                return True
            except Exception: time.sleep(1+i)
        print("missing", name, flush=True)
        return False
    with cf.ThreadPoolExecutor(max_workers=5) as pool:
        count=0
        for i,ok in enumerate(pool.map(download,paths),1):
            count+=int(ok)
            if i%50==0 or i==len(paths): print(i,count,flush=True)

import csv, math, statistics as st
from datetime import datetime,timezone
from zoneinfo import ZoneInfo

def bound(x):
    return min(1.,max(0.,x))

def measure(path):
    # Fractional regions shared by the 2021 and 2023–24 panoramas.
    with Image.open(path) as raw:
        if not 2.1 < raw.width/raw.height < 2.6: return None
        im=raw.convert("RGB").resize((320,144),Image.Resampling.LANCZOS)
    sky=im.crop((22,5,297,26))
    pixels=list(sky.get_flattened_data() if hasattr(sky,"get_flattened_data") else sky.getdata())
    r,g,b=[sum(channel)/len(pixels) for channel in zip(*pixels)]
    blue=sum(b-r>=26 and b>g and b>96 and r<221 for r,g,b in pixels)/len(pixels)
    grey=im.convert("L")
    contrast=[]
    for box in [(69,52,126,83),(126,53,183,85),(180,61,220,91)]:
        c=sorted(grey.crop(box).tobytes())
        lo=c[len(c)//10]
        hi=c[len(c)*9//10]
        contrast.append((hi-lo)/max(1,hi+lo))
    ridge=st.median(contrast)
    exposure=bound((sum([r,g,b])/3-55)/45)
    weight=exposure*bound((blue-.18)/.50)*bound((ridge-.15)/.27)
    return [round(x,4) for x in (r,g,b,blue,ridge,weight)]

def run(root,fetch):
    meta=json.loads(Path("public/data/meta.json").read_text())
    if fetch: collect(meta,root)
    lookup={}
    rows=[]
    for eid,ep in meta["episodes"].items():
        hourly=[]
        for row in ep["hours"]:
            cam=row.get("cam")
            status="sans_photo"
            metrics=None
            if cam:
                status="introuvable"
                path=root/cam
                if path.exists():
                    stamp=datetime.fromtimestamp(row["camTs"],timezone.utc).astimezone(ZoneInfo("America/Edmonton"))
                    status="heure_incompatible"
                    if stamp.strftime("%Y-%m-%d")==row["date"] and stamp.hour==row["h"]:
                        metrics=measure(path)
                        status="format_inconnu"
                        if metrics:
                            if row["sw"]<40 or row["precip"]>=.2 or row["clLow"]>=.75:
                                metrics[-1]=0
                                status="faible_lumiere_ou_meteo"
                            else:
                                status="ciel_et_relief_nets" if metrics[-1]>0 else "ambigu"
            hourly.append([round(metrics[3]*100),round(metrics[4]*100),round(metrics[5]*100)] if metrics else None)
            rows.append([eid,row["date"],row["h"],row["t"],row.get("camTs"),cam,status,
                         row["pm25"],row["daod"],row["depRate"],row["depCum"],row["sw"],
                         *(metrics or [None]*6)])
        if any(hourly):lookup[eid]=hourly
    Path("src/visibility.json").write_text(json.dumps(lookup,separators=(",",":"))+"\n")
    with Path("public/visibilite.csv").open("w",newline="") as out:
        w=csv.writer(out)
        w.writerow("episode date heure_MDT t photo_unix archive etat PM25_ug_m3 dAOD580 depot_mg_m2_h cumul_mg_m2 SW_W_m2 rouge vert bleu fraction_bleue contraste poids_visuel".split())
        w.writerows(rows)
    for eid in meta['episodes']:
        full=[r for r in rows if r[0]==eid and r[-1] is not None]
        sub=[r for r in full if r[7] is not None and r[8] is not None and r[11]>=40 and r[6]!='faible_lumiere_ou_meteo']
        print(eid,len(full),sum(r[-1]>=.005 for r in full),len(sub),*[round(st.correlation([r[j] for r in sub],[r[-2] for r in sub]),3) if len(sub)>2 and len(set(r[j] for r in sub))>1 and len(set(r[-2] for r in sub))>1 else '-' for j in (7,8)])
    for r in rows:
        if r[1]=="2023-06-12" and 9<=r[2]<=12:print(r[2],r[6],r[-6:])
if __name__=="__main__":
    run(Path(sys.argv[1]),"--fetch" in sys.argv)
