# Engine and kit reference

`assets/engine.js` is a self-contained player. It draws a 1080×1920 canvas, shows a Play button, speaks the narration and switches shots in time with it.

## The story file

```js
window.STORY = {
  title: "The Pillar That Refuses to Rust",   // shown on the Play screen only
  lang: "en-IN",                // BCP-47: en-US, en-IN, en-GB, hi-IN, ...
  voiceHints: ["Neerja", "India"], // preferred browser voice name fragments
  rate: 1.0, pitch: 1.0,        // browser voice speed and pitch
  captions: false,              // C toggles while playing
  style: "flat",                // one of the 17 styles below (also ?style=NAME in the URL)
  shots: [
    { text: "One sentence of narration.", draw: shotFn, cam: { from: { z: 1 }, to: { z: 1.06 } } },
  ],
};
function shotFn(ctx, t, S) { /* draw the whole frame */ }
```

- `text` must be written as `text: "..."` (double quotes, on one line). `build.py` reads it with a regex to make the voiceover.
- `draw(ctx, t, S)` paints the full 1080×1920 frame every animation frame. `t` = seconds since the shot started. `S.dur` = the expected shot length (exact with a baked voice, estimated with live browser voices). `S.p` = t/dur clamped 0..1.
- Live voices can run longer or shorter than the estimate, so every animation must clamp and **hold its final pose** (use `K.seg`, which clamps).
- `cam` is optional. The default is a gentle push from zoom 1 to 1.06. `cam: { push: false }` holds still. `from`/`to` take `{ z, x, y }`.
- `shake: t => amplitude` is optional, for impacts.
- `over: (ctx, t, S) => {...}` is optional: drawn after the style pass and without the camera move, so text stays sharp (lyrics, titles).
- Shot functions are hoisted, so they can be defined below `window.STORY`. Define fixed character objects as consts and spread them: `K.person(ctx, { ...SMITH, x, y, mood })`.

## Timing helpers
| helper | use |
|---|---|
| `K.seg(t, a, b, ease='inOut')` | 0..1 progress from second a to b, clamped. Eases: `lin in out inOut back bounce` |
| `K.lerp(a, b, u)`, `K.clamp(v)` | |
| `K.wave(t, hz, amp, phase)` | sine for bobbing, laughing, idle motion |
| `K.rng(seed)` | deterministic random (never use Math.random: the MP4 export redraws frames) |

## Characters: `K.person(ctx, o)`
Flat 2D, round head, dot eyes, thick ink outline. Feet at `x, y`; `s: 1` is about 620 px tall.

| option | values |
|---|---|
| `skin body legs hair` | hex colours |
| `hat`, `hatColor` | `'turban' 'cap' 'topi'` or null |
| `moustache`, `beard`, `dhoti`, `earplugs` | booleans |
| `blindfold`, `veil` | a colour: band over the eyes / cloth over the face |
| `face` | `(ctx, headY, R) => {...}` extra drawing on the head (glasses, scar, sweat) |
| `mood` | `neutral happy laugh angry shock smug sad determined` |
| `look` | -1..1 eye direction |
| `eyesClosed` | boolean: calm closed eyes (any mood) |
| `armL`, `armR` | shoulder angle, radians: 0 down, ~1.57 sideways, ~3 straight up |
| `elbowL`, `elbowR` | extra bend at the elbow |
| `holdL`, `holdR` | `c => {...}` drawn in hand space (origin = the hand, "up" the arm is −y) |
| `walk` | phase in radians (e.g. `t * 8`), swings the legs |
| `talk` | 0..1 mouth open |
| `flip` | mirror to face left |
| `lean` | body tilt, radians |
| `t` | pass `t` for blinking and breathing |

