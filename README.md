# install-speech

Kulmation short-video workspace: Hindi narrated explainer reels, lyric videos and the skills that make them, all rendered in code (HTML canvas / three.js in headless Chromium, ffmpeg for encoding, Piper for Hindi voiceover).

## What is here

| Folder | What it is |
|---|---|
| `code-cartoon/` | Skill: true story → narrated 9:16 cartoon made in code (engine, 17 styles, scripts). |
| `narrated-cartoon-shorts/` | Skill: narrated cartoon Short planning (script, shot prompts, titles). |
| `kulmation-reels/` | Reel pipeline: `stories/` scripts, `common.js`, `make_reel.sh`, per-reel build pages and narration, `build/bed.wav` (synthesised music bed). |
| `kulmation-brand/` | Logo, cover and brand sheet for the Kulmation channel. |
| `canal/` | Panama Canal locks 3D explainer (three.js scene, narration, render script). |
| `carrier/` | Carrier arrested-landing explainer: realistic three.js version, storyboard, and the photo-based version (`photo.html`, `plan.js`, `render_photo.js`) waiting on Navy photos listed in `photo-links.md`. |
| `arz/` | "Arz Kiya Hai" lyric-video work: panel prep, motion scripts (`story3.js` is the glide version). |
| `lyric-test/` | Lyric-video style test. |
| `references/` | Notes on the reference videos and art styles. |
| `task-observer-workspace/` | Task Observer skill's observation log and principles. |
| loose `*.html` | Goonj, Deewar and Iron Pillar story pages. |

## Not in the repo (see `.gitignore`)

- `node_modules/` — run `npm install three@0.170` in `canal/` (`carrier/node_modules` links to it).
- `piper-voices/` — Hindi Piper models `hi_IN-pratham-medium` and `hi_IN-rohan-medium` (download from the Piper voices release on Hugging Face).
- Rendered videos (`*.mp4`), frame dumps, logs and zips — rebuild them from the sources.
- Third-party media: the "Arz Kiya Hai" song and pages with it embedded, and the reference reels and their frames.
