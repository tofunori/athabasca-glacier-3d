"""Render the built application in an isolated cloud runner. No external imagery."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from pathlib import Path
from threading import Thread
import argparse, json, subprocess, shutil, time, hashlib
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--film',action='store_true')
parser.add_argument('--part',nargs=2,type=int,metavar=('INDEX','COUNT'))
parser.add_argument('--clean',action='store_true',help='film sans texte')
parser.add_argument('--benchmark',action='store_true',help='5 plans, 3 répétitions synchronisées')
parser.add_argument('--width',type=int,choices=[384,640,960,1280,1920,3840],default=640)
parser.add_argument('--fps',type=int,choices=[12,24,30],default=24)
parser.add_argument('--browser')
args=parser.parse_args()
site=Path('dist')
assert (site/'index.html').exists()
digest=hashlib.sha256()
for path in sorted(site.rglob('*')):
    if path.is_file():
        digest.update(path.read_bytes())
out=Path('studio')/(digest.hexdigest()[:12]+f'-{args.width}-{args.fps}')
out.mkdir(exist_ok=True,parents=True)
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(site)))
Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
errors=[]
start=time.monotonic()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=args.browser,headless=True,args=[
        '--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
    page=browser.new_page(viewport={'width':args.width,'height':args.width*9//16},device_scale_factor=1)
    page.route('**/*',lambda route: route.continue_() if route.request.url.startswith(base) else route.abort())
    page.on('pageerror',lambda e: (print(str(e),flush=True),errors.append(str(e))))
    def log(msg):
        if msg.type=='error' and 'Failed to load resource' not in msg.text:
            print(msg.text[:1500],flush=True)
            errors.append(msg.text)
    page.on('console',log)
    page.set_default_timeout(120000)
    page.goto(base+'?studio')
    page.wait_for_function('typeof window.seekStory === "function" || document.querySelector("#loaderSub").textContent.startsWith("Erreur")',timeout=120000)
    assert page.evaluate('!!window.seekStory'),page.locator('#loaderSub').inner_text()
    def frame(t,path):
        page.evaluate('(s)=>window.seekStory(s)',t)
        page.screenshot(path=path,animations='disabled',timeout=120000)
        assert not errors,errors
    if args.benchmark:
        import statistics
        results={}
        for level in ('economy','balanced','high'):
            page.evaluate(
                "(level)=>{const q=document.getElementById('quality');q.value=level;q.onchange()}",level)
            run=lambda t:page.evaluate('(t)=>window.benchmarkFrame(t)',t)
            times=[1,15,28,43,48]
            for t in times:run(t)
            samples=[run(t) for _ in range(3) for t in times]
            results[level]=dict(samples=samples,p95_ms=statistics.quantiles([x['completeMs'] for x in samples],n=100,method='inclusive')[94])
        (out/'profil.json').write_text(json.dumps(results,indent=2))
    elif not args.film:
        page.set_viewport_size({'width':390,'height':844})
        page.evaluate('window.drawFrame()')
        page.screenshot(path=out/'mobile.png',animations='disabled')
        assert page.evaluate('document.querySelector("#story").getBoundingClientRect().right<=innerWidth')
        page.evaluate('document.querySelector("#btnAnalysis").click()')
        assert page.locator('#analysis tbody tr').count()==7
        page.screenshot(path=out/'analyse.png')
        page.evaluate('document.querySelector("#done").click()')
        page.set_viewport_size({'width':args.width,'height':args.width*9//16})
        page.evaluate("""() => {
          const click = s => document.querySelector(s).click()
          for(const el of document.querySelectorAll('.ep-item:not(.live-item)')){
            el.click()
            if(document.querySelectorAll('.hist-bar').length!==192)throw Error('timeline')
          }
          click('[data-episode="2023-08-17_24"]')
          click('#btnCompare')
          for(const kind of ['snow','deposit','smoke']){
            const select=document.querySelector('#effect')
            select.value=kind
            select.onchange()
            window.drawFrame()
          }
          click('#endCompare')
          click('[data-preset="top"]')
          click('[data-mode="1"]')
          window.drawFrame()
        }""")
        page.screenshot(path=out/'carte.png')
        for t in (0,15,28,48):
            frame(t,out/f'plan-{t}.png')
    else:
        page.add_style_tag(content='#btnExitPresent{display:none!important}')
        if args.clean:
            page.add_style_tag(content='#storyData,#presentBar{display:none!important}')
            out=out/'sans-texte'
            out.mkdir(exist_ok=True)
        index,count=args.part or (0,1)
        assert 0<=index<count<=args.fps*50
        start_frame=index*args.fps*50//count
        end_frame=(index+1)*args.fps*50//count
        for i in range(start_frame,end_frame):
            filename=out/f'f{i:05d}.png'
            if filename.is_file() and filename.read_bytes().endswith(b'IEND\xaeB\x60\x82'):
                continue
            frame(i/args.fps,filename)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate',str(args.fps),'-start_number',str(start_frame),'-i',str(out/'f%05d.png'),
          '-frames:v',str(end_frame-start_frame),'-c:v','libx264','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',
          str(out/('Athabasca.mp4' if count==1 else f'part-{index:03d}.mp4'))],check=True)
    (out/'controle.json').write_text(json.dumps(dict(build=digest.hexdigest(),browser=browser.version,
        errors=errors,seconds=time.monotonic()-start,width=args.width),indent=2))
    browser.close()
server.shutdown()
assert not errors,errors
print('OK',out)
