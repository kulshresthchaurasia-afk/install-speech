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
/* Reel 5 (pencil): measuring Everest; Radhanath Sikdar.
   TRUE: the Great Trigonometrical Survey of India measured the Himalaya from the plains with theodolites (over 100 miles away, Nepal closed
   to surveyors). Radhanath Sikdar, a Bengali mathematician and "computer" of the Survey, computed in 1852 that Peak XV was the highest;
   announced in 1856 at 29,002 ft (the commonly told story: 29,000 measured, 2 ft added so it would not look like a round guess).
   Named in 1865 after George Everest, former Surveyor General, who had objected to the use of his name. Today's figure: 8,848.86 m (2020). */
window.STORY = { ...HI, title: 'एवरेस्ट को किसने नापा?', style: 'pencil',
  shots: [
    { text: "दुनिया की सबसे ऊँची चोटी किसने ढूँढी? एक भारतीय गणितज्ञ ने, जो कभी उस पहाड़ पर गया ही नहीं!", draw: e1 },
    { text: "अठारह सौ पचास के दशक में, अंग्रेज़ पूरे भारत को त्रिकोणों में बाँटकर नाप रहे थे।", draw: e2 },
    { text: "नेपाल में घुसने की इजाज़त नहीं थी, तो हिमालय की चोटियाँ, सौ मील दूर मैदानों से नापी गईं।", draw: e3 },
    { text: "उन नापों का भारी हिसाब किया, कलकत्ता के गणितज्ञ राधानाथ सिकदर ने।", draw: e4 },
    { text: "अठारह सौ बावन में, उन्होंने पाया कि पीक फ़िफ़्टीन नाम की चोटी, दुनिया में सबसे ऊँची है।", draw: e5, cam: { from: { z: 1 }, to: { z: 1.1 } } },
    { text: "कहते हैं, हिसाब ठीक उनतीस हज़ार फ़ीट आया, तो उसमें दो फ़ीट जोड़ दिए गए, ताकि लोग अंदाज़ा न समझें!", draw: e6 },
    { text: "बाद में चोटी का नाम रखा गया जॉर्ज एवरेस्ट पर, जो ख़ुद इस नाम के ख़िलाफ़ थे।", draw: e7 },
    { text: "आज की नाप है, आठ हज़ार आठ सौ अड़तालीस मीटर, यानी उस पुराने हिसाब के बेहद क़रीब।", draw: e8 },
    { text: "तो अगली बार एवरेस्ट सुनें, तो राधानाथ सिकदर को भी याद कीजिए।", draw: e9 },
    { text: "ऐसी ही अनसुनी कहानियों के लिए, कुलमेशन को फ़ॉलो कीजिए।", draw: cta },
  ] };

const SIKDAR = { skin: '#b5764a', body: '#f2ead8', legs: '#f2ead8', hair: '#1d1410', moustache: true, dhoti: true };
const EVEREST = { ...PPL.sahib, hair: '#d8d8d8', beard: true, body: '#7a2a2a' };
function peaks(ctx, y = 1100, hi = 0, snow = '#ffffff') {
  const P = [[0, y], [120, y - 260], [230, y - 120], [360, y - 380], [470, y - 200], [560, y - 560 - hi * 80], [660, y - 240], [800, y - 420], [930, y - 180], [1080, y - 300], [1080, y + 60], [0, y + 60]];
  K.poly(ctx, P, '#8a93a6', 0);
  [[360, y - 380], [560, y - 560 - hi * 80], [800, y - 420]].forEach(([x, py]) => K.poly(ctx, [[x, py], [x - 70, py + 110], [x - 20, py + 90], [x + 20, py + 120], [x + 70, py + 100]], snow, 0));
  return [560, y - 560 - hi * 80];
}
function theodolite(ctx, x, y, s = 1, rot = -0.2) { K.with(ctx, c => {
  K.stroke(c, [[0, 0], [-90, 260]], 10, '#6b4a2a'); K.stroke(c, [[0, 0], [90, 260]], 10, '#6b4a2a'); K.stroke(c, [[0, 0], [0, 270]], 10, '#6b4a2a');
  K.rrect(c, -50, -60, 100, 60, 10, '#b58a3a', 6); c.rotate(rot); K.rrect(c, -20, -120, 160, 50, 20, '#3a3f4a', 6); }, { x, y, sx: s, sy: s }); }
