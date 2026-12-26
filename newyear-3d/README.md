# Drone PAGAL HAI! 2027 Prediction (3D)

8 s 9:16 pause game, built with the 3d-animator kit (three.js in headless Chrome, every frame a pure function of t).
Rooftop New Year party at night; a party drone carries a golden 2027 crown over the family. Frames 14-16 of each
second cut to a lit close-up of whoever got the crown with their 2027 prediction (the cake is the 1-in-8 jackpot).

- `film.js` scene, characters, game timing, text; `lib.js` set to 1080x1920; `render.mjs` adds --no-sandbox + SwiftShader for this container.
- Render: `PUPPETEER_SKIP_DOWNLOAD=1 npm install`, then
  `CHROME_PATH=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome node render.mjs --video --n=4 --audio=audio.wav --out=out/reel.mp4`
  (`python3 audio.py` makes audio.wav). About 4 s a frame here, 16 min for the reel.
- Predictions and jokes: `REVEALS` in film.js. Font: Baloo 2 (OFL).

## All-in-one version (current film.js, 11.6 s)
- 0-3.6 s: plug goes into the switchboard on "lagao" (0.95 s), switch flips on "ON!" (2.85 s), the rooftop lights up, camera pulls back.
- 3.6-11.6 s: the pause game; the look flips every second: 3D, clay, cartoon, paper, heat camera, synthwave, chrome, blueprint (kit styles.js).
- Voice: ElevenLabs "Bunty" (nwj0s2LU9bDWRKND5yzA, eleven_v4), `vo.mp3`; `ffmpeg -i vo.mp3 -ar 44100 -ac 1 vo.wav`, then `python3 audio_allin1.py` -> mix.wav.
- Render: `node render.mjs --video --n=4 --audio=mix.wav --out=out/reel.mp4` (~19 min here), then loudnorm to -14 LUFS.
