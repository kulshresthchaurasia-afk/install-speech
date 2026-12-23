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
  plainBg(ctx, '#fff1c2', '#ff9f6b');
  K.person(ctx, { ...PPL.boy, x: 540, y: 1780, s: 1.05, t, mood: 'happy', armR: 2.6 + K.wave(t, 2, 0.25), elbowR: 0.4, talk: 0.3 + 0.2 * K.wave(t, 4, 1) });
  numCard(ctx, 'KULMATION', 540, 520, K.seg(t, 0.2, 0.7, 'back'), { size: 110, fill: C.gold, rot: 0 });
  pop(ctx, K.seg(t, 0.9, 1.4, 'back'), 540, 720, c => K.label(c, '+ FOLLOW', 0, 0, { size: 70, fill: C.red, color: '#fff' }));
}
/* Reel 2 (clay): why water in a clay pot (matka) stays cool.
   TRUE: unglazed clay is porous; water seeps to the outer surface and evaporates; evaporation takes latent heat from the pot and the water inside
   (evaporative cooling, the same way sweat cools skin). Works best in dry moving air and shade, poorly in humid air. */
window.STORY = { ...HI, title: 'मटके का पानी ठंडा क्यों?', style: 'clay',
  shots: [
    { text: "न बिजली, न फ्रिज, फिर भी गर्मियों में मटके का पानी ठंडा कैसे रहता है?", draw: m1 },
    { text: "राज़ छुपा है मिट्टी में। मटके की दीवार में हज़ारों बारीक छेद होते हैं।", draw: m2, cam: { from: { z: 1 }, to: { z: 1.12 } } },
    { text: "अंदर का पानी इन छेदों से धीरे धीरे रिसकर, बाहर की सतह तक आ जाता है।", draw: m3, cam: { push: false } },
    { text: "फिर गर्म हवा उस पानी को भाप बनाकर उड़ा देती है।", draw: m4 },
    { text: "पर भाप बनने के लिए गर्मी चाहिए, और वो गर्मी, मटके के अंदर के पानी से ही खिंच जाती है।", draw: m5, cam: { push: false } },
    { text: "हमारा शरीर भी यही करता है। पसीना सूखता है, और हमें ठंडक मिलती है।", draw: m6 },
    { text: "इसीलिए मटका, छाँव और हवादार जगह पर सबसे अच्छा काम करता है।", draw: m7 },
    { text: "पर बरसात की उमस में, जब हवा पहले से गीली हो, तो मटका कम ठंडा कर पाता है।", draw: m8 },
    { text: "हज़ारों साल पुराना ये जुगाड़, आज भी बिना एक पैसे की बिजली के चलता है।", draw: m9 },
    { text: "ऐसी ही अनसुनी कहानियों के लिए, कुलमेशन को फ़ॉलो कीजिए।", draw: cta },
  ] };

const CLAY = '#c4683c';
function matka(ctx, x, y, s = 1, { wet = 0, t = 0 } = {}) {
  K.with(ctx, c => {
    K.ellipse(c, 0, 0, 230, 40, 'rgba(0,0,0,0.18)', 0);
    K.path(c, p => { p.moveTo(-70, -520); p.bezierCurveTo(-90, -440, -260, -420, -240, -250); p.bezierCurveTo(-225, -60, -120, 0, 0, 0); p.bezierCurveTo(120, 0, 225, -60, 240, -250); p.bezierCurveTo(260, -420, 90, -440, 70, -520); p.closePath(); }, CLAY, 9);
    K.rrect(c, -95, -560, 190, 50, 20, K.shade(CLAY, 0.1), 8);
    K.path(c, p => { p.moveTo(-230, -300); p.quadraticCurveTo(0, -250, 230, -300); }, null, 6);
    K.path(c, p => { p.moveTo(-220, -220); p.quadraticCurveTo(0, -170, 220, -220); }, null, 6);
    if (wet > 0) { c.save(); c.globalAlpha = wet; const r = K.rng(3); for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2, rr = r(); K.ellipse(c, Math.cos(a) * 200 * rr, -260 + Math.sin(a) * 200 * rr, 9, 13, '#9fdcff', 0); } c.restore(); }
  }, { x, y, sx: s, sy: s });
}
function steam(ctx, t, x, y, w = 300, a = 0.8) { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 6; i++) { const ph = ((t * 0.6 + i / 6) % 1); ctx.globalAlpha = a * (1 - ph);
  K.circle(ctx, x + (i - 2.5) * w / 6 + Math.sin(t * 2 + i) * 20, y - ph * 380, 26 + ph * 30, '#ffffff', 0); } ctx.restore(); }
