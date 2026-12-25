import numpy as np, wave, sys
KEYS=[(0,0),(5.3,3.0),(13.8,10.0),(21.4,16.0),(28.4,21.5),(32.5,24.6),(35.2,28.4),(37.4,31.6),(40.0,35.0),(43.6,40.0),(50.5,46.0)]
def M(t):
    for (a,b),(c,d) in zip(KEYS,KEYS[1:]):
        if t<=d: return a+(c-a)*(t-b)/(d-b)
    return KEYS[-1][0]
SR=44100; T=50.5; N=int(SR*T); out=np.zeros((N,2))
rng=np.random.default_rng(5)
def env(n,a=.005,r=.2):
    t=np.arange(n)/SR; e=np.minimum(1,t/a)*np.exp(-t/r); return e
def add(sig,t0,g=1.0,pan=0.0):
    i=int(t0*SR)
    if i>=N: return
    j=min(N,i+len(sig)); s=sig[:j-i]*g
    out[i:j,0]+=s*(1-pan)/1.0; out[i:j,1]+=s*(1+pan)/1.0
def tone(f,d,wav='pluck',r=.25):
    n=int(d*SR); t=np.arange(n)/SR
    if wav=='pluck': x=(np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)+.25*np.sin(6*np.pi*f*t))*env(n,.003,r)
    elif wav=='pad': x=(np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*f*1.003*t))*np.minimum(1,t/.4)*np.minimum(1,(d-t)/.4)
    elif wav=='bell': x=(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t))*env(n,.002,r)
    elif wav=='bass': x=np.tanh(2*np.sin(2*np.pi*f*t))*env(n,.005,r)
    return x
def noise(d): return rng.standard_normal(int(d*SR))
def lp(x,k=.1):
    y=np.zeros_like(x); a=0
    for i in range(len(x)): a+=k*(x[i]-a); y[i]=a
    return y
mtof=lambda m:440*2**((m-69)/12)
# ---------------- music ----------------
bpm=112; beat=60/bpm
prog={'happy':[(60,[60,64,67]),(67,[59,62,67]),(69,[57,60,64]),(65,[57,60,65])],
      'spooky':[(57,[57,60,64]),(58,[58,62,65])],
      'sad':[(57,[57,60,64]),(53,[53,57,60]),(48,[55,60,64]),(55,[55,59,62])]}
def section(t0,t1,mode,g=1.0):
    t=t0; bar=0
    while t<t1-.05:
        root,ch=prog[mode][bar%len(prog[mode])]
        if mode=='happy':
            add(tone(mtof(root-24),beat*1.8,'bass',.35),t,.32*g)
            add(tone(mtof(root-24+7),beat*1.8,'bass',.3),t+2*beat,.26*g)
            for k in range(8):
                tt=t+k*beat/2
                if tt>=t1: break
                n=ch[[0,1,2,1,2,0,1,2][k]]+12
                add(tone(mtof(n),.35,'pluck',.16),tt,.10*g,pan=-.3+.6*(k%2))
            mel=[72,76,74,72,79,76,74,72] if bar%2==0 else [74,72,69,72,76,74,72,67]
            for k,m in enumerate(mel):
                if (bar+k)%3==2: continue
                tt=t+k*beat/2
                if tt<t1: add(tone(mtof(m+ (0 if root<66 else -2)),.3,'bell',.22),tt,.06*g)
            for k in range(4):
                tt=t+k*beat
                if tt<t1: add(noise(.04)*env(int(.04*SR),.001,.012),tt+beat/2,.06*g)
            t+=4*beat
        elif mode=='spooky':
            add(tone(mtof(root-12),beat*8,'pad'),t,.14*g)
            for k in range(4):
                tt=t+k*beat*2
                if tt<t1: add(tone(mtof(ch[k%3]+12+(1 if k==3 else 0)),.9,'bell',.6),tt,.07*g)
            t+=8*beat
        else:
            add(tone(mtof(root-12),beat*6,'pad'),t,.13*g); add(tone(mtof(ch[1]),beat*6,'pad'),t,.07*g)
            for k,n in enumerate([ch[0]+12,ch[1]+12,ch[2]+12]):
                add(tone(mtof(n),1.2,'pluck',.5),t+k*beat*2,.08*g)
            t+=6*beat
        bar+=1
MG=.5
section(0,M(16.0),'happy',MG); section(M(16.0),M(21.5),'spooky',MG); section(M(21.5),M(30.4),'sad',.9*MG)
section(M(30.6),M(40.0),'happy',1.05*MG); section(M(40.0),T,'happy',1.1*MG)
# ---------------- sfx ----------------
def addv(sig,t0,g=1.0,pan=0.0): add(sig,M(t0),g*.8,pan)

