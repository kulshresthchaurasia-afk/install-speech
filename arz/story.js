/* Lyric-video test in a soft anime / painted-sunset look, timed to the user's song clip (32.6 s). Lyrics go in LYR once supplied. */
window.STORY = { title: 'Arz Kiya Hai', lang: 'hi-IN', captions: false, style: 'flat',
  shots: [
    { text: "t", draw: s0, over: ov, cam: { from: { z: 1.0 }, to: { z: 1.06, y: 30 } } },
    { text: "t", draw: s1, over: ov, cam: { from: { z: 1.0 }, to: { z: 1.1, y: -60 } } },
    { text: "t", draw: s2, over: ov, cam: { from: { z: 1.0 }, to: { z: 1.08, y: -40 } } },
    { text: "t", draw: s3, over: ov, cam: { from: { z: 1.04 }, to: { z: 1.0 } } },
    { text: "t", draw: s4, over: ov, cam: { from: { z: 1.0, x: 20 }, to: { z: 1.07, x: -20 } } },
    { text: "t", draw: s5, over: ov, cam: { from: { z: 1.0 }, to: { z: 1.06, y: 20 } } },
    { text: "t", draw: s6, over: ov, cam: { from: { z: 1.0 }, to: { z: 1.08, y: -30 } } },
  ] };

/* [start, end, line] in song seconds, filled in once the lyrics are supplied */
const LYR = [];
const LF = '"FreeSerif","Noto Serif Devanagari",serif';
const W = 1080, H = 1920;

/* ---------- cached painterly layers ---------- */
const CACHE = {};
function mk(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d')); return c; }
function cloudLayer(seed, tint) { if (CACHE['c' + seed]) return CACHE['c' + seed]; const raw = mk(450, 325, c => { c.scale(0.25, 0.25);
  const r = K.rng(seed);
  for (let k = 0; k < 11; k++) { const cx = r() * 1800, cy = [160, 330, 520, 760, 980, 1150][k % 6] + (r() - 0.5) * 90, w = 260 + r() * 460;
    for (let j = 0; j < 7; j++) { const px = cx + (r() - 0.5) * w * 1.2, py = cy + (r() - 0.5) * 30, rx = w * (0.25 + r() * 0.2), ry = rx * (0.28 + r() * 0.12);
      c.fillStyle = tint[0]; c.beginPath(); c.ellipse(px, py + ry * 0.3, rx, ry, 0, 0, 7); c.fill(); }
    for (let j = 0; j < 5; j++) { const px = cx + (r() - 0.5) * w * 0.9, py = cy - 14 + (r() - 0.5) * 16, rx = w * (0.14 + r() * 0.12), ry = rx * 0.35;
      c.fillStyle = tint[1]; c.beginPath(); c.ellipse(px, py, rx, ry, 0, 0, 7); c.fill(); }
    c.globalAlpha = 0.65;
    for (let j = 0; j < 4; j++) { const px = cx + (r() - 0.5) * w * 0.6, py = cy - 26 + (r() - 0.5) * 10, rx = w * (0.06 + r() * 0.07), ry = rx * 0.4;
      c.fillStyle = tint[2]; c.beginPath(); c.ellipse(px, py, rx, ry, 0, 0, 7); c.fill(); }
    c.globalAlpha = 1; }
}); return (CACHE['c' + seed] = mk(1800, 1300, c => { c.filter = 'blur(4px)'; c.drawImage(raw, 0, 0, 1800, 1300); })); }
function grain() { return CACHE.g || (CACHE.g = mk(512, 512, c => { const d = c.createImageData(512, 512), r = K.rng(9);
  for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (r() - 0.5) * 90; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 22; } c.putImageData(d, 0, 0); })); }

