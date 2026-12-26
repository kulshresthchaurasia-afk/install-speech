"""Music + sound for the 8 s New Year drone pause-game reel (synthesised, no outside samples).
Party beat at 120 bpm (a beat every 0.5 s), a bright pluck tune, a drone buzz that follows the swing,
and a pop + chime on each reveal (t = k + 0.5 s, the 3 bright frames). Writes audio.wav (44.1 kHz stereo)."""
import numpy as np, wave
SR, T = 44100, 8.0
n = int(SR * T); t = np.arange(n) / SR; out = np.zeros(n)
def add(sig, at, gain=1.0):
    i = int(at * SR); j = min(n, i + len(sig))
    if i < n: out[i:j] += sig[:j - i] * gain
def env(d, a=.003, r=.2):
    x = np.arange(int(d * SR)) / SR; return np.minimum(1, x / a) * np.exp(-x / r)
def kick(): d = .35; x = np.arange(int(d*SR))/SR; f = 55 + 120*np.exp(-x*30); return np.sin(2*np.pi*np.cumsum(f)/SR) * env(d, .002, .12)
def snare(): d = .2; return np.random.default_rng(1).normal(0, 1, int(d*SR)) * env(d, .001, .05) * .6
def hat(): d = .05; return np.random.default_rng(2).normal(0, 1, int(d*SR)) * env(d, .001, .012) * .35
def pluck(f, d=.22):
    x = np.arange(int(d*SR))/SR; return (np.sin(2*np.pi*f*x) + .4*np.sin(4*np.pi*f*x) + .2*np.sin(6*np.pi*f*x)) * env(d, .002, .09)
def chime():
    d = .6; x = np.arange(int(d*SR))/SR; return sum(np.sin(2*np.pi*f*x) for f in (1318.5, 1975.5, 2637)) / 3 * env(d, .002, .18)
def pop():
    d = .12; x = np.arange(int(d*SR))/SR; return np.sin(2*np.pi*(900 - 5000*x)*x) * env(d, .001, .03)
for b in range(16):
    tb = b * .5
    add(kick(), tb, .9)
    if b % 2: add(snare(), tb, .7)
    for h in range(4): add(hat(), tb + h * .125, .5)
# C major pentatonic party riff, 2 bars repeated
notes = [523.3, 659.3, 784, 659.3, 880, 784, 659.3, 587.3, 523.3, 659.3, 784, 1046.5, 880, 784, 659.3, 784]
for k in range(32): add(pluck(notes[k % 16]), k * .25, .35)
# bass on the beat
for b in range(16):
    f = [130.8, 130.8, 174.6, 196][(b // 2) % 4]; d = .45; x = np.arange(int(d*SR))/SR
    add(np.sign(np.sin(2*np.pi*f*x)) * env(d, .005, .2) * .18, b * .5)
# drone buzz, louder while it swings fast between reveals
buzz = (2*((t*190) % 1) - 1) * (.035 + .03*np.abs(np.sin(np.pi*(t - .5))))
out += buzz
for k in range(8): add(pop(), k + .45, .8); add(chime(), k + .47, .45)
import sys
GAME = sys.argv[1:] == ['game']
if GAME:  # selector tick every 3 frames (0.1 s) while it hops, skipping the reveal
    for k in range(80):
        tt = k * .1
        if (tt % 1) < .42 or (tt % 1) > .58:
            d = .03; x = np.arange(int(d*SR))/SR; add(np.sin(2*np.pi*(1800 + 600*((tt+.5) % 1))*x) * env(d, .001, .008), tt, .35)
out = out / np.max(np.abs(out)) * .89
st = np.stack([out, out], 1); st[:, 1] = np.roll(out, 60)
with wave.open('audio-game.wav' if GAME else 'audio.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('ok')
