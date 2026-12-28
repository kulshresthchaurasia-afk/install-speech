# 2027 ko ON karo! (plug pause game, 7 s, 1080x1920)
Flat paper-cut illustration look (2D canvas, soft drop shadow on every cut-out, paper grain). A plug swings over the family's
New Year party; frames 14-16 of every second it is IN the 2027 board Papa holds: sunburst, lights, confetti, and the drone
(the culprit) is found in one of 3 places.
- `paper.html`: the reel (`window.frame(n)`). Render frames with Playwright (`PAGE=<abs path> node render.js out 0 209`, render.js from ../newyear-drone with the page path taken from PAGE).
- `audio_plug.py` -> mix.wav (needs vo.wav from vo.mp3: `ffmpeg -i vo.mp3 -ar 44100 -ac 1 vo.wav`). Voice: ElevenLabs "Bunty".
- Mux: `ffmpeg -framerate 30 -i out/f%03d.png -i mix.wav -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -af loudnorm=I=-14:TP=-1.5 -shortest reel.mp4`
- `plug.js` + render.mjs: an earlier 3D try of the same game (needs ../newyear-3d/node_modules), not used.

## Follow-ups (28 Dec 2026)
- `cake.html`: "Drone ne CAKE gira diya!" (8 s, 240 frames). The drone swings the 2027 cake over the family; frames 14-16 of each second it lands on someone (Phupha, Tommy, Dadi, Camerawala, Bunty, the table = 1-in-8 jackpot, Mummy, Papa).
- `plug2.html`: "Drone WAPAS aaya!" Part 2 of the plug game (7 s, 210 frames): board counts down 0:07 to 0:01, three new hiding spots.
- Sound, no voice: `python3 audio_nr.py cake 8 cake.wav` / `python3 audio_nr.py plug 7 plug2.wav`.
- Render: `PAGE=<abs path> node ../newyear-drone/render.js <outdir> 0 239` (209 for plug2), then the mux line above. Caption carries the flashing-lights warning.
