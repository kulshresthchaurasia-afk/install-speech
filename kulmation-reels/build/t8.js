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
/* Reel 8 (oil): Dashrath Manjhi, the Mountain Man.
   TRUE: Gehlaur village, Gaya district, Bihar; his wife Falguni Devi was hurt crossing the ridge (accounts of the details vary) and the
   nearest town/doctor was far around the hill; from about 1960 to 1982 (22 years) he alone cut a path through the ridge with hammer and
   chisel, about 110 m (360 ft) long and 9.1 m (30 ft) wide, cutting the Atri–Wazirganj distance from about 55 km to 15 km.
   Villagers mocked him at first. Known as "Mountain Man"; died 2007. */
window.STORY = { ...HI, title: 'माउंटेन मैन दशरथ माँझी', style: 'oil',
  shots: [
    { text: "एक आदमी ने सिर्फ़ हथौड़ी और छेनी से, पूरा पहाड़ काटकर रास्ता बना दिया, वो भी अकेले!", draw: g1 },
    { text: "बिहार के गहलौर गाँव में, दशरथ माँझी की पत्नी फाल्गुनी, पहाड़ पार करते हुए गिरकर घायल हो गईं।", draw: g2 },
    { text: "शहर पहाड़ के उस पार था, और घूमकर जाने का रास्ता बहुत लंबा।", draw: g3 },
    { text: "उसी दर्द में दशरथ ने ठान लिया, अब ये पहाड़ ही रास्ते से हटेगा।", draw: g4, cam: { from: { z: 1 }, to: { z: 1.12, y: 60 } } },
    { text: "उन्नीस सौ साठ के आसपास, उन्होंने अकेले, हथौड़ी और छेनी से पत्थर तोड़ना शुरू किया।", draw: g5, shake: t => ((t % 0.8) < 0.08 ? 6 : 0) },
    { text: "गाँव वाले उन्हें पागल कहते थे। पर वो रोज़ खोदते रहे, धूप में, बारिश में, हर मौसम में।", draw: g6 },
    { text: "बाईस साल बाद, पहाड़ के बीच, लगभग तीन सौ साठ फ़ीट लंबा और तीस फ़ीट चौड़ा रास्ता बन गया।", draw: g7 },
    { text: "जो सफ़र पचपन किलोमीटर का था, वो सिमटकर लगभग पंद्रह किलोमीटर रह गया।", draw: g8 },
    { text: "आज दुनिया उन्हें, माउंटेन मैन के नाम से जानती है।", draw: g9 },
    { text: "ऐसी ही अनसुनी कहानियों के लिए, कुलमेशन को फ़ॉलो कीजिए।", draw: cta },
  ] };

