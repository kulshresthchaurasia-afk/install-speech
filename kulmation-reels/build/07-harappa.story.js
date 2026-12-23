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
/* Reel 7 (bricks): Harappan (Indus) city planning.
   TRUE: mature Harappan phase ~2600–1900 BCE (about 4,500 years ago); Mohenjo-daro had a street grid, covered street drains fed by house drains;
   kiln-baked bricks in a standard 1:2:4 ratio (thickness:width:length) found across distant sites; the Great Bath was made watertight with
   fitted bricks, gypsum mortar and a layer of bitumen. Mortar was mud/gypsum, not cement. */
window.STORY = { ...HI, title: '4500 साल पुरानी इंजीनियरिंग', style: 'bricks', bricks: 22,
  shots: [
    { text: "साढ़े चार हज़ार साल पहले, भारत के एक शहर में, घर घर तक ढकी हुई नालियाँ थीं!", draw: h1 },
    { text: "ये था हड़प्पा सभ्यता का मोहनजोदड़ो, जहाँ सड़कें सीधी, और एक दूसरे को काटती हुई बनी थीं।", draw: h2 },
    { text: "सबसे कमाल थीं इनकी ईंटें, जो धूप में नहीं, भट्टी में पकाई जाती थीं।", draw: h3 },
    { text: "और ज़्यादातर ईंटों का नाप एक ही अनुपात में था, एक, दो, चार।", draw: h4, cam: { push: false } },
    { text: "यानी मोटाई से दुगनी चौड़ाई, और चौड़ाई से दुगनी लंबाई। इसलिए ईंटें आपस में बिल्कुल फ़िट बैठती थीं।", draw: h5, cam: { push: false } },
    { text: "सैकड़ों किलोमीटर दूर बसे शहरों में भी, यही अनुपात मिलता है।", draw: h6 },
    { text: "घरों का गंदा पानी, ढकी नालियों से होकर, सड़क की बड़ी नाली में जाता था।", draw: h7 },
    { text: "और यहाँ था एक विशाल स्नानघर, जिसकी ईंटों के पीछे डामर की परत थी, ताकि पानी न रिसे।", draw: h8 },
    { text: "बिना सीमेंट, बिना मशीन, ये शहर आज भी इंजीनियरों को हैरान कर देता है।", draw: h9 },
    { text: "ऐसी ही अनसुनी कहानियों के लिए, कुलमेशन को फ़ॉलो कीजिए।", draw: cta },
  ] };

