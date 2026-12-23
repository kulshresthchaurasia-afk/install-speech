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
/* Reel 1 (pop): Ice shipped from Boston to Calcutta, 1833.
   TRUE: Frederic Tudor ("the Ice King") shipped New England pond ice; the Tuscany left Boston in May 1833 with about 180 tons,
   insulated with sawdust, and reached Calcutta in September 1833 with about 100 tons left. Ice houses followed in Calcutta, Bombay, Madras.
   Tudor had been mocked for the ice trade from its start. */
window.STORY = { ...HI, title: 'अमेरिका की बर्फ़ भारत में', style: 'pop',
  shots: [
    { text: "न फ्रिज था, न फ़्रीज़र, फिर भी अठारह सौ तैंतीस में, अमेरिका की बर्फ़ जहाज़ से कलकत्ता पहुँच गई।", draw: s1 },
    { text: "ये आइडिया था फ्रेडरिक ट्यूडर का, और शुरू में लोग उस पर ख़ूब हँसते थे।", draw: s2 },
    { text: "सर्दियों में जमी झीलों से, बर्फ़ की बड़ी बड़ी सिल्लियाँ काटी गईं।", draw: s3 },
    { text: "पर सवाल था, चार महीने के समुद्री सफ़र में, बर्फ़ पिघलने से कैसे बचे?", draw: s4 },
    { text: "जवाब था लकड़ी का बुरादा! सिल्लियों को बुरादे में लपेटकर जहाज़ में ठूँस दिया गया।", draw: s5 },
    { text: "जहाज़ टस्कनी लगभग एक सौ अस्सी टन बर्फ़ लेकर, आधी दुनिया पार करने निकल पड़ा।", draw: s6 },
    { text: "सितंबर में जब वो कलकत्ता पहुँचा, तो लगभग सौ टन बर्फ़ अब भी बची थी!", draw: s7, shake: t => (t > 2.2 && t < 2.5 ? 10 : 0) },
    { text: "लोगों ने ऐसी ठंडी चीज़ पहली बार छुई, और जल्द ही कलकत्ता, बंबई और मद्रास में बर्फ़ घर बन गए।", draw: s8 },
    { text: "और जिस पर दुनिया हँसी थी, वही कहलाया, आइस किंग, यानी बर्फ़ का राजा।", draw: s9 },
    { text: "ऐसी ही अनसुनी कहानियों के लिए, कुलमेशन को फ़ॉलो कीजिए।", draw: cta },
  ] };

