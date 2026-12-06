import os, sys, json, time
from playwright.sync_api import sync_playwright
ROOT, OUT = sys.argv[1], sys.argv[2]
SHARD, NSHARD = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (0, 1)
DONE_FILES = sys.argv[5:]
EXE = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'
files = []
for dp, dn, fn in os.walk(ROOT):
    if '.git' in dp.split(os.sep): continue
    for f in fn:
        if f.lower().endswith('.html'): files.append(os.path.relpath(os.path.join(dp, f), ROOT))
files.sort()
files = [f for i, f in enumerate(files) if i % NSHARD == SHARD]
done = {}
for df in [OUT] + DONE_FILES:
    if not os.path.exists(df): continue
    for line in open(df):
        try: r = json.loads(line); done[r['file']] = r
        except: pass
out = open(OUT, 'a')
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=EXE, args=['--disable-gpu'])
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, offline=False)
    ctx.route(lambda u: u.startswith('http'), lambda route: route.abort())  # no network: external = aborted (measured separately)
    pg = ctx.new_page()
    for i, rel in enumerate(files):
        if rel in done: continue
        errs, cons, failed = [], [], []
        h1 = pg.on('pageerror', lambda e: errs.append(str(e).split('\n')[0][:300]))
        h2 = pg.on('console', lambda m: cons.append(m.text[:300]) if m.type == 'error' else None)
        h3 = pg.on('requestfailed', lambda r: failed.append(r.url[:200]) if r.url.startswith('file://') else None)
        rec = dict(file=rel)
        try:
            t0 = time.time()
            pg.goto('file://' + os.path.join(ROOT, rel), wait_until='load', timeout=20000)
            pg.wait_for_timeout(300)
            rec.update(load_ms=int((time.time() - t0) * 1000), title=pg.title()[:200],
                body_chars=pg.evaluate('document.body ? document.body.innerText.length : 0'),
                h_overflow=pg.evaluate('document.documentElement.scrollWidth > document.documentElement.clientWidth + 2'),
                scroll_w=pg.evaluate('document.documentElement.scrollWidth'),
                buttons=pg.evaluate('document.querySelectorAll("button,[onclick],input[type=radio],input[type=checkbox],select").length'),
                tabs=pg.evaluate('document.querySelectorAll("[class*=tab]").length'))
        except Exception as e:
            rec['load_error'] = str(e).split('\n')[0][:300]
        pg.remove_listener('pageerror', h1) if False else None
        rec.update(js_errors=errs[:10], console_errors=[c for c in cons if 'ERR_FAILED' not in c and 'net::' not in c][:10], missing_local_files=sorted(set(failed))[:20])
        out.write(json.dumps(rec) + '\n'); out.flush()
        pg = ctx.new_page() if (i % 50 == 49) else pg  # fresh page periodically
        if i % 50 == 49:
            for q in ctx.pages[:-1]: q.close()
        if i % 200 == 0: print(i, rel, flush=True)
    b.close()
print('DONE', len(files))
