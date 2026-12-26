"""Sound for the 7 s plug pause game: muffled party beat while unplugged, a whoosh as the plug swings past the board,
a click + party burst (bright beat, cheer-like noise, chime) in each plugged-in moment (frames 14-16 of every second),
and the voiceover (vo.wav, ElevenLabs 'Bunty', from 0.15 s) with the music ducked under it."""
import numpy as np, wave
SR, T = 44100, 7.0
n = int(SR * T); t = np.arange(n) / SR; mus = np.zeros(n); fx = np.zeros(n); rng = np.random.default_rng(5)
def add(buf, sig, at, g=1.0):
    i = int(at * SR); j = min(n, i + len(sig))
    if 0 <= i < n: buf[i:j] += sig[:j - i] * g
def env(d, a=.003, r=.2): x = np.arange(int(d * SR)) / SR; return np.minimum(1, x / a) * np.exp(-x / r)
def kick(): d = .3; x = np.arange(int(d*SR))/SR; f = 55 + 120*np.exp(-x*30); return np.sin(2*np.pi*np.cumsum(f)/SR) * env(d, .002, .1)
def noise(d, r): return rng.normal(0, 1, int(d*SR)) * env(d, .001, r)
def chime(): d = .5; x = np.arange(int(d*SR))/SR; return sum(np.sin(2*np.pi*f*x) for f in (1318.5, 1975.5, 2637)) / 3 * env(d, .002, .15)
def lowpass(x, k): return np.convolve(x, np.ones(k) / k, 'same')
# muffled party (through a wall) the whole time
beat = np.zeros(n)
for b in range(int(T * 2) + 1): add(beat, kick(), b * .5, .9); add(beat, noise(.15, .04) * .4, b * .5 + .25, .6)
bass = np.sign(np.sin(2*np.pi*65.4*t)) * .12 * (np.sin(np.pi * 2 * t) > 0)
mus += lowpass(beat + bass, 60) * .9
# each second: whoosh as the plug swings through, then the plug-in moment
for k in range(7):
    on = k + 14 / 30
    d = .35; x = np.arange(int(d*SR))/SR; w = lowpass(rng.normal(0, 1, len(x)), 6) * np.sin(np.pi * x / d) ** 2 * .35; add(fx, w, on - .2)
    add(fx, noise(.025, .004), on, 1.0); add(fx, noise(.02, .003), on + .012, .6)           # click
    seg = np.zeros(int(.12 * SR)); s0 = int(on * SR)                                            # bright, unmuffled burst for the 3 frames
    burst = (beat + bass)[s0:s0 + len(seg)] * 1.6 + noise(.12, .05)[:len(seg)] * .5
    add(fx, burst, on); add(fx, chime(), on, .45)
# voiceover, music ducked
vw = wave.open('vo.wav'); vo = np.frombuffer(vw.readframes(vw.getnframes()), '<i2').astype(float) / 32768; vw.close()
vb = np.zeros(n); add(vb, vo, .15)
duck = lowpass(np.where(lowpass((np.abs(vb) > .02).astype(float), 6000) > 0, .5, 1.0), 2000)
out = mus * duck * .6 + fx * .8 + vb * 1.6
out[-int(.3*SR):] *= np.linspace(1, 0, int(.3*SR)); out = out / np.max(np.abs(out)) * .89
with wave.open('mix.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.stack([out, out], 1) * 32767).astype('<i2').tobytes())
print('ok')