/* ---------- sky, sun, bokeh, grass ---------- */
const PAL = {
  dusk: ['#4f6fae', '#9b86c2', '#eea0a0', '#ffbe8c', '#ffe2ae'],
  warm: ['#6a6fb0', '#d78ea8', '#ff9f7a', '#ffc27a', '#ffe8b8'],
  red: ['#3c3a7a', '#a8547e', '#f06a5a', '#ff9a5a', '#ffd08a'],
};
function sky(ctx, t, { pal = PAL.dusk, sunX = 540, sunY = 1250, sunR = 90, clouds = [['#f3a592', '#ffd2b4', '#fff1dc'], ['#c98aa8', '#f7b3a0', '#ffe0c8']], drift = 14 } = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, H); pal.forEach((c, i) => g.addColorStop([0, 0.28, 0.5, 0.68, 0.85][i], c));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // far clouds then near clouds, drifting at different speeds
  ctx.save(); ctx.globalAlpha = 0.6; ctx.drawImage(cloudLayer(3, clouds[1]), -300 - t * drift * 0.5, -40); ctx.restore();
  bloom(ctx, sunX, sunY, sunR);
  ctx.save(); ctx.globalAlpha = 0.8; ctx.drawImage(cloudLayer(11, clouds[0]), -200 - t * drift, 140); ctx.restore();
  rays(ctx, t, sunX, sunY);
}
function bloom(ctx, x, y, r, core = '#fffbe8') {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  let g = ctx.createRadialGradient(x, y, 0, x, y, r * 9); g.addColorStop(0, 'rgba(255,200,120,0.55)'); g.addColorStop(0.4, 'rgba(255,150,90,0.18)'); g.addColorStop(1, 'rgba(255,120,80,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4); g.addColorStop(0, 'rgba(255,255,235,1)'); g.addColorStop(0.45, 'rgba(255,240,190,0.85)'); g.addColorStop(1, 'rgba(255,200,130,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, 7); ctx.fill(); ctx.restore();
  ctx.fillStyle = core; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  // horizontal haze line through the sun
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const h = ctx.createLinearGradient(0, y - 30, 0, y + 30); h.addColorStop(0, 'rgba(255,220,170,0)'); h.addColorStop(0.5, 'rgba(255,220,170,0.35)'); h.addColorStop(1, 'rgba(255,220,170,0)'); ctx.fillStyle = h; ctx.fillRect(0, y - 30, W, 60); ctx.restore();
}
function rays(ctx, t, x, y) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(x, y);
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + t * 0.03, w = 0.05 + 0.03 * Math.sin(i * 7.3);
    const g = ctx.createRadialGradient(0, 0, 60, 0, 0, 1300); g.addColorStop(0, `rgba(255,230,180,${0.045 + 0.025 * Math.sin(t * 0.8 + i)})`); g.addColorStop(1, 'rgba(255,230,180,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1300, a - w, a + w); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }
function bokeh(ctx, t, n = 26, seed = 4, cols = ['255,214,160', '255,170,150', '255,236,200', '190,200,255']) {
  const r = K.rng(seed); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const R = 14 + r() * 60, x = (r() * (W + 200) + t * (6 + r() * 14)) % (W + 200) - 100, y = (r() * H - t * (8 + r() * 12) + H * 4) % H, c = cols[i % cols.length], a = 0.06 + 0.1 * (0.5 + 0.5 * Math.sin(t * (0.6 + r()) + i));
    const g = ctx.createRadialGradient(x, y, R * 0.1, x, y, R); g.addColorStop(0, `rgba(${c},${a * 0.7})`); g.addColorStop(0.8, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); }
  ctx.restore(); }
function sparkles(ctx, t, n = 40, seed = 6) { const r = K.rng(seed); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const x = (r() * W + K.wave(t, 0.15, 30, i)) % W, y = (r() * H - t * (15 + r() * 25) + H * 4) % H, a = Math.max(0, Math.sin(t * (1 + r() * 2) + i * 3)), s = 2 + r() * 4;
    ctx.fillStyle = `rgba(255,245,210,${a * 0.9})`; ctx.shadowColor = '#fff0c0'; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); }
  ctx.restore(); }
function hillSil(ctx, y, col, amp = 120, k = 0) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-50, H); ctx.lineTo(-50, y + amp * 0.5);
  ctx.bezierCurveTo(300, y - amp * (1 + k), 700, y - amp * 0.2, 1130, y + amp * 0.7); ctx.lineTo(1130, H); ctx.closePath(); ctx.fill(); }
