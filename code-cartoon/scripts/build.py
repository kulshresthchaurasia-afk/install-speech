#!/usr/bin/env python3
"""Inline engine + story into one self-contained HTML file, optionally with a baked voiceover.

usage: build.py STORY.js OUT.html [--audio none|auto|edge|piper|gtts|espeak] [--voice NAME] [--lang CODE]
                                  [--pad 0.35] [--rate 1.0]
--audio none (default): the page speaks with the viewer's browser voices when Play is pressed.
--audio auto: try edge-tts, then Piper, then gTTS, then espeak-ng; embeds one MP3 track and exact shot timings.
"""
import argparse, base64, json, os, re, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ENGINE = os.path.join(HERE, '..', 'assets', 'engine.js')

def texts_from(story_src):
    # shot narration must be written as  text: "..."  (double quotes, one line)
    out = [json.loads('"' + m + '"') for m in re.findall(r'\btext\s*:\s*"((?:[^"\\]|\\.)*)"', story_src)]
    if not out: sys.exit('No  text: "..."  entries found in the story file.')
    return out

def lang_of(story_src, override):
    if override: return override
    m = re.search(r'\blang\s*:\s*"([^"]+)"', story_src)
    return m.group(1) if m else 'en-US'

def run(cmd, **kw):
    return subprocess.run(cmd, check=True, capture_output=True, **kw)

def dur(path):
    r = run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', path])
    return float(r.stdout.strip())

def tts_edge(text, out, voice, lang, rate):
    import asyncio, edge_tts  # noqa
    v = voice or {'hi': 'hi-IN-MadhurNeural', 'en-IN': 'en-IN-PrabhatNeural'}.get(lang, {'hi': 'hi-IN-MadhurNeural'}.get(lang.split('-')[0], 'en-US-AndrewNeural'))
    pct = f"{int(round((rate - 1) * 100)):+d}%"
    asyncio.run(edge_tts.Communicate(text, v, rate=pct).save(out))

def tts_gtts(text, out, voice, lang, rate):
    from gtts import gTTS
    base = lang.split('-')[0]
    tld = {'en-IN': 'co.in', 'en-GB': 'co.uk', 'en-AU': 'com.au'}.get(lang, 'com')
    gTTS(text, lang=base, tld=tld).save(out)
    if abs(rate - 1) > 0.01: _speed(out, rate)

def tts_piper(text, out, voice, lang, rate):
    """Piper neural voice. --voice = path to a .onnx model (e.g. hi_IN-pratham-medium.onnx, male Hindi).
    Models: huggingface.co/rhasspy/piper-voices. Searched in $PIPER_VOICES, ~/piper-voices."""
    model = voice if voice and voice.endswith('.onnx') else None
    if not model:
        import glob
        base = lang.replace('-', '_')
        for d in [os.environ.get('PIPER_VOICES', ''), os.path.expanduser('~/piper-voices'), os.path.join(HERE, '..', 'voices')]:
            hits = sorted(glob.glob(os.path.join(d, f'{base}-*.onnx'))) if d else []
            if hits: model = hits[0]; break
    if not model: raise RuntimeError(f'no Piper model for {lang}')
    wav = out + '.wav'
    subprocess.run([sys.executable, '-m', 'piper_tts', '-m', model, '-f', wav, '--length-scale', str(round(1 / rate, 3))],
                   input=text.encode(), check=True, capture_output=True)
    run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-b:a', '160k', out]); os.remove(wav)

def tts_espeak(text, out, voice, lang, rate):
    wav = out + '.wav'
    run(['espeak-ng', '-v', voice or lang.split('-')[0], '-s', str(int(165 * rate)), '-w', wav, text])
    run(['ffmpeg', '-y', '-v', 'error', '-i', wav, out]); os.remove(wav)

def _speed(path, rate):
    tmp = path + '.tmp.mp3'; run(['ffmpeg', '-y', '-v', 'error', '-i', path, '-filter:a', f'atempo={rate}', tmp]); os.replace(tmp, path)

ENGINES = {'edge': tts_edge, 'piper': tts_piper, 'gtts': tts_gtts, 'espeak': tts_espeak}

def bake(texts, mode, voice, lang, pad, rate):
    if not shutil.which('ffmpeg'): sys.exit('ffmpeg is needed to bake audio. Use --audio none instead.')
    order = ['edge', 'piper', 'gtts', 'espeak'] if mode == 'auto' else [mode]
    tmp = tempfile.mkdtemp(prefix='cartoon-')
    for name in order:
        try:
            parts = []
            for i, t in enumerate(texts):
                p = os.path.join(tmp, f'{name}{i:02d}.mp3'); ENGINES[name](t, p, voice, lang, rate)
                if os.path.getsize(p) < 500: raise RuntimeError('empty audio')
                parts.append(p)
            print(f'voice engine: {name}', file=sys.stderr); break
        except Exception as e:  # try the next engine
            print(f'{name} failed: {str(e).splitlines()[0][:160]}', file=sys.stderr); parts = None
    if not parts: sys.exit('No speech engine worked. Use --audio none (browser voices).')
    durs, padded = [], []
    for i, p in enumerate(parts):
        q = os.path.join(tmp, f'pad{i:02d}.wav')  # normalise + add a short pause after every line
        run(['ffmpeg', '-y', '-v', 'error', '-i', p, '-af', f'apad=pad_dur={pad}', '-ar', '44100', '-ac', '1', q])
        durs.append(round(dur(q), 3)); padded.append(q)
    lst = os.path.join(tmp, 'list.txt'); open(lst, 'w').write(''.join(f"file '{q}'\n" for q in padded))
    final = os.path.join(tmp, 'voice.mp3')
    run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-b:a', '128k', final])
    starts, a = [], 0.0
    for d in durs: starts.append(round(a, 3)); a += d
    src = 'data:audio/mpeg;base64,' + base64.b64encode(open(final, 'rb').read()).decode()
    return {'src': src, 'starts': starts, 'durs': durs, 'total': round(a, 3)}, final

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('story'); ap.add_argument('out')
    ap.add_argument('--audio', default='none', choices=['none', 'auto', 'edge', 'piper', 'gtts', 'espeak'])
    ap.add_argument('--voice'); ap.add_argument('--lang'); ap.add_argument('--pad', type=float, default=0.35)
    ap.add_argument('--rate', type=float, default=1.0)
    a = ap.parse_args()
    story = open(a.story, encoding='utf-8').read(); engine = open(ENGINE, encoding='utf-8').read()
    title = (re.search(r'\btitle\s*:\s*"([^"]+)"', story) or [None, 'Cartoon'])[1]
    baked_js = ''
    if a.audio != 'none':
        baked, mp3 = bake(texts_from(story), a.audio, a.voice, lang_of(story, a.lang), a.pad, a.rate)
        baked_js = 'window.BAKED=' + json.dumps(baked) + ';'
        shutil.copy(mp3, os.path.splitext(a.out)[0] + '-voice.mp3')
        print('shot timings:', baked['durs'], 'total', baked['total'], file=sys.stderr)
    html = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title></head><body>
<script>{baked_js}</script>
<script>{story}</script>
<script>{engine}</script>
</body></html>"""
    open(a.out, 'w', encoding='utf-8').write(html)
    print(f'wrote {a.out} ({len(html)//1024} KB, {len(texts_from(story))} shots)', file=sys.stderr)

if __name__ == '__main__': main()
