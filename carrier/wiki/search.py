import json, sys, urllib.parse, urllib.request, os, ssl
ctx = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
UA = {'User-Agent': 'reel-maker/1.0 (educational video; generic client)'}
def api(params):
    q = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({**params, 'format': 'json'})
    return json.load(urllib.request.urlopen(urllib.request.Request(q, headers=UA), context=ctx, timeout=30))
def search(term, n=12):
    r = api({'action': 'query', 'generator': 'search', 'gsrsearch': term + ' filetype:bitmap', 'gsrnamespace': 6, 'gsrlimit': n,
             'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata', 'iiurlwidth': 400})
    out = []
    for p in (r.get('query', {}).get('pages', {}) or {}).values():
        ii = p['imageinfo'][0]; md = ii.get('extmetadata', {})
        lic = md.get('LicenseShortName', {}).get('value', ''); 
        out.append({'title': p['title'], 'w': ii['width'], 'h': ii['height'], 'lic': lic, 'thumb': ii.get('thumburl'), 'url': ii['url'],
                    'artist': md.get('Artist', {}).get('value', '')[:80]})
    return out
if __name__ == '__main__':
    res = {}
    for k, term in json.loads(sys.argv[1]).items():
        try: res[k] = [x for x in search(term) if 'public domain' in x['lic'].lower() or 'pd' in x['lic'].lower()]
        except Exception as e: res[k] = str(e)
    json.dump(res, open('cands.json', 'w'), indent=1)
    for k, v in res.items():
        print('==', k, len(v) if isinstance(v, list) else v)
        if isinstance(v, list):
            for x in v[:8]: print('  ', x['w'], 'x', x['h'], '|', x['lic'], '|', x['title'][:90])
