# Drone PAGAL HAI! New Year edition (pause game, 8 s)

2027 PREDICTION pause game, same format as the user's drone/varmala reel (instagram.com/reel/DhaW0Fjh3Qd): the drone swings a golden 2027 crown
over the family at a rooftop New Year party; frames 14-16 of each second are a bright reveal of who got it.
Each reveal is a 2027 prediction ("TUMHARA 2027: GYM SAAL!"); 7 are funny, one (the cake, "JACKPOT SAAL!") is the 1-in-8 jackpot.

- `reel.html`: the whole picture, drawn in code. `render.js <outdir>` writes 240 frames (run from a folder with Playwright).
- `audio.py`: synthesised party beat, drone buzz, and a pop + chime on each reveal (writes audio.wav).
- Encode: `ffmpeg -framerate 30 -i f%03d.png -i audio.wav -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -shortest out.mp4`
- Font: Baloo 2 (SIL Open Font License).
- Caption must carry the flashing-lights warning (the reveals flash).

## Interactive game-app version (`reel-game.html`)
Character-select screen: 8 cards, a glowing selector that hops every 3 frames and lands on the pick, a pulsing PAUSE button,
a "PREDICTING YOUR 2027" progress bar, fake PAUSE/COMMENT/SHARE buttons; each reveal is a "YOU GOT..." result popup with stars.
Render: `PAGE=reel-game.html node ../newyear-drone/render.js <outdir>`; audio: `python3 audio.py game` (adds selector ticks).
