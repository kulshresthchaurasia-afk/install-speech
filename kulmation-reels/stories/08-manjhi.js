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
