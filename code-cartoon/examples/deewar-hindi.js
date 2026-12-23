/* Hindi example: blindfolded people who still stop before a wall (Cornell "facial vision" experiments).
   TRUE: 2 blind + 2 sighted volunteers, all blindfolded, walked towards a wall-like board; the sighted ones learned to stop with practice;
         covering the face did not stop them; plugging the ears made everyone collide; they were hearing echoes of their own footsteps.
   INVENTED: the laughing students, their joke, and the ending. */
window.STORY = {
  title: "आँखों पर पट्टी, फिर भी दीवार से पहले रुके",
  lang: "hi-IN",
  voiceHints: ["Swara", "Madhur", "Google हिन्दी", "Hemant", "Kalpana", "Lekha", "Hindi"],
  rate: 1.0,
  captions: false,
  shots: [
    { text: "एक अमेरिकी कॉलेज में वैज्ञानिक चार लोगों की आँखों पर पट्टी बाँधकर उन्हें सीधा दीवार की ओर भेजते हैं।", draw: s1 },
    { text: "इनमें से दो लोग देख नहीं सकते, दो की आँखें बिल्कुल ठीक हैं, और काम है दीवार से पहले रुकना।", draw: s2 },
    { text: "गलियारे में खड़े स्टूडेंट्स हँसते हैं: \"पट्टी बाँधोगे, तो सीधा माथा फूटेगा!\"", draw: s3 },
    { text: "पहले दिन, आँखों वाले दोनों लोग सच में धड़ाम से दीवार से टकराते हैं।", draw: s4, shake: t => (t > 2.3 && t < 2.7 ? 14 : 0) },
    { text: "लेकिन कुछ दिन प्रैक्टिस के बाद, वो भी ठीक दीवार से पहले रुकने लगते हैं।", draw: s5 },
    { text: "तो वैज्ञानिक उनका पूरा चेहरा कपड़े से ढक देते हैं, फिर भी चारों रुक जाते हैं।", draw: s6 },
    { text: "फिर वो उनके कानों में रुई ठूँस देते हैं, और चारों सीधे दीवार से भिड़ जाते हैं।", draw: s7, shake: t => (t > 2.4 && t < 2.8 ? 14 : 0) },
    { text: "दरअसल, कदमों की आवाज़ दीवार से टकराकर लौटती है, और दिमाग़ उस गूँज से दूरी पहचान लेता है।", draw: s8, cam: { push: false } },
    { text: "और हँसने वाला स्टूडेंट कान बंद करके खुद कोशिश करता है, और उसका माथा सीधा दीवार से टकराता है।", draw: s9, shake: t => (t > 3.1 && t < 3.5 ? 16 : 0) },
  ],
};

/* ---------- fixed characters ---------- */
const SCI = { skin: '#e0b48f', body: '#f4f4f4', legs: '#4a4f5c', hair: '#9a9a9a', beard: true };
const V = [
  { skin: '#a8714d', body: '#2f86e0', hair: '#1d1410', legs: '#2f3b52' },
  { skin: '#d39b70', body: '#3fa56b', hair: '#3a2416', legs: '#2f3b52' },
  { skin: '#b5764a', body: '#f08a24', hair: '#1d1410', legs: '#2f3b52' },
  { skin: '#c98d5e', body: '#e0528a', hair: '#2a1d17', legs: '#2f3b52' },
];
const STUDENT = { skin: '#c48a63', body: '#f6c234', hat: 'cap', hatColor: '#d23c3c', hair: '#1c1420', legs: '#3b4a66' };
const BAND = '#2b2b33';
const darkGlasses = (c, hy, R) => { K.rrect(c, -R * 0.75, hy - 36, R * 0.62, 50, 14, '#1d1b22', 6); K.rrect(c, R * 0.13, hy - 36, R * 0.62, 50, 14, '#1d1b22', 6); };
const WALL_X = 860; // front face of the board

