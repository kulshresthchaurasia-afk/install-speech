/* Shared helpers for the Kulmation reels (concatenated before each story file). */
const HI = { lang: 'hi-IN', voiceHints: ['Madhur', 'Hemant', 'Google हिन्दी', 'Swara', 'Hindi'], rate: 1.0, captions: false };
const C = { ink: '#1d1b22', gold: '#ffd34d', red: '#e0303a', teal: '#5ff2e0', orange: '#ff9b3d', white: '#ffffff', green: '#3fbf6b', blue: '#2f86e0' };
const PPL = {
  boy:   { skin: '#c98d5e', body: '#17a2a2', legs: '#2b3550', hair: '#1d1410' },
  man:   { skin: '#b5764a', body: '#d9d2c3', legs: '#efe8da', hair: '#1d1410', moustache: true },
  sahib: { skin: '#f0c8a4', body: '#2f3b55', legs: '#2a2a33', hair: '#9a6a3a', moustache: true },
  lady:  { skin: '#c98d5e', body: '#c0392b', legs: '#c0392b', hair: '#1d1410' },
  old:   { skin: '#a8714d', body: '#e9e1cf', legs: '#e9e1cf', hair: '#e8e8e8', beard: true, dhoti: true },
};
function dayBg(ctx, t, { top = '#7ec8f2', bot = '#d8f0ff', ground = '#c9a46a', gy = 1380, hills = '#8fbf7a', seed = 3, clouds = true } = {}) {
  K.sky(ctx, top, bot); K.sun(ctx, 860, 330, 90);
  if (clouds) K.clouds(ctx, t, seed, 3, 200, 600);
  K.blur(ctx, 6, c => K.hills(c, gy - 60, hills, seed, 70));
  K.ground(ctx, gy, ground);
}
function nightBg(ctx, t, { top = '#0b1733', bot = '#22406e', stars = true, seed = 5 } = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, K.H); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H);
  if (stars) { const r = K.rng(seed); for (let i = 0; i < 70; i++) { const x = r() * K.W, y = r() * 1100, a = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.5 + i)); ctx.globalAlpha = a; K.circle(ctx, x, y, 2 + r() * 3, '#ffffff', 0); } ctx.globalAlpha = 1; }
}
function plainBg(ctx, a = '#ffe7a8', b = '#ff9f6b') { const g = ctx.createRadialGradient(540, 900, 80, 540, 900, 1200); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H); }
function sea(ctx, t, y = 1250, col = '#2a7fc0') {
  const g = ctx.createLinearGradient(0, y, 0, K.H); g.addColorStop(0, col); g.addColorStop(1, K.shade(col, -0.35)); ctx.fillStyle = g; ctx.fillRect(0, y, K.W, K.H - y);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let r = 0; r < 6; r++) { const yy = y + 60 + r * 110, off = (t * 60 * (r % 2 ? 1 : -1)) % 240; for (let x = -240 + off; x < K.W + 240; x += 240) { ctx.beginPath(); ctx.arc(x, yy, 40, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); } }
  ctx.restore();
}
function ship(ctx, x, y, s, t, { hull = '#7a4a2a', sail = '#f6efe0', flag = '#e0303a' } = {}) {
  K.with(ctx, c => {
    const bob = K.wave(t, 0.6, 8);
    c.translate(0, bob); c.rotate(K.wave(t, 0.5, 0.03));
    K.stroke(c, [[0, -40], [0, -520]], 14, '#5a3a22');
    K.stroke(c, [[-160, -40], [-160, -400]], 12, '#5a3a22');
    K.path(c, p => { p.moveTo(10, -500); p.quadraticCurveTo(200, -330, 10, -140); p.closePath(); }, sail, 7);
    K.path(c, p => { p.moveTo(-150, -380); p.quadraticCurveTo(-10, -250, -150, -110); p.closePath(); }, sail, 7);
    K.poly(c, [[0, -520], [70, -500], [0, -480]], flag, 5);
    K.poly(c, [[-330, -40], [300, -40], [230, 60], [-270, 60]], hull, 8);
    K.rrect(c, -300, -60, 600, 26, 8, K.shade(hull, 0.2), 6);
    [-180, -60, 60, 180].forEach(px => K.circle(c, px, 10, 14, '#2a1a10', 4));
  }, { x, y, sx: s, sy: s });
}
function iceBlock(ctx, x, y, w, h, melt = 0) {
  const hh = h * (1 - melt * 0.6);
  K.box(ctx, x, y, w, hh, w * 0.3, '#bfe9ff');
  ctx.save(); ctx.globalAlpha = 0.7; K.stroke(ctx, [[x + w * 0.2, y - hh * 0.8], [x + w * 0.45, y - hh * 0.55]], 8, '#ffffff'); ctx.restore();
  if (melt > 0) K.ellipse(ctx, x + w / 2, y + 10, w * (0.6 + melt * 0.5), 18 + melt * 10, 'rgba(120,200,255,0.6)', 0);
}
function pop(ctx, a, x, y, fn, rot = 0) { if (a > 0) K.with(ctx, fn, { x, y, sx: a, sy: a, rot }); }
function numCard(ctx, text, x, y, a, { size = 110, fill = C.gold, rot = -0.05 } = {}) { if (a > 0) K.with(ctx, c => K.label(c, text, 0, 0, { size, fill }), { x, y, sx: a, sy: a, rot }); }
function arrow(ctx, x1, y1, x2, y2, u, col = C.red, w = 18) {
  if (u <= 0) return; const x = K.lerp(x1, x2, u), y = K.lerp(y1, y2, u); K.stroke(ctx, [[x1, y1], [x, y]], w, col);
  const a = Math.atan2(y2 - y1, x2 - x1); K.poly(ctx, [[x + Math.cos(a) * 30, y + Math.sin(a) * 30], [x + Math.cos(a + 2.4) * 40, y + Math.sin(a + 2.4) * 40], [x + Math.cos(a - 2.4) * 40, y + Math.sin(a - 2.4) * 40]], col, 0);
}
function tick(ctx, x, y, a) { pop(ctx, a, x, y, c => { K.circle(c, 0, 0, 100, C.green, 9); K.stroke(c, [[-45, 0], [-12, 38], [50, -38]], 20, '#fff'); }); }
function cross(ctx, x, y, a) { pop(ctx, a, x, y, c => { K.circle(c, 0, 0, 100, C.red, 9); K.stroke(c, [[-40, -40], [40, 40]], 20, '#fff'); K.stroke(c, [[40, -40], [-40, 40]], 20, '#fff'); }); }
function qmark(ctx, x, y, a, t) { pop(ctx, a, x, y + K.wave(t, 1.5, 10), c => K.label(c, '?', 0, 0, { size: 160, fill: C.gold })); }
function heat(ctx, t, x, y, n = 3, col = 'rgba(255,140,60,0.7)') { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const xx = x + (i - (n - 1) / 2) * 60, ph = t * 3 + i; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const yy = y - k * 22; const px = xx + Math.sin(ph + k * 0.9) * 12; k ? ctx.lineTo(px, yy) : ctx.moveTo(px, yy); } ctx.stroke(); } ctx.restore(); }
function room2(ctx, wall = '#e9dcc6', floor = '#a07a55', fy = 1300) {
  const g = ctx.createLinearGradient(0, 0, 0, fy); g.addColorStop(0, wall); g.addColorStop(1, K.shade(wall, -0.12)); ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, fy);
  const f = ctx.createLinearGradient(0, fy, 0, K.H); f.addColorStop(0, floor); f.addColorStop(1, K.shade(floor, -0.3)); ctx.fillStyle = f; ctx.fillRect(0, fy, K.W, K.H - fy);
}
function table(ctx, x, y, w, col = '#8a5a34') { K.rrect(ctx, x, y, w, 40, 10, col, 8); K.rrect(ctx, x + 30, y + 40, 30, 300, 6, K.shade(col, -0.15), 7); K.rrect(ctx, x + w - 60, y + 40, 30, 300, 6, K.shade(col, -0.15), 7); }
function paperSheet(ctx, x, y, w, h, rot = 0, lines = 6, col = '#fbf6e8') { K.with(ctx, c => { K.rrect(c, -w / 2, -h / 2, w, h, 8, col, 7); for (let i = 0; i < lines; i++) K.stroke(c, [[-w / 2 + 30, -h / 2 + 50 + i * (h - 80) / lines], [w / 2 - 30 - (i % 3) * 40, -h / 2 + 50 + i * (h - 80) / lines]], 6, '#6b6b7a'); }, { x, y, rot }); }
function cta(ctx, t, S) {
  if (['xray', 'ascii', 'lofi'].includes(K.styleName)) nightBg(ctx, t); else plainBg(ctx, '#fff1c2', '#ff9f6b');
  K.person(ctx, { ...PPL.boy, x: 540, y: 1780, s: 1.05, t, mood: 'happy', armR: 2.6 + K.wave(t, 2, 0.25), elbowR: 0.4, talk: 0.3 + 0.2 * K.wave(t, 4, 1) });
  numCard(ctx, 'KULMATION', 540, 520, K.seg(t, 0.2, 0.7, 'back'), { size: 110, fill: C.gold, rot: 0 });
  pop(ctx, K.seg(t, 0.9, 1.4, 'back'), 540, 720, c => K.label(c, '+ FOLLOW', 0, 0, { size: 70, fill: C.red, color: '#fff' }));
}
/* Reel 4 (paper): palm-leaf manuscripts.
   TRUE: before paper was common in India, texts were written on dried palm leaves; leaves were cut, boiled and dried; in the south letters were
   incised with an iron stylus, then rubbed with lampblack/soot and oil so the ink stayed in the grooves; leaves were holed, strung on a cord
   and kept between wooden boards; with care they last centuries; many survive in libraries, museums and temples. The rounded shapes of
   several South Indian scripts are widely believed to come from avoiding straight cuts that would split the leaf along its grain. */
