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
