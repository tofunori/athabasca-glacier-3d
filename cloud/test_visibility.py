"""Cloud visual regression for the archived Athabasca drizzle scene.

Run after npm run build, with Playwright Chromium and Pillow available.
The thresholds measure readability in a fixed composition, not visibility in km.
"""
import argparse
import base64
import io
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from statistics import quantiles
from threading import Thread

from PIL import Image, ImageChops, ImageStat
from playwright.sync_api import sync_playwright


def frame(page, view, clouds):
    encoded = page.evaluate("""([view, clouds]) => {
      document.querySelector('[data-preset="' + view + '"]').click();
      const check = document.querySelector('#chkClouds');
      if (check.checked !== clouds) check.click();
      const t = document.querySelector('#timeSlider');
      t.value = '129.25';
      t.dispatchEvent(new Event('input', {bubbles: true}));
      window.drawFrame();
      return document.querySelector('#sceneCanvas').toDataURL().split(',')[1];
    }""", [view, clouds])
    assert page.locator('#clockTime').inner_text().strip() == '09:15'
    assert '142' in page.locator('#kpiSwLw').inner_text()
    image = Image.open(io.BytesIO(base64.b64decode(encoded))).convert('L')
    assert image.size == (640, 360), image.size
    return image.crop((205, 162, 435, 252))


def check(page):
    page.locator('[data-episode="2021-08-12_19"]').evaluate('b => b.click()')
    page.evaluate("()=>window.surfaceReady()")
    assert page.locator('#surfaceDate').get_attribute('data-date')=='20210812'
    for view in ['block', 'flyover']:
        roi = frame(page, view, True)
        levels = quantiles(roi.tobytes(), n=20, method='inclusive')
        width = levels[-1] - levels[0]
        dx = ImageChops.difference(roi.crop((1, 0, 230, 90)), roi.crop((0, 0, 229, 90)))
        detail = ImageStat.Stat(dx).mean[0]
        print(view, 'P95-P05', width, 'mean |dx|', round(detail, 3), flush=True)
        assert width >= 50 and detail >= .75, 'Relief obscured by mist'
        if view == 'block':
            off = frame(page, view, False)
            assert ImageStat.Stat(ImageChops.difference(roi, off)).mean[0] > 3, 'Missing clouds'


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--browser')
    args = parser.parse_args()
    assert Path('dist/index.html').exists(), 'Run npm run build first'
    handler = partial(SimpleHTTPRequestHandler, directory='dist')
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        url = f'http://127.0.0.1:{server.server_port}/'
        errors = []
        browser = pw.chromium.launch(executable_path=args.browser, args=[
            '--disable-dev-shm-usage', '--enable-unsafe-swiftshader',
            '--use-gl=angle', '--use-angle=swiftshader'])
        try:
            page = browser.new_page(viewport={'width': 640, 'height': 360},
                                    device_scale_factor=1, reduced_motion='reduce')
            page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(url) else r.abort())
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.set_default_timeout(120000)
            page.goto(url + '?studio')
            page.wait_for_function("typeof window.drawFrame === 'function'")
            check(page)
            assert not errors, errors
        finally:
            browser.close()
            server.shutdown()


if __name__ == '__main__':
    main()
