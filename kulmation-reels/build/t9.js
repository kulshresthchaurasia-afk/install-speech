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
/* Reel 9 (stick): knocker-uppers.
   TRUE: in Britain and Ireland during and after the Industrial Revolution, before cheap reliable alarm clocks, "knocker-ups" were paid
   a few pence a week to wake factory workers by tapping upstairs windows with a long pole; some (e.g. Mary Smith of London's East End)
   shot dried peas through a pea-shooter; they kept tapping until the client answered; many worked nights and slept by day.
   The job faded as alarm clocks became cheap. */
window.STORY = { ...HI, title: 'अलार्म घड़ी से पहले', style: 'stick',
  shots: [
    { text: "अलार्म घड़ी से पहले लोग सुबह कैसे जागते थे? इंग्लैंड में, इसके लिए पैसे देकर एक आदमी रखा जाता था!", draw: k1 },
    { text: "उन्हें कहते थे, नॉकर अप, यानी खिड़की खटखटाकर जगाने वाला।", draw: k2 },
    { text: "कारख़ानों के मज़दूरों को सुबह सुबह पहुँचना होता था, और अच्छी घड़ियाँ महँगी थीं।", draw: k3 },
    { text: "नॉकर अप भोर से पहले, गलियों में घूमता था, एक लंबे डंडे के साथ।", draw: k4 },
    { text: "वो डंडे से ऊपर की खिड़की पर, ठक ठक करता, जब तक अंदर से कोई जवाब न दे।", draw: k5 },
    { text: "कुछ नॉकर अप तो नली से सूखे मटर फूँककर, खिड़की पर निशाना लगाते थे!", draw: k6 },
    { text: "बदले में, हर हफ़्ते कुछ पैसे मिलते थे।", draw: k7 },
    { text: "पर नॉकर अप को कौन जगाता था? अक्सर वो रात भर जागते, और दिन में सोते थे।", draw: k8 },
    { text: "जब सस्ती अलार्म घड़ियाँ आ गईं, तो ये काम धीरे धीरे ग़ायब हो गया।", draw: k9 },
    { text: "ऐसी ही अनसुनी कहानियों के लिए, कुलमेशन को फ़ॉलो कीजिए।", draw: cta },
  ] };

const KNOCK = { skin: '#f0c8a4', body: '#4a4f5c', legs: '#2a2a33', hair: '#6a4a2a', hat: 'cap', hatColor: '#2a2a33', moustache: true };
function dawn(ctx, t) { K.sky(ctx, '#dfe8f2', '#fbf0de'); K.ground(ctx, 1500, '#cfc6b4'); }
function terrace(ctx, x0 = 40, n = 3, lit = -1) { for (let i = 0; i < n; i++) { const x = x0 + i * 340; K.rrect(ctx, x, 700, 320, 800, 0, '#d9c8b0', 7);
  K.poly(ctx, [[x - 10, 700], [x + 160, 580], [x + 330, 700]], '#9a8a7a', 7);
  K.rrect(ctx, x + 100, 790, 120, 150, 6, i === lit ? '#ffe68a' : '#f4f4f4', 7); K.rrect(ctx, x + 40, 1100, 100, 150, 6, '#f4f4f4', 7); K.rrect(ctx, x + 200, 1250, 90, 250, 6, '#8a5a3a', 7); } }
