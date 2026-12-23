/* Hindi, copyright-free: "you can hear walls" (human echolocation).
   TRUE: Cornell, 1944 (Supa, Cotzin & Dallenbach): blindfolded people stopped before a wall and said they felt it on the face;
         with ears plugged they walked into it. Some blind people echolocate with tongue clicks, and it activates the visual cortex
         (Thaler, Arnott & Goodale, PLoS ONE 2011). Sighted and blind beginners learned click echolocation in a 10-week course (Norman et al., PLoS ONE 2021).
   INVENTED: all characters and scenes. No anime characters, names or music. */
window.STORY = {
  title: "दीवार को सुनना सीखिए",
  lang: "hi-IN",
  voiceHints: ["Swara", "Madhur", "Google हिन्दी", "Hemant", "Kalpana", "Lekha", "Hindi"],
  rate: 1.05,
  captions: false,
  shots: [
    { text: "लाइट बंद, आँखें बंद, फिर भी आप दीवार से ठीक पहले रुक जाते हैं।", draw: a1 },
    { text: "जैसे अंदर से किसी ने कहा हो, रुक जाओ।", draw: a2, cam: { from: { z: 1.0 }, to: { z: 1.15, y: 120 } } },
    { text: "कार्टून वाले हीरो इसे छठी इंद्रिय कहते हैं, पर ये असली है, और आप इसे सीख सकते हैं।", draw: a3 },
    { text: "उन्नीस सौ चवालीस में, कॉर्नेल यूनिवर्सिटी ने आँखों पर पट्टी बाँधकर लोगों को दीवार की तरफ़ चलाया।", draw: a4 },
    { text: "वो सही समय पर रुक गए, और बोले कि दीवार उन्हें चेहरे पर महसूस हुई।", draw: a5 },
    { text: "फिर वैज्ञानिकों ने उनके कान बंद कर दिए, और सब सीधे दीवार से जा टकराए।", draw: a6, shake: t => (t > 2.5 && t < 2.9 ? 12 : 0) },
    { text: "यानी वो एहसास चेहरे में नहीं, कानों में था।", draw: a7, cam: { push: false } },
    { text: "आपके कदमों की आवाज़ दीवार से टकराकर लौटती है, और दिमाग़ उस गूँज को पढ़ लेता है।", draw: a8, cam: { push: false } },
    { text: "कुछ नेत्रहीन लोग जीभ से टक की आवाज़ करके, बिल्कुल ऐसे ही रास्ता देखते हैं।", draw: a9 },
    { text: "स्कैन में उनके दिमाग़ का वो हिस्सा जगमगा उठता है, जो आमतौर पर आँखों से देखता है।", draw: a10, cam: { push: false } },
    { text: "पहला तरीका: आँखें बंद करके श्श्श बोलिए, और एक किताब धीरे से चेहरे के पास लाइए।", draw: a11 },
    { text: "किताब पास आते ही आवाज़ बदल जाती है, बस उसी बदलाव को पकड़िए।", draw: a12, cam: { from: { z: 1.05 }, to: { z: 1.15 } } },
    { text: "दूसरा: किसी गलियारे में जीभ से टक टक कीजिए, और दीवारें ढूँढिए।", draw: a13 },
    { text: "तीसरा: रोज़ प्रैक्टिस कीजिए, नए लोगों ने ये सिर्फ़ दस हफ़्तों में सीख लिया।", draw: a14 },
    { text: "तो आज रात, लाइट बंद कीजिए, और अपनी दीवारों को सुनिए।", draw: a15 },
  ],
};

