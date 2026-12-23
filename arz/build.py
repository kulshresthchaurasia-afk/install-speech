import base64, json, sys
durs=[4.0,4.6,4.8,4.6,5.0,4.8]; total=32.57; durs.append(round(total-sum(durs),3))
starts=[]; a=0
for d in durs: starts.append(round(a,3)); a+=d
src='data:audio/mpeg;base64,'+base64.b64encode(open('song.mp3','rb').read()).decode()
B={'src':src,'starts':starts,'durs':durs,'total':total}
st=open('story.js',encoding='utf-8').read(); en=open('/home/user/install-speech/code-cartoon/assets/engine.js',encoding='utf-8').read()
open('arz.html','w',encoding='utf-8').write(f'<!DOCTYPE html><html><head><meta charset="utf-8"><title>Arz Kiya Hai</title></head><body><script>window.BAKED={json.dumps(B)};</script><script>{st}</script><script>{en}</script></body></html>')
print(starts,durs)
