/* Reel 5 (pencil): measuring Everest; Radhanath Sikdar.
   TRUE: the Great Trigonometrical Survey of India measured the Himalaya from the plains with theodolites (over 100 miles away, Nepal closed
   to surveyors). Radhanath Sikdar, a Bengali mathematician and "computer" of the Survey, computed in 1852 that Peak XV was the highest;
   announced in 1856 at 29,002 ft (the commonly told story: 29,000 measured, 2 ft added so it would not look like a round guess).
   Named in 1865 after George Everest, former Surveyor General, who had objected to the use of his name. Today's figure: 8,848.86 m (2020). */
window.STORY = { ...HI, title: 'एवरेस्ट को किसने नापा?', style: 'pencil',
  shots: [
    { text: "दुनिया की सबसे ऊँची चोटी किसने ढूँढी? एक भारतीय गणितज्ञ ने, जो कभी उस पहाड़ पर गया ही नहीं!", draw: e1 },
    { text: "अठारह सौ पचास के दशक में, अंग्रेज़ पूरे भारत को त्रिकोणों में बाँटकर नाप रहे थे।", draw: e2 },
    { text: "नेपाल में घुसने की इजाज़त नहीं थी, तो हिमालय की चोटियाँ, सौ मील दूर मैदानों से नापी गईं।", draw: e3 },
    { text: "उन नापों का भारी हिसाब किया, कलकत्ता के गणितज्ञ राधानाथ सिकदर ने।", draw: e4 },
    { text: "अठारह सौ बावन में, उन्होंने पाया कि पीक फ़िफ़्टीन नाम की चोटी, दुनिया में सबसे ऊँची है।", draw: e5, cam: { from: { z: 1 }, to: { z: 1.1 } } },
    { text: "कहते हैं, हिसाब ठीक उनतीस हज़ार फ़ीट आया, तो उसमें दो फ़ीट जोड़ दिए गए, ताकि लोग अंदाज़ा न समझें!", draw: e6 },
    { text: "बाद में चोटी का नाम रखा गया जॉर्ज एवरेस्ट पर, जो ख़ुद इस नाम के ख़िलाफ़ थे।", draw: e7 },
    { text: "आज की नाप है, आठ हज़ार आठ सौ अड़तालीस मीटर, यानी उस पुराने हिसाब के बेहद क़रीब।", draw: e8 },
    { text: "तो अगली बार एवरेस्ट सुनें, तो राधानाथ सिकदर को भी याद कीजिए।", draw: e9 },
    { text: "ऐसी ही अनसुनी कहानियों के लिए, कुलमेशन को फ़ॉलो कीजिए।", draw: cta },
  ] };

const SIKDAR = { skin: '#b5764a', body: '#f2ead8', legs: '#f2ead8', hair: '#1d1410', moustache: true, dhoti: true };
const EVEREST = { ...PPL.sahib, hair: '#d8d8d8', beard: true, body: '#7a2a2a' };
function peaks(ctx, y = 1100, hi = 0, snow = '#ffffff') {
  const P = [[0, y], [120, y - 260], [230, y - 120], [360, y - 380], [470, y - 200], [560, y - 560 - hi * 80], [660, y - 240], [800, y - 420], [930, y - 180], [1080, y - 300], [1080, y + 60], [0, y + 60]];
  K.poly(ctx, P, '#8a93a6', 0);
  [[360, y - 380], [560, y - 560 - hi * 80], [800, y - 420]].forEach(([x, py]) => K.poly(ctx, [[x, py], [x - 70, py + 110], [x - 20, py + 90], [x + 20, py + 120], [x + 70, py + 100]], snow, 0));
  return [560, y - 560 - hi * 80];
}
function theodolite(ctx, x, y, s = 1, rot = -0.2) { K.with(ctx, c => {
  K.stroke(c, [[0, 0], [-90, 260]], 10, '#6b4a2a'); K.stroke(c, [[0, 0], [90, 260]], 10, '#6b4a2a'); K.stroke(c, [[0, 0], [0, 270]], 10, '#6b4a2a');
  K.rrect(c, -50, -60, 100, 60, 10, '#b58a3a', 6); c.rotate(rot); K.rrect(c, -20, -120, 160, 50, 20, '#3a3f4a', 6); }, { x, y, sx: s, sy: s }); }