/* ---------- fixed characters ---------- */
const HERO = { skin: '#c98d5e', body: '#17a2a2', legs: '#2b3550', hair: '#1d1410' };        // teal hoodie: "you"
const FIGHTER = { skin: '#e2b08a', body: '#f4f4f4', legs: '#f4f4f4', hair: '#3a2416', blindfold: '#d23c3c' };
const SCI = { skin: '#e0b48f', body: '#f4f4f4', legs: '#4a4f5c', hair: '#9a9a9a', beard: true };
const V = [{ skin: '#a8714d', body: '#6d8fb3' }, { skin: '#d39b70', body: '#8fa86b' }, { skin: '#b5764a', body: '#c9925a' }, { skin: '#c98d5e', body: '#b07a9a' }]
  .map(v => ({ ...v, hair: '#1d1410', legs: '#3b3a40' }));
const ELDER = { skin: '#b07a55', body: '#5a4b8c', legs: '#2f2a40', hair: '#e8e8e8', face: (c, hy, R) => { K.rrect(c, -R * 0.75, hy - 36, R * 0.62, 50, 14, '#1d1b22', 6); K.rrect(c, R * 0.13, hy - 36, R * 0.62, 50, 14, '#1d1b22', 6); } };
const BAND = '#2b2b33', WALL_X = 860, ORANGE = '#ff9b3d', TEAL = '#5ff2e0';

/* ---------- sets and props ---------- */
function room(ctx, t, { dark = 0, sepia = 0, board = true } = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, K.mix('#e9dcc6', '#d6b98a', sepia)); g.addColorStop(1, K.mix('#cdb99a', '#b38d5c', sepia)); ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, 1300);
  K.blur(ctx, 10, c => { [140, 520].forEach(x => K.rrect(c, x, 300, 260, 420, 20, K.mix('#d8efff', '#f3dcae', sepia), 0)); });
  const f = ctx.createLinearGradient(0, 1220, 0, K.H); f.addColorStop(0, K.mix('#9a7a5c', '#a7774a', sepia)); f.addColorStop(1, '#5a3f2a'); ctx.fillStyle = f; ctx.fillRect(0, 1220, K.W, K.H - 1220);
  if (board) K.box(ctx, WALL_X, 1820, 150, 1250, 120, K.mix('#8f99a8', '#9c8c74', sepia));
  K.tint(ctx, '#070b24', dark * 0.82);
}
function lightSwitch(ctx, x, y, on) { K.rrect(ctx, x - 45, y - 70, 90, 140, 14, '#f4f4f4', 6); K.rrect(ctx, x - 16, y - 40 + (on ? 0 : 30), 32, 50, 8, '#cfcfcf', 5); }
function waves(ctx, x, y, t, dir = 1, color = ORANGE, n = 3, a = 0.8, max = 420, spread = 0.6) {
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const r = ((t * 380 + i * (max / n)) % max) + 30; ctx.globalAlpha = a * (1 - r / (max + 30)); ctx.strokeStyle = color; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.arc(x, y, r, dir > 0 ? -spread : Math.PI - spread, dir > 0 ? spread : Math.PI + spread); ctx.stroke(); }
  ctx.restore();
}
function stars(ctx, x, y, t) { for (let i = 0; i < 4; i++) { const a = t * 5 + i * Math.PI / 2; K.burst(ctx, x + Math.cos(a) * 110, y + Math.sin(a) * 30, 26, '#ffe14a', 5); } }
function stopSign(ctx, x, y, r, a) { if (a <= 0) return; const pts = []; for (let i = 0; i < 8; i++) { const an = Math.PI / 8 + i * Math.PI / 4; pts.push([x + Math.cos(an) * r * a, y + Math.sin(an) * r * a]); }
  ctx.save(); ctx.shadowColor = '#ff4d4d'; ctx.shadowBlur = 50; K.poly(ctx, pts, '#e0303a', 10); ctx.restore();
  K.with(ctx, c => { K.rrect(c, -48, -10, 96, 90, 30, '#ffffff', 6); [-36, -12, 12, 36].forEach((fx, i) => K.rrect(c, fx - 11, -78 + (i % 3 ? 0 : 14), 22, 90, 11, '#ffffff', 6)); K.rrect(c, -82, 0, 22, 60, 11, '#ffffff', 6); }, { x, y, sx: a, sy: a }); }