## Shapes (cartoon ink)
`K.circle(ctx,x,y,r,fill,line)`, `K.ellipse(...)`, `K.rrect(ctx,x,y,w,h,r,fill,line)`, `K.poly(ctx,[[x,y],...],fill,line)`, `K.path(ctx, c => {...}, fill, line)`, `K.stroke(ctx, pts, width, color)`, `K.shadow(ctx,x,y,w)`, `K.with(ctx, fn, {x,y,rot,sx,sy,alpha})`. Pass `line = 0` for no outline. Characters and props get ink outlines; backgrounds do not.

`K.label(ctx, "7 m", x, y, {size, fill, color, bg, rot})` writes a number on a prop. It is the only writing allowed in the picture.

## Backgrounds (soft "3D" look, no outlines)
`K.sky(ctx, top, bottom)`, `K.sun(ctx,x,y,r,color)`, `K.cloud / K.clouds(ctx,t,seed,n,yTop,yBot,color)`, `K.hills(ctx,y,color,seed,amp)`, `K.ground(ctx,y,color)`, `K.box(ctx,x,y,w,h,depth,color)` (lit block), `K.house(ctx,x,y,w,h,wall,roof)`, `K.tree(ctx,x,y,s,leaf)`, `K.rain(ctx,t,n,alpha,seed)`.
`K.blur(ctx, px, c => {...})` puts far layers out of focus (shallow depth of field). `K.vignette(ctx,a)` and `K.tint(ctx,color,a)` set the mood (night, flash, flashback).

## Effects
`K.sparks(ctx,x,y,t0,t,seed)`, `K.burst(ctx,x,y,r,color)` (impact or camera flash), `K.speedLines(ctx,cx,cy,t)`, `K.sweat(ctx,x,y)`, `K.puff(ctx,x,y,age)` (dust), plus `K.shade(hex,±amt)` and `K.mix(hexA,hexB,u)` for colour changes (e.g. grey to rust).

## Layout tips for 9:16
- Keep faces between y=500 and y=1500 so they survive platform UI.
- Foreground characters at y (feet) 1600–1800, scale 0.7–1.05.
- Draw back to front: sky → blurred far layer → ground → props → characters → effects → vignette.

## Styles (16 + flat)
Set `style` in STORY, pass `--style NAME` to `render_mp4.js` / `preview_sheet.js`, add `?style=NAME` to the page URL, or pick one from the list on the Play screen. Write the scene once in the normal flat look: each style changes the ink and fills while drawing and then runs a finishing pass over the whole frame.

| name | look | best for |
|---|---|---|
| `flat` | default flat cartoon | anything |
| `pop` | comic halftone dots, punchy colour, thick ink | action, money, hype |
| `clay` | soft stop-motion clay, no black lines | cosy, kids, food |
| `xray` | glowing blue scan with a grid | science, body, "inside" reveals |
| `paper` | paper cutout: white edges + drop shadows | crafts, history |
| `pencil` | graphite sketch with hatching on paper | history, explainers |
| `mini` | tilt-shift miniature town, saturated | cities, travel, transport |
| `bricks` | toy-brick mosaic with studs | playful, building things |
| `oil` | oil painting with brush texture | art, history, emotion |
| `stick` | stick figures on paper (daylight scenes) | quick explainers, humour |
| `kinetic` | narration words pop in over a dimmed scene | quotes, lists, fast facts |
| `ink` | 1930s sepia rubber-hose film with grain and scratches | history, "back then" |
| `collage` | magazine cutouts on newsprint | politics, money, news |
| `water` | soft watercolour on paper | nature, gentle stories |
| `ascii` | green terminal characters | tech, hacking, computers |
| `lofi` | dusky pink-purple retro anime | calm, night, study |
| `cel` | crisp bright anime with bloom | action, youth, sport |
| `midcentury` | mid-century 2D: muted warm palette, cream paper, dark ink lines (see references/styles/mid-century-2d.md) | romance, city life, nostalgia, Paris-like streets |

Dark (night) scenes suit `xray`, `lofi`, `cel`, `ascii`, `ink`. `stick`, `pencil` and `water` look best in daylight scenes.
