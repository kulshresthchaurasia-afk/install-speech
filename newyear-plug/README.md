# 2027 ko ON karo! (plug pause game, 7 s, 1080x1920)
Flat paper-cut illustration look (2D canvas, soft drop shadow on every cut-out, paper grain). A plug swings over the family's
New Year party; frames 14-16 of every second it is IN the 2027 board Papa holds: sunburst, lights, confetti, and the drone
(the culprit) is found in one of 3 places.
- `paper.html`: the reel (`window.frame(n)`). Render frames with Playwright (`PAGE=<abs path> node render.js out 0 209`, render.js from ../newyear-drone with the page path taken from PAGE).
- `audio_plug.py` -> mix.wav (needs vo.wav from vo.mp3: `ffmpeg -i vo.mp3 -ar 44100 -ac 1 vo.wav`). Voice: ElevenLabs "Bunty".
- Mux: `ffmpeg -framerate 30 -i out/f%03d.png -i mix.wav -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -af loudnorm=I=-14:TP=-1.5 -shortest reel.mp4`
- `plug.js` + render.mjs: an earlier 3D try of the same game (needs ../newyear-3d/node_modules), not used.