function stepCard(ctx, n, a) { if (a <= 0) return; K.with(ctx, c => { K.circle(c, 0, 0, 95, '#ffe14a', 10); K.label(c, String(n), 0, 6, { size: 120, bg: false }); }, { x: 150, y: 250, sx: a, rot: -0.1 }); }
function book(c) { K.rrect(c, -110, -150, 220, 300, 14, '#c0392b', 8); K.rrect(c, -110, -150, 34, 300, 10, '#8e2a20', 0); K.rrect(c, -60, -90, 130, 24, 8, '#f6c234', 0); }
function walker(ctx, t, v, { x0, x1, tStop, s = 0.8, y = 1760, bonk = false, extra = {} }) {
  const u = K.seg(t, 0.2, tStop, bonk ? 'in' : 'out'); let x = K.lerp(x0, x1, u); const after = t - tStop;
  if (bonk && after > 0) x -= Math.sin(K.clamp(after / 0.35) * Math.PI / 2) * 90;
  const moving = u < 1, mood = bonk ? (after > 0 ? 'shock' : 'determined') : (moving ? 'determined' : 'smug');
  K.person(ctx, { ...v, x, y, s, t, blindfold: BAND, mood, walk: moving ? t * 9 : null, armL: moving ? 0.9 : 0.15, armR: moving ? 0.9 : 0.15, elbowL: -0.4, elbowR: -0.4, lean: bonk && after > 0 ? -0.18 * Math.exp(-after * 2) : 0, ...extra });
  if (bonk && after > 0 && after < 0.25) K.burst(ctx, x + 120 * s, y - 590 * s, 90 * s, '#fff5a8');
  if (bonk && after > 0.2) stars(ctx, x, y - 760 * s, t);
  return x;
}
function lanes(ctx, t, n, fn, sepia = 1) {
  const h = K.H / n;
  for (let i = 0; i < n; i++) {
    ctx.save(); ctx.beginPath(); ctx.rect(0, i * h, K.W, h); ctx.clip(); ctx.translate(0, i * h);
    const g = ctx.createLinearGradient(0, 0, 0, h * 0.62); g.addColorStop(0, K.mix('#efe2c8', '#e2c48f', sepia)); g.addColorStop(1, K.mix('#dcc29a', '#c39a5e', sepia)); ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, h * 0.62);
    K.blur(ctx, 8, c => K.rrect(c, 120 + i * 90, h * 0.12, 200, h * 0.32, 14, '#f8e6c0', 0));
    const f = ctx.createLinearGradient(0, h * 0.62, 0, h); f.addColorStop(0, '#a7774a'); f.addColorStop(1, '#5a3f2a'); ctx.fillStyle = f; ctx.fillRect(0, h * 0.62, K.W, h * 0.38);
    const bt = h * 0.08, bg = ctx.createLinearGradient(WALL_X, 0, WALL_X + 150, 0); bg.addColorStop(0, '#a89a82'); bg.addColorStop(1, '#7d705c');
    ctx.fillStyle = bg; ctx.fillRect(WALL_X, bt, 150, h - bt); ctx.fillStyle = '#c8bca6'; ctx.fillRect(WALL_X, bt, 150, 18);
    fn(i, h); ctx.restore();
    if (i) K.rrect(ctx, -10, i * h - 7, K.W + 20, 14, 0, '#1d1b22', 0);
  }
}
function darkBg(ctx) { const g = ctx.createLinearGradient(0, 0, 0, K.H); g.addColorStop(0, '#0b1733'); g.addColorStop(1, '#16305a'); ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H); }