function grass(ctx, t, base, { col = '#1a1018', n = 110, hMin = 60, hMax = 260, seed = 2, poppies = 0, rim = 'rgba(255,190,120,0.35)' } = {}) {
  const r = K.rng(seed);
  ctx.fillStyle = col; ctx.fillRect(0, base, W, H - base);
  for (let i = 0; i < n; i++) { const x = r() * (W + 80) - 40, h = hMin + r() * (hMax - hMin), lean = (r() - 0.5) * 0.6 + K.wave(t, 0.25 + r() * 0.2, 0.08, r()), w = 6 + r() * 10;
    const tx = x + Math.sin(lean) * h, ty = base - Math.cos(lean) * h;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - w, base + 4); ctx.quadraticCurveTo(x + (tx - x) * 0.4, base - h * 0.55, tx, ty); ctx.quadraticCurveTo(x + (tx - x) * 0.5 + w * 0.3, base - h * 0.5, x + w, base + 4); ctx.fill();
    if (i % 4 === 0) { ctx.strokeStyle = rim; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + w * 0.6, base); ctx.quadraticCurveTo(x + (tx - x) * 0.5 + w * 0.3, base - h * 0.5, tx, ty); ctx.stroke(); } }
  // a few tall seed stems
  for (let i = 0; i < 9; i++) { const x = r() * W, h = hMax * (1.1 + r() * 0.6), sw = K.wave(t, 0.3, 18, i * 0.37);
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, base); ctx.quadraticCurveTo(x + sw * 0.5, base - h * 0.6, x + sw, base - h); ctx.stroke();
    for (let j = 0; j < 7; j++) { ctx.save(); ctx.translate(x + sw * (1 - j * 0.05), base - h + j * 14); ctx.rotate(j % 2 ? 0.6 : -0.6); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -8, 5, 13, 0, 0, 7); ctx.fill(); ctx.restore(); } }
  for (let i = 0; i < poppies; i++) { const x = 140 + r() * 800, h = hMin + r() * (hMax - hMin) * 0.8, sw = K.wave(t, 0.35, 10, i);
    ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, base); ctx.quadraticCurveTo(x, base - h * 0.5, x + sw, base - h); ctx.stroke();
    ctx.save(); ctx.translate(x + sw, base - h); ctx.shadowColor = 'rgba(255,90,60,0.8)'; ctx.shadowBlur = 20;
    for (let p = 0; p < 4; p++) { ctx.rotate(Math.PI / 2); ctx.fillStyle = p % 2 ? '#e8402e' : '#ff5a3c'; ctx.beginPath(); ctx.ellipse(0, -14, 15, 19, 0, 0, 7); ctx.fill(); }
    ctx.shadowBlur = 0; ctx.fillStyle = '#2a1010'; ctx.beginPath(); ctx.arc(0, 0, 6, 0, 7); ctx.fill(); ctx.restore(); }
}
function petals(ctx, t, n = 16, seed = 5, from = null) { const r = K.rng(seed);
  for (let i = 0; i < n; i++) { const sp = 70 + r() * 90; let x, y;
    if (from) { const life = (t * 0.35 + r()) % 1; x = from[0] + life * (500 + r() * 300); y = from[1] - life * (300 + r() * 400) + Math.sin(life * 9 + i) * 40; ctx.globalAlpha = 1 - life; }
    else { x = ((r() * W + t * sp) % (W + 200)) - 100; y = (r() * H + t * 50 + K.wave(t, 0.4, 60, i)) % H; }
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2 + i); ctx.scale(1, Math.abs(Math.sin(t * 2.4 + i)) * 0.8 + 0.2);
    const g = ctx.createLinearGradient(0, -14, 0, 14); g.addColorStop(0, '#ffe2ec'); g.addColorStop(1, '#f6a6c4'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0, 0, 11, 17, 0, 0, 7); ctx.fill(); ctx.restore(); ctx.globalAlpha = 1; } }

/* ---------- drawing helpers for characters ---------- */
function P(ctx, pts, fill, close = true) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) { const p = pts[i]; if (p.length === 2) ctx.lineTo(p[0], p[1]); else if (p.length === 4) ctx.quadraticCurveTo(p[0], p[1], p[2], p[3]); else ctx.bezierCurveTo(p[0], p[1], p[2], p[3], p[4], p[5]); }
  if (close) ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } }
function rimGlow(ctx, draw, col = 'rgba(255,200,130,0.9)', blur = 18, w = 5) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.shadowColor = col; ctx.shadowBlur = blur; ctx.strokeStyle = col; ctx.lineWidth = w; draw(); ctx.stroke(); ctx.restore(); }
function softEll(ctx, x, y, rx, ry, col) { const g = ctx.createRadialGradient(x, y, 0, x, y, Math.max(rx, ry)); g.addColorStop(0, col); g.addColorStop(1, col.replace(/[\d.]+\)$/, '0)'));
  ctx.save(); ctx.translate(x, y); ctx.scale(rx / Math.max(rx, ry), ry / Math.max(rx, ry)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, Math.max(rx, ry), 0, 7); ctx.fill(); ctx.restore(); }
function curls(ctx, pts, base, dark, light, seed = 1) { const r = K.rng(seed);
  pts.forEach(([x, y, R]) => { ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(x + 4, y + 6, R, 0, 7); ctx.fill(); });
  pts.forEach(([x, y, R]) => { const g = ctx.createRadialGradient(x - R * 0.3, y - R * 0.4, R * 0.1, x, y, R); g.addColorStop(0, light); g.addColorStop(0.45, base); g.addColorStop(1, base); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
    ctx.strokeStyle = dark; ctx.globalAlpha = 0.35; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + R * 0.1, y + R * 0.1, R * 0.55, 0.5 + r(), 2.6 + r()); ctx.stroke(); ctx.globalAlpha = 1; }); }

