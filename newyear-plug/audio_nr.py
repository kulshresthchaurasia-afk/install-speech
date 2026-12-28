"""Sound for the no-voice pause games: python3 audio_nr.py <plug|cake> <seconds> <out.wav>
plug: muffled party while unplugged, whoosh + click + bright burst + chime on each plug-in (frames 14-16 of each second).
cake: party beat, drone buzz, whoosh as the cake drops, a soft splat + bright burst + chime on each reveal."""
import sys, numpy as np, wave
mode, T, outp = sys.argv[1], float(sys.argv[2]), sys.argv[3]
SR = 44100; n = int(SR * T); t = np.arange(n) / SR; mus = np.zeros(n); fx = np.zeros(n); rng = np.random.default_rng(7)
def add(buf, sig, at, g=1.0):
    i = int(at * SR); j = min(n, i + len(sig))
    if 0 <= i < n: buf[i:j] += sig[:j - i] * g
def env(d, a=.003, r=.2): x = np.arange(int(d * SR)) / SR; return np.minimum(1, x / a) * np.exp(-x / r)
def kick(): d = .3; x = np.arange(int(d*SR))/SR; f = 55 + 120*np.exp(-x*30); return np.sin(2*np.pi*np.cumsum(f)/SR) * env(d, .002, .1)
def noise(d, r): return rng.normal(0, 1, int(d*SR)) * env(d, .001, r)
def chime(): d = .5; x = np.arange(int(d*SR))/SR; return sum(np.sin(2*np.pi*f*x) for f in (1318.5, 1975.5, 2637)) / 3 * env(d, .002, .15)
def lowpass(x, k): return np.convolve(x, np.ones(k) / k, 'same')
beat = np.zeros(n)
for b in range(int(T * 2) + 1): add(beat, kick(), b * .5, .9); add(beat, noise(.15, .04) * .4, b * .5 + .25, .6)
bass = np.sign(np.sin(2*np.pi*65.4*t)) * .12 * (np.sin(np.pi * 2 * t) > 0)
mus += lowpass(beat + bass, 60 if mode == 'plug' else 14) * (.9 if mode == 'plug' else .7)
if mode == 'cake':  # drone buzz, louder in the 2-8 kHz band so it survives phone speakers
    buzz = (np.sign(np.sin(2*np.pi*190*t)) * .5 + np.sin(2*np.pi*3800*t) * .15) * (.5 + .5 * np.sin(2*np.pi*.5*t)) ** 2
    fx += lowpass(buzz, 3) * .05
for k in range(int(T)):
    on = k + 14 / 30
    d = .35; x = np.arange(int(d*SR))/SR; w = lowpass(rng.normal(0, 1, len(x)), 4) * np.sin(np.pi * x / d) ** 2 * .35; add(fx, w, on - .25)
    if mode == 'plug': add(fx, noise(.025, .004), on, 1.0); add(fx, noise(.02, .003), on + .012, .6)
    else: add(fx, lowpass(noise(.14, .05), 5) * 1.2, on, 1.0); add(fx, kick()[:int(.12*SR)] * .8, on)   # splat: wet noise + thump
    s0 = int(on * SR); L = int(.12 * SR); burst = (beat + bass)[s0:s0 + L] * 1.6 + noise(.12, .05)[:L] * .5
    add(fx, burst, on); add(fx, chime(), on, .45)
out = mus * .6 + fx * .8
out[-int(.3*SR):] *= np.linspace(1, 0, int(.3*SR)); out = out / np.max(np.abs(out)) * .89
with wave.open(outp, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.stack([out, out], 1) * 32767).astype('<i2').tobytes())
print('ok', outp)