/* ---------- shots ---------- */
function a1(ctx, t, S) {
  const off = K.seg(t, 0.5, 0.8); room(ctx, t, { dark: off });
  lightSwitch(ctx, 150, 900, off < 0.5);
  const stop = Math.min(4.0, S.dur * 0.75), u = K.seg(t, 1.0, stop, 'out'), x = K.lerp(160, WALL_X - 300, u), moving = u > 0 && u < 1;
  K.person(ctx, { ...HERO, x, y: 1780, s: 0.95, t, eyesClosed: off > 0.5, mood: u >= 1 ? 'happy' : 'neutral', walk: moving ? t * 8 : null, armL: 0.8, armR: 0.8, elbowL: -0.5, elbowR: -0.5 });
  if (off > 0.5) waves(ctx, x + 100, 1760, t, 1, ORANGE, 3, 0.35);
}
function a2(ctx, t, S) {
  room(ctx, t, { dark: 1 });
  K.person(ctx, { ...HERO, x: 480, y: 1900, s: 1.35, t, eyesClosed: true, mood: 'happy', armL: 0.3, armR: 0.3 });
  stopSign(ctx, 780, 620, 130, K.seg(t, 0.4, 0.9, 'back') * (1 + 0.06 * K.wave(t, 2, 1)));
}
function a3(ctx, t, S) {
  const g = ctx.createRadialGradient(540, 900, 100, 540, 900, 1100); g.addColorStop(0, '#ffcf6b'); g.addColorStop(1, '#e0533a'); ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H);
  K.speedLines(ctx, 540, 1000, t, 0.55);
  const dodge = K.wave(t, 1.1, 1), fx = 540 + dodge * 120;
  K.person(ctx, { ...FIGHTER, x: fx, y: 1720, s: 1.0, t, mood: 'smug', lean: dodge * 0.28, armL: 1.0, armR: 1.0, elbowL: -1.4, elbowR: -1.4 });
  K.rrect(ctx, fx - 95, 1720 - 270, 190, 36, 10, '#1d1b22', 0); // black belt
  // fists fly past the dodging head
  for (let i = 0; i < 3; i++) { const ph = ((t * 0.9 + i / 3) % 1), side = i % 2 ? 1 : -1, x = 540 - side * K.lerp(700, -700, ph), y = 1060 + i * 90;
    K.with(ctx, c => { K.rrect(c, -420, -45, 330, 90, 30, '#3a5fcd', 8); K.rrect(c, -110, -70, 150, 140, 40, '#f2c9a0', 8); [-35, 0, 35].forEach(yy => K.stroke(c, [[0, yy], [36, yy]], 7)); K.rrect(c, -80, 40, 70, 40, 18, '#f2c9a0', 7); }, { x, y, sx: side * 0.8, sy: 0.8 }); }
  const real = K.seg(t, S.dur * 0.55, S.dur * 0.7, 'back');
  if (real > 0) K.with(ctx, c => { K.circle(c, 0, 0, 120, '#3fbf6b', 10); K.stroke(c, [[-55, 0], [-15, 45], [60, -45]], 22, '#ffffff'); }, { x: 860, y: 420, sx: real });
}
function a4(ctx, t, S) {
  lanes(ctx, t, 4, (i, h) => { walker(ctx, t, V[i], { x0: 40 + i * 30, x1: WALL_X - 270, tStop: Math.min(4, S.dur * 0.7) + i * 0.15, s: 0.56, y: h - 28 });
    if (i === 0) K.label(ctx, '1944', 210, 110, { size: 74, fill: '#f6e7c4' }); });
}
function a5(ctx, t, S) {
  room(ctx, t, { sepia: 1 });
  const touch = K.seg(t, 1.0, 1.8);
  K.person(ctx, { ...V[2], x: WALL_X - 300, y: 1800, s: 1.0, t, blindfold: BAND, mood: 'shock', armR: K.lerp(0.2, 2.5, touch), elbowR: K.lerp(0, 2.4, touch), armL: 0.2, look: 0.6 });
  ctx.save(); ctx.globalAlpha = touch; for (let i = 0; i < 4; i++) { const x = WALL_X - 120 + i * 26; K.path(ctx, c => { c.moveTo(x, 1080); for (let k = 0; k < 6; k++) c.quadraticCurveTo(x + (k % 2 ? 16 : -16), 1110 + k * 40, x, 1130 + k * 40); }, null, 6); } ctx.restore();
  K.tint(ctx, '#7a5a2a', 0.15);
}
function a6(ctx, t, S) {
  const plug = K.seg(t, 0.2, 0.8) > 0.5;
  lanes(ctx, t, 4, (i, h) => walker(ctx, t, V[i], { x0: 40 + i * 30, x1: WALL_X - 80, tStop: 2.6 + i * 0.08, s: 0.56, y: h - 28, bonk: true, extra: { earplugs: plug } }));
}
function a7(ctx, t, S) {
  darkBg(ctx);
  K.person(ctx, { ...V[2], x: 540, y: 2500, s: 2.4, t, blindfold: BAND, mood: 'neutral' });
  const hy = 2500 - 585 * 2.4, R = 112 * 2.4;
  const cross = K.seg(t, 0.4, 0.9, 'back'), tick = K.seg(t, S.dur * 0.45, S.dur * 0.6, 'back');
  if (cross > 0) K.with(ctx, c => { K.stroke(c, [[-60, -60], [60, 60]], 26, '#e0303a'); K.stroke(c, [[60, -60], [-60, 60]], 26, '#e0303a'); }, { x: 540 - R * 0.45, y: hy + 60, sx: cross });
  if (tick > 0) { ctx.save(); ctx.shadowColor = TEAL; ctx.shadowBlur = 60; K.circle(ctx, 540 + R + 10, hy + 10, 70 * tick, null, 14); ctx.restore(); waves(ctx, 540 + R + 10, hy + 10, t, 1, TEAL, 3, 0.9 * tick, 300); }
}
function a8(ctx, t, S) {
  darkBg(ctx); K.box(ctx, 900, 1800, 120, 1400, 100, '#8f99a8');
  const fy = 1760, hx = 330, s = 1.05;
  K.person(ctx, { ...HERO, x: hx, y: fy, s, t, eyesClosed: true, mood: 'neutral', walk: K.seg(t, 0, 1) < 1 ? t * 7 : null, armL: 0.5, armR: 0.5 });
  waves(ctx, hx + 80, fy - 20, t, 1, ORANGE, 3, 0.9);
  const back = K.seg(t, S.dur * 0.3, S.dur * 0.55);
  if (back > 0) { ctx.save(); ctx.globalAlpha = back; waves(ctx, 900, fy - 620 * s, t, -1, TEAL, 3, 0.9); ctx.restore(); }
  const brain = K.seg(t, S.dur * 0.6, S.dur * 0.8, 'back');
  if (brain > 0) { const hy = fy - 585 * s, by = hy - 62 * s; ctx.save(); ctx.shadowColor = '#ffe14a'; ctx.shadowBlur = 70 * brain; K.ellipse(ctx, hx, by, 66 * s * brain, 38 * s * brain, '#ffb3c7', 6); ctx.restore();
    K.path(ctx, c => { c.moveTo(hx - 40 * s * brain, by); c.quadraticCurveTo(hx - 15 * s, by - 25 * s * brain, hx, by); c.quadraticCurveTo(hx + 15 * s, by + 25 * s * brain, hx + 40 * s * brain, by); }, null, 5); }
}
function a9(ctx, t, S) {
  ctx.fillStyle = '#050a18'; ctx.fillRect(0, 0, K.W, K.H);
  // walls appear only where the click's echo reaches them
  const pulse = (t % 1.6) / 1.6, r = pulse * 1400, a = 1 - pulse;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = TEAL; ctx.lineWidth = 10; ctx.shadowColor = TEAL; ctx.shadowBlur = 30;
  [[[120, 200], [120, 1850]], [[960, 200], [960, 1850]], [[120, 1850], [960, 1850]], [[700, 500], [960, 500]], [[120, 900], [380, 900]]].forEach(([p, q]) => {
    if (Math.hypot((p[0] + q[0]) / 2 - 540, (p[1] + q[1]) / 2 - 1200) < r) K.stroke(ctx, [p, q], 10, TEAL); });
  ctx.restore();
  K.person(ctx, { ...ELDER, x: 540, y: 1800, s: 0.95, t, mood: 'happy', talk: pulse < 0.15 ? 0.8 : 0, armR: 0.6, elbowR: -0.3, holdR: c => K.stroke(c, [[0, 0], [60, 260]], 16, '#ffffff') });
  waves(ctx, 600, 1295, t * 0.8, 1, TEAL, 2, 0.8, 500, 1.2); waves(ctx, 480, 1295, t * 0.8, -1, TEAL, 2, 0.8, 500, 1.2);
}
function a10(ctx, t, S) {
  darkBg(ctx);
  const cx = 540, cy = 980, glow = K.seg(t, S.dur * 0.35, S.dur * 0.6);
  ctx.save(); ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 14; ctx.shadowColor = '#8fd3ff'; ctx.shadowBlur = 30; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, 380, Math.PI * 0.85, Math.PI * 2.25); ctx.lineTo(cx + 420, cy + 230); ctx.lineTo(cx + 330, cy + 290); ctx.lineTo(cx + 300, cy + 470); ctx.lineTo(cx - 120, cy + 470); ctx.lineTo(cx - 200, cy + 300); ctx.closePath(); ctx.stroke(); ctx.restore();
  K.ellipse(ctx, cx - 10, cy - 60, 300, 220, '#24467a', 8);
  for (let i = 0; i < 5; i++) K.path(ctx, c => { c.moveTo(cx - 250 + i * 110, cy - 220); c.bezierCurveTo(cx - 200 + i * 110, cy - 120, cx - 300 + i * 110, cy - 20, cx - 240 + i * 110, cy + 90); }, null, 5);
  // the back of the brain (seeing area) lights up when the click echo arrives
  if (glow > 0) { ctx.save(); ctx.shadowColor = '#ffffff'; ctx.shadowBlur = 80 * glow; ctx.globalAlpha = glow; K.ellipse(ctx, cx - 230, cy - 40, 90, 130, '#e8fbff', 0); ctx.restore(); }
  waves(ctx, cx + 470, cy + 120, t, 1, TEAL, 2, 0.8, 300); waves(ctx, cx + 820, cy + 120, t, -1, TEAL, 2, 0.6 * K.seg(t, 0.5, 1), 300);
}
function a11(ctx, t, S) {
  room(ctx, t, { dark: 0.6, board: false }); stepCard(ctx, 1, K.seg(t, 0.2, 0.6, 'back'));
  K.person(ctx, { ...HERO, x: 400, y: 2050, s: 1.5, t, eyesClosed: true, mood: 'neutral', talk: 0.35 + 0.1 * K.wave(t, 3, 1), armR: 1.5, elbowR: 0.4 });
  waves(ctx, 520, 1255, t, 1, '#ffffff', 3, 0.5, 260);
  const bx = K.lerp(1000, 760, K.seg(t, 0.8, S.dur * 0.9, 'inOut'));
  K.with(ctx, book, { x: bx, y: 1150, rot: 0.08 });
}
function a12(ctx, t, S) {
  room(ctx, t, { dark: 0.6, board: false });
  K.person(ctx, { ...HERO, x: 400, y: 2050, s: 1.5, t, eyesClosed: true, mood: 'happy', talk: 0.3, armR: 1.5, elbowR: 0.4 });
  K.with(ctx, book, { x: 700, y: 1150, rot: 0.08 });
  waves(ctx, 540, 1255, t, 1, '#ffffff', 3, 0.5, 120);
  const back = K.seg(t, 0.6, 1.4); if (back > 0) { ctx.save(); ctx.globalAlpha = back; waves(ctx, 600, 1200, t, -1, TEAL, 3, 0.9, 160); ctx.restore(); }
  const ah = K.seg(t, S.dur * 0.5, S.dur * 0.65, 'back'); if (ah > 0) { ctx.save(); ctx.shadowColor = TEAL; ctx.shadowBlur = 50; K.circle(ctx, 400 + 112 * 1.5, 2050 - 585 * 1.5, 50 * ah, null, 12); ctx.restore(); }
}
function a13(ctx, t, S) {
  room(ctx, t, { dark: 0.9, board: false }); stepCard(ctx, 2, K.seg(t, 0.2, 0.6, 'back'));
  const pulse = (t % 1.3) / 1.3;
  ctx.save(); ctx.globalAlpha = 1 - pulse; ctx.shadowColor = TEAL; ctx.shadowBlur = 30;
  if (pulse * 1300 > 300) { K.stroke(ctx, [[60, 400], [60, 1900]], 12, TEAL); K.stroke(ctx, [[1020, 400], [1020, 1900]], 12, TEAL); }
  if (pulse * 1300 > 800) K.stroke(ctx, [[60, 400], [1020, 400]], 12, TEAL);
  ctx.restore();
  const u = K.seg(t, 0.4, S.dur * 0.9, 'lin');
  K.person(ctx, { ...HERO, x: 540, y: K.lerp(1880, 1780, u), s: K.lerp(0.95, 0.8, u), t, eyesClosed: true, mood: 'happy', talk: pulse < 0.12 ? 0.8 : 0, walk: t * 6, armL: 0.6, armR: 0.6 });
  waves(ctx, 600, 1200, t * 0.8, 1, TEAL, 2, 0.8, 450, 1.2); waves(ctx, 480, 1200, t * 0.8, -1, TEAL, 2, 0.8, 450, 1.2);
}
function a14(ctx, t, S) {
  room(ctx, t, { board: false }); stepCard(ctx, 3, K.seg(t, 0.2, 0.6, 'back'));
  K.rrect(ctx, 690, 330, 280, 300, 18, '#ffffff', 8); K.rrect(ctx, 690, 330, 280, 80, 18, '#2f86e0', 8);
  K.label(ctx, String(Math.round(K.lerp(1, 10, K.seg(t, 0.6, S.dur * 0.75, 'in')))), 830, 520, { size: 140, bg: false });
  const pro = K.seg(t, S.dur * 0.7, S.dur * 0.85);
  K.person(ctx, { ...HERO, x: 480, y: 1800, s: 1.0, t, eyesClosed: true, mood: pro ? 'smug' : 'determined', talk: (t % 1) < 0.12 ? 0.8 : 0, armL: K.lerp(0.4, 2.7, pro), elbowL: 0.3 * pro, armR: 0.4 });
  waves(ctx, 560, 1210, t, 1, TEAL, 3, 0.7, 380);
}
function a15(ctx, t, S) {
  const off = K.seg(t, 0.8, 1.1); room(ctx, t, { dark: off });
  lightSwitch(ctx, 820, 900, off < 0.5);
  K.person(ctx, { ...HERO, x: 480, y: 1800, s: 1.05, t, eyesClosed: off > 0.5, mood: 'happy', flip: off < 0.5, armL: off < 0.5 ? 0.2 : 0.2, armR: off < 0.5 ? 0.2 : 0.2 });
  if (off > 0.5) { waves(ctx, 580, 1760, t, 1, ORANGE, 3, 0.5); waves(ctx, 640, 1130, t, 1, TEAL, 3, 0.5 * K.seg(t, 1.5, 2.2)); }
}