/* girl in profile, facing right, eyes closed (close-up). Origin at the middle of the face. */
function girlProfile(ctx, t, { x, y, s, sway = 1 }) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const w = K.wave(t, 0.35, 1);
  // back hair mass, flowing to the left in the breeze
  const hg = ctx.createLinearGradient(-300, -300, 200, 400); hg.addColorStop(0, '#3a2630'); hg.addColorStop(0.5, '#24161e'); hg.addColorStop(1, '#170d14');
  P(ctx, [[120, -250], [40, -360, -180, -350], [-290, -200, -330, 40, -360 + w * 20 * sway, 360], [-380 + w * 30 * sway, 520, -230 + w * 20, 620], [-120, 500, -40, 420], [20, 330, 40, 260]], hg);
  // shoulder and top
  const sg = ctx.createLinearGradient(0, 300, 0, 700); sg.addColorStop(0, '#d8e6f4'); sg.addColorStop(1, '#a9c0dc');
  P(ctx, [[-60, 330], [-260, 420, -360, 560, -380, 760], [320, 760], [300, 560, 180, 470, 70, 420]], sg);
  // neck
  P(ctx, [[30, 200], [20, 300], [10, 360, 40, 430, 80, 430], [100, 360, 90, 280], [80, 220]], '#efb99c');
  // face (profile)
  const fg = ctx.createLinearGradient(-60, 0, 220, 0); fg.addColorStop(0, '#f0bfa2'); fg.addColorStop(0.7, '#fbd6bf'); fg.addColorStop(1, '#ffe4cf');
  const face = () => P(ctx, [[-40, -260], [90, -280, 160, -180], [175, -120, 172, -80], [176, -55], [205, 5], [214, 22, 200, 32], [182, 42], [188, 62], [196, 74, 182, 86], [192, 100], [190, 116, 170, 124], [162, 140, 176, 172], [172, 210, 120, 222], [60, 236, 30, 220], [-40, 100]], null);
  face(); ctx.fillStyle = fg; ctx.fill();
  rimGlow(ctx, () => P(ctx, [[150, -200], [175, -120, 172, -80], [176, -55], [205, 5], [214, 22, 200, 32], [182, 42], [188, 62], [196, 74, 182, 86], [192, 100], [190, 116, 170, 124], [162, 140, 176, 172], [172, 210, 120, 222]], null, false), 'rgba(255,210,150,0.9)', 22, 4);
  softEll(ctx, 120, 30, 60, 38, 'rgba(255,110,110,0.45)');
  // closed eye with lashes, brow
  ctx.strokeStyle = '#2a1418'; ctx.lineCap = 'round'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(78, -52); ctx.quadraticCurveTo(110, -30, 146, -46); ctx.stroke();
  ctx.lineWidth = 4; [[96, -40, 90, -22], [112, -36, 110, -16], [128, -38, 130, -20], [142, -45, 150, -32]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); });
  ctx.strokeStyle = 'rgba(60,30,30,0.7)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(78, -108); ctx.quadraticCurveTo(120, -122, 156, -104); ctx.stroke();
  // lips
  P(ctx, [[182, 66], [196, 74, 184, 86], [176, 82]], '#e27a80'); P(ctx, [[180, 90], [192, 100, 182, 110], [172, 102]], '#ec8e90');
  // front hair: bangs and strands framing the face
  const fh = ctx.createLinearGradient(0, -300, 160, 0); fh.addColorStop(0, '#2a1a22'); fh.addColorStop(1, '#3e2832');
  P(ctx, [[-60, -300], [60, -330, 170, -250], [190, -200, 175, -140 + w * 4], [150, -170, 120, -200], [100, -140, 60, -120], [70, -170, 20, -210], [0, -120, -40, -60], [-80, -150, -60, -300]], fh);
  for (let i = 0; i < 4; i++) { ctx.strokeStyle = i % 2 ? 'rgba(140,100,120,0.55)' : 'rgba(255,190,150,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-40 + i * 30, -300 + i * 6); ctx.quadraticCurveTo(80 + i * 10, -260, 150 - i * 20, -160 + i * 20); ctx.stroke(); }
  // loose strands lifting in the wind
  for (let i = 0; i < 6; i++) { ctx.strokeStyle = '#24161e'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-200, -150 + i * 60); ctx.bezierCurveTo(-320, -170 + i * 60 + w * 20, -400, -100 + i * 70, -460 - w * 30 - i * 8, -140 + i * 80); ctx.stroke(); }
  rimGlow(ctx, () => P(ctx, [[-180, -350], [40, -360, 120, -250]], null, false), 'rgba(255,190,130,0.8)', 20, 4);
  ctx.restore(); }