function pole(len = 900) { return c => { K.stroke(c, [[0, -40], [0, len]], 12, '#7a5a3a'); }; }
function clock(ctx, x, y, s, t, ring = 0) { K.with(ctx, c => { c.rotate(ring * K.wave(t, 12, 0.15)); K.circle(c, -70, -110, 40, '#ffd34d', 7); K.circle(c, 70, -110, 40, '#ffd34d', 7); K.circle(c, 0, 0, 130, '#ffffff', 9); K.stroke(c, [[0, 0], [0, -80]], 10); K.stroke(c, [[0, 0], [55, 20]], 10); }, { x, y, sx: s, sy: s }); }
function k1(ctx, t, S) {
  dawn(ctx, t); terrace(ctx, 40, 3);
  clock(ctx, 540, 420, 1, t); cross(ctx, 700, 300, K.seg(t, 0.8, 1.3, 'back'));
  K.person(ctx, { ...KNOCK, x: 540, y: 1800, s: 0.9, t, mood: 'smug', armR: 2.8, elbowR: 0.1, holdR: pole(500) });
}
function k2(ctx, t, S) {
  dawn(ctx, t); terrace(ctx, 200, 2, 0);
  const tap = Math.max(0, Math.sin(t * 9));
  K.person(ctx, { ...KNOCK, x: 300, y: 1800, s: 1.0, t, mood: 'happy', armR: 2.6 + tap * 0.12, elbowR: 0.1, holdR: pole(560) });
  if (tap > 0.9) K.burst(ctx, 360, 860, 50, '#fff5a8');
}
function k3(ctx, t, S) {
  dawn(ctx, t);
  K.rrect(ctx, 520, 600, 480, 900, 0, '#b0a090', 7); K.rrect(ctx, 820, 300, 80, 320, 0, '#8a7a6a', 7);
  for (let i = 0; i < 3; i++) { const ph = (t * 0.4 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 0.6 * (1 - ph); K.circle(ctx, 860, 280 - ph * 260, 40 + ph * 50, '#9a9a9a', 0); ctx.restore(); }
  for (let i = 0; i < 4; i++) { const u = K.seg(t, i * 0.4, S.dur, 'lin'); K.person(ctx, { ...PPL.man, x: K.lerp(-100, 600, u) - i * 120, y: 1800, s: 0.6, t: t + i, mood: 'neutral', walk: t * 8, armL: 0.6, armR: 0.6 }); }
  clock(ctx, 260, 420, 0.8, t); numCard(ctx, '£££', 260, 650, K.seg(t, S.dur * 0.6, S.dur * 0.75, 'back'), { size: 90, fill: C.gold });
}
function k4(ctx, t, S) {
  dawn(ctx, t); terrace(ctx, -100, 4);
  const u = K.seg(t, 0, S.dur, 'lin');
  K.person(ctx, { ...KNOCK, x: K.lerp(100, 900, u), y: 1820, s: 0.9, t, mood: 'neutral', walk: t * 7, armR: 2.9, elbowR: 0.05, holdR: pole(700) });
}
function k5(ctx, t, S) {
  dawn(ctx, t); terrace(ctx, 200, 2, K.seg(t, S.dur * 0.6, S.dur * 0.62) > 0.5 ? 0 : -1);
  const tap = Math.max(0, Math.sin(t * 9)), woke = K.seg(t, S.dur * 0.6, S.dur * 0.75, 'back');
  K.person(ctx, { ...KNOCK, x: 300, y: 1800, s: 1.0, t, mood: woke > 0.5 ? 'happy' : 'determined', armR: woke > 0.5 ? 2.2 : 2.6 + tap * 0.12, elbowR: 0.1, holdR: pole(560) });
  if (tap > 0.9 && woke < 0.5) K.burst(ctx, 360, 860, 50, '#fff5a8');
  pop(ctx, woke, 360, 740, c => K.label(c, 'OK!', 0, 0, { size: 70, fill: '#fff' }));
}
function k6(ctx, t, S) {
  dawn(ctx, t); terrace(ctx, 200, 2);
  K.person(ctx, { ...PPL.lady, body: '#4a4f5c', legs: '#4a4f5c', x: 260, y: 1820, s: 1.0, t, mood: 'determined', armR: 2.2, elbowR: 0.2, holdR: c => K.stroke(c, [[0, 0], [0, -130]], 12, '#7a5a3a') });
  for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i / 3) % 1; K.circle(ctx, K.lerp(330, 360, ph), K.lerp(1060, 870, ph), 12, '#5fa04a', 4); }
  if ((t * 1.2) % 1 > 0.9) K.burst(ctx, 360, 870, 40, '#fff5a8');
}
function k7(ctx, t, S) {
  dawn(ctx, t); terrace(ctx, 200, 2);
  K.person(ctx, { ...KNOCK, x: 380, y: 1820, s: 1.0, t, mood: 'happy', armR: 1.5, elbowR: 0.4, holdL: pole(500), armL: 0.2 });
  K.person(ctx, { ...PPL.man, x: 720, y: 1820, s: 1.0, t, flip: true, mood: 'happy', armR: 1.5, elbowR: 0.4 });
  for (let i = 0; i < 3; i++) { const u = K.seg(t, 0.6 + i * 0.4, 1.2 + i * 0.4); if (u > 0) K.circle(ctx, K.lerp(640, 470, u), 1270 - Math.sin(u * Math.PI) * 100, 26, '#ffd34d', 6); }
}
function k8(ctx, t, S) {
  dawn(ctx, t); terrace(ctx, 200, 2);
  qmark(ctx, 540, 450, K.seg(t, 0.3, 0.8, 'back') * (1 - K.seg(t, S.dur * 0.45, S.dur * 0.5)), t);
  const bed = K.seg(t, S.dur * 0.45, S.dur * 0.55);
  if (bed > 0) { K.rrect(ctx, 200, 1600, 680, 120, 20, '#9fb6d6', 7); K.rrect(ctx, 200, 1500, 140, 220, 20, '#7a5a3a', 7);
    K.with(ctx, c => K.person(c, { ...KNOCK, hat: null, x: 0, y: 0, s: 0.8, t, eyesClosed: true, mood: 'happy' }), { x: 720, y: 1560, rot: -Math.PI / 2 }); K.sun(ctx, 860, 300, 100);
    for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; K.label(ctx, 'z', 520 + ph * 120, 1350 - ph * 300, { size: 60 + i * 20, bg: false }); ctx.restore(); } }
  else K.person(ctx, { ...KNOCK, x: 300, y: 1800, s: 1.0, t, mood: 'shock', armR: 2.6, elbowR: 0.1, holdR: pole(560) });
}
function k9(ctx, t, S) {
  dawn(ctx, t); terrace(ctx, 200, 2, 0);
  clock(ctx, 400, 900, 0.7, t, K.seg(t, 0.6, 1.0));
  K.person(ctx, { ...KNOCK, x: 760, y: 1820, s: 0.9, t, mood: 'sad', walk: t * 5, flip: true, armR: 0.2, holdL: pole(500) });
  ctx.save(); ctx.globalAlpha = K.seg(t, S.dur * 0.5, S.dur); K.rrect(ctx, 0, 0, K.W, K.H, 0, '#fbf0de', 0); ctx.restore();
  clock(ctx, 400, 900, 0.7 + 0.2 * K.seg(t, S.dur * 0.5, S.dur), t, 1);
}
