import os, re, sys, csv, json, hashlib, html
from urllib.parse import urlparse, unquote
from collections import Counter, defaultdict

ROOT = sys.argv[1]; OUT = sys.argv[2]
os.makedirs(OUT, exist_ok=True)
SITE_PREFIXES = ("https://malcolmhyndman.com/preply-lessons/", "https://malcolmtheteacher-creator.github.io/preply-lessons/",
                 "http://malcolmhyndman.com/preply-lessons/", "https://www.malcolmhyndman.com/preply-lessons/")

files = []
for dp, dn, fn in os.walk(ROOT):
    if '.git' in dp.split(os.sep): continue
    for f in fn:
        if f.lower().endswith('.html'):
            files.append(os.path.relpath(os.path.join(dp, f), ROOT))
files.sort()
existing = set()
for dp, dn, fn in os.walk(ROOT):
    if '.git' in dp.split(os.sep): continue
    for f in fn: existing.add(os.path.relpath(os.path.join(dp, f), ROOT))
existing_lower = {e.lower(): e for e in existing}

re_title = re.compile(r'<title[^>]*>(.*?)</title>', re.I | re.S)
re_attr = re.compile(r'''(?:href|src|data-src|poster)\s*=\s*["']([^"']+)["']''', re.I)
re_img = re.compile(r'<img\b[^>]*>', re.I | re.S)
re_email = re.compile(r'[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}')
re_phone = re.compile(r'(?<!\d)(\+\d{1,3}[\s-]?)?\(?0?\d{2,4}\)?[\s-]\d{3,4}[\s-]\d{3,4}(?!\d)')
re_mojibake = re.compile(r'Ã©|Ã¨|Ã¡|â€™|â€œ|â€\x9d|Â£|Â·|â€“|â€”|Ã±|Ã¼')
re_placeholder = re.compile(r'\bTBD\b|\bPLACEHOLDER\b|lorem ipsum|\bFIXME\b|\[INSERT|\[TODO|\bXXX\b|coming soon', re.I)
re_local_abs = re.compile(r'/sessions/|/Users/|/home/|file:///|[A-Z]:\\\\', re.I)
re_level = re.compile(r'\b(A1|A2|B1|B2|C1|C2)\b')
re_fixed_width = re.compile(r'(?<![a-z-])(?:min-)?width\s*:\s*(1\d{3}|[89]\d{2})px', re.I)
re_year = re.compile(r'(?:©|&copy;|copyright)\s*(20\d\d)', re.I)

rows = []; dead_links = []; dead_assets = []; ext_hosts = Counter(); ext_urls = defaultdict(set)
titles = defaultdict(list); hashes = defaultdict(list); emails = Counter(); series = Counter()
local_abs_hits = []; placeholder_hits = []; mojibake_hits = []

def norm_target(base_dir, url):
    u = url.strip()
    for p in SITE_PREFIXES:
        if u.startswith(p): u = u[len(p):]; base_dir = ''; break
    if re.match(r'^[a-z][a-z0-9+.-]*:', u, re.I) or u.startswith('//') or u.startswith('#') : return None
    u = u.split('#')[0].split('?')[0]
    if not u: return None
    u = unquote(u)
    if u.startswith('/'):
        # site-root absolute: github pages serves repo at /preply-lessons/
        if u.startswith('/preply-lessons/'): u = u[len('/preply-lessons/'):]
        else: return ('ABS', u)
        base_dir = ''
    return ('REL', os.path.normpath(os.path.join(base_dir, u)))