const TUDOR = { skin: '#f0c8a4', body: '#2f3b55', legs: '#2a2a33', hair: '#9a6a3a', moustache: true, hat: 'cap', hatColor: '#1d1b22' };
function street(ctx, t) {
  K.sky(ctx, '#ffb347', '#ffe9b0'); K.sun(ctx, 820, 300, 120, '#fff1a0');
  K.blur(ctx, 8, c => { K.house(c, 40, 1300, 260, 380, '#e9b97a', '#b5523b'); K.house(c, 700, 1300, 300, 440, '#f0c58a', '#a8452f'); });
  K.ground(ctx, 1300, '#d9a860'); heat(ctx, t, 540, 1250, 5);
}
function s1(ctx, t, S) {
  street(ctx, t);
  K.person(ctx, { ...PPL.man, x: 300, y: 1780, s: 1.0, t, mood: K.seg(t, 2.2, 2.5) > 0.5 ? 'shock' : 'sad', armR: 2.2, elbowR: 1.4 });
  if (K.seg(t, 0, 2.2) < 1) K.sweat(ctx, 380, 1150);
  const u = K.seg(t, 1.6, 2.4, 'back'); iceBlock(ctx, K.lerp(1200, 620, u), 1760, 240, 220);
  if (t > 2.3 && t < 2.6) K.burst(ctx, 740, 1640, 180, '#ffffff');
  numCard(ctx, '1833', 540, 420, K.seg(t, 0.3, 0.8, 'back'), { size: 140 });
}
function s2(ctx, t, S) {
  plainBg(ctx, '#bfe3ff', '#5aa2e0');
  K.person(ctx, { ...TUDOR, x: 540, y: 1700, s: 1.05, t, mood: 'determined', armR: 2.4, elbowR: 0.4, holdR: c => { K.box(c, -50, -40, 100, 90, 30, '#bfe9ff'); } });
  const laugh = K.seg(t, S.dur * 0.4, S.dur * 0.5);
  [[160, 1820, PPL.lady], [930, 1820, PPL.man]].forEach(([x, y, p], i) => K.person(ctx, { ...p, x, y, s: 0.8, t, flip: i === 1, mood: laugh > 0 ? 'laugh' : 'neutral', armL: laugh > 0 ? 0.6 + K.wave(t, 4, 0.2) : 0.2, armR: 0.2, lean: laugh * K.wave(t, 3, 0.08) }));
  if (laugh > 0) { numCard(ctx, 'HA HA', 200, 700, laugh, { size: 80, fill: '#fff', rot: -0.2 }); numCard(ctx, 'HA!', 880, 620, laugh, { size: 90, fill: '#fff', rot: 0.2 }); }
}
function s3(ctx, t, S) {
  K.sky(ctx, '#9fc4e8', '#eef6ff'); K.blur(ctx, 6, c => { K.hills(c, 1150, '#dfeaf5', 2, 90); K.tree(c, 120, 1150, 0.8, '#3d6e5a'); K.tree(c, 950, 1150, 0.9, '#3d6e5a'); });
  const g = ctx.createLinearGradient(0, 1150, 0, K.H); g.addColorStop(0, '#d6f0ff'); g.addColorStop(1, '#9fd0ee'); ctx.fillStyle = g; ctx.fillRect(0, 1150, K.W, K.H);
  for (let i = 0; i < 3; i++) K.stroke(ctx, [[100 + i * 300, 1250], [100 + i * 300, 1900]], 5, 'rgba(255,255,255,0.8)');
  const saw = K.wave(t, 2.5, 60);
  K.person(ctx, { ...PPL.sahib, hat: 'cap', hatColor: '#c0392b', x: 340, y: 1700, s: 0.9, t, mood: 'determined', armR: 1.3, elbowR: -0.6, armL: 1.3, elbowL: -0.6, lean: 0.1,
    holdR: c => { c.translate(saw * 0.3, 0); K.rrect(c, -15, -30, 260, 40, 6, '#cfd6de', 6); K.rrect(c, -60, -40, 60, 60, 10, '#8a5a34', 6); } });
  [0, 1, 2].forEach(i => iceBlock(ctx, 600 + i * 120, 1840 - (i % 2) * 40, 170, 150 + K.seg(t, 0.5 + i * 0.6, 1.0 + i * 0.6, 'back') * 10));
}
function s4(ctx, t, S) {
  K.sky(ctx, '#3e8fd6', '#bfe6ff'); K.sun(ctx, 860, 260, 120, '#fff1a0');
  sea(ctx, t, 1300); ship(ctx, 520, 1420, 0.9, t);
  const melt = K.seg(t, 0.5, S.dur * 0.8, 'lin');
  iceBlock(ctx, 400, 1830, 260, 260, melt);
  for (let i = 0; i < 4; i++) { const dy = ((t * 300 + i * 90) % 220); K.ellipse(ctx, 440 + i * 50, 1760 + dy, 10, 16, '#7fd0ff', 0); }
  numCard(ctx, '4', 840, 760, K.seg(t, 0.3, 0.7, 'back'), { size: 150, fill: '#fff' });
  qmark(ctx, 200, 700, K.seg(t, S.dur * 0.5, S.dur * 0.65, 'back'), t);
}
function s5(ctx, t, S) {
  room2(ctx, '#7a5236', '#5a3a22', 1500);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) { const a = K.seg(t, 0.3 + (r * 3 + k) * 0.25, 0.7 + (r * 3 + k) * 0.25, 'back');
    if (a > 0) K.with(ctx, c => { K.rrect(c, -150, -110, 300, 220, 20, '#c8935a', 7); K.rrect(c, -110, -80, 220, 150, 10, '#cdeeff', 6); }, { x: 220 + k * 320, y: 1720 - r * 240, sx: a }); }
  const r = K.rng(4); for (let i = 0; i < 40; i++) { const y = ((t * 260 + r() * 1800) % 1800); K.circle(ctx, r() * K.W, y, 5 + r() * 5, '#d9a35f', 0); }
  numCard(ctx, '✓', 900, 330, K.seg(t, S.dur * 0.6, S.dur * 0.75, 'back'), { size: 120, fill: C.green });
}
function s6(ctx, t, S) {
  K.sky(ctx, '#2f7fd0', '#a8dcff'); sea(ctx, t, 1250);
  const u = K.seg(t, 0, S.dur, 'lin'); ship(ctx, K.lerp(250, 830, u), 1400, 0.75, t);
  numCard(ctx, '180 t', 540, 520, K.seg(t, S.dur * 0.25, S.dur * 0.4, 'back'), { size: 130 });
  K.speedLines(ctx, 540, 1300, t, 0.25);
}
function s7(ctx, t, S) {
  street(ctx, t); sea(ctx, t, 1500, '#3c8db8');
  ship(ctx, K.lerp(1300, 760, K.seg(t, 0, 1.8, 'out')), 1600, 0.75, t);
  iceBlock(ctx, 120, 1900, 330, 300, 0.25);
  numCard(ctx, '100 t', 300, 560, K.seg(t, 2.1, 2.5, 'back'), { size: 140 });
  if (t > 2.2 && t < 2.5) K.burst(ctx, 300, 1700, 220);
}
function s8(ctx, t, S) {
  street(ctx, t);
  K.box(ctx, 380, 1330, 320, 360, 120, '#f2eadb'); K.path(ctx, c => { c.moveTo(380, 970); c.quadraticCurveTo(540, 760, 700, 970); c.closePath(); }, '#e8dcc8', 7);
  K.rrect(ctx, 400, 1560, 280, 260, 12, '#8a5a34', 8); iceBlock(ctx, 440, 1560, 200, 190);
  [[170, PPL.lady, 0], [910, PPL.boy, 1]].forEach(([x, p, f]) => { const touch = K.seg(t, 0.6 + f * 0.6, 1.2 + f * 0.6);
    K.person(ctx, { ...p, x, y: 1820, s: 0.85, t, flip: !!f, mood: touch > 0.5 ? 'shock' : 'happy', armR: K.lerp(0.2, 1.6, touch), elbowR: -0.2 }); });
  ['1', '2', '3'].forEach((n, i) => numCard(ctx, ['कलकत्ता', 'बंबई', 'मद्रास'][i], 240 + i * 300, 420 + (i % 2) * 90, K.seg(t, S.dur * (0.45 + i * 0.12), S.dur * (0.55 + i * 0.12), 'back'), { size: 80, fill: '#fff' }));
}
function s9(ctx, t, S) {
  plainBg(ctx, '#dff4ff', '#5fb0f0');
  const r = K.rng(8); for (let i = 0; i < 30; i++) { const y = (t * 120 + r() * 1900) % 1900; K.circle(ctx, r() * K.W, y, 4 + r() * 6, '#ffffff', 0); }
  K.person(ctx, { ...TUDOR, hat: null, x: 540, y: 1800, s: 1.15, t, mood: 'smug', armL: 0.3, armR: 2.6, elbowR: 0.3, holdR: c => K.box(c, -50, -40, 100, 90, 30, '#bfe9ff') });
  pop(ctx, K.seg(t, S.dur * 0.35, S.dur * 0.5, 'back'), 540, 1800 - 720 * 1.15, c => { K.poly(c, [[-120, 40], [-140, -90], [-60, -20], [0, -120], [60, -20], [140, -90], [120, 40]], C.gold, 8); [-70, 0, 70].forEach(x => K.circle(c, x, 10, 14, C.red, 4)); });
}