function e1(ctx, t, S) {
  K.sky(ctx, '#bcd8ef', '#f4f7fb'); const top = peaks(ctx, 1250, K.seg(t, 0.3, 1.2));
  numCard(ctx, '1', top[0], top[1] - 120, K.seg(t, 0.6, 1.1, 'back'), { size: 110, fill: C.gold });
  K.ground(ctx, 1500, '#a7b28a');
  K.person(ctx, { ...SIKDAR, x: 300, y: 1850, s: 1.0, t, mood: 'smug', armR: 2.5, elbowR: 0.3, holdR: c => K.stroke(c, [[0, 0], [0, -120]], 10, '#3a3f4a') });
  cross(ctx, 820, 1500, K.seg(t, S.dur * 0.6, S.dur * 0.75, 'back'));
}
function e2(ctx, t, S) {
  K.sky(ctx, '#e6eef5', '#fbfbf6');
  const pts = [[200, 1700], [540, 1650], [880, 1720], [380, 1300], [720, 1280], [540, 900], [260, 960], [860, 950], [420, 560], [700, 520]];
  const tri = [[0, 1, 3], [1, 2, 4], [1, 3, 4], [3, 4, 5], [3, 5, 6], [4, 5, 7], [5, 6, 8], [5, 8, 9], [5, 7, 9]];
  tri.forEach((tr, i) => { const a = K.seg(t, 0.3 + i * 0.35, 0.8 + i * 0.35); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
    K.poly(ctx, tr.map(k => pts[k]), 'rgba(255,200,120,0.25)', 6); ctx.restore(); });
  pts.forEach(([x, y]) => K.circle(ctx, x, y, 14, C.red, 5));
  numCard(ctx, '1850', 540, 260, K.seg(t, 0.2, 0.6, 'back'), { size: 110, fill: '#fff' });
}
function e3(ctx, t, S) {
  K.sky(ctx, '#bcd8ef', '#f4f7fb'); peaks(ctx, 900);
  K.ground(ctx, 1150, '#c2c68f');
  theodolite(ctx, 640, 1560, 1.0);
  K.person(ctx, { ...PPL.sahib, x: 360, y: 1820, s: 0.9, t, mood: 'determined', armR: 1.5, elbowR: 0.4 });
  const a = K.seg(t, 0.6, 1.6); ctx.save(); ctx.setLineDash([30, 22]); K.stroke(ctx, [[720, 1430], [K.lerp(720, 560, a), K.lerp(1430, 340, a)]], 6, C.red); ctx.restore();
  numCard(ctx, '100 mi', 830, 1300, K.seg(t, S.dur * 0.45, S.dur * 0.6, 'back'), { size: 90, fill: '#fff' });
  cross(ctx, 900, 560, K.seg(t, S.dur * 0.2, S.dur * 0.35, 'back'));
}
function e4(ctx, t, S) {
  room2(ctx, '#efe7d6', '#9a7a5a', 1350);
  table(ctx, 140, 1350, 800);
  for (let i = 0; i < 6; i++) paperSheet(ctx, 260 + (i % 3) * 280, 1300 - Math.floor(i / 3) * 60, 240, 160, (i - 2.5) * 0.08, 4);
  K.person(ctx, { ...SIKDAR, x: 540, y: 1720, s: 0.95, t, mood: 'determined', armR: 1.1, elbowR: 0.9, armL: 1.1, elbowL: 0.9, look: K.wave(t, 0.7, 0.6) });
  const r = K.rng(11); for (let i = 0; i < 8; i++) { const ph = (t * 0.5 + i / 8) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; K.label(ctx, ['+', '÷', '×', 'π', '√', '∑', '=', '°'][i], 200 + r() * 700, 900 - ph * 500, { size: 70, bg: false }); ctx.restore(); }
}
function e5(ctx, t, S) {
  K.sky(ctx, '#bcd8ef', '#f4f7fb'); const top = peaks(ctx, 1500, K.seg(t, 0.8, 2));
  const a = K.seg(t, S.dur * 0.45, S.dur * 0.6, 'back');
  if (a > 0) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(top[0], top[1] + 60, 160 * a, 0, 6.28); ctx.stroke(); ctx.restore(); }
  numCard(ctx, 'XV', top[0], top[1] - 200, K.seg(t, 0.4, 0.9, 'back'), { size: 120, fill: '#fff' });
  numCard(ctx, '1852', 540, 300, K.seg(t, 0.2, 0.6, 'back'), { size: 110, fill: C.gold });
}
function e6(ctx, t, S) {
  plainBg(ctx, '#fbf6ea', '#e6dcc6');
  const plus = K.seg(t, S.dur * 0.5, S.dur * 0.65, 'back');
  numCard(ctx, '29,000 ft', 540, 760, 1, { size: 130, fill: '#fff' });
  if (plus > 0) { numCard(ctx, '+2', 860, 560, plus, { size: 110, fill: C.gold, rot: 0.15 }); numCard(ctx, '29,002 ft', 540, 1060, plus, { size: 130, fill: C.gold }); }
  K.person(ctx, { ...SIKDAR, x: 540, y: 1880, s: 0.75, t, mood: plus > 0.5 ? 'smug' : 'neutral', armR: 2.4 * plus, elbowR: 0.5 });
}
function e7(ctx, t, S) {
  K.sky(ctx, '#bcd8ef', '#f4f7fb'); peaks(ctx, 1000); K.ground(ctx, 1250, '#c2c68f');
  K.person(ctx, { ...EVEREST, x: 540, y: 1820, s: 1.05, t, mood: K.seg(t, S.dur * 0.5, S.dur * 0.6) > 0.5 ? 'angry' : 'neutral', armL: K.seg(t, S.dur * 0.5, S.dur * 0.6) * 1.2, armR: K.seg(t, S.dur * 0.5, S.dur * 0.6) * 1.2, elbowL: -0.4, elbowR: -0.4 });
  numCard(ctx, '1865', 540, 300, K.seg(t, 0.2, 0.6, 'back'), { size: 110, fill: '#fff' });
}
function e8(ctx, t, S) {
  K.sky(ctx, '#bcd8ef', '#f4f7fb'); const top = peaks(ctx, 1500, 1);
  const m = Math.round(K.lerp(0, 8848, K.seg(t, 0.4, S.dur * 0.6, 'out')));
  numCard(ctx, m.toLocaleString('en-IN') + ' m', 540, 420, 1, { size: 120, fill: C.gold });
  numCard(ctx, '≈', 540, 640, K.seg(t, S.dur * 0.65, S.dur * 0.8, 'back'), { size: 100, fill: '#fff' });
  K.ground(ctx, 1560, '#c2c68f');
}
function e9(ctx, t, S) {
  room2(ctx, '#efe7d6', '#9a7a5a', 1350);
  K.rrect(ctx, 290, 360, 500, 620, 14, '#b58a3a', 12); K.rrect(ctx, 320, 390, 440, 560, 6, '#fbf6ea', 0);
  ctx.save(); ctx.beginPath(); ctx.rect(320, 390, 440, 560); ctx.clip(); K.person(ctx, { ...SIKDAR, x: 540, y: 1260, s: 1.0, t, mood: 'happy' }); ctx.restore();
  K.ground(ctx, 1350, '#9a7a5a');
  K.person(ctx, { ...PPL.boy, x: 540, y: 1880, s: 0.85, t, mood: 'happy', armR: 2.6, elbowR: 0.2 });
}
