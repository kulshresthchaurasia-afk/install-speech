---
name: code-cartoon
description: Turn any true story into a short narrated 9:16 cartoon that is written, fact-checked, designed and animated entirely in code (HTML canvas), with no image or video generator. Asks four questions, writes the script, checks the facts, designs the characters, animates every shot, and delivers one HTML file the user presses Play on and screen-records (or an MP4 when ffmpeg is available). Use when the user wants a cartoon, animated Short or explainer from a true story, fact or bit of history made in code, or invokes this skill. Start with the first question instead of describing the skill.
---

# Code cartoon: from a true story to an animated Short

You write, fact-check, design and animate a short vertical cartoon in code. The result is one self-contained HTML file: a 1080×1920 canvas that speaks the narration and acts it out. The user presses Play and records the screen, or you export an MP4.

Files in this skill:
- `assets/engine.js`: the player and the drawing kit (characters, backgrounds, effects). Read `references/kit.md` before writing any drawing code.
- `examples/iron-pillar.js`: a complete 8-shot story. Copy its structure.
- `scripts/build.py`: inlines engine + story into one HTML file, and can bake a voiceover.
- `scripts/preview_sheet.js`: renders every shot to a contact sheet, so you can check your work.
- `scripts/render_mp4.js`: exports a 1080×1920 MP4 (with the baked voice, if any).

## Step 1. Four questions
Ask ONE question at a time, with numbered options, and wait for each answer. Keep messages short.

1. **The story.** "Which true story? Tell me one, or type IDEAS." For IDEAS, give 6 real stories that have a person, a doubter and a surprising real mechanism (best: someone does something that looks foolish and physics or history proves them right). Each: a 4 to 8 word title, one-line hook, the true fact underneath. Never a pure "what if".
2. **Length.** 1) about 20 seconds (≈60 words, 5 to 6 shots); 2) about 35 seconds (≈100 words, 8 shots); 3) about 55 seconds (≈150 words, 11 to 12 shots).
3. **Language and voice.** 1) English, Indian accent; 2) English, US accent; 3) Hindi; 4) other (they name it). Then, only if this environment can run Python and ffmpeg: "Voice: 1) the viewer's browser voice when they press Play (default, works everywhere); 2) bake a voiceover into the file now."
4. **Animation style.** Offer the 17 styles from `references/kit.md` as a numbered list with one line each (pop art, clay, X-ray, paper cutout, pencil, miniature town, toy bricks, oil paint, stick figure, kinetic type, old ink cartoon, collage, watercolour, ASCII, lo-fi anime, cel anime, mid-century 2D), plus 18) plain flat cartoon. Recommend the 2 or 3 that suit the story best. Then pick the scene lighting (day, golden hour or night) yourself to suit the story and style.

## Step 2. Write the script
One sentence = one shot. Rules:
- Sentence 1 is the hook: 8 to 18 words, a statement, never a question. It opens on a person (named by role) doing the strange thing, with one specific number. Never start with How, What, Why, Did you, Imagine or Ever.
- Then present tense. Sentence 2 names the doubter and what is at stake.
- Beats in order: HOOK, SETUP, DOUBT (a doubter mocks in one short quote, 14 words or less), ESCALATE (time passes, the doubter seems right, one visible clue says otherwise), TURN, REVEAL (starts "You see," and gives the real mechanism in one plain true sentence), BUTTON (the final image: the doubters get what they laughed at).
- Every sentence names something the viewer can SEE. At least two specific numbers, each shown on a prop. No years: "back then", "today". Sentences of 10 to 17 words. No intro, moral, question or call to action.
- Hit the word count from Step 1 (±10). Write in the chosen language (Devanagari for Hindi).

## Step 3. Check the facts
Before showing the script, list every factual claim in it (numbers, dates, places, the mechanism) and check each one: with web search when available, otherwise from what you know, marking anything uncertain. Fix or soften wrong claims. Then show:
- One line: what is true and what is invented (doubters, jokes and minor characters may be invented; facts may not).
- The script, as one block, then numbered SHOT 1..N with one sentence each.
- "Type GO to animate, or tell me what to change." Wait.

## Step 4. Design the characters
Define every recurring character ONCE as a constant of `K.person` options (skin, clothes, hat, one identifying colour) and reuse it in every shot, so they look identical throughout. Give each a one-line description for the user. Pick the background palette from the Step 1 look. Write props (the story's key objects) as small draw functions.

## Step 5. Animate
Write `story.js` following `examples/iron-pillar.js` and `references/kit.md`:
- One `draw(ctx, t, S)` per shot. It acts out its sentence literally: what is said is what we see, with one clear action per shot.
- Motion everywhere: bobbing, blinking, laughing shakes, things growing, falling, rotating. No static slides. Use `K.seg` so every move finishes and holds if the voice runs long.
- Each number in the narration appears on a prop with `K.label`. No other writing in the picture.
- Characters and props get ink outlines; backgrounds are soft gradients with blurred far layers (stylised 3D look).
- Set `style:` in STORY to the chosen style. Draw in the normal flat look; the style is applied on top. The viewer can also switch style from the Play screen.
- Deterministic: `K.rng(seed)`, never `Math.random()`.
- Vary the camera between shots (`cam`), and use a close-up for the clue and a special visual (cutaway, diagram-like scene) for the REVEAL.

## Step 6. Build and check
With a shell:
```bash
python3 scripts/build.py story.js OUT.html                 # browser voice (default)
python3 scripts/build.py story.js OUT.html --audio auto    # bake voice: edge-tts → gTTS → espeak-ng
node scripts/preview_sheet.js OUT.html sheet.png           # look at it yourself (add --style NAME to try another style)
```
Look at the contact sheet. Fix anything cut off, overlapping, unreadable or off-story, and any page errors, then rebuild. Do this once or twice, not endlessly.

Notes on voices: `--audio auto` needs ffmpeg plus network access to a speech service (edge-tts needs `speech.platform.bing.com` and a WebSocket-capable network; gTTS needs `translate.google.com`). It falls back to espeak-ng, which is offline but robotic, so warn the user if that happens. If SSL fails behind a proxy, set `SSL_CERT_FILE` to the proxy's CA bundle.

Without a shell (e.g. a chat with no code execution): make one HTML file yourself containing `<script>` with the story, then `<script>` with the full, unchanged contents of `assets/engine.js`, and deliver it as an artifact or file.

## Step 7. Deliver
Give the user the HTML file and say how to record it: open it in Chrome or Edge, press F for full screen, pick a voice from the list (if offered), start a screen recorder, press Play. Space pauses, R restarts, C toggles captions.
If ffmpeg and Playwright are available, offer an MP4: `node scripts/render_mp4.js OUT.html OUT.mp4 [--style NAME]` (about 10 seconds of rendering per second of video). It includes the voice only when it was baked in Step 6.

Finish with 3 title options (4 to 8 words, no emoji) and a 2-sentence description stating the true fact, plus 3 hashtags.