/* boy facing the camera, gentle smile, curly hair (close-up). */
function boyFace(ctx, t, { x, y, s }) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const blink = (t % 3.6) > 3.45 ? 0.15 : 1;
  // shirt + neck
  const sg = ctx.createLinearGradient(0, 260, 0, 700); sg.addColorStop(0, '#fdf2e4'); sg.addColorStop(1, '#e8cfb4');
  P(ctx, [[-100, 270], [-330, 330, -420, 480, -440, 700], [440, 700], [420, 480, 330, 330, 100, 270]], sg);
  P(ctx, [[-90, 150], [-95, 290], [0, 340, 95, 290], [90, 150]], '#e8ad8a');
  P(ctx, [[-90, 270], [0, 380], [90, 270], [40, 300, 0, 330], [-40, 300, -90, 270]], '#f6dcc0');
  // ears
  [-1, 1].forEach(k => { P(ctx, [[k * 180, -40], [k * 230, -60, k * 228, 20], [k * 220, 70, k * 175, 60]], '#f2bc9a'); });
  // face
  const fg = ctx.createRadialGradient(-40, -40, 20, 0, 0, 280); fg.addColorStop(0, '#ffe3cf'); fg.addColorStop(0.7, '#f8cbad'); fg.addColorStop(1, '#eab08f');
  P(ctx, [[-185, -120], [-200, 60, -150, 160], [-80, 250, 0, 252], [80, 250, 150, 160], [200, 60, 185, -120], [0, -200]], fg);
  rimGlow(ctx, () => P(ctx, [[188, -100], [200, 60, 150, 160], [80, 250, 0, 252]], null, false), 'rgba(255,200,140,0.8)', 20, 4);
  softEll(ctx, -105, 70, 55, 34, 'rgba(255,110,100,0.45)'); softEll(ctx, 105, 70, 55, 34, 'rgba(255,110,100,0.45)');
  // eyes
  [-1, 1].forEach(k => { const ex = k * 82, ey = -10;
    ctx.save(); ctx.translate(ex, ey); ctx.scale(1, blink);
    P(ctx, [[-46, 4], [-30, -30, 0, -32], [34, -30, 46, 0], [30, 22, 0, 22], [-30, 22, -46, 4]], '#fffaf4');
    ctx.save(); ctx.clip(); const ig = ctx.createLinearGradient(0, -34, 0, 30); ig.addColorStop(0, '#2a160e'); ig.addColorStop(0.6, '#6a3a22'); ig.addColorStop(1, '#a86a3a');
    ctx.fillStyle = ig; ctx.beginPath(); ctx.ellipse(k * 2, 0, 27, 31, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#1a0c08'; ctx.beginPath(); ctx.ellipse(k * 2, 2, 12, 15, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(k * 2 - 9, -10, 8, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(k * 2 + 10, 10, 4, 0, 7); ctx.fill(); ctx.restore();
    ctx.strokeStyle = '#2a140c'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-50, 6); ctx.quadraticCurveTo(-30, -36, 4, -34); ctx.quadraticCurveTo(36, -32, 50, -2); ctx.stroke();
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(90,40,30,0.6)'; ctx.beginPath(); ctx.moveTo(-34, 22); ctx.quadraticCurveTo(0, 32, 34, 20); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = '#4a2416'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(ex - 44 * k, ey - 70); ctx.quadraticCurveTo(ex, ey - 88, ex + 46 * k, ey - 74); ctx.stroke(); });
  // nose and smile
  ctx.strokeStyle = 'rgba(170,90,60,0.7)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(6, 40); ctx.quadraticCurveTo(14, 78, -4, 86); ctx.stroke();
  ctx.strokeStyle = '#a04a3a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-50, 140); ctx.quadraticCurveTo(0, 172, 52, 136); ctx.stroke();
  softEll(ctx, 0, 165, 30, 10, 'rgba(220,120,110,0.35)');
  // curly hair: back fill then curls
  P(ctx, [[-215, 40], [-260, -200, -120, -320], [0, -350, 140, -310], [260, -220, 215, 40], [180, -110], [-180, -110]], '#3a1e10');
  const R = K.rng(5), pts = [];
  for (let i = 0; i < 18; i++) { const a = Math.PI * (1.02 + i / 17 * 0.96), rr = 205 + R() * 25; pts.push([Math.cos(a) * rr, -60 + Math.sin(a) * rr * 0.85, 56 + R() * 20]); }
  for (let i = 0; i < 9; i++) pts.push([-150 + i * 37 + R() * 10, -170 + R() * 30, 52 + R() * 16]);
  for (let i = 0; i < 5; i++) pts.push([-110 + i * 52 + R() * 10, -118 + R() * 14, 34 + R() * 8]);
  curls(ctx, pts, '#6e3a20', '#3a1c0e', '#a8683a', 3);
  rimGlow(ctx, () => { ctx.beginPath(); ctx.arc(0, -60, 280, Math.PI * 1.1, Math.PI * 1.9); }, 'rgba(255,190,120,0.7)', 26, 5);
  ctx.restore(); }

/* backlit couple standing in a hug (medium shot). Origin at their feet. */
function coupleHug(ctx, t, { x, y, s }) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const b = K.wave(t, 0.3, 4);
  // boy (behind, taller, facing left)
  P(ctx, [[-10, 0], [-30, -420], [40, -430], [90, 0]], '#2a2230');                       // legs
  const jg = ctx.createLinearGradient(-120, -800, 140, -400); jg.addColorStop(0, '#6a4a3e'); jg.addColorStop(1, '#3a2620');
  P(ctx, [[-110, -420], [-130, -620, -60, -760], [60, -790, 130, -700], [150, -560, 120, -410]], jg);  // jacket
  P(ctx, [[-20, -790], [-10, -830], [40, -830], [50, -790]], '#e0a888');                  // neck
  ctx.fillStyle = '#f0bc98'; ctx.beginPath(); ctx.ellipse(10, -900 + b * 0.3, 72, 86, -0.15, 0, 7); ctx.fill();
  curls(ctx, [[-30, -960, 40], [20, -975, 42], [60, -945, 36], [-55, -920, 32], [70, -905, 28], [-10, -945, 34]], '#6a3820', '#2e160a', '#b06a3a', 7);
  // girl (in front, facing right, head on his chest)
  const dg = ctx.createLinearGradient(-200, -700, 0, 0); dg.addColorStop(0, '#b8d2ee'); dg.addColorStop(1, '#7c9cc8');
  P(ctx, [[-160, -640], [-190, -420, -250, -150, -300, 0], [40, 0], [-10, -200, -40, -460, -60, -650]], dg);           // dress
  ctx.fillStyle = '#f4c6a8'; ctx.beginPath(); ctx.ellipse(-80, -730 + b * 0.5, 62, 74, 0.25, 0, 7); ctx.fill();          // head
  P(ctx, [[-150, -780], [-120, -830, -40, -820], [10, -790, -10, -730], [-60, -760, -100, -740], [-170, -520, -230, -380], [-250, -500, -180, -650]], '#2a1a22'); // long hair
  softEll(ctx, -45, -705, 20, 12, 'rgba(255,110,100,0.6)');
  // his arm wrapped around her back
  ctx.strokeStyle = '#4e342c'; ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(110, -680); ctx.quadraticCurveTo(-40, -600, -170, -560); ctx.stroke();
  ctx.fillStyle = '#e8b090'; ctx.beginPath(); ctx.ellipse(-180, -560, 26, 22, 0, 0, 7); ctx.fill();
  // rim light around both silhouettes
  rimGlow(ctx, () => { ctx.beginPath(); ctx.ellipse(10, -900, 110, 120, -0.15, Math.PI * 1.1, Math.PI * 2.1); }, 'rgba(255,210,150,0.9)', 26, 6);
  rimGlow(ctx, () => { ctx.beginPath(); ctx.moveTo(130, -700); ctx.quadraticCurveTo(150, -560, 120, -410); }, 'rgba(255,200,140,0.8)', 20, 5);
  rimGlow(ctx, () => { ctx.beginPath(); ctx.moveTo(-180, -650); ctx.quadraticCurveTo(-250, -500, -230, -380); }, 'rgba(255,200,140,0.7)', 20, 4);
  ctx.restore(); }