window.STORY = { ...HI, title: 'काग़ज़ से पहले की किताबें', style: 'paper',
  shots: [
    { text: "काग़ज़ आने से पहले, भारत में किताबें पेड़ के पत्तों पर लिखी जाती थीं, और कुछ आज भी सलामत हैं!", draw: p1 },
    { text: "ताड़ के पत्तों को काटा जाता, फिर उबालकर धूप में सुखाया जाता।", draw: p2 },
    { text: "दक्षिण भारत में, लोहे की नुकीली कलम से, अक्षर पत्ते पर खुरचे जाते थे।", draw: p3, cam: { from: { z: 1 }, to: { z: 1.1 } } },
    { text: "पर खरोंच तो ठीक से दिखती नहीं थी! तो पत्ते पर कालिख और तेल मला जाता।", draw: p4 },
    { text: "पोंछने पर कालिख सिर्फ़ खरोंचों में रह जाती, और अक्षर चमक उठते।", draw: p5, cam: { push: false } },
    { text: "फिर पत्तों में छेद करके धागा पिरोया जाता, और लकड़ी के दो पट्टों के बीच बाँध दिया जाता।", draw: p6 },
    { text: "माना जाता है, इसीलिए कई दक्षिण भारतीय लिपियाँ गोल हैं, सीधी लकीर से पत्ता फट सकता था!", draw: p7 },
    { text: "सही देखभाल मिले, तो ये पत्ते सैकड़ों साल तक चल जाते हैं।", draw: p8 },
    { text: "आज भी हज़ारों ताड़पत्र पांडुलिपियाँ, संग्रहालयों और मंदिरों में संभालकर रखी हैं।", draw: p9 },
    { text: "ऐसी ही अनसुनी कहानियों के लिए, कुलमेशन को फ़ॉलो कीजिए।", draw: cta },
  ] };

