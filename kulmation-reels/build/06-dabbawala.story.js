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
/* Reel 6 (mini): Mumbai dabbawalas.
   TRUE: service started 1890 (Mahadeo Havaji Bachche); about 5,000 dabbawalas deliver roughly 2 lakh lunch boxes a day; boxes are
   collected from homes, carried by bicycle/handcart to stations, sorted by a code of colours, letters and numbers on the lid, moved by
   local trains, change hands several times, arrive by lunchtime, and the empty boxes return the same way. Studied as business-school
   case studies (e.g. Harvard Business School, 2010). White kurta and Gandhi cap are their usual dress. */
window.STORY = { ...HI, title: 'मुंबई के डब्बावाले', style: 'mini',
  shots: [
    { text: "मुंबई में हर दिन लगभग दो लाख टिफ़िन, सही दफ़्तर में सही आदमी तक पहुँचते हैं, बिना किसी ऐप के!", draw: d1 },
    { text: "ये कमाल करते हैं डब्बावाले, लगभग पाँच हज़ार लोग, सफ़ेद कुर्ता और गांधी टोपी में।", draw: d2 },
    { text: "सुबह घरों से गरम खाना उठता है, और साइकिल पर लदकर पास के स्टेशन पहुँचता है।", draw: d3 },
    { text: "हर डिब्बे के ढक्कन पर रंग, अक्षर और नंबर का एक कोड होता है, जो बताता है कि उसे कहाँ जाना है।", draw: d4, cam: { from: { z: 1 }, to: { z: 1.1 } } },
    { text: "स्टेशन पर डिब्बे छाँटे जाते हैं, और लोकल ट्रेन से शहर भर में दौड़ते हैं।", draw: d5 },
    { text: "रास्ते में एक डिब्बा कई हाथों से गुज़रता है, फिर भी ठीक लंच के समय मेज़ पर होता है।", draw: d6 },
    { text: "और शाम को, ख़ाली डिब्बा उसी रास्ते से वापस घर!", draw: d7 },
    { text: "ये सिलसिला अठारह सौ नब्बे से चल रहा है, यानी सवा सौ साल से भी ज़्यादा।", draw: d8 },
    { text: "आज दुनिया के बड़े बिज़नेस स्कूल, इन पर केस स्टडी पढ़ाते हैं।", draw: d9 },
    { text: "ऐसी ही अनसुनी कहानियों के लिए, कुलमेशन को फ़ॉलो कीजिए।", draw: cta },
  ] };

const DABBA = { skin: '#a8714d', body: '#f4f4f4', legs: '#f4f4f4', hair: '#1d1410', hat: 'topi', hatColor: '#ffffff', moustache: true };
const LIDS = ['#e0303a', '#2f86e0', '#3fbf6b', '#ffb000', '#8e44ad'];
function tiffin(c, x, y, s = 1, lid = C.red) { K.with(c, cc => { for (let i = 0; i < 3; i++) K.rrect(cc, -50, -40 - i * 44, 100, 44, 10, '#d7dde4', 5); K.rrect(cc, -54, -172, 108, 30, 12, lid, 5); K.stroke(cc, [[-30, -172], [-30, -210], [30, -210], [30, -172]], 7, '#7a828c'); }, { x, y, sx: s, sy: s }); }
function city(ctx, t, { gy = 1450 } = {}) {
  K.sky(ctx, '#7ec8f2', '#e8f6ff'); K.sun(ctx, 860, 280, 90);
  K.blur(ctx, 6, c => { const r = K.rng(21); for (let i = 0; i < 9; i++) { const w = 100 + r() * 60, h = 300 + r() * 500, x = i * 125 - 20; K.box(c, x, gy - 40, w, h, 30, ['#e9b97a', '#cfd8e3', '#f0c58a', '#b9c6d6'][i % 4]); } });
  K.ground(ctx, gy, '#9aa3ad');
}
function train(ctx, x, y, s = 1, t = 0) { K.with(ctx, c => {
  for (let k = 0; k < 3; k++) { const ox = k * 470; K.rrect(c, ox, -230, 450, 220, 30, '#a33b3b', 8); K.rrect(c, ox, -230, 450, 60, 30, '#f2d36b', 0);
    for (let w = 0; w < 4; w++) K.rrect(c, ox + 30 + w * 105, -150, 70, 70, 10, '#cfe8ff', 5); K.circle(c, ox + 90, 0, 32, '#333', 6); K.circle(c, ox + 360, 0, 32, '#333', 6); } }, { x, y, sx: s, sy: s }); }