/* couple sitting side by side, heads together, seen from behind. Origin at the ground between them. */
function coupleSit(ctx, t, { x, y, s }) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const b = K.wave(t, 0.25, 3);
  // boy, left
  P(ctx, [[-330, 0], [-330, -200, -260, -330], [-150, -380, -60, -330], [-20, -200, -10, 0]], '#3a2a3a');
  ctx.fillStyle = '#2a1820'; ctx.beginPath(); ctx.ellipse(-150 + 6, -450 + b, 80, 90, 0.3, 0, 7); ctx.fill();
  curls(ctx, [[-190, -500, 36], [-140, -525, 38], [-95, -495, 32], [-205, -450, 30], [-110, -455, 28]], '#3a2018', '#1a0c08', '#6a3a26', 4);
  // girl, right, head leaning on his
  P(ctx, [[10, 0], [20, -180, 60, -300], [160, -340, 250, -280], [300, -160, 300, 0]], '#4a5a7a');
  ctx.fillStyle = '#2a1820'; ctx.beginPath(); ctx.ellipse(70, -420 + b, 70, 80, -0.35, 0, 7); ctx.fill();
  P(ctx, [[0, -470], [40, -520, 130, -490], [170, -380, 210, -200], [120, -240, 80, -330], [20, -360, 0, -470]], '#22141c');
  // her hair flower
  ctx.save(); ctx.translate(120, -470); ctx.shadowColor = '#ff6a4a'; ctx.shadowBlur = 16; for (let p = 0; p < 5; p++) { ctx.rotate(1.256); ctx.fillStyle = '#ff5a48'; ctx.beginPath(); ctx.ellipse(0, -12, 9, 13, 0, 0, 7); ctx.fill(); } ctx.restore();
  rimGlow(ctx, () => { ctx.beginPath(); ctx.ellipse(-150, -450, 92, 104, 0.3, Math.PI * 1.0, Math.PI * 2.0); }, 'rgba(255,170,120,0.9)', 26, 6);
  rimGlow(ctx, () => { ctx.beginPath(); ctx.ellipse(70, -420, 80, 90, -0.35, Math.PI * 1.1, Math.PI * 2.1); }, 'rgba(255,170,120,0.9)', 26, 6);
  rimGlow(ctx, () => { ctx.beginPath(); ctx.moveTo(-330, -10); ctx.quadraticCurveTo(-330, -200, -260, -330); ctx.moveTo(250, -280); ctx.quadraticCurveTo(300, -160, 300, -10); }, 'rgba(255,170,120,0.7)', 20, 5);
  ctx.restore(); }