const MANJHI = { skin: '#8a5a3a', body: '#e9e1cf', legs: '#e9e1cf', hair: '#1d1410', beard: true, dhoti: true };
const FALGUNI = { skin: '#9a6a48', body: '#d35454', legs: '#d35454', hair: '#1d1410' };
function ridge(ctx, gap = 0, y = 1500, col = '#8a6a52') {
  const g = gap * 160;
  K.poly(ctx, [[-20, y], [-20, 760], [150, 640], [300, 700], [420, 560], [540 - g, 620], [540 - g, y]], col, 0);
  K.poly(ctx, [[540 + g, y], [540 + g, 600], [660, 540], [780, 660], [900, 600], [1100, 720], [1100, y]], K.shade(col, -0.1), 0);
  if (gap <= 0) K.rrect(ctx, 520, 600, 40, y - 600, 0, col, 0);
  ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 8; i++) K.stroke(ctx, [[60 + i * 130, 800 + (i % 3) * 120], [130 + i * 130, 900 + (i % 3) * 120]], 8, '#3a2a20'); ctx.restore();
}
function rocks(ctx, t, x, y, t0, n = 8) { const age = (t - t0) % 0.8; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - n / 2) * 0.3; K.circle(ctx, x + Math.cos(a) * age * 400, y + Math.sin(a) * age * 300 + age * age * 600, 10, '#7a5a42', 4); } }
function hammer(c) { K.stroke(c, [[0, 0], [0, -170]], 14, '#7a4a2a'); K.rrect(c, -50, -200, 100, 50, 10, '#5a5a66', 6); }
function chisel(c) { K.rrect(c, -10, -140, 20, 160, 6, '#8f99a8', 5); }
function g1(ctx, t, S) {
  K.sky(ctx, '#f6b36b', '#fde2b0'); K.sun(ctx, 820, 320, 120, '#ffe7a0');
  ridge(ctx, K.seg(t, 0.8, S.dur * 0.7)); K.ground(ctx, 1500, '#b58a5a');
  const hit = Math.abs(Math.sin(t * 4));
  K.person(ctx, { ...MANJHI, x: 380, y: 1800, s: 1.0, t, mood: 'determined', armR: K.lerp(1.6, 3.0, hit), elbowR: 0.3, holdR: hammer, armL: 1.4, elbowL: -0.2, holdL: chisel });
}
function g2(ctx, t, S) {
  K.sky(ctx, '#e8a868', '#f6d6a8'); ridge(ctx, 0); K.ground(ctx, 1500, '#b58a5a');
  const fall = K.seg(t, S.dur * 0.45, S.dur * 0.6, 'in');
  K.person(ctx, { ...FALGUNI, x: 600, y: K.lerp(1300, 1780, fall), s: 0.8, t, mood: fall > 0.5 ? 'sad' : 'happy', lean: fall * 1.2, armR: 2.0 - fall, holdR: c => K.ellipse(c, 0, -30, 40, 30, '#c4683c', 5) });
  K.house(ctx, 40, 1800, 240, 220, '#d8b88a', '#8a4a2a');
  if (fall > 0.9) K.puff(ctx, 620, 1780, t - S.dur * 0.6);
}
function g3(ctx, t, S) {
  K.rrect(ctx, 0, 0, K.W, K.H, 0, '#c9a06a', 0);
  K.ellipse(ctx, 540, 960, 300, 520, '#8a6a52', 0);
  K.circle(ctx, 540, 1600, 70, '#d8b88a', 8); K.circle(ctx, 540, 320, 70, '#f4f4f4', 8); K.rrect(ctx, 528, 285, 24, 70, 4, C.red, 0); K.rrect(ctx, 505, 308, 70, 24, 4, C.red, 0);
  const u = K.seg(t, 0.4, S.dur * 0.9);
  ctx.save(); ctx.setLineDash([26, 18]); ctx.strokeStyle = C.red; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(540, 1530);
  const pts = []; for (let i = 0; i <= 40; i++) { const a = Math.PI / 2 + i / 40 * Math.PI; pts.push([540 + Math.cos(a) * 400 * -1, 960 + Math.sin(a) * 640]); }
  const n = Math.floor(u * 40); for (let i = 0; i <= n; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); ctx.restore();
  numCard(ctx, '55 km', 860, 960, K.seg(t, S.dur * 0.6, S.dur * 0.75, 'back'), { size: 100, fill: '#fff' });
}
function g4(ctx, t, S) {
  K.sky(ctx, '#d07a4a', '#f0b070'); ridge(ctx, 0, 1500, '#6a4a3a'); K.ground(ctx, 1500, '#8a6a4a');
  K.person(ctx, { ...MANJHI, x: 540, y: 1900, s: 1.35, t, mood: 'determined', armL: 0.2, armR: 0.2, look: 0 });
  K.vignette(ctx, 0.5);
}
function g5(ctx, t, S) {
  K.sky(ctx, '#f6b36b', '#fde2b0'); ridge(ctx, 0.08); K.ground(ctx, 1500, '#b58a5a');
  const ph = (t % 0.8) / 0.8, hit = ph < 0.15 ? 1 - ph / 0.15 : (ph - 0.15) / 0.85;
  K.person(ctx, { ...MANJHI, x: 380, y: 1800, s: 1.0, t, mood: 'determined', armR: K.lerp(1.4, 3.0, hit), elbowR: 0.3, holdR: hammer, armL: 1.4, elbowL: -0.2, holdL: chisel });
  rocks(ctx, t, 520, 1250, 0);
  numCard(ctx, '1960', 540, 380, K.seg(t, 0.3, 0.8, 'back'), { size: 120, fill: '#fff' });
}
function g6(ctx, t, S) {
  const q = Math.floor(K.clamp(t / S.dur) * 3);
  if (q === 1) { K.sky(ctx, '#6d7f92', '#b7c2cc'); } else K.sky(ctx, '#f6b36b', '#fde2b0');
  ridge(ctx, 0.2 + q * 0.06); K.ground(ctx, 1500, '#b58a5a');
  if (q === 1) K.rain(ctx, t, 140, 0.6); else K.sun(ctx, 860, 300, 100, '#ffe7a0');
  const hit = Math.abs(Math.sin(t * 4));
  K.person(ctx, { ...MANJHI, x: 380, y: 1800, s: 0.95, t, mood: 'determined', armR: K.lerp(1.6, 3.0, hit), elbowR: 0.3, holdR: hammer, armL: 1.4, holdL: chisel });
  [[820, PPL.man], [960, PPL.lady]].forEach(([x, p], i) => K.person(ctx, { ...p, x, y: 1860, s: 0.6, t, flip: true, mood: 'laugh', armL: 0.6 + K.wave(t, 3, 0.2), lean: K.wave(t, 3, 0.06) }));
  numCard(ctx, String(1960 + Math.round(K.seg(t, 0, S.dur, 'lin') * 21)), 540, 380, 1, { size: 110, fill: '#fff' });
}
function g7(ctx, t, S) {
  K.sky(ctx, '#7ec0ea', '#fde8c0'); K.sun(ctx, 540, 380, 140, '#fff3b0');
  ridge(ctx, K.lerp(0.4, 1, K.seg(t, 0, 1.2))); K.ground(ctx, 1500, '#b58a5a');
  K.rrect(ctx, 380, 900, 320, 600, 0, 'rgba(255,230,160,0.35)', 0);
  numCard(ctx, '1982', 540, 300, K.seg(t, 0.3, 0.8, 'back'), { size: 120, fill: C.gold });
  numCard(ctx, '360 ft', 280, 1150, K.seg(t, S.dur * 0.45, S.dur * 0.6, 'back'), { size: 80, fill: '#fff' });
  numCard(ctx, '30 ft', 820, 1150, K.seg(t, S.dur * 0.6, S.dur * 0.75, 'back'), { size: 80, fill: '#fff' });
  K.person(ctx, { ...MANJHI, hair: '#cfcfcf', x: 540, y: 1800, s: 0.9, t, mood: 'happy', armR: 2.6, elbowR: 0.3, holdR: hammer });
}
function g8(ctx, t, S) {
  K.rrect(ctx, 0, 0, K.W, K.H, 0, '#c9a06a', 0);
  K.ellipse(ctx, 540, 960, 300, 520, '#8a6a52', 0); K.rrect(ctx, 500, 400, 80, 1120, 0, '#e6cc9a', 0);
  K.circle(ctx, 540, 1600, 70, '#d8b88a', 8); K.circle(ctx, 540, 320, 70, '#f4f4f4', 8);
  ctx.save(); ctx.setLineDash([26, 18]); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#7a5a42'; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(540, 960, 400, 640, 0, Math.PI / 2, Math.PI * 1.5); ctx.stroke(); ctx.restore();
  const u = K.seg(t, 0.5, S.dur * 0.6); K.stroke(ctx, [[540, 1530], [540, K.lerp(1530, 390, u)]], 16, C.green);
  numCard(ctx, '55 km', 200, 960, 1, { size: 80, fill: '#fff' });
  numCard(ctx, '15 km', 860, 960, K.seg(t, S.dur * 0.6, S.dur * 0.75, 'back'), { size: 110, fill: C.gold });
}
function g9(ctx, t, S) {
  K.sky(ctx, '#f2a65a', '#fde2b0'); K.sun(ctx, 540, 900, 200, '#ffe7a0');
  ridge(ctx, 1); K.ground(ctx, 1500, '#b58a5a');
  K.person(ctx, { ...MANJHI, hair: '#cfcfcf', x: 540, y: 1850, s: 1.2, t, mood: 'happy', armR: 2.8, elbowR: 0.2, holdR: hammer, armL: 0.3 });
  for (let i = 0; i < 2; i++) K.person(ctx, { ...[PPL.boy, PPL.lady][i], x: 220 + i * 640, y: 1880, s: 0.6, t, flip: !!i, mood: 'happy', armL: 2.4, armR: 2.4, elbowL: 0.4, elbowR: 0.4 });
}