/* ---------- sets ---------- */
function hall(ctx, t, { board = true, dim = 0 } = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, '#f1e2c8'); g.addColorStop(1, '#dcc29a'); ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, 1300);
  K.blur(ctx, 10, c => { [140, 520].forEach(x => { K.rrect(c, x, 300, 260, 420, 20, '#bfe3ff', 0); K.rrect(c, x + 20, 320, 220, 380, 14, '#e8f6ff', 0); }); K.rrect(c, 0, 1180, K.W, 40, 0, '#b8916a', 0); });
  const f = ctx.createLinearGradient(0, 1220, 0, K.H); f.addColorStop(0, '#c08a5a'); f.addColorStop(1, '#7a4f2e'); ctx.fillStyle = f; ctx.fillRect(0, 1220, K.W, K.H - 1220);
  ctx.save(); ctx.strokeStyle = 'rgba(60,30,10,.25)'; ctx.lineWidth = 5; for (let i = -6; i <= 16; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 40, 1220); ctx.lineTo(540 + i * 230, K.H); ctx.stroke(); } ctx.restore();
  if (board) { K.box(ctx, WALL_X, 1820, 150, 1250, 120, '#8f99a8'); }
  K.tint(ctx, '#0b1030', dim);
}
function jersey(ctx, x, y, s, n) { K.label(ctx, String(n), x, y - 365 * s, { size: 58 * s, fill: '#ffffff', pad: 14 }); }
function stars(ctx, x, y, t) { for (let i = 0; i < 4; i++) { const a = t * 5 + i * Math.PI / 2; K.burst(ctx, x + Math.cos(a) * 110, y + Math.sin(a) * 30, 26, '#ffe14a', 5); } }
function waves(ctx, x, y, t, dir = 1, color = '#ff9b3d', n = 3, a = 0.8) {
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const r = ((t * 380 + i * 140) % 420) + 30; ctx.globalAlpha = a * (1 - r / 450); ctx.strokeStyle = color; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.arc(x, y, r, dir > 0 ? -0.6 : Math.PI - 0.6, dir > 0 ? 0.6 : Math.PI + 0.6); ctx.stroke(); }
  ctx.restore();
}
function clipboard(c) { K.rrect(c, -70, -150, 140, 180, 12, '#c98d4e', 6); K.rrect(c, -55, -130, 110, 140, 8, '#fff', 4); K.label(c, '4', 0, -60, { size: 80, bg: false }); }
function bulb(ctx, x, y, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; K.burst(ctx, x, y, 110, '#fff7b0', 10); K.circle(ctx, x, y, 50, '#ffe14a'); K.rrect(ctx, x - 22, y + 44, 44, 34, 8, '#9aa0aa'); ctx.restore(); }
/* a blindfolded walker heading right; returns the x it reached */
function walker(ctx, t, v, { x0, x1, tStop, s = 0.8, y = 1760, bonk = false, n, extra = {} }) {
  const u = K.seg(t, 0.2, tStop, bonk ? 'in' : 'out');
  let x = K.lerp(x0, x1, u); const after = t - tStop;
  if (bonk && after > 0) x -= Math.sin(K.clamp(after / 0.35) * Math.PI / 2) * 90;
  const moving = u < 1;
  const mood = bonk ? (after > 0 ? 'shock' : 'determined') : (moving ? 'determined' : 'smug');
  K.person(ctx, { ...v, x, y, s, t, blindfold: BAND, mood, walk: moving ? t * 9 : null, armL: moving ? 0.9 : 0.15, armR: moving ? 0.9 : 0.15, elbowL: -0.4, elbowR: -0.4, lean: bonk && after > 0 ? -0.18 * Math.exp(-after * 2) : 0, ...extra });
  if (n) jersey(ctx, x, y, s, n);
  if (bonk && after > 0 && after < 0.25) K.burst(ctx, x + 120 * s, y - 590 * s, 90 * s, '#fff5a8');
  if (bonk && after > 0.2) stars(ctx, x, y - 760 * s, t);
  return x;
}