function tinyCouple(ctx, t, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#1a1018';
  ctx.beginPath(); ctx.arc(-34, -150, 20, 0, 7); ctx.fill(); P(ctx, [[-58, -128], [-12, -128], [-8, -50], [-14, 0], [-28, 0], [-34, -50], [-40, 0], [-54, 0], [-60, -50]], '#1a1018');
  ctx.beginPath(); ctx.arc(30, -136, 17, 0, 7); ctx.fill(); P(ctx, [[12, -122], [48, -122], [70, 0], [-6, 0]], '#1a1018');
  P(ctx, [[14, -140], [30, -158, 48, -140], [60, -90, 66, -70], [44, -100]], '#1a1018');
  ctx.strokeStyle = '#1a1018'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-14, -110); ctx.quadraticCurveTo(0, -80, 16, -105); ctx.stroke();
  ctx.restore(); }

function handFlower(ctx, t, { x, y, s, open = 1 }) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.12 + K.wave(t, 0.4, 0.03)); ctx.scale(s, s);
  // sleeve and arm from the bottom
  const sg = ctx.createLinearGradient(0, 200, 200, 700); sg.addColorStop(0, '#c6dcf2'); sg.addColorStop(1, '#8eaed6');
  P(ctx, [[-40, 300], [120, 260, 260, 400], [360, 700], [60, 760], [-30, 560, -60, 420]], sg);
  P(ctx, [[-30, 140], [40, 120, 80, 180], [110, 300, 120, 320], [-30, 330, -50, 300]], '#f4c4a4');
  // stem
  ctx.strokeStyle = '#6a9a6a'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(10, 200); ctx.quadraticCurveTo(0, 0, 20, -260); ctx.stroke();
  P(ctx, [[8, -60], [80, -100, 110, -60], [60, -40, 8, -60]], '#7aae76');
  // fist over the stem
  const hg = ctx.createLinearGradient(-60, 100, 80, 220); hg.addColorStop(0, '#ffdcc4'); hg.addColorStop(1, '#efb594');
  P(ctx, [[-60, 120], [-70, 80, -20, 70], [40, 66, 70, 100], [86, 150, 70, 200], [20, 230, -40, 210], [-70, 180, -60, 120]], hg);
  ctx.strokeStyle = 'rgba(190,110,80,0.7)'; ctx.lineWidth = 4; [100, 130, 160].forEach(yy => { ctx.beginPath(); ctx.moveTo(-50, yy); ctx.quadraticCurveTo(0, yy + 10, 50, yy - 4); ctx.stroke(); });
  P(ctx, [[-60, 110], [-90, 60, -40, 50], [-10, 60, -20, 100]], '#ffd6bc');              // thumb
  // tulip-like flower with glowing petals
  ctx.save(); ctx.translate(20, -290); ctx.shadowColor = 'rgba(255,170,210,0.9)'; ctx.shadowBlur = 40;
  const pg = ctx.createLinearGradient(0, -150, 0, 40); pg.addColorStop(0, '#fff0f6'); pg.addColorStop(0.5, '#f9bcd6'); pg.addColorStop(1, '#d886b0');
  const o = 0.3 + 0.7 * open;
  [[-1, 0.5], [1, 0.5], [0, 0]].forEach(([k, d]) => { ctx.save(); ctx.rotate(k * 0.45 * o); P(ctx, [[0, 30], [-70 * (1 - d * 0.3), 10, -60, -110], [-20, -150, 0, -130], [20, -150, 60, -110], [70 * (1 - d * 0.3), 10, 0, 30]], pg); ctx.restore(); });
  ctx.restore();
  ctx.restore(); }