for rel in files:
    path = os.path.join(ROOT, rel); base_dir = os.path.dirname(rel)
    raw = open(path, 'rb').read(); size = len(raw)
    hashes[hashlib.md5(raw).hexdigest()].append(rel)
    try: txt = raw.decode('utf-8'); enc_ok = True
    except UnicodeDecodeError: txt = raw.decode('utf-8', 'replace'); enc_ok = False
    m = re_title.search(txt); title = html.unescape(re.sub(r'\s+', ' ', m.group(1)).strip()) if m else ''
    if title: titles[title].append(rel)
    low = txt.lower()
    has_viewport = 'name="viewport"' in low or "name='viewport'" in low
    has_charset = 'charset' in low[:3000]
    has_lang = re.search(r'<html[^>]*\blang=', txt, re.I) is not None
    has_doctype = low.lstrip().startswith('<!doctype')
    has_h1 = '<h1' in low
    gradient = '667eea' in low
    has_tabs = bool(re.search(r'class=["\'][^"\']*\btab', txt, re.I))
    n_inline_js = len(re.findall(r'<script\b(?![^>]*\bsrc)', txt, re.I))
    n_imgs = len(re_img.findall(txt)); n_img_noalt = sum(1 for t in re_img.findall(txt) if not re.search(r'\balt\s*=', t, re.I))
    n_audio = len(re.findall(r'<audio\b|<video\b|<iframe\b', txt, re.I))
    div_open = len(re.findall(r'<div\b', txt, re.I)); div_close = len(re.findall(r'</div\s*>', txt, re.I))
    body_text = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', txt, flags=re.S | re.I)
    body_text = re.sub(r'<[^>]+>', ' ', body_text)
    words = len(re.findall(r'\b\w+\b', body_text))
    fixed = bool(re_fixed_width.search(txt))
    years = sorted(set(re_year.findall(txt)))
    lvl = sorted(set(re_level.findall(title + ' ' + rel.replace('_', ' ').replace('-', ' ').upper())))
    ser = os.path.basename(rel).split('_')[0].split('-')[0].lower() if '/' not in rel else rel.split('/')[0] + '/'
    series[ser] += 1
    for e in set(re_email.findall(txt)): emails[e] += 1
    la = re_local_abs.findall(txt)
    if la: local_abs_hits.append((rel, ', '.join(sorted(set(la)))))
    ph = re_placeholder.findall(body_text)
    if ph: placeholder_hits.append((rel, ', '.join(sorted(set(ph)))))
    if re_mojibake.search(body_text): mojibake_hits.append(rel)

    n_dead = 0; n_dead_asset = 0; n_links = 0; n_ext = 0
    for url in re_attr.findall(txt):
        pu = urlparse(url.strip())
        if pu.scheme in ('http', 'https') and not url.strip().startswith(SITE_PREFIXES):
            n_ext += 1; ext_hosts[pu.netloc] += 1; ext_urls[pu.netloc].add(url.strip()); continue
        t = norm_target(base_dir, url)
        if not t: continue
        kind, tgt = t
        if kind == 'ABS':
            n_dead += 1; dead_links.append((rel, url, 'site-root-absolute path, will 404 on GitHub Pages')); continue
        is_html = tgt.lower().endswith('.html') or tgt.endswith('/') or '.' not in os.path.basename(tgt)
        if is_html: n_links += 1
        if tgt in existing or (tgt.endswith('/') and os.path.isdir(os.path.join(ROOT, tgt))) or os.path.isdir(os.path.join(ROOT, tgt)): continue
        if '.' not in os.path.basename(tgt): continue  # directory-ish, skip
        note = 'case mismatch -> ' + existing_lower[tgt.lower()] if tgt.lower() in existing_lower else 'missing'
        if is_html: n_dead += 1; dead_links.append((rel, url, note))
        else: n_dead_asset += 1; dead_assets.append((rel, url, note))

    rows.append(dict(file=rel, bytes=size, words=words, title=title, levels='/'.join(lvl), series=ser,
        doctype=int(has_doctype), charset=int(has_charset), lang=int(has_lang), viewport=int(has_viewport), h1=int(has_h1),
        purple_header=int(gradient), tabs=int(has_tabs), inline_scripts=n_inline_js, images=n_imgs, images_no_alt=n_img_noalt,
        embeds=n_audio, div_balance=div_open - div_close, fixed_width_css=int(fixed), copyright_years='/'.join(years),
        internal_links=n_links, dead_links=n_dead, dead_assets=n_dead_asset, external_refs=n_ext, utf8_ok=int(enc_ok),
        placeholder=int(bool(ph)), mojibake=int(bool(re_mojibake.search(body_text))), local_abs_path=int(bool(la))))