function rails(ctx, y) { K.rrect(ctx, 0, y, K.W, 18, 0, '#5a5a66', 0); for (let x = 0; x < K.W; x += 70) K.rrect(ctx, x, y + 18, 40, 16, 0, '#7a5a3a', 0); }
function cycle(ctx, x, y, t, s = 1) { K.with(ctx, c => { const sp = t * 6;
  [-140, 140].forEach(wx => { K.circle(c, wx, 0, 80, null, 10); for (let k = 0; k < 3; k++) { const a = sp + k * 2.1; K.stroke(c, [[wx, 0], [wx + Math.cos(a) * 75, Math.sin(a) * 75]], 4); } });
  K.stroke(c, [[-140, 0], [-20, -130], [140, 0]], 12, '#2a2a33'); K.stroke(c, [[-20, -130], [120, -140], [140, 0]], 12, '#2a2a33');
  K.rrect(c, 60, -230, 220, 90, 10, '#8a5a34', 6); for (let k = 0; k < 4; k++) tiffin(c, 90 + k * 55, -230, 0.45, LIDS[k]); }, { x, y, sx: s, sy: s }); }
function d1(ctx, t, S) {
  city(ctx, t);
  const r = K.rng(3); for (let i = 0; i < 18; i++) { const a = K.seg(t, 0.2 + i * 0.08, 0.5 + i * 0.08, 'back'); if (a > 0) tiffin(ctx, 120 + (i % 6) * 168, 1300 + Math.floor(i / 6) * 230, 0.8 * a, LIDS[i % 5]); }
  numCard(ctx, '2,00,000', 540, 520, K.seg(t, 0.5, 1.0, 'back'), { size: 130, fill: C.gold });
  cross(ctx, 880, 820, K.seg(t, S.dur * 0.7, S.dur * 0.82, 'back'));
}
function d2(ctx, t, S) {
  city(ctx, t);
  for (let i = 0; i < 5; i++) K.person(ctx, { ...DABBA, x: 140 + i * 200, y: 1760 + (i % 2) * 60, s: 0.62, t: t + i, mood: 'happy', armR: 2.4, elbowR: 0.6, holdR: c => tiffin(c, 0, 0, 0.6, LIDS[i]) });
  numCard(ctx, '5,000', 540, 540, K.seg(t, 0.6, 1.1, 'back'), { size: 130, fill: '#fff' });
}
function d3(ctx, t, S) {
  city(ctx, t, { gy: 1400 });
  K.house(ctx, 60, 1500, 260, 300, '#f0c58a', '#b5523b');
  const u = K.seg(t, 0.6, S.dur * 0.95, 'inOut'); const x = K.lerp(300, 820, u);
  cycle(ctx, x, 1780, u > 0 && u < 1 ? t : 0, 0.8);
  K.person(ctx, { ...DABBA, x: x - 10, y: 1700, s: 0.55, t, mood: 'determined', armR: 1.2, armL: 1.2, elbowR: -0.5, elbowL: -0.5 });
  K.person(ctx, { ...PPL.lady, x: 200, y: 1800, s: 0.6, t, mood: 'happy', armR: 2.3, elbowR: 0.4 });
}
function d4(ctx, t, S) {
  plainBg(ctx, '#e8f6ff', '#9ac4e8');
  K.with(ctx, c => { K.circle(c, 0, 0, 380, LIDS[1], 12); K.circle(c, 0, 0, 300, K.shade(LIDS[1], 0.15), 0); }, { x: 540, y: 980 });
  const items = [['VLP', 0, -150], ['9', -180, 40], ['E', 0, 60], ['12', 180, 40]];
  items.forEach(([s, dx, dy], i) => numCard(ctx, s, 540 + dx, 980 + dy, K.seg(t, 0.5 + i * 0.5, 0.9 + i * 0.5, 'back'), { size: 110, fill: i ? '#fff' : C.gold, rot: 0 }));
  K.ellipse(ctx, 540 - 220, 980 + 230, 40, 40, C.red, 6);
}
function d5(ctx, t, S) {
  city(ctx, t, { gy: 1300 }); rails(ctx, 1620);
  K.rrect(ctx, 0, 1640, K.W, 300, 0, '#cfc6b4', 0);
  const u = K.seg(t, S.dur * 0.4, S.dur, 'in'); train(ctx, K.lerp(-200, 1200, u) - 900, 1610, 0.9, t);
  for (let i = 0; i < 4; i++) { const sort = K.seg(t, 0.2 + i * 0.3, 0.8 + i * 0.3); tiffin(ctx, K.lerp(540, 150 + i * 260, sort), 1880, 0.7, LIDS[i]); }
  if (u > 0.2) K.speedLines(ctx, 540, 1500, t, 0.3);
}
function d6(ctx, t, S) {
  city(ctx, t, { gy: 1500 });
  const n = 4, u = K.seg(t, 0.3, S.dur * 0.75, 'lin') * (n - 1);
  for (let i = 0; i < n; i++) K.person(ctx, { ...DABBA, x: 150 + i * 260, y: 1800, s: 0.6, t: t + i, mood: 'happy', armR: 1.5, elbowR: 0, flip: false });
  const k = Math.min(n - 2, Math.floor(u)), f = u - k; const tx = K.lerp(150 + k * 260 + 120, 150 + (k + 1) * 260 + 120, f);
  tiffin(ctx, Math.min(tx, 150 + 3 * 260 + 120), 1440 - Math.sin(f * Math.PI) * 120, 0.8, LIDS[0]);
  const clock = K.seg(t, S.dur * 0.7, S.dur * 0.85, 'back');
  pop(ctx, clock, 900, 560, c => { K.circle(c, 0, 0, 130, '#fff', 10); K.stroke(c, [[0, 0], [0, -90]], 12); K.stroke(c, [[0, 0], [60, 40]], 12); K.label(c, '1', 0, 115, { size: 0, bg: false }); });
}
function d7(ctx, t, S) {
  K.sky(ctx, '#ff9e6b', '#ffd9a8'); K.sun(ctx, 260, 900, 140, '#ffe0a0');
  K.blur(ctx, 6, c => { const r = K.rng(21); for (let i = 0; i < 9; i++) K.box(c, i * 125 - 20, 1260, 100 + r() * 60, 300 + r() * 500, 30, ['#c98a6a', '#a98aa0', '#d79a6a', '#8f8aa8'][i % 4]); });
  K.ground(ctx, 1300, '#8a8090'); rails(ctx, 1620);
  const u = K.seg(t, 0, S.dur, 'lin'); train(ctx, K.lerp(1300, -1500, u), 1610, 0.9, t);
  K.house(ctx, 760, 1900, 260, 260, '#f0c58a', '#b5523b');
  tiffin(ctx, K.lerp(200, 880, K.seg(t, S.dur * 0.4, S.dur * 0.9)), 1880, 0.7, LIDS[0]);
}
function d8(ctx, t, S) {
  city(ctx, t);
  const yr = Math.round(K.lerp(1890, 2026, K.seg(t, 0.4, S.dur * 0.8, 'inOut')));
  numCard(ctx, String(yr), 540, 560, 1, { size: 160, fill: C.gold });
  K.person(ctx, { ...DABBA, x: 540, y: 1820, s: 0.95, t, mood: 'smug', armR: 2.5, elbowR: 0.4, holdR: c => tiffin(c, 0, 0, 0.8, LIDS[3]) });
}
function d9(ctx, t, S) {
  room2(ctx, '#e8edf3', '#8a8f9a', 1350);
  K.rrect(ctx, 140, 320, 800, 560, 16, '#2f4a3a', 12);
  tiffin(ctx, 330, 720, 1.2, LIDS[1]); arrow(ctx, 450, 600, 760, 600, K.seg(t, 0.5, 1.5), '#ffffff', 12);
  K.stroke(ctx, [[650, 480], [880, 480]], 8, '#ffffff'); K.stroke(ctx, [[650, 700], [850, 700]], 8, '#ffffff');
  for (let i = 0; i < 4; i++) K.person(ctx, { ...[PPL.sahib, PPL.lady, PPL.boy, PPL.man][i], x: 170 + i * 250, y: 1880, s: 0.6, t: t + i, mood: 'shock', look: -0.6 });
}