/* ---------- shots ---------- */
function finish(ctx, t, tint = 'rgba(255,170,120,0.10)') { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = tint; ctx.fillRect(0, 0, W, H); ctx.restore();
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75); v.addColorStop(0, 'rgba(30,10,30,0)'); v.addColorStop(1, 'rgba(30,10,30,0.45)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }
function s0(ctx, t, S) { sky(ctx, t, { pal: ['#7a8ec8', '#a99ad0', '#f2b0b0', '#ffc8a0', '#ffe6c0'], sunY: 1500, sunR: 70, drift: 20 });
  ctx.save(); ctx.globalAlpha = 0.9; ctx.drawImage(cloudLayer(21, ['#f7c0aa', '#ffe0cc', '#fff6ea']), -350 - t * 30, 700); ctx.restore();
  bokeh(ctx, t, 20, 2); sparkles(ctx, t, 50); finish(ctx, t); }
function s1(ctx, t, S) { sky(ctx, t, { sunY: 1280, sunR: 80 }); hillSil(ctx, 1500, '#3a2236', 110, 0.2);
  tinyCouple(ctx, t, 560, 1470, 1.0); grass(ctx, t, 1740, { n: 120, hMax: 230, seed: 4 }); bokeh(ctx, t, 16, 7); sparkles(ctx, t, 30, 2); finish(ctx, t); }
function s2(ctx, t, S) { sky(ctx, t, { pal: PAL.warm, sunX: 560, sunY: 1000, sunR: 110, drift: 10 });
  bokeh(ctx, t, 34, 11, ['255,200,140', '255,150,120', '255,236,200']);
  coupleHug(ctx, t, { x: 560, y: 1760, s: 1.05 }); grass(ctx, t, 1780, { n: 90, hMax: 260, seed: 8, poppies: 3 }); petals(ctx, t, 10, 3); sparkles(ctx, t, 30, 5); finish(ctx, t); }
function s3(ctx, t, S) { sky(ctx, t, { pal: PAL.red, sunY: 1180, sunR: 300, clouds: [['#e8807a', '#ffb08a', '#ffd8b0'], ['#a8607e', '#e08890', '#ffc0a0']], drift: 8 });
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; const sg = ctx.createRadialGradient(540, 1180, 0, 540, 1180, 300); sg.addColorStop(0, 'rgba(255,140,110,0.0)'); sg.addColorStop(0.9, 'rgba(255,90,70,0.55)'); sg.addColorStop(1, 'rgba(255,90,70,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H); ctx.restore();
  hillSil(ctx, 1520, '#2a1428', 60); coupleSit(ctx, t, { x: 540, y: 1560, s: 1.0 }); grass(ctx, t, 1760, { col: '#160a14', n: 120, hMax: 240, seed: 12, poppies: 2 }); sparkles(ctx, t, 40, 9); finish(ctx, t, 'rgba(255,120,100,0.12)'); }
function s4(ctx, t, S) { sky(ctx, t, { pal: PAL.dusk, sunX: 300, sunY: 1350, sunR: 100 }); bokeh(ctx, t, 40, 5);
  girlProfile(ctx, t, { x: 420, y: 950, s: 1.25 }); sparkles(ctx, t, 40, 3); petals(ctx, t, 8, 12); finish(ctx, t); }
function s5(ctx, t, S) { sky(ctx, t, { pal: PAL.warm, sunX: 820, sunY: 1450, sunR: 90 }); bokeh(ctx, t, 36, 8);
  boyFace(ctx, t, { x: 540, y: 1100, s: 1.3 }); grass(ctx, t, 1880, { n: 80, hMax: 200, seed: 6 }); sparkles(ctx, t, 30, 8); finish(ctx, t); }
function s6(ctx, t, S) { sky(ctx, t, { pal: ['#7a90c8', '#c0a0c8', '#f6b0a0', '#ffd09a', '#fff0c0'], sunX: 780, sunY: 1150, sunR: 90 }); bokeh(ctx, t, 26, 3);
  grass(ctx, t, 1620, { n: 90, hMax: 200, seed: 15, col: '#2a1a24' });
  handFlower(ctx, t, { x: 470, y: 1300, s: 1.35, open: K.seg(t, 0.3, 2.5, 'out') });
  petals(ctx, t, 12, 4, [500, 900]); sparkles(ctx, t, 36, 7); finish(ctx, t);
  ctx.save(); ctx.globalAlpha = K.seg(t, S.dur - 1.2, S.dur); ctx.fillStyle = '#1a0f18'; ctx.fillRect(0, 0, W, H); ctx.restore(); }

/* overlay: grain, a soft warm flash between shots, title and lyrics */
function ov(ctx, t, { i, dur }) {
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.drawImage(grain(), 0, 0, W, H); ctx.restore();
  if (i > 0) { const a = 1 - K.seg(t, 0, 0.45); if (a > 0) { ctx.save(); ctx.globalAlpha = a * 0.8; ctx.fillStyle = '#ffe6cc'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  const g = (window.BAKED ? BAKED.starts[i] : 0) + t;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (i === 0) { const a = K.seg(t, 0.2, 1.4) * (1 - K.seg(t, dur - 0.6, dur));
    ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(160,60,40,0.8)'; ctx.shadowBlur = 30; ctx.fillStyle = '#fffaf0';
    ctx.font = `700 150px ${LF}`; ctx.fillText('अर्ज़ किया है', W / 2, 820 - (1 - a) * 30);
    ctx.font = `400 46px ${LF}`; ctx.globalAlpha = a * 0.9; ctx.fillText('Anuv Jain × Lost Stories', W / 2, 950); ctx.restore(); }
  LYR.forEach(([a, b, line]) => { const u = K.seg(g, a, a + 0.6) * (1 - K.seg(g, b - 0.4, b)); if (u <= 0) return;
    ctx.save(); ctx.globalAlpha = u; ctx.font = `700 78px ${LF}`; ctx.shadowColor = 'rgba(140,50,30,0.85)'; ctx.shadowBlur = 26; ctx.fillStyle = '#fff6e6';
    line.split('\n').forEach((l, k) => ctx.fillText(l, W / 2, 520 + k * 100 - (1 - u) * 20)); ctx.restore(); });
}
