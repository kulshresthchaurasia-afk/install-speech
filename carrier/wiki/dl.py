import json, time, urllib.request, ssl, os
ctx = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
UA={'User-Agent':'KulmationReelBot/1.0 (educational short videos; low-volume)'}
d=json.load(open('cands.json'))
picks=['approach_6','catch_2','hook_1','aerial_5','approach_1','approach_9','wires_0','catch_3','engine_7','crew_3','approach_2','approach_8','aerial_8','engine_6','wires_1','afterburner_6']
cred=[]
time.sleep(630)
for p in picks:
    k,i=p.rsplit('_',1); x=d[k][int(i)]; fn=f'../photos/{p}.jpg'; cred.append(f"{p}: {x['title']} | {x['lic']}")
    if os.path.exists(fn) and os.path.getsize(fn)>10000: continue
    while True:
        try:
            r=urllib.request.urlopen(urllib.request.Request(x['url'].split('?')[0],headers=UA),context=ctx,timeout=90).read()
            open(fn,'wb').write(r); print('ok',p,len(r),flush=True); break
        except urllib.error.HTTPError as e:
            ra=int(e.headers.get('retry-after') or 10); print('429',p,ra,flush=True); time.sleep(ra+30)
    time.sleep(20)
open('../photos/CREDITS.txt','w').write('\n'.join(cred)); print('ALL DONE')
