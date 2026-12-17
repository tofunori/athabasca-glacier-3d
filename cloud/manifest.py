"""Summarize distributed public files without rewriting the archives."""
import hashlib,json,sys
from pathlib import Path
data=Path('public/data')
meta=json.loads((data/'meta.json').read_text())
out={"files":{f.relative_to(data).as_posix():{"sha256":hashlib.sha256(f.read_bytes()).hexdigest(),"bytes":f.stat().st_size}
              for f in sorted(data.rglob('*')) if f.is_file()},"episodes":{}}
for k,ep in meta['episodes'].items():
    h=ep['hours']
    sums={s:round(sum(r[s] for r in h),4) for s in ('depRate','dryRate','wetRate')}
    out['episodes'][k]=dict(hours=len(h),photos=sum(bool(r.get('cam')) for r in h),
        modeled_fire=not k.startswith('2024'),sum_mg_m2=sums,final_mg_m2=h[-1]['depCum'],
        rounding_mg_m2=round(h[-1]['depCum']-sums['depRate'],4),
        max_hourly_error=round(max(abs(r['depCum']-(h[i-1]['depCum'] if i else 0)-r['depRate']) for i,r in enumerate(h)),5))
file=Path('cloud/manifest.json')
if '--check' in sys.argv:
    assert json.loads(file.read_text())==out,'Les données ont changé. Réviser le manifeste.'
else:
    file.write_text(json.dumps(out,indent=2)+'\n')
print(len(out['files']),'fichiers,',len(out['episodes']),'épisodes')
