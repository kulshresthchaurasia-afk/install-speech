/* code-cartoon engine: a 1080x1920 canvas cartoon player.
   Needs window.STORY (see references/kit.md). Optional window.BAKED = {src, starts, durs, total}. */
(function () {
  'use strict';
  const W = 1080, H = 1920;
  const K = (window.K = {});
  K.W = W; K.H = H; K.INK = '#1d1b22'; K.LINE = 9;
  K.FONT = '"Arial Rounded MT Bold","Nunito","Trebuchet MS",Arial,sans-serif';

  /* ---------- maths ---------- */
  K.clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  K.lerp = (a, b, u) => a + (b - a) * u;
  K.ease = {
    lin: u => u,
    in: u => u * u * u,
    out: u => 1 - Math.pow(1 - u, 3),
    inOut: u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
    back: u => { const c = 1.70158; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); },
    bounce: u => { const n = 7.5625, d = 2.75;
      if (u < 1 / d) return n * u * u; if (u < 2 / d) return n * (u -= 1.5 / d) * u + 0.75;
      if (u < 2.5 / d) return n * (u -= 2.25 / d) * u + 0.9375; return n * (u -= 2.625 / d) * u + 0.984375; },
  };
  /* 0..1 progress between times a and b (seconds), eased */
  K.seg = (t, a, b, e = 'inOut') => K.ease[e](K.clamp((t - a) / (b - a)));
  K.wave = (t, hz = 1, amp = 1, ph = 0) => Math.sin((t * hz + ph) * Math.PI * 2) * amp;
  K.rng = seed => { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };

  /* ---------- colour ---------- */
  K.shade = (hex, amt) => { // amt -1..1 : darker..lighter
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = c => Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt);
    return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
  };
  K.mix = (h1, h2, u) => { const a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16);
    const c = i => Math.round(K.lerp((a >> i) & 255, (b >> i) & 255, u));
    return '#' + ((1 << 24) + (c(16) << 16) + (c(8) << 8) + c(0)).toString(16).slice(1); };

  /* ---------- primitive shapes (outlined = cartoon ink) ---------- */
  K.style = {};
  const HEX6 = /^#[0-9a-f]{6}$/i;
  K.fillOf = c => (typeof c === 'string' && HEX6.test(c) && K.style.fill ? K.style.fill(c) : c);
  K.inkOf = (stroke, fill) => { const st = K.style; if (stroke !== K.INK) return K.fillOf(stroke);
    if (st.inkFromFill && typeof fill === 'string' && HEX6.test(fill)) return K.shade(K.fillOf(fill), -0.42);
    return st.inkColor || K.INK; };
  K.ink = (ctx, fill, line = K.LINE, stroke = K.INK) => {
    const st = K.style;
    if (fill) { ctx.save(); if (st.cutShadow && line) { ctx.shadowColor = 'rgba(30,20,10,.32)'; ctx.shadowOffsetX = 7; ctx.shadowOffsetY = 9; ctx.shadowBlur = 4; }
      ctx.fillStyle = K.fillOf(fill); ctx.fill(); ctx.restore(); }
    if (line) { ctx.lineWidth = line * (st.lineScale || 1); ctx.strokeStyle = K.inkOf(stroke, fill); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      if (st.jitter) { const j = st.jitter; ctx.save(); ctx.globalAlpha *= 0.55; ctx.translate(j, -j * 0.6); ctx.stroke(); ctx.translate(-2 * j, 1.4 * j); ctx.stroke(); ctx.restore(); }
      ctx.stroke(); }
  };
  K.circle = (ctx, x, y, r, fill, line) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); K.ink(ctx, fill, line); };
  K.ellipse = (ctx, x, y, rx, ry, fill, line, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); K.ink(ctx, fill, line); };
  K.rrect = (ctx, x, y, w, h, r, fill, line) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); K.ink(ctx, fill, line); };
  K.poly = (ctx, pts, fill, line) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); K.ink(ctx, fill, line); };
  K.path = (ctx, fn, fill, line) => { ctx.beginPath(); fn(ctx); K.ink(ctx, fill, line); };
  K.stroke = (ctx, pts, width, color = K.INK) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.lineWidth = color === K.INK ? width * (K.style.lineScale || 1) : width; ctx.strokeStyle = K.inkOf(color); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
  K.shadow = (ctx, x, y, w, a = 0.22) => { ctx.save(); ctx.fillStyle = `rgba(20,10,30,${a})`; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.18, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); };
  K.with = (ctx, fn, { x = 0, y = 0, rot = 0, sx = 1, sy = sx, alpha = 1 } = {}) => {
    ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); if (sx !== 1 || sy !== 1) ctx.scale(sx, sy);
    ctx.globalAlpha *= alpha; fn(ctx); ctx.restore(); };

  /* number/label painted on a prop: the only text in the picture */
  K.label = (ctx, text, x, y, { size = 70, fill = '#fff', color = K.INK, pad = 22, bg = true, rot = 0 } = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `900 ${size}px ${K.FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (bg) { const w = ctx.measureText(text).width + pad * 2, h = size + pad * 1.2; K.rrect(ctx, -w / 2, -h / 2, w, h, 18, fill, 7); }
    ctx.fillStyle = color; ctx.fillText(text, 0, size * 0.04); ctx.restore(); };

  /* ---------- stylised "3D" backgrounds (soft gradients, no ink lines) ---------- */
  K.sky = (ctx, top = '#7cc6ff', bottom = '#ffe7c2') => { const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, top); g.addColorStop(1, bottom); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
  K.sun = (ctx, x, y, r = 110, color = '#fff3b0') => { const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 3.2);
    g.addColorStop(0, color); g.addColorStop(0.3, color + 'aa'); g.addColorStop(1, color + '00');
    ctx.fillStyle = g; ctx.fillRect(x - r * 4, y - r * 4, r * 8, r * 8); K.circle(ctx, x, y, r, color, 0); };
  K.cloud = (ctx, x, y, s = 1, color = '#ffffff') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const g = ctx.createLinearGradient(0, -90, 0, 60); g.addColorStop(0, color); g.addColorStop(1, K.shade(color, -0.12)); ctx.fillStyle = g;
    ctx.beginPath(); [[-110, 10, 70], [-40, -30, 90], [50, -15, 80], [120, 15, 60], [0, 25, 80]].forEach(([a, b, r]) => { ctx.moveTo(a + r, b); ctx.arc(a, b, r, 0, Math.PI * 2); });
    ctx.fill(); ctx.restore(); };
  K.clouds = (ctx, t, seed = 1, n = 4, yTop = 120, yBot = 700, color) => { const r = K.rng(seed);
    for (let i = 0; i < n; i++) { const sp = 8 + r() * 14, s = 0.6 + r() * 0.8; const x = ((r() * (W + 600) + t * sp) % (W + 600)) - 300;
      K.cloud(ctx, x, yTop + r() * (yBot - yTop), s, color); } };
  /* rolling hills band with vertical gradient (reads as lit 3D terrain) */
  K.hills = (ctx, y, color, seed = 3, amp = 60, n = 5) => { const r = K.rng(seed), pts = [];
    for (let i = 0; i <= n; i++) pts.push([(i / n) * W, y - r() * amp]);
    const g = ctx.createLinearGradient(0, y - amp, 0, H); g.addColorStop(0, K.shade(color, 0.12)); g.addColorStop(1, K.shade(color, -0.25));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, pts[0][1]);
    for (let i = 0; i < n; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1]; ctx.quadraticCurveTo(x1 + (x2 - x1) / 2, Math.min(y1, y2) - amp * 0.6, x2, y2); }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill(); };
  K.ground = (ctx, y, color = '#c9a46a') => { const g = ctx.createLinearGradient(0, y, 0, H);
    g.addColorStop(0, K.shade(color, 0.15)); g.addColorStop(1, K.shade(color, -0.2)); ctx.fillStyle = g; ctx.fillRect(0, y, W, H - y); };
  /* a lit box: front + top + side faces, soft edges (for buildings, crates, walls) */
  K.box = (ctx, x, y, w, h, d, color) => { // x,y = bottom-left of front face
    K.poly(ctx, [[x, y - h], [x + d * 0.6, y - h - d * 0.45], [x + w + d * 0.6, y - h - d * 0.45], [x + w, y - h]], K.shade(color, 0.25), 0);
    K.poly(ctx, [[x + w, y], [x + w, y - h], [x + w + d * 0.6, y - h - d * 0.45], [x + w + d * 0.6, y - d * 0.45]], K.shade(color, -0.25), 0);
    const g = ctx.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, K.shade(color, 0.08)); g.addColorStop(1, K.shade(color, -0.1));
    ctx.fillStyle = g; ctx.fillRect(x, y - h, w, h); };
  K.house = (ctx, x, y, w, h, color = '#e9b97a', roof = '#b5523b') => { K.box(ctx, x, y, w, h, w * 0.35, color);
    K.poly(ctx, [[x - 20, y - h], [x + w / 2 + w * 0.1, y - h - w * 0.45], [x + w + w * 0.35, y - h - w * 0.15], [x + w + 20, y - h]], roof, 0);
    ctx.fillStyle = K.shade(color, -0.45); ctx.fillRect(x + w * 0.38, y - h * 0.45, w * 0.24, h * 0.45);
    ctx.fillStyle = K.shade(color, -0.3); ctx.fillRect(x + w * 0.12, y - h * 0.8, w * 0.18, h * 0.18); ctx.fillRect(x + w * 0.7, y - h * 0.8, w * 0.18, h * 0.18); };
  K.tree = (ctx, x, y, s = 1, leaf = '#4f9d4a') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const g = ctx.createLinearGradient(-40, 0, 40, 0); g.addColorStop(0, '#8a5a35'); g.addColorStop(1, '#5d3a22'); ctx.fillStyle = g; ctx.fillRect(-22, -200, 44, 200);
    [[0, -300, 130], [-90, -230, 95], [90, -230, 95], [0, -400, 90]].forEach(([a, b, r]) => { const gg = ctx.createRadialGradient(a - r * 0.3, b - r * 0.4, r * 0.1, a, b, r);
      gg.addColorStop(0, K.shade(leaf, 0.25)); gg.addColorStop(1, K.shade(leaf, -0.2)); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(a, b, r, 0, Math.PI * 2); ctx.fill(); });
    ctx.restore(); };
  /* draw fn() blurred, for shallow depth of field on far layers */
  K.blur = (ctx, px, fn) => { ctx.save(); ctx.filter = `blur(${px}px)`; fn(ctx); ctx.restore(); };
  K.vignette = (ctx, a = 0.35) => { const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(10,0,20,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
  K.tint = (ctx, color, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = color; ctx.fillRect(0, 0, W, H); ctx.restore(); };
  K.rain = (ctx, t, n = 140, a = 0.55, seed = 9) => { const r = K.rng(seed); ctx.save(); ctx.strokeStyle = `rgba(220,235,255,${a})`; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) { const x = r() * (W + 300), sp = 1800 + r() * 900, y = ((r() * H + t * sp) % (H + 200)) - 100;
      ctx.beginPath(); ctx.moveTo(x - y * 0.12, y); ctx.lineTo(x - y * 0.12 - 18, y + 70); ctx.stroke(); } ctx.restore(); };

  /* ---------- effects ---------- */
  K.sparks = (ctx, x, y, t0, t, seed = 5, n = 14, color = '#ffd54a') => { const age = t - t0; if (age < 0 || age > 0.7) return; const r = K.rng(seed);
    ctx.save(); ctx.globalAlpha = 1 - age / 0.7; for (let i = 0; i < n; i++) { const a = -Math.PI * (0.1 + r() * 0.8) - (r() < 0.5 ? 0 : 0), v = 500 + r() * 700;
      const px = x + Math.cos(a) * v * age * (r() < 0.5 ? 1 : -1), py = y + Math.sin(a) * v * age + 900 * age * age; K.circle(ctx, px, py, 6 + r() * 6, color, 0); } ctx.restore(); };
  K.burst = (ctx, x, y, r, color = '#fff5a8', spikes = 12) => { const pts = []; for (let i = 0; i < spikes * 2; i++) { const a = (i / (spikes * 2)) * Math.PI * 2, rr = i % 2 ? r * 0.55 : r; pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } K.poly(ctx, pts, color, 7); };
  K.speedLines = (ctx, cx, cy, t, a = 0.5, n = 40) => { const r = K.rng(77); ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) { const ang = r() * Math.PI * 2, d0 = 420 + ((r() * 300 + t * 900) % 500); ctx.lineWidth = 4 + r() * 8; ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * d0, cy + Math.sin(ang) * d0); ctx.lineTo(cx + Math.cos(ang) * (d0 + 260), cy + Math.sin(ang) * (d0 + 260)); ctx.stroke(); } ctx.restore(); };
  K.sweat = (ctx, x, y, s = 1) => K.path(ctx, c => { c.moveTo(x, y - 30 * s); c.quadraticCurveTo(x + 18 * s, y, x, y + 10 * s); c.quadraticCurveTo(x - 18 * s, y, x, y - 30 * s); }, '#8fd3ff', 5);
  K.puff = (ctx, x, y, age, s = 1) => { if (age < 0 || age > 0.8) return; ctx.save(); ctx.globalAlpha = 1 - age / 0.8;
    [-1, 0, 1].forEach(i => K.circle(ctx, x + i * 50 * s * (1 + age * 2), y - age * 60 * s, (26 + age * 40) * s, '#f4efe6', 0)); ctx.restore(); };

  /* ---------- the cartoon person ----------
     o: x,y (feet), s scale (1 = ~620px tall), skin, body (shirt), legs, hair, hat, beard, moustache,
        mood: neutral|happy|laugh|angry|shock|smug|sad|determined, look (-1..1 eye direction),
        armL/armR: shoulder angle in radians (0 = hanging down, +PI/2 = straight out sideways, PI = up)
        elbowL/elbowR: extra bend, walk: phase (radians, animate with t*8), talk: 0..1 mouth open,
        t: time (for blink + breathing), flip: mirror, holdR/holdL: fn(ctx) drawn at that hand, lean: radians */
  K.person = (ctx, o) => {
    const d = Object.assign({ s: 1, skin: '#c98d5e', body: '#3d7dd8', legs: '#2f3b52', hair: '#2a1d17', hat: null, beard: false, moustache: false,
      mood: 'neutral', look: 0, armL: 0.15, armR: 0.15, elbowL: 0, elbowR: 0, walk: null, talk: 0, t: 0, flip: false, lean: 0, dhoti: false }, o);
    ctx.save(); ctx.translate(d.x, d.y); ctx.scale(d.s * (d.flip ? -1 : 1), d.s); ctx.rotate(d.lean);
    K.shadow(ctx, 0, 0, 120);
    const breathe = K.wave(d.t, 0.35, 4), hipY = -250, shY = -470 + breathe;
    // legs
    const legA = d.walk == null ? 0 : Math.sin(d.walk) * 0.45;
    [[-38, legA], [38, -legA]].forEach(([lx, a]) => { ctx.save(); ctx.translate(lx, hipY); ctx.rotate(a);
      if (K.style.stick) K.stroke(ctx, [[0, 0], [0, 230], [34, 236]], 16); else { K.rrect(ctx, -30, 0, 60, 230, 28, d.dhoti ? '#f3eee2' : d.legs); K.ellipse(ctx, 8, 236, 52, 26, '#3a2a22'); } ctx.restore(); });
    const stick = K.style.stick;
    const arm = (side, ang, elbow, hold) => { ctx.save(); ctx.translate(side * (stick ? 0 : 92), shY + (stick ? 50 : 30)); ctx.rotate(-side * ang);
      if (stick) { K.stroke(ctx, [[0, 0], [0, 120]], 16); ctx.translate(0, 120); ctx.rotate(-side * elbow); K.stroke(ctx, [[0, 0], [0, 110]], 16); ctx.translate(0, 118); }
      else { K.stroke(ctx, [[0, 0], [0, 120]], 64); K.stroke(ctx, [[0, 0], [0, 120]], 46, d.body);
        ctx.translate(0, 120); ctx.rotate(-side * elbow); K.stroke(ctx, [[0, 0], [0, 105]], 54); K.stroke(ctx, [[0, 0], [0, 105]], 36, d.skin);
        ctx.translate(0, 118); K.circle(ctx, 0, 0, 32, d.skin); }
      if (hold) hold(ctx); ctx.restore(); };
    arm(-1, d.armL, d.elbowL, d.holdL);
    // torso
    if (stick) K.stroke(ctx, [[0, shY - 10], [0, hipY], [-38, hipY], [38, hipY]], 16); else {
    K.path(ctx, c => { c.moveTo(-110, shY + 10); c.quadraticCurveTo(0, shY - 25, 110, shY + 10); c.lineTo(95, hipY + 30); c.quadraticCurveTo(0, hipY + 50, -95, hipY + 30); c.closePath(); }, d.body);
    ctx.save(); ctx.globalAlpha = 0.18; K.path(ctx, c => { c.moveTo(30, shY); c.quadraticCurveTo(110, shY + 10, 95, hipY + 30); c.lineTo(40, hipY + 40); c.closePath(); }, '#000', 0); ctx.restore();
    if (d.dhoti) K.path(ctx, c => { c.moveTo(-98, hipY + 10); c.lineTo(98, hipY + 10); c.lineTo(80, hipY + 120); c.lineTo(-80, hipY + 120); c.closePath(); }, '#f3eee2'); }
    arm(1, d.armR, d.elbowR, d.holdR);
    // head
    const hy = shY - 115, R = 112;
    K.circle(ctx, 0, hy, R, stick ? '#ffffff' : d.skin);
    if (d.hair && !d.hat) K.path(ctx, c => { c.arc(0, hy, R, Math.PI * 1.05, Math.PI * 1.95); c.quadraticCurveTo(0, hy - R * 0.55, -R * 0.98, hy - R * 0.25); }, d.hair);
    const ex = d.look * 22;
    // eyes (dot eyes; mood changes them)
    const blink = (d.t % 3.7) > 3.6;
    const eye = x => { const cx = x + ex, cy = hy - 8;
      if (d.mood === 'laugh') K.stroke(ctx, [[cx - 18, cy + 6], [cx, cy - 10], [cx + 18, cy + 6]], 9);
      else if (d.eyesClosed) K.path(ctx, c => { c.moveTo(cx - 18, cy - 2); c.quadraticCurveTo(cx, cy + 12, cx + 18, cy - 2); }, null, 8);
      else if (blink || d.mood === 'smug') K.stroke(ctx, [[cx - 16, cy], [cx + 16, cy]], 9);
      else if (d.mood === 'shock') { K.circle(ctx, cx, cy, 24, '#fff', 6); K.circle(ctx, cx, cy, 10, K.INK, 0); }
      else K.circle(ctx, cx, cy, 13, K.INK, 0); };
    eye(-40); eye(40);
    // brows
    const brow = { angry: 0.45, determined: 0.25, sad: -0.35, smug: 0.15, shock: -0.1 }[d.mood];
    if (brow !== undefined) [-1, 1].forEach(sd => { const bx = sd * 40 + ex, by = hy - 52 - (d.mood === 'shock' ? 14 : 0);
      K.stroke(ctx, [[bx - 24 * sd, by - 24 * brow * (d.mood === 'smug' && sd < 0 ? -1 : 1)], [bx + 22 * sd, by + 14 * brow]], 10); });
    // mouth
    const my = hy + 48, mx = ex * 0.6, open = K.clamp(d.talk);
    if (d.mood === 'laugh' || open > 0.15) K.path(ctx, c => { const h = d.mood === 'laugh' ? 46 : 14 + open * 34; c.moveTo(mx - 40, my - 6); c.quadraticCurveTo(mx, my - 2 + h * 1.6, mx + 40, my - 6); c.closePath(); }, '#7a2230', 7);
    else if (d.mood === 'shock') K.ellipse(ctx, mx, my + 6, 20, 28, '#7a2230', 7);
    else if (d.mood === 'happy') K.path(ctx, c => { c.moveTo(mx - 36, my - 4); c.quadraticCurveTo(mx, my + 34, mx + 36, my - 4); }, null, 9);
    else if (d.mood === 'smug') K.path(ctx, c => { c.moveTo(mx - 30, my + 6); c.quadraticCurveTo(mx + 10, my + 16, mx + 38, my - 12); }, null, 9);
    else if (d.mood === 'sad' || d.mood === 'angry') K.path(ctx, c => { c.moveTo(mx - 30, my + 12); c.quadraticCurveTo(mx, my - 12, mx + 30, my + 12); }, null, 9);
    else K.stroke(ctx, [[mx - 24, my + 4], [mx + 24, my + 4]], 9);
    if (d.moustache) K.path(ctx, c => { c.moveTo(mx, my - 18); c.quadraticCurveTo(mx - 40, my - 34, mx - 78, my - 6); c.quadraticCurveTo(mx - 40, my - 12, mx, my - 6); c.quadraticCurveTo(mx + 40, my - 12, mx + 78, my - 6); c.quadraticCurveTo(mx + 40, my - 34, mx, my - 18); }, d.hair, 6);
    if (d.beard) K.path(ctx, c => { c.arc(0, hy, R, Math.PI * 0.12, Math.PI * 0.88); c.quadraticCurveTo(0, hy + R * 1.5, R * Math.cos(Math.PI * 0.12), hy + R * Math.sin(Math.PI * 0.12)); }, d.hair, 7);
    // covers: blindfold band, cotton earplugs, cloth veil, or a custom face fn(ctx, headY, R)
    if (d.veil) K.path(ctx, c => { c.moveTo(-R * 1.05, hy - 40); c.quadraticCurveTo(0, hy - 70, R * 1.05, hy - 40); c.lineTo(R * 0.9, hy + R * 1.05); c.quadraticCurveTo(0, hy + R * 1.25, -R * 0.9, hy + R * 1.05); c.closePath(); }, d.veil);
    if (d.blindfold) { K.rrect(ctx, -R - 8, hy - 34, R * 2 + 16, 54, 16, d.blindfold); K.path(ctx, c => { c.moveTo(R * 0.95, hy - 10); c.lineTo(R * 1.45, hy + 30); c.lineTo(R * 1.3, hy + 55); c.closePath(); }, d.blindfold); }
    if (d.earplugs) [-1, 1].forEach(sd => K.circle(ctx, sd * (R + 4), hy + 4, 24, '#ffffff', 6));
    if (d.face) d.face(ctx, hy, R);
    // hats
    if (d.hat === 'turban') { K.path(ctx, c => { c.moveTo(-R * 1.02, hy - 10); c.bezierCurveTo(-R * 1.15, hy - R * 1.5, R * 1.15, hy - R * 1.5, R * 1.02, hy - 10); c.quadraticCurveTo(0, hy - 50, -R * 1.02, hy - 10); }, d.hatColor || '#e8572a');
      K.stroke(ctx, [[-R * 0.8, hy - 45], [R * 0.3, hy - R * 1.05]], 7); }
    if (d.hat === 'cap') { K.path(ctx, c => { c.arc(0, hy - 20, R * 0.98, Math.PI, 0); c.closePath(); }, d.hatColor || '#d23c3c'); K.rrect(ctx, 20, hy - 40, R * 1.2, 30, 14, d.hatColor || '#d23c3c'); }
    if (d.hat === 'topi') K.path(ctx, c => { c.moveTo(-R * 0.85, hy - 55); c.lineTo(-R * 0.75, hy - R * 1.05); c.quadraticCurveTo(0, hy - R * 1.2, R * 0.75, hy - R * 1.05); c.lineTo(R * 0.85, hy - 55); c.closePath(); }, d.hatColor || '#fafafa');
    ctx.restore();
  };

  /* ---------- 16 visual styles: ink/fill rules + a whole-frame finishing pass ---------- */
  const mk = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; };
  const TEXGEN = {
    paper: () => mk(512, 512, (c, w, h) => { c.fillStyle = '#f4ecdc'; c.fillRect(0, 0, w, h); const r = K.rng(3);
      for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${r() < 0.5 ? 140 : 255},${r() < 0.5 ? 120 : 245},90,${r() * 0.09})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2); }
      c.lineWidth = 1; for (let i = 0; i < 140; i++) { c.strokeStyle = `rgba(150,120,80,${0.05 + r() * 0.08})`; const x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - 0.5) * 70, y + (r() - 0.5) * 70); c.stroke(); } }),
    grain: () => mk(256, 256, (c, w, h) => { const d = c.createImageData(w, h), r = K.rng(8);
      for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (r() - 0.5) * 140; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } c.putImageData(d, 0, 0); }),
    hatch: () => mk(48, 48, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(50,50,60,.45)'; c.lineWidth = 2;
      for (let i = -48; i < 96; i += 8) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + 48, 48); c.stroke(); } }),
    brush: () => mk(512, 512, (c, w, h) => { c.fillStyle = '#808080'; c.fillRect(0, 0, w, h); const r = K.rng(11); c.lineCap = 'round';
      for (let i = 0; i < 1600; i++) { const x = r() * w, y = r() * h, a = r() * Math.PI, l = 18 + r() * 40, v = (100 + r() * 60) | 0;
        c.strokeStyle = `rgb(${v},${v},${v})`; c.lineWidth = 4 + r() * 7; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); } }),
    news: () => mk(420, 420, (c, w, h) => { c.fillStyle = '#efe9dd'; c.fillRect(0, 0, w, h); const r = K.rng(5); c.fillStyle = 'rgba(40,40,40,.28)';
      for (let y = 10; y < h; y += 14) for (let x = 10; x < w - 20;) { const l = 8 + r() * 40; c.fillRect(x, y, l, 6); x += l + 6; } }),
    scan: () => mk(8, 8, (c) => { c.fillStyle = 'rgba(0,0,0,0)'; c.fillRect(0, 0, 8, 8); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, 0, 8, 2); }),
  };
  const PAT = {}; let buf = null, bctx = null, sm = null, smc = null, blurC = null, maskC = null;
  const pat = (ctx, n) => PAT[n] || (PAT[n] = ctx.createPattern(TEXGEN[n](), 'repeat'));
  const grabFrame = cv => { if (!buf) { buf = mk(W, H, () => {}); bctx = buf.getContext('2d'); } bctx.clearRect(0, 0, W, H); bctx.drawImage(cv, 0, 0); };
  const redraw = (ctx, f) => { ctx.save(); ctx.filter = f; ctx.drawImage(buf, 0, 0); ctx.restore(); };
  const overlay = (ctx, n, mode, a, ox = 0, oy = 0) => { ctx.save(); ctx.globalCompositeOperation = mode; ctx.globalAlpha = a; ctx.translate(ox, oy); ctx.fillStyle = pat(ctx, n); ctx.fillRect(-ox, -oy, W, H); ctx.restore(); };
  const wash = (ctx, color, mode, a) => { ctx.save(); ctx.globalCompositeOperation = mode; ctx.globalAlpha = a; ctx.fillStyle = color; ctx.fillRect(0, 0, W, H); ctx.restore(); };
  const sample = n => { const w = Math.ceil(W / n), h = Math.ceil(H / n); if (!sm) { sm = document.createElement('canvas'); smc = sm.getContext('2d', { willReadFrequently: true }); }
    sm.width = w; sm.height = h; smc.drawImage(buf, 0, 0, w, h); return { w, h, d: smc.getImageData(0, 0, w, h).data }; };
  const blurred = px => { if (!blurC) blurC = mk(W, H, () => {}); const c = blurC.getContext('2d'); c.clearRect(0, 0, W, H); c.filter = `blur(${px}px)`; c.drawImage(buf, 0, 0); c.filter = 'none'; return blurC; };
  const vign = (ctx, a) => K.vignette(ctx, a);
  const gray = c => { const n = parseInt(c.slice(1), 16), v = Math.round(0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)); return '#' + ((1 << 24) + (v << 16) + (v << 8) + v).toString(16).slice(1); };
  const kinetic = (ctx, t, sh, dur) => {
    K.tint(ctx, '#0d0b14', 0.6);
    const words = sh.text.split(/\s+/), per = (dur * 0.85) / words.length;
    ctx.save(); ctx.font = `900 112px ${K.FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const lines = [[]]; let lw = 0; words.forEach(w => { const ww = ctx.measureText(w + ' ').width; if (lw + ww > W - 140 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(w); lw += ww; });
    let k = 0; const y0 = H / 2 - (lines.length - 1) * 70;
    lines.forEach((ln, j) => { const total = ctx.measureText(ln.join(' ')).width; let x = W / 2 - total / 2;
      ln.forEach(w => { const ww = ctx.measureText(w).width, sp = ctx.measureText(' ').width, at = k * per, u = K.seg(t, at, at + 0.25, 'back');
        if (u > 0) { ctx.save(); ctx.translate(x + ww / 2, y0 + j * 140); ctx.scale(u, u); ctx.rotate((k % 2 ? 1 : -1) * 0.04);
          ctx.lineWidth = 16; ctx.strokeStyle = '#000'; ctx.strokeText(w, 0, 0); const now = t >= at && t < at + per;
          ctx.fillStyle = now ? '#ffe14a' : '#ffffff'; ctx.fillText(w, 0, 0); ctx.restore(); }
        x += ww + sp; k++; }); });
    ctx.restore(); };
  K.STYLES = {
    flat: { name: 'Flat cartoon' },
    pop: { name: 'Pop art', lineScale: 1.4, post: ctx => { redraw(ctx, 'saturate(1.8) contrast(1.2)'); const { w, h, d } = sample(14);
      ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(29,27,34,.55)';
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, L = (0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]) / 255, r = (1 - L) * 8;
        if (r > 0.6) { ctx.beginPath(); ctx.arc(x * 14 + 7 + (y % 2) * 7, y * 14 + 7, r, 0, 7); ctx.fill(); } } ctx.restore(); } },
    clay: { name: 'Clay', inkFromFill: true, lineScale: 1.7, post: ctx => { redraw(ctx, 'saturate(1.3) contrast(0.95) blur(1px)'); ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.55; ctx.drawImage(blurred(7), -5, -7); ctx.restore(); wash(ctx, '#ffd9a8', 'soft-light', 0.35); overlay(ctx, 'grain', 'soft-light', 0.6); vign(ctx, 0.3); } },
    xray: { name: 'X-ray', inkColor: '#000000', post: (ctx, t) => { const sp = sample(60); let m = 0; for (let i = 0; i < sp.d.length; i += 4) m += sp.d[i] + sp.d[i + 1] + sp.d[i + 2]; m /= (sp.d.length / 4) * 765;
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); redraw(ctx, m > 0.4 ? 'grayscale(1) invert(1) contrast(1.5) brightness(0.9)' : 'grayscale(1) contrast(1.6) brightness(1.3)');
      wash(ctx, '#3ad7ff', 'multiply', 1); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.6; ctx.drawImage(blurred(10), 0, 0); ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(90,220,255,.12)'; ctx.lineWidth = 2; for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } ctx.restore();
      overlay(ctx, 'scan', 'source-over', 0.5, 0, (t * 40) % 8); } },
    paper: { name: 'Paper cutout', inkColor: '#ffffff', lineScale: 1.5, cutShadow: true, post: ctx => { overlay(ctx, 'paper', 'multiply', 0.55); } },
    pencil: { name: 'Pencil sketch', fill: c => K.mix(gray(c), '#ffffff', 0.5), inkColor: '#34343e', lineScale: 0.55, jitter: 3,
      post: ctx => { redraw(ctx, 'grayscale(1) contrast(1.05) brightness(1.08)'); overlay(ctx, 'hatch', 'multiply', 0.3); overlay(ctx, 'paper', 'multiply', 0.7); } },
    mini: { name: 'Miniature town', post: ctx => { redraw(ctx, 'saturate(1.8) contrast(1.15) brightness(1.06)');
      if (!maskC) maskC = mk(W, H, (c) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#000'); g.addColorStop(0.38, 'rgba(0,0,0,0)'); g.addColorStop(0.62, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(0, 0, W, H); });
      const b = blurred(20), c = b.getContext('2d'); c.globalCompositeOperation = 'destination-in'; c.drawImage(maskC, 0, 0); c.globalCompositeOperation = 'source-over';
      ctx.save(); ctx.filter = 'saturate(1.8) contrast(1.15)'; ctx.drawImage(b, 0, 0); ctx.restore(); vign(ctx, 0.35); } },
    bricks: { name: 'Toy bricks', lineScale: 0.5, post: ctx => { const n = (window.STORY && STORY.bricks) || 36, { w, h, d } = sample(n); ctx.fillStyle = '#111'; ctx.fillRect(0, 0, W, H);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, col = `rgb(${d[i]},${d[i + 1]},${d[i + 2]})`, X = x * n, Y = y * n;
        ctx.fillStyle = col; ctx.fillRect(X + 1, Y + 1, n - 2, n - 2); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.arc(X + n / 2, Y + n / 2, n * 0.3, 0, 7); ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 2; ctx.stroke(); } } },
    oil: { name: 'Oil painting', inkFromFill: true, lineScale: 0.8, post: ctx => { redraw(ctx, 'saturate(1.35) contrast(1.1) blur(1.4px)'); overlay(ctx, 'brush', 'overlay', 0.6); overlay(ctx, 'grain', 'soft-light', 0.2); vign(ctx, 0.3); } },
    stick: { name: 'Stick figure', stick: true, inkColor: '#1d1b22', lineScale: 0.8, post: ctx => { redraw(ctx, 'grayscale(1) brightness(1.35) contrast(0.75)'); overlay(ctx, 'paper', 'multiply', 0.8); } },
    kinetic: { name: 'Kinetic type', post: (ctx, t, sh, dur) => kinetic(ctx, t, sh, dur) },
    ink: { name: 'Old ink cartoon', lineScale: 1.35, post: (ctx, t) => { const f = Math.floor(t * 12); redraw(ctx, `grayscale(1) sepia(0.55) contrast(1.3) brightness(${1 + 0.05 * Math.sin(f * 2.3)})`);
      const r = K.rng(f + 1); overlay(ctx, 'grain', 'overlay', 0.45, r() * 200, r() * 200);
      ctx.save(); ctx.strokeStyle = 'rgba(30,20,10,.35)'; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { const x = r() * W; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + (r() - 0.5) * 40, H); ctx.stroke(); } ctx.restore(); vign(ctx, 0.7); } },
    collage: { name: 'Collage', inkColor: '#ffffff', lineScale: 1.3, cutShadow: true, post: ctx => { redraw(ctx, 'saturate(1.25) contrast(1.1) sepia(0.15)'); overlay(ctx, 'news', 'multiply', 0.6); overlay(ctx, 'paper', 'multiply', 0.45); vign(ctx, 0.25); } },
    water: { name: 'Watercolour', fill: c => K.mix(c, '#ffffff', 0.35), inkColor: '#6a5240', lineScale: 0.4, jitter: 2, post: ctx => {
      redraw(ctx, 'blur(3.5px) saturate(1.15) brightness(1.08)'); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.4; ctx.drawImage(blurred(12), 6, 4); ctx.restore(); overlay(ctx, 'paper', 'multiply', 0.95); } },
    ascii: { name: 'ASCII terminal', post: ctx => { const n = 16, { w, h, d } = sample(n), ramp = ' .:-=+*#%@'; ctx.fillStyle = '#020a04'; ctx.fillRect(0, 0, W, H);
      ctx.font = `700 ${n + 2}px "Courier New",monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, L = Math.pow((0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]) / 255, 0.7), ch = ramp[Math.min(9, Math.floor(L * 10))];
        if (ch !== ' ') { ctx.fillStyle = `rgb(${60 + L * 120 | 0},${190 + L * 65 | 0},${90 + L * 80 | 0})`; ctx.fillText(ch, x * n + n / 2, y * n + n / 2); } }
      overlay(ctx, 'scan', 'source-over', 0.6); } },
    lofi: { name: 'Lo-fi anime', inkColor: '#2a1838', lineScale: 0.8, post: ctx => { redraw(ctx, 'saturate(0.9) contrast(0.95) hue-rotate(-14deg)');
      wash(ctx, '#ff7eb3', 'soft-light', 0.4); wash(ctx, '#3b1f6b', 'multiply', 0.15); overlay(ctx, 'grain', 'soft-light', 0.3); vign(ctx, 0.4); } },
    midcentury: { name: 'Mid-century 2D', inkColor: '#2a2420', lineScale: 1.0, fill: c => K.mix(c, '#f1e4c8', 0.12), post: ctx => { redraw(ctx, 'saturate(0.82) contrast(1.06) sepia(0.2) brightness(1.03)');
      wash(ctx, '#f3e0b8', 'multiply', 0.22); wash(ctx, '#c8452e', 'soft-light', 0.08); overlay(ctx, 'paper', 'multiply', 0.55); overlay(ctx, 'grain', 'soft-light', 0.35); vign(ctx, 0.22); } },
    cel: { name: 'Cel-shaded anime', inkColor: '#22202a', lineScale: 0.6, post: ctx => { redraw(ctx, 'saturate(1.55) contrast(1.3) brightness(1.04)');
      ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.35; ctx.drawImage(blurred(18), 0, 0); ctx.restore(); } },
  };
  K.setStyle = name => { K.style = K.STYLES[name] || K.STYLES.flat; K.styleName = K.STYLES[name] ? name : 'flat'; };
  K.applyStyle = (ctx, cv, t, sh, dur) => { if (!K.style.post) return; grabFrame(cv); K.style.post(ctx, t, sh, dur); };

  /* ---------- player ---------- */
  const STORY = window.STORY, BAKED = window.BAKED || null;
  if (!STORY) { document.body.textContent = 'STORY missing'; return; }
  const shots = STORY.shots, P = new URLSearchParams(location.search);
  const RECORD = P.has('record');
  K.setStyle(P.get('style') || STORY.style || 'flat');
  const est = s => Math.max(2.2, (s.text.trim().split(/\s+/).length / (2.9 * (STORY.rate || 1))) + 0.35);
  let durs = BAKED ? BAKED.durs.slice() : shots.map(s => s.dur || est(s));
  let starts = []; const restart = () => { let a = 0; starts = durs.map(d => { const s0 = a; a += d; return s0; }); };
  restart(); const total = () => starts[starts.length - 1] + durs[durs.length - 1];

  const css = document.createElement('style');
  css.textContent = `html,body{margin:0;height:100%;background:#0d0b12;overflow:hidden;font-family:${K.FONT}}
  #stage{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);height:100vh;aspect-ratio:9/16;max-width:100vw}
  #c{width:100%;height:100%;display:block;background:#000}
  #ui{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:rgba(10,6,20,.55);color:#fff;text-align:center}
  #ui.hide{display:none}
  #play{width:150px;height:150px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:6px solid #fff;background:#ff4d4d;cursor:pointer;box-shadow:0 10px 40px rgba(0,0,0,.5)}
  #play:after{content:"";display:block;margin-left:16px;border-left:52px solid #fff;border-top:32px solid transparent;border-bottom:32px solid transparent}
  #ui h1{font-size:clamp(18px,3.2vh,30px);margin:0 24px}#ui p{margin:0 24px;opacity:.85;font-size:clamp(12px,1.8vh,16px);line-height:1.4}
  #ui select{max-width:80%;font-size:14px;padding:4px;border-radius:8px}
  #hint{position:absolute;bottom:8px;left:0;right:0;text-align:center;color:#fff8;font-size:12px}`;
  document.head.appendChild(css);
  document.body.innerHTML = `<div id="stage"><canvas id="c" width="${W}" height="${H}"></canvas>
   <div id="ui"><h1></h1><div id="play" title="Play"></div><p id="msg"></p><select id="voice" hidden></select><select id="style"></select>
   <p style="font-size:12px;opacity:.6">Space pause · R restart · F full screen · C captions</p></div></div>`;
  const cv = document.getElementById('c'), ctx = cv.getContext('2d'), ui = document.getElementById('ui');
  ui.querySelector('h1').textContent = STORY.title || '';
  const ssel = document.getElementById('style');
  Object.entries(K.STYLES).forEach(([k, v]) => { const op = document.createElement('option'); op.value = k; op.textContent = 'Style: ' + v.name; if (k === K.styleName) op.selected = true; ssel.appendChild(op); });
  ssel.onchange = () => K.setStyle(ssel.value);

  let mode = BAKED ? 'baked' : ('speechSynthesis' in window && !P.has('silent') ? 'speech' : 'silent');
  let captions = !!STORY.captions, playing = false, paused = false, ended = false;
  let idx = 0, shotT0 = 0, pauseAt = 0, audio = null, voices = [], voice = null, nextTimer = null;

  /* voice picking for live browser speech */
  const lang = (STORY.lang || 'en-US');
  const pickVoices = () => { voices = speechSynthesis.getVoices(); if (!voices.length) return;
    const base = lang.split('-')[0].toLowerCase();
    const ok = voices.filter(v => v.lang.toLowerCase().replace('_', '-').startsWith(base));
    const score = v => (v.lang.replace('_', '-').toLowerCase() === lang.toLowerCase() ? 4 : 0) + (/natural|neural|online|google|premium|enhanced/i.test(v.name) ? 3 : 0)
      + ((STORY.voiceHints || []).some(h => v.name.toLowerCase().includes(h.toLowerCase())) ? 6 : 0);
    const list = (ok.length ? ok : voices).slice().sort((a, b) => score(b) - score(a));
    voice = list[0]; const sel = document.getElementById('voice'); sel.innerHTML = '';
    list.forEach((v, i) => { const op = document.createElement('option'); op.value = i; op.textContent = `${v.name} (${v.lang})`; sel.appendChild(op); });
    sel.hidden = false; sel.onchange = () => { voice = list[+sel.value]; };
    document.getElementById('msg').textContent = ok.length ? 'Voice:' : `No ${lang} voice on this device; using another voice.`; };
  if (mode === 'speech') { pickVoices(); speechSynthesis.onvoiceschanged = pickVoices; }
  if (mode === 'baked') { audio = new Audio(BAKED.src); audio.preload = 'auto'; document.getElementById('msg').textContent = 'Voiceover included.'; }
  if (mode === 'silent') document.getElementById('msg').textContent = 'No voice available: plays silently with captions.', captions = true;

  const now = () => performance.now() / 1000;
  const startShot = i => { idx = i; shotT0 = now(); clearTimeout(nextTimer);
    if (i >= shots.length) { finish(); return; }
    if (mode === 'speech') { const u = new SpeechSynthesisUtterance(shots[i].text); if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = lang;
      u.rate = STORY.rate || 1; u.pitch = STORY.pitch || 1;
      let done = false; const go = ev => { if (done || !playing) return; done = true; const el = now() - shotT0;
        const wait = ev && ev.type === 'error' ? Math.max(0, est(shots[i]) - el) : Math.max(0, 1.2 - el);
        durs[i] = el + wait + 0.2; nextTimer = setTimeout(() => startShot(i + 1), (wait + 0.2) * 1000); };
      u.onend = go; u.onerror = go; speechSynthesis.speak(u);
      nextTimer = setTimeout(go, (est(shots[i]) * 2 + 3) * 1000); }
    else if (mode === 'silent') nextTimer = setTimeout(() => startShot(i + 1), durs[i] * 1000); };
  const finish = () => { ended = true; playing = false; idx = shots.length - 1; setTimeout(() => { if (!playing) showUI('Replay'); }, 1800); };
  const showUI = label => { if (RECORD) return; ui.classList.remove('hide'); ui.querySelector('h1').textContent = label === 'Replay' ? '↺ Replay' : (STORY.title || ''); };
  const play = () => { ui.classList.add('hide'); ended = false; playing = true; paused = false;
    if (mode === 'baked') { audio.currentTime = 0; audio.play(); }
    else { if (mode === 'speech' && !speechSynthesis.getVoices().length) { mode = 'silent'; captions = true; }
      if (mode === 'speech') speechSynthesis.cancel(); durs = shots.map(s => s.dur || est(s)); restart(); setTimeout(() => startShot(0), 350); idx = 0; shotT0 = now() + 0.35; } };
  document.getElementById('play').onclick = play;
  const togglePause = () => { if (!playing) return; paused = !paused;
    if (mode === 'baked') paused ? audio.pause() : audio.play();
    else if (mode === 'speech') paused ? speechSynthesis.pause() : speechSynthesis.resume();
    if (paused) pauseAt = now(); else shotT0 += now() - pauseAt; };
  addEventListener('keydown', e => { const k = e.key.toLowerCase();
    if (k === ' ') { e.preventDefault(); playing ? togglePause() : play(); }
    else if (k === 'r') { if (mode === 'speech') speechSynthesis.cancel(); clearTimeout(nextTimer); play(); }
    else if (k === 'f') { document.fullscreenElement ? document.exitFullscreen() : document.getElementById('stage').requestFullscreen(); }
    else if (k === 'c') captions = !captions; });
  if (audio) audio.onended = () => finish();

  /* draw one frame of shot i at local time t */
  const drawShot = (i, t) => { const sh = shots[i], dur = durs[i] || est(sh), p = K.clamp(t / dur);
    ctx.save(); ctx.clearRect(0, 0, W, H);
    const cam = sh.cam || {}; const a = cam.from || { z: 1, x: 0, y: 0 }, b = cam.to || { z: cam.push === false ? 1 : 1.06, x: 0, y: 0 };
    const u = K.ease.inOut(p), z = K.lerp(a.z || 1, b.z || 1, u);
    const sh0 = sh.shake ? sh.shake(t) : 0;
    ctx.translate(W / 2 + K.lerp(a.x || 0, b.x || 0, u) + K.wave(t, 13, sh0), H / 2 + K.lerp(a.y || 0, b.y || 0, u) + K.wave(t, 11, sh0, 0.3));
    ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
    sh.draw(ctx, t, { p, dur, i, K });
    ctx.restore();
    K.applyStyle(ctx, cv, t, sh, dur);
    if (sh.over) { ctx.save(); sh.over(ctx, t, { p, dur, i, K }); ctx.restore(); } // drawn after the style: crisp text such as lyrics
    if (t < 0.12 && i > 0) K.tint(ctx, '#000', 0.5 * (1 - t / 0.12)); // tiny cut softener
    if (captions) { const words = sh.text; ctx.save(); ctx.font = `900 54px ${K.FONT}`; ctx.textAlign = 'center';
      const lines = []; let line = ''; words.split(' ').forEach(w => { const tryL = line ? line + ' ' + w : w; if (ctx.measureText(tryL).width > W - 160) { lines.push(line); line = w; } else line = tryL; }); lines.push(line);
      lines.forEach((l, j) => { const y = H - 330 + j * 68; ctx.lineWidth = 14; ctx.strokeStyle = K.INK; ctx.lineJoin = 'round'; ctx.strokeText(l, W / 2, y); ctx.fillStyle = '#fff'; ctx.fillText(l, W / 2, y); });
      ctx.restore(); } };
  const shotAt = tg => { let i = 0; while (i < starts.length - 1 && tg >= starts[i + 1]) i++; return i; };
  const frame = () => {
    if (mode === 'baked' && (playing || ended)) { const tg = audio.currentTime; const i = shotAt(tg); drawShot(i, tg - starts[i]); }
    else if (playing || ended) { const t = paused ? pauseAt - shotT0 : now() - shotT0; drawShot(Math.min(idx, shots.length - 1), ended ? durs[idx] : Math.max(0, t)); }
    else drawShot(0, 0.0001);
    if (!RECORD) requestAnimationFrame(frame); };
  /* deterministic hooks for MP4 export */
  window.__cartoon = { timeline: () => ({ starts, durs, total: total(), baked: !!BAKED }), draw: tg => { const i = shotAt(tg); drawShot(i, tg - starts[i]); }, canvas: cv };
  if (RECORD) { ui.classList.add('hide'); drawShot(0, 0); } else requestAnimationFrame(frame);
})();
