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
/* Reel 3 (xray): Wilhelm Röntgen discovers X-rays.
   TRUE: 8 Nov 1895, Würzburg; a cardboard-covered Crookes tube made a barium platinocyanide screen glow; he called the unknown rays "X";
   22 Dec 1895 X-ray of his wife Anna Bertha's hand with her ring (she is reported to have said "I have seen my death");
   used by doctors within months in 1896; he did not patent it; first Nobel Prize in Physics, 1901. */
window.STORY = { ...HI, title: 'जब पत्नी ने अपनी हड्डियाँ देखीं', style: 'xray',
  shots: [
    { text: "एक वैज्ञानिक ने अपनी पत्नी के हाथ की ऐसी तस्वीर खींची, कि वो बोलीं, मैंने अपनी मौत देख ली।", draw: x1 },
    { text: "आठ नवंबर अठारह सौ पचानवे, जर्मनी। विल्हेम रॉन्टगन अँधेरे कमरे में, एक काँच की ट्यूब पर प्रयोग कर रहे थे।", draw: x2 },
    { text: "ट्यूब काले गत्ते से ढकी थी, फिर भी कमरे में रखी एक स्क्रीन चमकने लगी।", draw: x3, cam: { push: false } },
    { text: "कोई अनजानी किरण गत्ते के आर पार जा रही थी। उन्होंने इसे नाम दिया, एक्स रे, यानी अनजानी किरण।", draw: x4 },
    { text: "उन्होंने हाथ आगे किया, और स्क्रीन पर अपनी ही हड्डियाँ हिलती दिखीं।", draw: x5, cam: { from: { z: 1 }, to: { z: 1.12 } } },
    { text: "कुछ हफ़्तों बाद, उन्होंने पत्नी के हाथ की तस्वीर ली, अँगूठी समेत।", draw: x6, cam: { push: false } },
    { text: "कुछ ही महीनों में, दुनिया भर के डॉक्टर इससे टूटी हड्डियाँ ढूँढने लगे।", draw: x7 },
    { text: "रॉन्टगन ने इसका पेटेंट तक नहीं लिया, ताकि ये खोज सबके काम आए।", draw: x8 },
    { text: "और उन्नीस सौ एक में, उन्हें फ़िज़िक्स का सबसे पहला नोबेल पुरस्कार मिला।", draw: x9 },
    { text: "ऐसी ही अनसुनी कहानियों के लिए, कुलमेशन को फ़ॉलो कीजिए।", draw: cta },
  ] };