def whoosh(t0,d=.35,g=.25):
    n=int(d*SR); x=lp(noise(d),.08)*np.sin(np.linspace(0,np.pi,n))**2; addv(x,t0-d*.6,g)
def pop(t0,g=.25,f=900):
    n=int(.09*SR); tt=np.arange(n)/SR; x=np.sin(2*np.pi*(f*np.exp(-tt*25))*tt)*env(n,.001,.03); addv(x,t0,g)
for t0 in [3.0,10.0,16.0,21.5,28.4,31.6,35.0,40.0]: whoosh(t0)
for t0 in [.2,.6,.72,.84,3.3,4.1,10.1,10.4,13.3,16.1,16.6,21.6,22.1,22.7,23.3,23.9,25.0,25.6,29.0,32.3,35.2,35.4,40.3,42.6,44.2]: pop(t0,.18,700+300*rng.random())
# pressure-cooker seeti
n=int(.75*SR); tt=np.arange(n)/SR; x=(np.sin(2*np.pi*(1800+120*np.sin(2*np.pi*7*tt))*tt)*.6+.4*lp(noise(.75),.5))*np.minimum(1,tt/.05)*np.minimum(1,(.75-tt)/.1); addv(x,3.45,.12)
# slurp
n=int(.5*SR); tt=np.arange(n)/SR; x=lp(noise(.5),.25)*np.sin(2*np.pi*(300+600*tt)*tt)*np.sin(np.pi*tt/.5); addv(x,7.0,.35)
# laughter-ish giggles (bouncy blips)
for t0,c in [(8.5,6),(14.2,7),(32.8,8)]:
    for k in range(c): addv(tone(520+60*(k%3),.08,'bell',.05),t0+k*.13,.09)
# spooky stinger + scream
addv(tone(mtof(49),1.5,'pad'),17.95,.25); addv(tone(mtof(55),1.5,'pad'),17.95,.18)
n=int(1.1*SR); tt=np.arange(n)/SR; x=(lp(noise(1.1),.35)*.6+.4*np.sin(2*np.pi*(700+250*np.sin(2*np.pi*6*tt))*tt))*np.minimum(1,tt/.03)*np.exp(-tt*1.4); addv(x,18.0,.28)
# thump at the clash
n=int(.4*SR); tt=np.arange(n)/SR; x=np.sin(2*np.pi*(90*np.exp(-tt*6))*tt)*env(n,.002,.15); addv(x,25.7,.6)
# drips
for k in range(6): addv(tone(1300-80*k,.18,'bell',.06),29.2+k*.27,.12)
# thap (fist bump)
x=lp(noise(.12),.6)*env(int(.12*SR),.001,.03); addv(x,31.95,.5); addv(tone(120,.25,'bass',.08),31.95,.4)
# yay + confetti
for t0 in [35.2,40.05]:
    n=int(1.2*SR); tt=np.arange(n)/SR; x=lp(noise(1.2),.3)*np.minimum(1,tt/.1)*np.exp(-tt*2.2); addv(x,t0,.22)
    for k in range(10): addv(tone(1500+rng.random()*1500,.25,'bell',.08),t0+k*.07,.06,pan=rng.random()-.5)

# ---------------- voiceover ----------------
import wave as _w
vw=_w.open('./vo.wav'); vo=np.frombuffer(vw.readframes(vw.getnframes()),'<i2').astype(float)/32768; vw.close()
SP=1.08
for a,b,at in [(0.0,5.6,0.0),(5.9,15.0,5.3),(15.4,23.5,13.8),(23.8,31.3,21.4),(31.55,36.02,28.4),(36.02,38.27,32.6),(38.27,41.8,35.3),(42.0,45.8,40.0),(45.95,52.35,43.7)]:
    seg=vo[int(a*SR):int(b*SR)]; n=len(seg); m=int(n/SP)
    f=_w.open('./vos_%05.2f.wav'%a); seg=np.frombuffer(f.readframes(f.getnframes()),'<i2').astype(float)/32768; f.close()
    fe=np.ones(len(seg)); k=int(.02*SR); fe[:k]=np.linspace(0,1,k); fe[-k:]=np.linspace(1,0,k)
    i=int(at*SR); j=min(N,i+len(seg)); out[i:j,0]+=seg[:j-i]*fe[:j-i]*1.6; out[i:j,1]+=seg[:j-i]*fe[:j-i]*1.6
# ---------------- master ----------------
fade=np.ones(N); fade[-int(1.2*SR):]=np.linspace(1,0,int(1.2*SR)); out*=fade[:,None]
out/=np.max(np.abs(out))*1.12
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype('<i2').tobytes()); w.close()
