"""Reproduce a time alignment check and daily albedo excerpt. No copying of imagery."""
from pathlib import Path
import csv, datetime as dt, hashlib, io, json, math, requests
resource="5ef34291cdcd44a4ac2dcdddbaa0e310"
url="https://www.hydroshare.org/resource/"+resource+"/"
files=requests.get("https://www.hydroshare.org/hsapi/resource/"+resource+"/files/?count=150",timeout=30)
files.raise_for_status()
report={"source":url,"credit":"C. Aubry-Wake (2021), HydroShare, CC BY","sha256":{}}
def load(prefix):
    info=next(f for f in files.json()["results"] if f["file_name"].startswith(prefix))
    name=info["file_name"]
    req=requests.get(url+"data/contents/"+name,timeout=60)
    req.raise_for_status()
    if hashlib.md5(req.content).hexdigest()!=info["checksum"]:
        raise ValueError("HydroShare file checksum mismatch")
    report["sha256"][name]=hashlib.sha256(req.content).hexdigest()
    rows=csv.reader(io.StringIO(req.content.decode("utf-8-sig")))
    next(rows)
    data={}
    for r in rows:
        if len(r)<2 or "-Aug-2018" not in r[0]:continue
        stamp=dt.datetime.strptime(r[0],"%d-%b-%Y %H:%M:%S")
        if stamp in data:raise ValueError(stamp)
        data[stamp]=list(map(float,r[1:]))
    return data
albedo=load("iceAWS_Atha_albedo_daily")
aws=load("iceAWS_Atha_TRH")
rows=json.loads(Path("public/data/meta.json").read_text())["episodes"]["2018-08-21_28"]["hours"]
dates=sorted(set(r["date"] for r in rows))
if len(dates)!=8 or len(rows)!=192:raise ValueError("wrong archive")
report["days"]=[dict(date=d,alpha=round(albedo[dt.datetime.fromisoformat(d)][0],6)) for d in dates]
report["metrics"]={}
for j,(field,tol) in enumerate(zip(["ta","rh","u","sw","lw"],[.05,.05,.05,.5,.5])):
    diffs=[]
    for r in rows:
        t=dt.datetime.fromisoformat(r["date"])+dt.timedelta(hours=r["h"])
        v=aws[t][j]
        if not math.isfinite(v):raise ValueError(t)
        diffs.append(r[field]-v)
    report["metrics"][field]=dict(n=len(diffs),mae=round(sum(map(abs,diffs))/len(diffs),5),
        bias=round(sum(diffs)/len(diffs),5),max_abs=round(max(map(abs,diffs)),5),
        outside_rounding=sum(abs(x)>tol+1e-7 for x in diffs))
Path("src/terrain2018.json").write_text(json.dumps(report,ensure_ascii=False,indent=2,allow_nan=False)+"\n")