const ROENT = { skin: '#f0c8a4', body: '#3a3f4a', legs: '#2a2a33', hair: '#5a4a3a', beard: true };
const BERTHA = { skin: '#f0c8a4', body: '#7a3b5a', legs: '#7a3b5a', hair: '#6a4a2a' };
function lab(ctx, t, glow = 0) {
  ctx.fillStyle = '#0a0f1c'; ctx.fillRect(0, 0, K.W, K.H);
  K.rrect(ctx, 0, 1380, K.W, 540, 0, '#161d2e', 0);
  table(ctx, 120, 1380, 840, '#3a2a20');
  if (glow > 0) { ctx.save(); ctx.globalAlpha = glow; const g = ctx.createRadialGradient(780, 900, 20, 780, 900, 600); g.addColorStop(0, 'rgba(120,255,200,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H); ctx.restore(); }
}
function tube(ctx, x, y, s = 1, covered = true, t = 0) {
  K.with(ctx, c => {
    K.ellipse(c, 0, 0, 150, 90, '#bfe6ff', 7); K.rrect(c, -260, -18, 130, 36, 10, '#bfe6ff', 6); K.rrect(c, 130, -18, 130, 36, 10, '#bfe6ff', 6);
    if (covered) K.rrect(c, -200, -120, 400, 240, 20, '#111111', 7);
    K.stroke(c, [[-260, 0], [-330, 120]], 6, '#c0392b'); K.stroke(c, [[260, 0], [330, 120]], 6, '#c0392b');
  }, { x, y, sx: s, sy: s });
}
function screen(ctx, x, y, glow, w = 300, h = 380) {
  K.rrect(ctx, x - w / 2, y - h, w, h, 12, '#3a2a20', 8);
  ctx.save(); if (glow > 0) { ctx.shadowColor = '#8affc8'; ctx.shadowBlur = 80 * glow; }
  K.rrect(ctx, x - w / 2 + 25, y - h + 25, w - 50, h - 50, 6, K.mix('#1b2a24', '#b9ffd9', glow), 0); ctx.restore();
}
function handBones(c, ring = false, a = 1) {
  c.save(); c.globalAlpha = a;
  K.path(c, p => { p.moveTo(-110, 300); p.lineTo(-120, 40); p.quadraticCurveTo(-200, -20, -230, -140); p.lineTo(-190, -160); p.lineTo(-110, -60); p.lineTo(-100, -330); p.lineTo(-60, -340); p.lineTo(-40, -110);
    p.lineTo(-20, -390); p.lineTo(20, -390); p.lineTo(30, -110); p.lineTo(60, -360); p.lineTo(100, -350); p.lineTo(90, -90); p.lineTo(140, -280); p.lineTo(175, -265); p.lineTo(130, 40); p.lineTo(120, 300); p.closePath(); }, 'rgba(160,200,255,0.25)', 0);
  const bone = (pts, w) => K.stroke(c, pts, w, '#f2fbff');
  bone([[-90, 260], [-80, 60]], 28); bone([[90, 260], [80, 60]], 28);
  [[-150, -80, -215, -150], [-85, -70, -80, -320], [-5, -90, 0, -375], [70, -80, 80, -340], [120, -50, 155, -260]].forEach(([x1, y1, x2, y2], i) => {
    bone([[0 + (i - 2) * 30, 40], [x1, y1]], 18); for (let k = 0; k < 3; k++) { const u1 = k / 3 + 0.04, u2 = (k + 1) / 3 - 0.04; bone([[K.lerp(x1, x2, u1), K.lerp(y1, y2, u1)], [K.lerp(x1, x2, u2), K.lerp(y1, y2, u2)]], 15 - k * 2); } });
  for (let i = 0; i < 6; i++) K.circle(c, -60 + (i % 3) * 60, 0 + Math.floor(i / 3) * 40, 16, '#f2fbff', 0);
  if (ring) { c.save(); c.shadowColor = '#ffffff'; c.shadowBlur = 25; K.rrect(c, 40, -175, 70, 26, 10, '#ffffff', 0); c.restore(); }
  c.restore();
}
function x1(ctx, t, S) {
  ctx.fillStyle = '#060a14'; ctx.fillRect(0, 0, K.W, K.H);
  const a = K.seg(t, 0.3, 1.2);
  ctx.save(); ctx.shadowColor = '#bfe6ff'; ctx.shadowBlur = 40; K.with(ctx, c => handBones(c, true, a), { x: 540, y: 1050, sx: 1.5 }); ctx.restore();
  const shock = K.seg(t, S.dur * 0.55, S.dur * 0.7, 'back');
  if (shock > 0) K.person(ctx, { ...BERTHA, x: 860, y: 2050, s: 1.2 * shock, t, mood: 'shock', flip: true });
  numCard(ctx, '1895', 220, 280, K.seg(t, 0.2, 0.6, 'back'), { size: 100, fill: '#fff' });
}
function x2(ctx, t, S) {
  lab(ctx, t); tube(ctx, 420, 1260, 0.9, false, t);
  ctx.save(); ctx.globalAlpha = 0.6 + 0.4 * K.wave(t, 6, 1); ctx.shadowColor = '#b48aff'; ctx.shadowBlur = 50; K.ellipse(ctx, 420, 1260, 110, 60, 'rgba(190,150,255,0.5)', 0); ctx.restore();
  K.person(ctx, { ...ROENT, x: 820, y: 1800, s: 1.0, t, flip: true, mood: 'determined', armR: 1.3, elbowR: -0.4 });
  numCard(ctx, '8.11.1895', 540, 360, K.seg(t, 0.3, 0.8, 'back'), { size: 90, fill: '#fff' });
}
function x3(ctx, t, S) {
  const glow = K.seg(t, S.dur * 0.4, S.dur * 0.55);
  lab(ctx, t, glow); tube(ctx, 320, 1260, 0.8, true, t); screen(ctx, 820, 1380, glow);
  K.person(ctx, { ...ROENT, x: 540, y: 1840, s: 0.85, t, mood: glow > 0.5 ? 'shock' : 'neutral', look: glow > 0.5 ? 0.8 : -0.5 });
}
function x4(ctx, t, S) {
  lab(ctx, t, 0.6); tube(ctx, 300, 1100, 0.8, true, t); screen(ctx, 860, 1380, 1);
  K.rrect(ctx, 520, 860, 40, 500, 6, '#4a3a2a', 7);
  for (let i = 0; i < 6; i++) { const ph = (t * 0.9 + i / 6) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.strokeStyle = '#9affd0'; ctx.lineWidth = 10; ctx.shadowColor = '#9affd0'; ctx.shadowBlur = 25;
    ctx.beginPath(); ctx.arc(300, 1100, 200 + ph * 520, -0.3, 0.3); ctx.stroke(); ctx.restore(); }
  numCard(ctx, 'X ?', 540, 460, K.seg(t, S.dur * 0.55, S.dur * 0.7, 'back'), { size: 200, fill: C.gold });
}
function x5(ctx, t, S) {
  lab(ctx, t, 0.4); screen(ctx, 540, 1300, 0.35, 560, 760);
  const wig = K.wave(t, 1.6, 0.12);
  ctx.save(); ctx.beginPath(); ctx.rect(285, 565, 510, 710); ctx.clip();
  K.with(ctx, c => handBones(c, false, K.seg(t, 0.5, 1.2)), { x: 540, y: 1120, sx: 1.0, rot: wig }); ctx.restore();
  K.person(ctx, { ...ROENT, x: 160, y: 1900, s: 0.85, t, mood: 'shock', armR: 1.6, elbowR: 0.2 });
}
function x6(ctx, t, S) {
  ctx.fillStyle = '#060a14'; ctx.fillRect(0, 0, K.W, K.H);
  K.rrect(ctx, 190, 340, 700, 1200, 10, '#1d2a3a', 9);
  const dev = K.seg(t, 0.4, S.dur * 0.6);
  ctx.save(); ctx.shadowColor = '#bfe6ff'; ctx.shadowBlur = 30; K.with(ctx, c => handBones(c, true, dev), { x: 540, y: 1000, sx: 1.25 }); ctx.restore();
  const ring = K.seg(t, S.dur * 0.6, S.dur * 0.75, 'back'); if (ring > 0) { ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(540 + 94, 1000 - 202, 90 * ring, 0, 6.28); ctx.stroke(); ctx.restore(); }
  numCard(ctx, '22.12.1895', 540, 1680, K.seg(t, 0.3, 0.8, 'back'), { size: 80, fill: '#fff' });
}
function x7(ctx, t, S) {
  ctx.fillStyle = '#0a1424'; ctx.fillRect(0, 0, K.W, K.H);
  // light box with a broken leg bone
  K.rrect(ctx, 160, 300, 760, 900, 16, '#2a3648', 9);
  ctx.save(); ctx.shadowColor = '#d8f2ff'; ctx.shadowBlur = 40; K.rrect(ctx, 200, 340, 680, 820, 8, '#22344c', 0);
  K.stroke(ctx, [[540, 400], [520, 740]], 60, '#f2fbff'); K.stroke(ctx, [[530, 790], [560, 1100]], 60, '#f2fbff'); ctx.restore();
  const hit = K.seg(t, S.dur * 0.35, S.dur * 0.5, 'back'); if (hit > 0) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(530, 765, 110 * hit, 0, 6.28); ctx.stroke(); ctx.restore(); }
  K.person(ctx, { ...PPL.sahib, body: '#f4f4f4', legs: '#3a3f4a', x: 300, y: 1850, s: 0.85, t, mood: 'determined', armR: 2.3, elbowR: 0.2 });
  K.person(ctx, { ...PPL.boy, x: 760, y: 1850, s: 0.8, t, flip: true, mood: hit > 0.5 ? 'shock' : 'sad' });
  numCard(ctx, '1896', 870, 230, K.seg(t, 0.2, 0.6, 'back'), { size: 80, fill: '#fff' });
}
function x8(ctx, t, S) {
  lab(ctx, t, 0.3);
  K.person(ctx, { ...ROENT, x: 400, y: 1800, s: 1.05, t, mood: 'happy', armR: 1.4, elbowR: 0.1, holdR: c => { K.rrect(c, -70, -10, 140, 180, 8, '#f4f4f4', 6); K.label(c, '©', 0, 80, { size: 70, bg: false }); } });
  const no = K.seg(t, S.dur * 0.35, S.dur * 0.5, 'back');
  if (no > 0) { K.with(ctx, c => { c.strokeStyle = C.red; c.lineWidth = 22; c.beginPath(); c.arc(0, 0, 120, 0, 6.28); c.stroke(); K.stroke(c, [[-85, -85], [85, 85]], 22, C.red); }, { x: 400 + 260, y: 1800 - 560, sx: no }); }
  [[860, 1820], [980, 1860]].forEach(([x, y], i) => K.person(ctx, { ...(i ? PPL.lady : PPL.man), x, y, s: 0.6, t, flip: true, mood: 'happy' }));
}
function x9(ctx, t, S) {
  ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, K.W, K.H);
  const r = K.rng(2); for (let i = 0; i < 40; i++) { const y = (t * 200 + r() * 1900) % 1900; K.rrect(ctx, r() * K.W, y, 18, 30, 4, r() > 0.5 ? C.gold : '#ffffff', 0); }
  K.person(ctx, { ...ROENT, x: 540, y: 1820, s: 1.1, t, mood: 'happy', armR: 2.5, elbowR: 0.3, holdR: c => { c.save(); c.shadowColor = C.gold; c.shadowBlur = 40; K.circle(c, 0, -60, 80, C.gold, 8); c.restore(); } });
  numCard(ctx, '1901', 540, 420, K.seg(t, 0.4, 0.9, 'back'), { size: 140, fill: C.gold });
}
