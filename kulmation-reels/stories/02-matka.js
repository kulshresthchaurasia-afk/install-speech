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
  matka(ctx, 820, 1760, 0.7);
  K.person(ctx, { ...PPL.old, x: 220, y: 1800, s: 1.0, t, mood: 'happy', armR: 1.2, elbowR: 0.9 });
  K.person(ctx, { ...PPL.boy, x: 520, y: 1840, s: 0.7, t, mood: 'laugh', armL: 2.5, elbowL: 0.4 });
  numCard(ctx, '₹ 0', 540, 450, K.seg(t, S.dur * 0.5, S.dur * 0.65, 'back'), { size: 130, fill: C.gold });
}
