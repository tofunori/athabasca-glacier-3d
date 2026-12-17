"""Exercise all six archived surfaces plus the 47 high-mist daylight hours.
Usage: python cloud/test_episodes.py http://127.0.0.1:8771/dist/
Needs Chromium and Playwright. Reads the existing simulation canvas.
"""
import argparse
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

dates = ["20230820","20230606","20230827","20210812","20240720","20180905"]
episodes = json.loads(Path("public/data/meta.json").read_text())["episodes"]
expect = dict(zip(["2023-08-17_24","2023-06-11_18","2023-08-26_0902",
                   "2021-08-12_19","2024-07-22_29","2018-08-21_28"],dates))

def selected(r):
    amount = min(1,max(0,(r["rh"]-83)/17))*r["clLow"]*(.12+.52*min(1,r["precip"]/.8))
    return r["sw"] >= 20 and amount >= .25

def sweep(page):
    records=[]
    for ep, data in episodes.items():
        page.locator(f'[data-episode="{ep}"]').evaluate("b=>b.click()")
        page.evaluate("()=>window.surfaceReady()")
        assert page.locator('#surfaceDate').get_attribute('data-date')==expect[ep],ep
        page.locator('[data-preset="block"]').evaluate("b=>b.click()")
        print(ep,expect[ep],flush=True)
        for row in data['hours']:
            if not selected(row):
                continue
            measure="""hour=>{
              const sl=document.querySelector('#timeSlider');
              sl.value=hour;
              sl.dispatchEvent(new Event('input',{bubbles:true}));
              window.drawFrame();
              const canvas=document.querySelector('#sceneCanvas');
              const gl=canvas.getContext('webgl2');
              const w=Math.floor(canvas.width*.36),h=Math.floor(canvas.height*.25);
              const pixels=new Uint8Array(w*h*4),l=[];
              gl.readPixels(Math.floor(canvas.width*.32),Math.floor(canvas.height*.30),
                            w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
              let dx=0;
              for(let j=0;j<w*h;j++){
                const i=4*j;
                l.push(Math.round(.299*pixels[i]+.587*pixels[i+1]+.114*pixels[i+2]));
                if(j%w)dx+=Math.abs(l[j]-l[j-1]);
              }
              l.sort((a,b)=>a-b);
              return [l[Math.floor(l.length*.95)]-l[Math.floor(l.length*.05)],dx/((w-1)*h)];
            }"""
            span,detail=page.evaluate(measure,row['t'])
            # Dense smoke can reduce span. Require resolved texture AND show
            # that toggling smoke alone restores the contrast of the relief.
            if span<25:
                assert row['plume']>=.70 and detail>=1, (ep,row['t'],span,detail)
                smoke=page.locator('#chkSmoke')
                assert smoke.is_checked()
                smoke.evaluate("b=>b.click()")
                try:
                    clear,gradient=page.evaluate(measure,row['t'])
                    print("Smoke control",row["date"],row["h"],clear,gradient,flush=True)
                    assert clear>=max(30,span+6) and gradient>=.75
                finally:
                    smoke.evaluate("b=>b.click()")
            rec=(row['date'],row['h'],span,round(detail,3))
            print(*rec,flush=True)
            records.append(rec)
    assert len(records)==47
    low=[r for r in records if r[3]<.75]
    assert not low,("Low central contrast",low)
    print("47 frames complete",flush=True)

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("url")
    parser.add_argument("--browser")
    args=parser.parse_args()
    errors=[]
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=args.browser,args=[
          '--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
        pg=browser.new_page(viewport={'width':320,'height':180},device_scale_factor=1,reduced_motion='reduce')
        pg.route('**/*',lambda r:r.continue_() if r.request.url.startswith(args.url) else r.abort())
        pg.on('pageerror',lambda e:errors.append(str(e)))
        pg.set_default_timeout(120000)
        pg.goto(args.url+'?studio')
        pg.wait_for_function("typeof window.surfaceReady === 'function'")
        sweep(pg)
        assert not errors,errors
        browser.close()