function e1(ctx, t, S) {
  K.sky(ctx, '#bcd8ef', '#f4f7fb'); const top = peaks(ctx, 1250, K.seg(t, 0.3, 1.2));
  numCard(ctx, '1', top[0], top[1] - 120, K.seg(t, 0.6, 1.1, 'back'), { size: 110, fill: C.gold });
  K.ground(ctx, 1500, '#a7b28a');
  K.person(ctx, { ...SIKDAR, x: 300, y: 1850, s: 1.0, t, mood: 'smug', armR: 2.5, elbowR: 0.3, holdR: c => K.stroke(c, [[0, 0], [0, -120]], 10, '#3a3f4a') });
  cross(ctx, 820, 1500, K.seg(t, S.dur * 0.6, S.dur * 0.75, 'back'));
}
function e2(ctx, t, S) {
  K.sky(ctx, '#e6eef5', '#fbfbf6');
  const pts = [[200, 1700], [540, 1650], [880, 1720], [380, 1300], [720, 1280], [540, 900], [260, 960], [860, 950], [420, 560], [700, 520]];
  const tri = [[0, 1, 3], [1, 2, 4], [1, 3, 4], [3, 4, 5], [3, 5, 6], [4, 5, 7], [5, 6, 8], [5, 8, 9], [5, 7, 9]];
  tri.forEach((tr, i) => { const a = K.seg(t, 0.3 + i * 0.35, 0.8 + i * 0.35); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
    K.poly(ctx, tr.map(k => pts[k]), 'rgba(255,200,120,0.25)', 6); ctx.restore(); });
  pts.forEach(([x, y]) => K.circle(ctx, x, y, 14, C.red, 5));
  numCard(ctx, '1850', 540, 260, K.seg(t, 0.2, 0.6, 'back'), { size: 110, fill: '#fff' });
}
function e3(ctx, t, S) {
  K.sky(ctx, '#bcd8ef', '#f4f7fb'); peaks(ctx, 900);
  K.ground(ctx, 1150, '#c2c68f');
  theodolite(ctx, 640, 1560, 1.0);
  K.person(ctx, { ...PPL.sahib, x: 360, y: 1820, s: 0.9, t, mood: 'determined', armR: 1.5, elbowR: 0.4 });
  const a = K.seg(t, 0.6, 1.6); ctx.save(); ctx.setLineDash([30, 22]); K.stroke(ctx, [[720, 1430], [K.lerp(720, 560, a), K.lerp(1430, 340, a)]], 6, C.red); ctx.restore();
  numCard(ctx, '100 mi', 830, 1300, K.seg(t, S.dur * 0.45, S.dur * 0.6, 'back'), { size: 90, fill: '#fff' });
  cross(ctx, 900, 560, K.seg(t, S.dur * 0.2, S.dur * 0.35, 'back'));
}
function e4(ctx, t, S) {
  room2(ctx, '#efe7d6', '#9a7a5a', 1350);
  table(ctx, 140, 1350, 800);
  for (let i = 0; i < 6; i++) paperSheet(ctx, 260 + (i % 3) * 280, 1300 - Math.floor(i / 3) * 60, 240, 160, (i - 2.5) * 0.08, 4);
  K.person(ctx, { ...SIKDAR, x: 540, y: 1720, s: 0.95, t, mood: 'determined', armR: 1.1, elbowR: 0.9, armL: 1.1, elbowL: 0.9, look: K.wave(t, 0.7, 0.6) });
  const r = K.rng(11); for (let i = 0; i < 8; i++) { const ph = (t * 0.5 + i / 8) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; K.label(ctx, ['+', '÷', '×', 'π', '√', '∑', '=', '°'][i], 200 + r() * 700, 900 - ph * 500, { size: 70, bg: false }); ctx.restore(); }
}
function e5(ctx, t, S) {
  K.sky(ctx, '#bcd8ef', '#f4f7fb'); const top = peaks(ctx, 1500, K.seg(t, 0.8, 2));
  const a = K.seg(t, S.dur * 0.45, S.dur * 0.6, 'back');
  if (a > 0) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(top[0], top[1] + 60, 160 * a, 0, 6.28); ctx.stroke(); ctx.restore(); }
  numCard(ctx, 'XV', top[0], top[1] - 200, K.seg(t, 0.4, 0.9, 'back'), { size: 120, fill: '#fff' });
  numCard(ctx, '1852', 540, 300, K.seg(t, 0.2, 0.6, 'back'), { size: 110, fill: C.gold });
}
function e6(ctx, t, S) {
  plainBg(ctx, '#fbf6ea', '#e6dcc6');
  const plus = K.seg(t, S.dur * 0.5, S.dur * 0.65, 'back');
  numCard(ctx, '29,000 ft', 540, 760, 1, { size: 130, fill: '#fff' });
  if (plus > 0) { numCard(ctx, '+2', 860, 560, plus, { size: 110, fill: C.gold, rot: 0.15 }); numCard(ctx, '29,002 ft', 540, 1060, plus, { size: 130, fill: C.gold }); }
  K.person(ctx, { ...SIKDAR, x: 540, y: 1880, s: 0.75, t, mood: plus > 0.5 ? 'smug' : 'neutral', armR: 2.4 * plus, elbowR: 0.5 });
}
function e7(ctx, t, S) {
  K.sky(ctx, '#bcd8ef', '#f4f7fb'); peaks(ctx, 1000); K.ground(ctx, 1250, '#c2c68f');
  K.person(ctx, { ...EVEREST, x: 540, y: 1820, s: 1.05, t, mood: K.seg(t, S.dur * 0.5, S.dur * 0.6) > 0.5 ? 'angry' : 'neutral', armL: K.seg(t, S.dur * 0.5, S.dur * 0.6) * 1.2, armR: K.seg(t, S.dur * 0.5, S.dur * 0.6) * 1.2, elbowL: -0.4, elbowR: -0.4 });
  numCard(ctx, '1865', 540, 300, K.seg(t, 0.2, 0.6, 'back'), { size: 110, fill: '#fff' });
}
function e8(ctx, t, S) {
  K.sky(ctx, '#bcd8ef', '#f4f7fb'); const top = peaks(ctx, 1500, 1);
  const m = Math.round(K.lerp(0, 8848, K.seg(t, 0.4, S.dur * 0.6, 'out')));
  numCard(ctx, m.toLocaleString('en-IN') + ' m', 540, 420, 1, { size: 120, fill: C.gold });
  numCard(ctx, '≈', 540, 640, K.seg(t, S.dur * 0.65, S.dur * 0.8, 'back'), { size: 100, fill: '#fff' });
  K.ground(ctx, 1560, '#c2c68f');
}
function e9(ctx, t, S) {
  room2(ctx, '#efe7d6', '#9a7a5a', 1350);
  K.rrect(ctx, 290, 360, 500, 620, 14, '#b58a3a', 12); K.rrect(ctx, 320, 390, 440, 560, 6, '#fbf6ea', 0);
  ctx.save(); ctx.beginPath(); ctx.rect(320, 390, 440, 560); ctx.clip(); K.person(ctx, { ...SIKDAR, x: 540, y: 1260, s: 1.0, t, mood: 'happy' }); ctx.restore();
  K.ground(ctx, 1350, '#9a7a5a');
  K.person(ctx, { ...PPL.boy, x: 540, y: 1880, s: 0.85, t, mood: 'happy', armR: 2.6, elbowR: 0.2 });
}