with open(f'{OUT}/per_file.csv', 'w', newline='') as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
def wcsv(name, header, data):
    with open(f'{OUT}/{name}', 'w', newline='') as f:
        w = csv.writer(f); w.writerow(header); w.writerows(data)
wcsv('dead_links.csv', ['file', 'href', 'note'], dead_links)
wcsv('dead_assets.csv', ['file', 'src', 'note'], dead_assets)
wcsv('duplicate_titles.csv', ['title', 'count', 'files'], [(t, len(v), ' | '.join(v)) for t, v in sorted(titles.items()) if len(v) > 1])
wcsv('identical_files.csv', ['md5', 'count', 'files'], [(h, len(v), ' | '.join(v)) for h, v in hashes.items() if len(v) > 1])
wcsv('external_hosts.csv', ['host', 'refs', 'distinct_urls'], sorted(((h, c, len(ext_urls[h])) for h, c in ext_hosts.items()), key=lambda x: -x[1]))
with open(f'{OUT}/external_urls.txt', 'w') as f:
    for h in sorted(ext_urls):
        for u in sorted(ext_urls[h]): f.write(u + '\n')
wcsv('emails_found.csv', ['email', 'files'], sorted(emails.items()))
wcsv('local_abs_paths.csv', ['file', 'patterns'], local_abs_hits)
wcsv('placeholder_text.csv', ['file', 'matches'], placeholder_hits)
wcsv('mojibake.csv', ['file'], [(m,) for m in mojibake_hits])
wcsv('series_counts.csv', ['series', 'files'], series.most_common())

def cnt(k, pred): return sum(1 for r in rows if pred(r[k]))
summary = dict(total_html=len(rows), total_bytes=sum(r['bytes'] for r in rows),
    no_title=cnt('title', lambda v: not v), duplicate_titles=sum(1 for v in titles.values() if len(v) > 1),
    files_in_dup_title_groups=sum(len(v) for v in titles.values() if len(v) > 1),
    identical_file_groups=sum(1 for v in hashes.values() if len(v) > 1),
    no_doctype=cnt('doctype', lambda v: not v), no_charset=cnt('charset', lambda v: not v), no_lang=cnt('lang', lambda v: not v),
    no_viewport=cnt('viewport', lambda v: not v), no_h1=cnt('h1', lambda v: not v),
    stubs_under_5kb=cnt('bytes', lambda v: v < 5000), under_300_words=cnt('words', lambda v: v < 300),
    files_with_dead_links=cnt('dead_links', lambda v: v > 0), dead_link_instances=len(dead_links),
    files_with_dead_assets=cnt('dead_assets', lambda v: v > 0), dead_asset_instances=len(dead_assets),
    not_utf8=cnt('utf8_ok', lambda v: not v), mojibake=len(mojibake_hits), placeholder=len(placeholder_hits),
    local_abs_path=len(local_abs_hits), div_unbalanced=cnt('div_balance', lambda v: v != 0),
    fixed_width_css=cnt('fixed_width_css', lambda v: v), no_purple_header=cnt('purple_header', lambda v: not v),
    no_tabs=cnt('tabs', lambda v: not v), no_inline_js=cnt('inline_scripts', lambda v: v == 0),
    images_no_alt_files=cnt('images_no_alt', lambda v: v > 0), images_no_alt_total=sum(r['images_no_alt'] for r in rows),
    external_hosts=len(ext_hosts), external_urls=sum(len(v) for v in ext_urls.values()),
    emails_distinct=len(emails), no_level_detected=cnt('levels', lambda v: not v),
    level_counts=Counter(l for r in rows for l in (r['levels'].split('/') if r['levels'] else [])),
    copyright_years=Counter(y for r in rows for y in (r['copyright_years'].split('/') if r['copyright_years'] else [])))
json.dump(summary, open(f'{OUT}/summary.json', 'w'), indent=1, default=dict)
print(json.dumps(summary, indent=1, default=dict))