const LEAF = '#e6c77a', SCRIBE = { skin: '#a8714d', body: '#f2ead8', legs: '#f2ead8', hair: '#1d1410', dhoti: true, moustache: true };
function palm(ctx, x, y, s = 1, t = 0) { K.with(ctx, c => {
  K.path(c, p => { p.moveTo(-18, 0); p.quadraticCurveTo(-30, -400, 0, -800); p.lineTo(24, -800); p.quadraticCurveTo(0, -400, 18, 0); p.closePath(); }, '#8a6a44', 7);
  for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * 0.42 + K.wave(t, 0.5, 0.04, i); c.save(); c.translate(10, -800); c.rotate(a);
    K.path(c, p => { p.moveTo(0, 0); p.quadraticCurveTo(170, -60, 330, 40); p.quadraticCurveTo(170, 20, 0, 0); }, '#3f8f4a', 6); c.restore(); } }, { x, y, sx: s, sy: s }); }
function leaf(ctx, x, y, w = 760, h = 120, { cut = 0, ink = 0, wiped = 0, hole = false, rot = 0, col = LEAF } = {}) {
  K.with(ctx, c => {
    K.rrect(c, -w / 2, -h / 2, w, h, h / 2.2, col, 7);
    for (let i = 1; i < 4; i++) K.stroke(c, [[-w / 2 + 30, -h / 2 + i * h / 4], [w / 2 - 30, -h / 2 + i * h / 4]], 2, 'rgba(120,80,30,0.25)');
    if (hole) { K.circle(c, -w * 0.22, 0, 12, '#5a3a22', 4); K.circle(c, w * 0.22, 0, 12, '#5a3a22', 4); }
    if (cut > 0) { c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w * cut, h); c.clip();
      const col2 = K.mix('#b8975a', '#1d1b22', Math.max(ink * 0.4, wiped));
      for (let k = 0; k < 9; k++) { const cx = -w / 2 + 60 + k * (w - 120) / 9; c.strokeStyle = col2; c.lineWidth = 6; c.beginPath(); c.arc(cx, 0, 26, 0.3, Math.PI * 1.7); c.stroke(); c.beginPath(); c.arc(cx + 20, 8, 14, Math.PI, Math.PI * 2.4); c.stroke(); } c.restore(); }
    if (ink > 0) { c.save(); c.globalAlpha = ink * (1 - wiped) * 0.9; K.rrect(c, -w / 2, -h / 2, w, h, h / 2.2, '#2a2420', 0); c.restore(); }
  }, { x, y, rot });
}
function p1(ctx, t, S) {
  plainBg(ctx, '#fbe9c6', '#e2a866');
  const open = K.seg(t, 0.4, 1.4, 'back');
  K.rrect(ctx, 140, 1500, 800, 70, 14, '#7a4a2a', 8);
  for (let i = 0; i < 6; i++) leaf(ctx, 540, 1460 - i * 26 - open * i * 120, 760, 110, { cut: 1, wiped: 1, hole: true, rot: (i - 2.5) * 0.02 * open });
  K.rrect(ctx, 140, 1380 - open * 820, 800, 70, 14, '#7a4a2a', 8);
  numCard(ctx, '?', 540, 300, K.seg(t, S.dur * 0.3, S.dur * 0.45, 'back'), { size: 130, fill: '#fff' });
}
function p2(ctx, t, S) {
  dayBg(ctx, t, { ground: '#d8b878', gy: 1400, hills: '#9fbf7a' });
  palm(ctx, 220, 1450, 1.1, t);
  K.ellipse(ctx, 700, 1650, 220, 40, '#2a2a33', 0); K.rrect(ctx, 520, 1430, 360, 230, 30, '#5a5a66', 8);
  for (let i = 0; i < 4; i++) { const ph = (t * 0.7 + i / 4) % 1; ctx.save(); ctx.globalAlpha = 0.7 * (1 - ph); K.circle(ctx, 640 + i * 40, 1400 - ph * 300, 30 + ph * 30, '#ffffff', 0); ctx.restore(); }
  for (let i = 0; i < 3; i++) { const a = K.seg(t, S.dur * 0.5 + i * 0.3, S.dur * 0.65 + i * 0.3, 'back'); if (a > 0) leaf(ctx, 700, 1820 - i * 60, 460 * a, 70, { rot: -0.03 }); }
  heat(ctx, t, 700, 1760, 4, 'rgba(255,200,80,0.7)');
}
function p3(ctx, t, S) {
  plainBg(ctx, '#fbe9c6', '#e2a866');
  const u = K.seg(t, 0.6, S.dur * 0.95, 'lin');
  leaf(ctx, 540, 1100, 900, 200, { cut: u });
  const sx = K.lerp(140, 980, u);
  K.with(ctx, c => { K.rrect(c, -14, -320, 28, 340, 10, '#8f99a8', 6); K.poly(c, [[-14, 20], [14, 20], [0, 70]], '#5a606a', 5); }, { x: sx, y: 1080 + K.wave(t, 6, 10), rot: 0.35 });
  K.person(ctx, { ...SCRIBE, x: 540, y: 1900, s: 0.75, t, mood: 'determined', look: (u - 0.5) * 2 });
}
function p4(ctx, t, S) {
  plainBg(ctx, '#fbe9c6', '#e2a866');
  const ink = K.seg(t, S.dur * 0.45, S.dur * 0.85);
  leaf(ctx, 540, 1100, 900, 200, { cut: 1, ink });
  qmark(ctx, 540, 600, K.seg(t, 0.4, 0.9, 'back') * (1 - ink), t);
  K.with(ctx, c => { K.rrect(c, -110, -40, 220, 80, 40, '#2a2420', 7); }, { x: K.lerp(140, 940, ink), y: 1000, rot: -0.1 });
  K.ellipse(ctx, 220, 1600, 110, 40, '#2a2420', 7); K.rrect(ctx, 760, 1500, 140, 160, 30, '#e0c060', 7);
}
function p5(ctx, t, S) {
  plainBg(ctx, '#fbe9c6', '#e2a866');
  const w = K.seg(t, 0.4, S.dur * 0.7);
  leaf(ctx, 540, 1100, 900, 200, { cut: 1, ink: 1, wiped: w });
  K.with(ctx, c => { K.rrect(c, -120, -70, 240, 140, 30, '#f4f4f4', 7); }, { x: K.lerp(140, 940, w), y: 1180, rot: 0.1 });
  if (w > 0.95) K.sparks(ctx, 540, 1100, S.dur * 0.7, t, 4, 16, C.gold);
}
function p6(ctx, t, S) {
  plainBg(ctx, '#fbe9c6', '#e2a866');
  const n = 7, stack = K.seg(t, 0.3, S.dur * 0.5);
  for (let i = 0; i < n; i++) { const a = K.clamp(stack * n - i); if (a > 0) leaf(ctx, 540, 1400 - i * 30, 800, 110, { cut: 1, wiped: 1, hole: true }); }
  const tie = K.seg(t, S.dur * 0.5, S.dur * 0.8);
  if (tie > 0) { K.rrect(ctx, 120, 1460, 840, 70, 14, '#7a4a2a', 8); K.rrect(ctx, 120, 1200 - 0, 840, 70, 14, '#7a4a2a', 8);
    [-176, 176].forEach(dx => K.stroke(ctx, [[540 + dx, 1180], [540 + dx, K.lerp(1180, 1560, tie)]], 10, '#c0392b')); }
}
function p7(ctx, t, S) {
  plainBg(ctx, '#fbe9c6', '#e2a866');
  // straight cut along the grain splits the leaf; a round letter does not
  const a = K.seg(t, 0.4, 1.4); leaf(ctx, 540, 700, 860, 200);
  K.stroke(ctx, [[260, 640], [K.lerp(260, 820, a), 640]], 10, '#5a3a22');
  const split = K.seg(t, 1.4, 1.8, 'back'); if (split > 0) { K.stroke(ctx, [[260, 650], [820, 650]], 6 + split * 10, '#fbe9c6'); cross(ctx, 900, 480, split); }
  const b = K.seg(t, S.dur * 0.45, S.dur * 0.85); leaf(ctx, 540, 1300, 860, 200);
  ctx.save(); ctx.strokeStyle = '#2a2420'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  for (let k = 0; k < 4; k++) { const cx = 300 + k * 160; ctx.beginPath(); ctx.arc(cx, 1300, 50, 0, Math.PI * 2 * K.clamp(b * 4 - k)); ctx.stroke(); }
  ctx.restore(); tick(ctx, 900, 1080, K.seg(t, S.dur * 0.85, S.dur * 0.95, 'back'));
}
function p8(ctx, t, S) {
  plainBg(ctx, '#f3e0bc', '#c98e55');
  const yr = Math.round(K.lerp(1500, 2025, K.seg(t, 0.4, S.dur * 0.85, 'inOut')));
  numCard(ctx, String(yr), 540, 520, 1, { size: 150, fill: '#fff' });
  for (let i = 0; i < 5; i++) leaf(ctx, 540, 1350 - i * 26, 760, 110, { cut: 1, wiped: 1, hole: true, col: K.mix(LEAF, '#b88a4a', K.seg(t, 0.4, S.dur)) });
  K.rrect(ctx, 140, 1390, 800, 70, 14, '#7a4a2a', 8);
}
function p9(ctx, t, S) {
  room2(ctx, '#efe2c8', '#9a7a5a', 1400);
  for (let r = 0; r < 4; r++) { K.rrect(ctx, 100, 420 + r * 260, 880, 26, 6, '#7a4a2a', 6);
    for (let k = 0; k < 4; k++) { const a = K.seg(t, 0.2 + (r * 4 + k) * 0.12, 0.5 + (r * 4 + k) * 0.12, 'back'); if (a > 0) K.with(ctx, c => { K.rrect(c, -90, -70, 180, 70, 10, '#7a4a2a', 6); K.rrect(c, -86, -50, 172, 30, 6, LEAF, 4); }, { x: 220 + k * 215, y: 420 + r * 260, sx: a }); } }
  K.person(ctx, { ...PPL.boy, x: 540, y: 1860, s: 0.8, t, mood: 'shock', armL: 2.4, elbowL: 0.4 });
}