/* ---------- shots ---------- */
function s1(ctx, t, S) {
  hall(ctx, t);
  const tie = K.seg(t, 0.4, S.dur * 0.45);
  K.person(ctx, { ...SCI, x: 250, y: 1760, s: 0.9, t, mood: 'determined', armL: 0.35, elbowL: 0.5, holdL: clipboard, armR: K.lerp(0.4, 2.3, tie), elbowR: 0.6, look: 0.6 });
  V.forEach((v, i) => { const x = 430 + i * 125, done = K.seg(t, 0.6 + i * 0.35, 1.0 + i * 0.35, 'back');
    K.person(ctx, { ...v, x, y: 1700 + (i % 2) * 40, s: 0.6, t, mood: done ? 'neutral' : 'happy', blindfold: done > 0.5 ? BAND : null, look: 0.5 });
    jersey(ctx, x, 1700 + (i % 2) * 40, 0.6, i + 1); });
  const go = K.seg(t, S.dur * 0.6, S.dur);
  ctx.save(); ctx.globalAlpha = go; K.stroke(ctx, [[460, 1880], [800, 1880]], 14, '#ffffff'); K.poly(ctx, [[800, 1850], [850, 1880], [800, 1910]], '#ffffff', 0); ctx.restore();
}
function s2(ctx, t, S) {
  hall(ctx, t, { board: false });
  K.rrect(ctx, 250, 420, 580, 330, 20, '#2f5d4a', 12); K.label(ctx, '2', 420, 585, { size: 150, bg: false, color: '#f4f4f4' }); K.label(ctx, '2', 660, 585, { size: 150, bg: false, color: '#f4f4f4' });
  K.stroke(ctx, [[540, 470], [540, 700]], 8, '#f4f4f4');
  const p = K.seg(t, 0.3, 1.2, 'back');
  V.forEach((v, i) => { const x = 160 + i * 255 + (i > 1 ? 30 : -30), y = 1780;
    K.person(ctx, { ...v, x, y, s: 0.78 * (0.6 + 0.4 * p), t, mood: i < 2 ? 'neutral' : 'happy', face: i < 2 ? darkGlasses : null, look: i < 2 ? 0 : K.wave(t, 0.5, 0.8) });
    jersey(ctx, x, y, 0.78 * (0.6 + 0.4 * p), i + 1); });
}
function s3(ctx, t) {
  hall(ctx, t, { board: false });
  const bob = Math.abs(K.wave(t, 2.3, 20));
  K.person(ctx, { ...STUDENT, x: 540, y: 1760 - bob, s: 1.0, t, mood: 'laugh', armR: 1.4, elbowR: 0.1, armL: 2.6, elbowL: 1.6, look: 0.5, lean: K.wave(t, 2.3, 0.04) });
  K.person(ctx, { skin: '#a8714d', body: '#7d4cc2', hair: '#1d1410', x: 190, y: 1700, s: 0.72, t, mood: 'laugh', armL: 0.3, armR: 0.6, elbowR: 1.9, lean: 0.07 * Math.sin(t * 12) });
  K.person(ctx, { skin: '#e2b08a', body: '#d9534f', hair: '#5a3a22', x: 900, y: 1680, s: 0.68, t, flip: true, mood: 'laugh', armR: 0.5, elbowR: 2.0, lean: 0.07 * Math.sin(t * 11) });
  // a bandaged forehead "prediction" floating as a gag: a plaster prop
  K.with(ctx, c => { K.rrect(c, -110, -34, 220, 68, 30, '#f2c9a0', 7); K.rrect(c, -34, -34, 68, 68, 6, '#e8b085', 0); }, { x: 540, y: 420 + K.wave(t, 0.8, 18), rot: -0.25 + K.wave(t, 0.5, 0.1) });
}
/* stacked corridor lanes: one walker per strip, so every person stays readable */
function lanes(ctx, t, n, fn) {
  const h = K.H / n;
  for (let i = 0; i < n; i++) {
    ctx.save(); ctx.beginPath(); ctx.rect(0, i * h, K.W, h); ctx.clip(); ctx.translate(0, i * h);
    const g = ctx.createLinearGradient(0, 0, 0, h * 0.62); g.addColorStop(0, '#f1e2c8'); g.addColorStop(1, '#dcc29a'); ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, h * 0.62);
    K.blur(ctx, 8, c => K.rrect(c, 120 + i * 90, h * 0.12, 200, h * 0.32, 14, '#d8efff', 0));
    const f = ctx.createLinearGradient(0, h * 0.62, 0, h); f.addColorStop(0, '#c08a5a'); f.addColorStop(1, '#7a4f2e'); ctx.fillStyle = f; ctx.fillRect(0, h * 0.62, K.W, h * 0.38);
    const bx = WALL_X, bt = h * 0.08; const bg = ctx.createLinearGradient(bx, 0, bx + 150, 0); bg.addColorStop(0, '#a3adbb'); bg.addColorStop(1, '#7b8595');
    ctx.fillStyle = bg; ctx.fillRect(bx, bt, 150, h - bt); ctx.fillStyle = '#c3cad4'; ctx.fillRect(bx, bt, 150, 18);
    fn(i, h);
    ctx.restore();
    if (i) K.rrect(ctx, -10, i * h - 7, K.W + 20, 14, 0, '#1d1b22', 0);
  }
}
const LS = n => (n === 4 ? 0.56 : 1.0); // walker scale per lane count
function s4(ctx, t) {
  lanes(ctx, t, 2, (i, h) => walker(ctx, t, V[2 + i], { x0: 60, x1: WALL_X - 140 * LS(2), tStop: 2.45 + i * 0.1, s: LS(2), y: h - 50, bonk: true, n: 3 + i }));
}
function s5(ctx, t, S) {
  const stop = Math.min(3.2, S.dur * 0.55);
  lanes(ctx, t, 2, (i, h) => { const x = walker(ctx, t, V[2 + i], { x0: 60, x1: WALL_X - 360, tStop: stop + i * 0.2, s: LS(2), y: h - 50, n: 3 + i });
    waves(ctx, x + 90, h - 70, t, 1, '#ff9b3d', 3, 0.45);
    if (i === 0) { K.rrect(ctx, 60, 50, 190, 215, 16, '#ffffff', 8); K.rrect(ctx, 60, 50, 190, 60, 16, '#d23c3c', 8); K.label(ctx, String(Math.round(K.lerp(1, 7, K.seg(t, 0, 1.6)))), 155, 190, { size: 100, bg: false }); } });
}
function s6(ctx, t, S) {
  const cover = K.seg(t, 0.2, 0.9) > 0.5 ? '#e7d9c2' : null, stop = Math.min(3.6, S.dur * 0.6);
  lanes(ctx, t, 4, (i, h) => walker(ctx, t, V[i], { x0: 40 + i * 30, x1: WALL_X - 260, tStop: stop + i * 0.15, s: LS(4), y: h - 28, n: i + 1, extra: { veil: cover } }));
}
function s7(ctx, t, S) {
  const plug = K.seg(t, 0.2, 0.8) > 0.5;
  lanes(ctx, t, 4, (i, h) => walker(ctx, t, V[i], { x0: 40 + i * 30, x1: WALL_X - 80, tStop: 2.55 + i * 0.08, s: LS(4), y: h - 28, bonk: true, n: i + 1, extra: { earplugs: plug } }));
}
function s8(ctx, t, S) {
  const g = ctx.createLinearGradient(0, 0, 0, K.H); g.addColorStop(0, '#0f2240'); g.addColorStop(1, '#1d3d66'); ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H);
  K.box(ctx, 900, 1800, 120, 1400, 100, '#8f99a8');
  const fy = 1760, hx = 330, s = 1.05;
  K.person(ctx, { ...V[2], x: hx, y: fy, s, t, blindfold: BAND, mood: 'determined', walk: K.seg(t, 0, 0.8) < 1 ? t * 7 : null, armL: 0.5, armR: 0.5 });
  // footstep sound going out (orange) ...
  const step = K.seg(t, 0.3, S.dur * 0.35, 'lin'); waves(ctx, hx + 80, fy - 20, t, 1, '#ff9b3d', 3, 0.9 * (step > 0 ? 1 : 0));
  // ... bounces off the wall and comes back to the ear (teal)
  const back = K.seg(t, S.dur * 0.3, S.dur * 0.6);
  if (back > 0) { ctx.save(); ctx.globalAlpha = back; waves(ctx, 900, fy - 620 * s, t, -1, '#5ff2e0', 3, 0.9); ctx.restore(); }
  // the brain lights up
  const brain = K.seg(t, S.dur * 0.55, S.dur * 0.75, 'back');
  if (brain > 0) { const hy = fy - 585 * s, by = hy - 62 * s; ctx.save(); ctx.shadowColor = '#ffe14a'; ctx.shadowBlur = 70 * brain;
    K.ellipse(ctx, hx, by, 66 * s * brain, 38 * s * brain, '#ffb3c7', 6); ctx.restore();
    K.path(ctx, c => { c.moveTo(hx - 40 * s * brain, by); c.quadraticCurveTo(hx - 15 * s, by - 25 * s * brain, hx, by); c.quadraticCurveTo(hx + 15 * s, by + 25 * s * brain, hx + 40 * s * brain, by); }, null, 5);
  }
  // distance arrow between the person and the wall
  const dist = K.seg(t, S.dur * 0.7, S.dur * 0.85, 'back');
  if (dist > 0) { ctx.save(); ctx.globalAlpha = dist; K.stroke(ctx, [[hx + 150, 1880], [880, 1880]], 12, '#ffe14a'); K.poly(ctx, [[880, 1850], [920, 1880], [880, 1910]], '#ffe14a', 0); K.poly(ctx, [[hx + 150, 1850], [hx + 110, 1880], [hx + 150, 1910]], '#ffe14a', 0); ctx.restore(); }
}
function s9(ctx, t, S) {
  hall(ctx, t);
  K.person(ctx, { ...V[0], x: 120, y: 1640, s: 0.55, t, mood: K.seg(t, 3.2, 3.4) ? 'laugh' : 'smug', lean: K.seg(t, 3.2, 3.4) ? 0.06 * Math.sin(t * 12) : 0 });
  K.person(ctx, { ...SCI, x: 260, y: 1700, s: 0.6, t, mood: K.seg(t, 3.2, 3.4) ? 'laugh' : 'smug', armL: 1.3, elbowL: 0.9, holdL: clipboard, lean: K.seg(t, 3.2, 3.4) ? 0.06 * Math.sin(t * 11) : 0 });
  walker(ctx, t, STUDENT, { x0: 330, x1: WALL_X - 170, tStop: 3.15, s: 0.85, y: 1820, bonk: true, extra: { earplugs: true, ...(t < 3.15 ? { mood: 'smug' } : {}) } });
  if (t > 3.6) K.with(ctx, c => { K.rrect(c, -80, -26, 160, 52, 24, '#f2c9a0', 6); }, { x: WALL_X - 170 - 90 + 120, y: 1820 - 0.85 * 640, rot: -0.3, alpha: K.seg(t, 3.6, 3.9) });
}