function hotDay(ctx, t) { K.sky(ctx, '#ffb347', '#ffe9b0'); K.sun(ctx, 820, 300, 130, '#fff1a0'); K.blur(ctx, 7, c => { K.house(c, 60, 1320, 300, 380, '#e9b97a', '#b5523b'); K.tree(c, 860, 1320, 1.0, '#6a9d4a'); }); K.ground(ctx, 1320, '#d9a860'); }
function m1(ctx, t, S) {
  hotDay(ctx, t); heat(ctx, t, 540, 1280, 5);
  matka(ctx, 720, 1760, 0.75);
  K.person(ctx, { ...PPL.boy, x: 330, y: 1790, s: 0.95, t, mood: K.seg(t, 1.5, 2) > 0.5 ? 'shock' : 'sad', armR: 1.6, elbowR: 1.2, holdR: c => { K.rrect(c, -40, -20, 80, 100, 12, '#d9eef7', 6); } });
  if (t < 1.5) K.sweat(ctx, 400, 1160);
  qmark(ctx, 720, 900, K.seg(t, S.dur * 0.5, S.dur * 0.65, 'back'), t);
}
function wallSection(ctx, t, { seep = 0, wind = 0, heatOut = 0 } = {}) {
  plainBg(ctx, '#ffe3c4', '#f0a070');
  // left: water inside (blue), middle: clay wall with pores, right: hot air outside
  const g = ctx.createLinearGradient(0, 0, 380, 0); g.addColorStop(0, '#2d7fc4'); g.addColorStop(1, '#6fbbf0'); ctx.fillStyle = g; ctx.fillRect(0, 300, 380, 1400);
  K.rrect(ctx, 380, 300, 280, 1400, 0, CLAY, 9);
  const pores = [420, 560, 700, 840, 980, 1120, 1260, 1400, 1540];
  pores.forEach((py, i) => { K.path(ctx, p => { p.moveTo(380, py); p.bezierCurveTo(450, py - 30, 560, py + 40, 660, py + 5); }, null, 14);
    ctx.save(); ctx.strokeStyle = '#3a1d0f'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(380, py); ctx.bezierCurveTo(450, py - 30, 560, py + 40, 660, py + 5); ctx.stroke(); ctx.restore();
    if (seep > 0) { const u = ((t * 0.5 + i * 0.13) % 1) * seep; const bx = K.lerp(380, 700, u); K.circle(ctx, bx, py + Math.sin(u * 6) * 15, 14, '#7fd0ff', 4); } });
  if (wind > 0) { ctx.save(); ctx.globalAlpha = wind; for (let i = 0; i < 4; i++) { const yy = 500 + i * 300, off = (t * 400 + i * 120) % 500; K.stroke(ctx, [[1080 - off, yy], [960 - off, yy]], 10, '#ffffff'); } ctx.restore(); steam(ctx, t, 820, 1200, 260, wind); }
  if (heatOut > 0) pores.forEach((py, i) => { if (i % 2) return; arrow(ctx, 300, py + 60, 120, py + 60, 0, C.red); });
}
function m2(ctx, t, S) {
  plainBg(ctx, '#ffe3c4', '#f0a070');
  matka(ctx, 540, 1750, 1.2);
  const z = K.seg(t, S.dur * 0.35, S.dur * 0.6, 'back');
  pop(ctx, z, 760, 760, c => { K.circle(c, 0, 0, 230, CLAY, 10); const r = K.rng(5); for (let i = 0; i < 34; i++) { const a = r() * 6.28, rr = r() * 190; K.circle(c, Math.cos(a) * rr, Math.sin(a) * rr, 8 + r() * 10, '#5a2a14', 0); } });
  if (z > 0) K.stroke(ctx, [[600, 1250], [700, 960]], 8, C.ink);
}
function m3(ctx, t, S) { wallSection(ctx, t, { seep: K.seg(t, 0.3, 1.2) }); }
function m4(ctx, t, S) { wallSection(ctx, t, { seep: 1, wind: K.seg(t, 0.3, 1.0) }); K.sun(ctx, 950, 250, 100, '#fff1a0'); }
function m5(ctx, t, S) {
  wallSection(ctx, t, { seep: 1, wind: 1 });
  const u = K.seg(t, 0.8, S.dur * 0.6);
  [500, 900, 1300].forEach((y, i) => arrow(ctx, 150, y, 760, y - 120, K.clamp(u * 1.3 - i * 0.15), C.red, 20));
  const cold = K.seg(t, S.dur * 0.55, S.dur * 0.8);
  if (cold > 0) { ctx.save(); ctx.globalAlpha = cold * 0.5; ctx.fillStyle = '#bff0ff'; ctx.fillRect(0, 300, 380, 1400); ctx.restore(); numCard(ctx, '❄', 190, 1000, cold, { size: 150, fill: '#e8faff' }); }
}
function m6(ctx, t, S) {
  hotDay(ctx, t);
  K.person(ctx, { ...PPL.man, x: 540, y: 1800, s: 1.15, t, mood: K.seg(t, S.dur * 0.5, S.dur * 0.6) > 0.5 ? 'happy' : 'sad', armL: 0.3, armR: 0.3 });
  const r = K.rng(9); for (let i = 0; i < 6; i++) { const x = 440 + r() * 200, y = 1100 + r() * 300; K.ellipse(ctx, x, y, 10, 15, '#9fdcff', 4); }
  if (t > S.dur * 0.3) steam(ctx, t, 540, 1050, 300, 0.7);
  const w = K.seg(t, S.dur * 0.4, S.dur * 0.6); if (w > 0) for (let i = 0; i < 4; i++) { const off = (t * 500 + i * 140) % 600; ctx.globalAlpha = w; K.stroke(ctx, [[1080 - off, 900 + i * 180], [960 - off, 900 + i * 180]], 10, '#ffffff'); ctx.globalAlpha = 1; }
}
function m7(ctx, t, S) {
  dayBg(ctx, t, { ground: '#c9a46a', gy: 1380 });
  K.blur(ctx, 0, c => {});
  K.tree(ctx, 280, 1500, 1.6, '#4f9d4a');
  K.ellipse(ctx, 380, 1830, 340, 60, 'rgba(0,0,0,0.18)', 0);
  matka(ctx, 420, 1800, 0.7, { wet: 1 });
  for (let i = 0; i < 4; i++) { const off = (t * 450 + i * 150) % 700; K.stroke(ctx, [[1080 - off, 1300 + i * 120], [940 - off, 1300 + i * 120]], 10, 'rgba(255,255,255,0.9)'); }
  steam(ctx, t, 420, 1350, 280, 0.6);
  tick(ctx, 820, 600, K.seg(t, S.dur * 0.5, S.dur * 0.65, 'back'));
}
function m8(ctx, t, S) {
  K.sky(ctx, '#6d7f92', '#b7c2cc'); K.clouds(ctx, t, 4, 4, 150, 600, '#8e9aa6'); K.rain(ctx, t, 140, 0.5);
  K.ground(ctx, 1380, '#8a7a5a');
  matka(ctx, 540, 1800, 0.8, { wet: 1 });
  steam(ctx, t, 540, 1300, 260, 0.15);
  cross(ctx, 820, 620, K.seg(t, S.dur * 0.5, S.dur * 0.65, 'back'));
}
function m9(ctx, t, S) {
  room2(ctx, '#f3e1c4', '#b98a5a', 1350);
  K.rrect(ctx, 600, 300, 300, 380, 16, '#bfe6ff', 9); K.stroke(ctx, [[750, 300], [750, 680]], 8, C.ink);
  matka(ctx, 760, 1720, 0.75);
  K.person(ctx, { ...PPL.old, x: 300, y: 1800, s: 1.0, t, mood: 'happy', armR: 1.2, elbowR: 0.9 });
  K.person(ctx, { ...PPL.boy, x: 560, y: 1840, s: 0.7, t, mood: 'laugh', armL: 2.5, elbowL: 0.4 });
  numCard(ctx, '₹ 0', 540, 450, K.seg(t, S.dur * 0.5, S.dur * 0.65, 'back'), { size: 130, fill: C.gold });
}