const BRICK = '#c2603a', BUILDER = { skin: '#a8714d', body: '#e9dcc0', legs: '#e9dcc0', hair: '#1d1410', beard: true, dhoti: true };
function brick(ctx, x, y, w, h, col = BRICK) { K.rrect(ctx, x, y, w, h, 4, col, 5); }
function wall(ctx, x, y, cols, rows, bw = 120, bh = 40, col = BRICK) { for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) brick(ctx, x + c * bw + (r % 2 ? bw / 2 : 0), y - (r + 1) * bh, bw, bh, K.mix(col, '#8a3a20', ((r * 7 + c * 3) % 5) / 10)); }
function townBg(ctx, t) { K.sky(ctx, '#f6c27a', '#fbe8c6'); K.sun(ctx, 830, 300, 110, '#fff1b0'); K.ground(ctx, 1400, '#c9a06a'); }
function h1(ctx, t, S) {
  townBg(ctx, t);
  K.house(ctx, 80, 1450, 300, 300, '#c2603a', '#9a4a2a'); K.house(ctx, 640, 1450, 320, 340, '#c2603a', '#9a4a2a');
  // street drain with brick covers; water flows underneath
  K.rrect(ctx, 0, 1600, K.W, 140, 0, '#6a4a32', 0);
  const r = K.rng(4); for (let i = 0; i < 10; i++) { const x = ((t * 180 + i * 120) % (K.W + 120)) - 60; K.ellipse(ctx, x, 1680, 30, 14, '#5aa2d6', 0); }
  const cover = K.seg(t, 1.0, 2.0); for (let i = 0; i < 9; i++) if (cover * 9 > i) brick(ctx, i * 122, 1590, 118, 40);
  numCard(ctx, '4500', 540, 420, K.seg(t, 0.3, 0.8, 'back'), { size: 140, fill: C.gold });
}
function h2(ctx, t, S) {
  K.rrect(ctx, 0, 0, K.W, K.H, 0, '#c9a06a', 0);
  const a = K.seg(t, 0.3, S.dur * 0.7);
  for (let i = 0; i < 4; i++) { K.rrect(ctx, 0, 320 + i * 380, K.W * K.clamp(a * 1.5 - i * 0.1), 90, 0, '#e8d3a8', 0); K.rrect(ctx, 100 + i * 290, 0, 90, K.H * K.clamp(a * 1.5 - i * 0.1), 0, '#e8d3a8', 0); }
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const b = K.seg(t, 0.8 + (r + c) * 0.2, 1.2 + (r + c) * 0.2, 'back'); if (b > 0) K.with(ctx, cc => { K.rrect(cc, -90, -110, 180, 220, 8, BRICK, 7); K.rrect(cc, -40, -30, 80, 80, 6, '#5a3a22', 0); }, { x: 335 + c * 290 - 190, y: 600 + r * 380 - 90, sx: b }); }
}
function h3(ctx, t, S) {
  townBg(ctx, t);
  K.path(ctx, p => { p.moveTo(560, 1500); p.lineTo(600, 950); p.quadraticCurveTo(720, 820, 840, 950); p.lineTo(880, 1500); p.closePath(); }, '#8a5a3a', 8);
  K.rrect(ctx, 650, 1300, 140, 200, 60, '#2a1a10', 6);
  ctx.save(); ctx.globalAlpha = 0.7 + 0.3 * K.wave(t, 5, 1); K.ellipse(ctx, 720, 1440, 60, 50, C.orange, 0); ctx.restore();
  for (let i = 0; i < 4; i++) { const ph = (t * 0.6 + i / 4) % 1; ctx.save(); ctx.globalAlpha = 0.6 * (1 - ph); K.circle(ctx, 720, 900 - ph * 400, 40 + ph * 40, '#8a8a8a', 0); ctx.restore(); }
  K.person(ctx, { ...BUILDER, x: 300, y: 1800, s: 0.95, t, mood: 'determined', armR: 1.4, elbowR: -0.3, holdR: c => brick(c, -60, -20, 120, 40) });
  const raw = '#b98a5a'; brick(ctx, 120, 1880, 140, 50, K.mix(raw, BRICK, K.seg(t, S.dur * 0.5, S.dur * 0.8)));
}
function h4(ctx, t, S) {
  plainBg(ctx, '#fbe8c6', '#e2a866');
  const a = K.seg(t, 0.4, 1.2, 'back');
  K.with(ctx, c => { K.box(c, -320, 100, 640, 160, 320, BRICK); }, { x: 540, y: 1150, sx: a });
  [['1', 0.45], ['2', 0.62], ['4', 0.78]].forEach(([n, f], i) => numCard(ctx, n, 300 + i * 240, 600, K.seg(t, S.dur * f, S.dur * f + 0.4, 'back'), { size: 150, fill: [C.gold, '#fff', C.gold][i] }));
}
function h5(ctx, t, S) {
  plainBg(ctx, '#fbe8c6', '#e2a866');
  // one long brick = two wide bricks = four thick bricks: they tile without gaps
  const a = K.seg(t, 0.3, 1.0); brick(ctx, 140, 700, 800 * a, 200);
  const b = K.seg(t, 1.0, 1.8); if (b > 0) { brick(ctx, 140, 1000, 400 * b, 200, '#d47a50'); brick(ctx, 540, 1000, 400 * b, 200, '#d47a50'); }
  const c = K.seg(t, 1.8, 2.6); if (c > 0) for (let i = 0; i < 4; i++) brick(ctx, 140 + i * 200, 1300, 200 * c, 200, '#e0905e');
  tick(ctx, 540, 1700, K.seg(t, S.dur * 0.7, S.dur * 0.85, 'back'));
}
function h6(ctx, t, S) {
  plainBg(ctx, '#f6e3b8', '#d8a86a');
  const P = [[300, 520], [760, 760], [420, 1150], [780, 1480]];
  P.forEach(([x, y], i) => { const a = K.seg(t, 0.4 + i * 0.6, 0.8 + i * 0.6, 'back'); if (a > 0) K.with(ctx, c => { K.circle(c, 0, 0, 110, '#fff', 8); K.box(c, -60, 30, 120, 30, 60, BRICK); }, { x, y, sx: a }); });
  for (let i = 0; i < 3; i++) { const u = K.seg(t, 0.8 + i * 0.6, 1.2 + i * 0.6); ctx.save(); ctx.setLineDash([24, 18]); K.stroke(ctx, [P[i], [K.lerp(P[i][0], P[i + 1][0], u), K.lerp(P[i][1], P[i + 1][1], u)]], 8, '#8a5a3a'); ctx.restore(); }
}
function h7(ctx, t, S) {
  K.rrect(ctx, 0, 0, K.W, 1100, 0, '#f6c27a', 0);
  wall(ctx, -60, 1100, 6, 14, 120, 50);
  K.rrect(ctx, 0, 1100, K.W, 820, 0, '#7a5a3a', 0);
  // cut-away: small house drain slopes down to a big covered street drain
  K.rrect(ctx, 80, 1180, 600, 60, 20, '#4a3a2a', 0); K.rrect(ctx, 0, 1500, K.W, 200, 0, '#3a2a1a', 0);
  for (let i = 0; i < 9; i++) brick(ctx, i * 122, 1460, 118, 40);
  const r = K.rng(5); for (let i = 0; i < 8; i++) { const u = ((t * 0.5 + i / 8) % 1); const x = u < 0.5 ? K.lerp(80, 680, u * 2) : K.lerp(700, 1080, (u - 0.5) * 2), y = u < 0.5 ? 1210 : 1600; K.ellipse(ctx, x, y, 26, 14, '#6aa2c6', 0); }
  K.stroke(ctx, [[680, 1240], [700, 1500]], 40, '#4a3a2a');
  arrow(ctx, 300, 1050, 700, 1050, K.seg(t, 0.5, 1.5), '#ffffff', 14);
}
function h8(ctx, t, S) {
  townBg(ctx, t);
  K.rrect(ctx, 140, 1350, 800, 480, 20, BRICK, 9);
  K.rrect(ctx, 200, 1400, 680, 380, 10, '#5aa2d6', 0);
  for (let i = 0; i < 5; i++) { const off = (t * 40 + i * 140) % 680; K.stroke(ctx, [[200 + off, 1500 + i * 50], [260 + off, 1500 + i * 50]], 6, 'rgba(255,255,255,0.7)'); }
  for (let i = 0; i < 4; i++) brick(ctx, 380 + i * 80, 1300 - i * 40, 330 - i * 80, 40);
  const tar = K.seg(t, S.dur * 0.5, S.dur * 0.7);
  if (tar > 0) { ctx.save(); ctx.globalAlpha = tar; K.rrect(ctx, 160, 1370, 20, 440, 6, '#111', 0); K.rrect(ctx, 900, 1370, 20, 440, 6, '#111', 0); K.rrect(ctx, 160, 1790, 760, 20, 6, '#111', 0); ctx.restore(); tick(ctx, 880, 700, tar); }
  K.person(ctx, { ...BUILDER, x: 230, y: 1300, s: 0.6, t, mood: 'happy', armR: 2.5, elbowR: 0.3 });
}
function h9(ctx, t, S) {
  townBg(ctx, t);
  wall(ctx, 120, 1460, 7, 8, 120, 50);
  K.person(ctx, { ...PPL.sahib, body: '#f2b330', legs: '#2a3550', hat: 'cap', hatColor: '#f2d000', x: 540, y: 1820, s: 1.0, t, mood: 'shock', armL: 1.0, armR: 1.0, elbowL: -1.2, elbowR: -1.2 });
  cross(ctx, 260, 540, K.seg(t, S.dur * 0.15, S.dur * 0.3, 'back')); cross(ctx, 820, 540, K.seg(t, S.dur * 0.35, S.dur * 0.5, 'back'));
}
