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
