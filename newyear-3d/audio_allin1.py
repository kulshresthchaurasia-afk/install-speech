"""Sound for the 11.6 s 'all in one' New Year reel: room tone, plug click (0.95 s), switch + power-up (2.85 s),
party beat from 3.1 s (beats land on every reveal at 4.1 + k), a pop + chime on each reveal, a sparkle on each style flip,
drone buzz, and the voiceover (vo.wav, ElevenLabs 'Bunty', starts 0.15 s) with the music ducked under it."""
import numpy as np, wave
SR, T = 44100, 11.6
n = int(SR * T); t = np.arange(n) / SR; mus = np.zeros(n); fx = np.zeros(n)
rng = np.random.default_rng(3)
def add(buf, sig, at, gain=1.0):
    i = int(at * SR); j = min(n, i + len(sig))
    if 0 <= i < n: buf[i:j] += sig[:j - i] * gain
def env(d, a=.003, r=.2): x = np.arange(int(d * SR)) / SR; return np.minimum(1, x / a) * np.exp(-x / r)
def kick(): d = .35; x = np.arange(int(d*SR))/SR; f = 55 + 120*np.exp(-x*30); return np.sin(2*np.pi*np.cumsum(f)/SR) * env(d, .002, .12)
def noise(d, r): return rng.normal(0, 1, int(d*SR)) * env(d, .001, r)
def pluck(f, d=.22): x = np.arange(int(d*SR))/SR; return (np.sin(2*np.pi*f*x) + .4*np.sin(4*np.pi*f*x) + .2*np.sin(6*np.pi*f*x)) * env(d, .002, .09)
def chime(): d = .6; x = np.arange(int(d*SR))/SR; return sum(np.sin(2*np.pi*f*x) for f in (1318.5, 1975.5, 2637)) / 3 * env(d, .002, .18)
def pop(): d = .12; x = np.arange(int(d*SR))/SR; return np.sin(2*np.pi*(900 - 5000*x)*x) * env(d, .001, .03)
# room tone before the lights
fx += np.convolve(rng.normal(0, 1, n), np.ones(40) / 40, 'same') * .015 * (t < 3.0)
# plug click (two transients + tiny zap) and switch clack
add(fx, noise(.03, .004), 0.95, .9); add(fx, noise(.02, .003), 0.975, .6)
z = np.arange(int(.08*SR))/SR; add(fx, np.sign(np.sin(2*np.pi*120*z)) * env(.08, .001, .03) * .25 + rng.normal(0, 1, len(z)) * env(.08, .001, .02) * .2, 0.96)
add(fx, noise(.04, .006), 2.85, 1.0); add(fx, pluck(220, .1), 2.85, .4)
# power-up: rising sweep 2.85 -> 3.3 then a bright chime and a cymbal
d = .45; x = np.arange(int(d*SR))/SR; sweep = np.sin(2*np.pi*np.cumsum(200 + 1800*(x/d)**2)/SR) * np.minimum(1, x/.05) * (x/d) * .35
add(fx, sweep, 2.87); add(fx, chime(), 3.3, .6); add(fx, noise(1.2, .5) * .5, 3.1, .5)
# party beat from 3.1
for b in range(17):
    tb = 3.1 + b * .5; add(mus, kick(), tb, .9)
    if b % 2: add(mus, noise(.2, .05) * .6, tb, .7)
    for h in range(4): add(mus, noise(.05, .012) * .35, tb + h * .125, .5)
    f = [130.8, 130.8, 174.6, 196][(b // 2) % 4]; dd = .45; xx = np.arange(int(dd*SR))/SR; add(mus, np.sign(np.sin(2*np.pi*f*xx)) * env(dd, .005, .2) * .18, tb)
notes = [523.3, 659.3, 784, 659.3, 880, 784, 659.3, 587.3, 523.3, 659.3, 784, 1046.5, 880, 784, 659.3, 784]
for k in range(34): add(mus, pluck(notes[k % 16]), 3.1 + k * .25, .35)
# drone buzz once the game runs
fx += (2*((t*190) % 1) - 1) * .03 * (t > 3.3)
# reveals and style flips
for k in range(8): add(fx, pop(), 4.05 + k, .8); add(fx, chime(), 4.07 + k, .45)
for k in range(1, 8):
    d = .25; x = np.arange(int(d*SR))/SR; add(fx, sum(np.sin(2*np.pi*f*x) for f in (2093, 2637, 3136, 4186)) / 4 * env(d, .002, .06) * .5, 3.17 + k)
# voiceover, music ducked under it
vw = wave.open('vo.wav'); vo = np.frombuffer(vw.readframes(vw.getnframes()), '<i2').astype(float) / 32768; vw.close()
vbuf = np.zeros(n); add(vbuf, vo, 0.15, 1.0)
duck = np.where(np.convolve(np.abs(vbuf) > .02, np.ones(int(.15*SR)), 'same') > 0, .45, 1.0)
duck = np.convolve(duck, np.ones(2000) / 2000, 'same')
out = mus * duck * .55 + fx * .8 + vbuf * 1.6
fade = np.ones(n); fade[-int(.5*SR):] = np.linspace(1, 0, int(.5*SR)); out *= fade
out = out / np.max(np.abs(out)) * .89
st = np.stack([out, out], 1)
with wave.open('mix.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('ok')
