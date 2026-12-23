/* Reel 1 (pop): Ice shipped from Boston to Calcutta, 1833.
   TRUE: Frederic Tudor ("the Ice King") shipped New England pond ice; the Tuscany left Boston in May 1833 with about 180 tons,
   insulated with sawdust, and reached Calcutta in September 1833 with about 100 tons left. Ice houses followed in Calcutta, Bombay, Madras.
   Tudor had been mocked for the ice trade from its start. */
window.STORY = { ...HI, title: 'अमेरिका की बर्फ़ भारत में', style: 'pop',
  shots: [
    { text: "न फ्रिज था, न फ़्रीज़र, फिर भी अठारह सौ तैंतीस में, अमेरिका की बर्फ़ जहाज़ से कलकत्ता पहुँच गई।", draw: s1 },
    { text: "ये आइडिया था फ्रेडरिक ट्यूडर का, और शुरू में लोग उस पर ख़ूब हँसते थे।", draw: s2 },
    { text: "सर्दियों में जमी झीलों से, बर्फ़ की बड़ी बड़ी सिल्लियाँ काटी गईं।", draw: s3 },
    { text: "पर सवाल था, चार महीने के समुद्री सफ़र में, बर्फ़ पिघलने से कैसे बचे?", draw: s4 },
    { text: "जवाब था लकड़ी का बुरादा! सिल्लियों को बुरादे में लपेटकर जहाज़ में ठूँस दिया गया।", draw: s5 },
    { text: "जहाज़ टस्कनी लगभग एक सौ अस्सी टन बर्फ़ लेकर, आधी दुनिया पार करने निकल पड़ा।", draw: s6 },
    { text: "सितंबर में जब वो कलकत्ता पहुँचा, तो लगभग सौ टन बर्फ़ अब भी बची थी!", draw: s7, shake: t => (t > 2.2 && t < 2.5 ? 10 : 0) },
    { text: "लोगों ने ऐसी ठंडी चीज़ पहली बार छुई, और जल्द ही कलकत्ता, बंबई और मद्रास में बर्फ़ घर बन गए।", draw: s8 },
    { text: "और जिस पर दुनिया हँसी थी, वही कहलाया, आइस किंग, यानी बर्फ़ का राजा।", draw: s9 },
    { text: "ऐसी ही अनसुनी कहानियों के लिए, कुलमेशन को फ़ॉलो कीजिए।", draw: cta },
  ] };

const TUDOR = { skin: '#f0c8a4', body: '#2f3b55', legs: '#2a2a33', hair: '#9a6a3a', moustache: true, hat: 'cap', hatColor: '#1d1b22' };
function street(ctx, t) {
  K.sky(ctx, '#ffb347', '#ffe9b0'); K.sun(ctx, 820, 300, 120, '#fff1a0');
  K.blur(ctx, 8, c => { K.house(c, 40, 1300, 260, 380, '#e9b97a', '#b5523b'); K.house(c, 700, 1300, 300, 440, '#f0c58a', '#a8452f'); });
  K.ground(ctx, 1300, '#d9a860'); heat(ctx, t, 540, 1250, 5);
}
function s1(ctx, t, S) {
  street(ctx, t);
  K.person(ctx, { ...PPL.man, x: 300, y: 1780, s: 1.0, t, mood: K.seg(t, 2.2, 2.5) > 0.5 ? 'shock' : 'sad', armR: 2.2, elbowR: 1.4 });
  if (K.seg(t, 0, 2.2) < 1) K.sweat(ctx, 380, 1150);
  const u = K.seg(t, 1.6, 2.4, 'back'); iceBlock(ctx, K.lerp(1200, 620, u), 1760, 240, 220);
  if (t > 2.3 && t < 2.6) K.burst(ctx, 740, 1640, 180, '#ffffff');
  numCard(ctx, '1833', 540, 420, K.seg(t, 0.3, 0.8, 'back'), { size: 140 });
}
function s2(ctx, t, S) {
  plainBg(ctx, '#bfe3ff', '#5aa2e0');
  K.person(ctx, { ...TUDOR, x: 540, y: 1700, s: 1.05, t, mood: 'determined', armR: 2.4, elbowR: 0.4, holdR: c => { K.box(c, -50, -40, 100, 90, 30, '#bfe9ff'); } });
  const laugh = K.seg(t, S.dur * 0.4, S.dur * 0.5);
  [[160, 1820, PPL.lady], [930, 1820, PPL.man]].forEach(([x, y, p], i) => K.person(ctx, { ...p, x, y, s: 0.8, t, flip: i === 1, mood: laugh > 0 ? 'laugh' : 'neutral', armL: laugh > 0 ? 0.6 + K.wave(t, 4, 0.2) : 0.2, armR: 0.2, lean: laugh * K.wave(t, 3, 0.08) }));
  if (laugh > 0) { numCard(ctx, 'HA HA', 200, 700, laugh, { size: 80, fill: '#fff', rot: -0.2 }); numCard(ctx, 'HA!', 880, 620, laugh, { size: 90, fill: '#fff', rot: 0.2 }); }
}
function s3(ctx, t, S) {
  K.sky(ctx, '#9fc4e8', '#eef6ff'); K.blur(ctx, 6, c => { K.hills(c, 1150, '#dfeaf5', 2, 90); K.tree(c, 120, 1150, 0.8, '#3d6e5a'); K.tree(c, 950, 1150, 0.9, '#3d6e5a'); });
  const g = ctx.createLinearGradient(0, 1150, 0, K.H); g.addColorStop(0, '#d6f0ff'); g.addColorStop(1, '#9fd0ee'); ctx.fillStyle = g; ctx.fillRect(0, 1150, K.W, K.H);
  for (let i = 0; i < 3; i++) K.stroke(ctx, [[100 + i * 300, 1250], [100 + i * 300, 1900]], 5, 'rgba(255,255,255,0.8)');
  const saw = K.wave(t, 2.5, 60);
  K.person(ctx, { ...PPL.sahib, hat: 'cap', hatColor: '#c0392b', x: 340, y: 1700, s: 0.9, t, mood: 'determined', armR: 1.3, elbowR: -0.6, armL: 1.3, elbowL: -0.6, lean: 0.1,
    holdR: c => { c.translate(saw * 0.3, 0); K.rrect(c, -15, -30, 260, 40, 6, '#cfd6de', 6); K.rrect(c, -60, -40, 60, 60, 10, '#8a5a34', 6); } });
  [0, 1, 2].forEach(i => iceBlock(ctx, 600 + i * 120, 1840 - (i % 2) * 40, 170, 150 + K.seg(t, 0.5 + i * 0.6, 1.0 + i * 0.6, 'back') * 10));
}
function s4(ctx, t, S) {
  K.sky(ctx, '#3e8fd6', '#bfe6ff'); K.sun(ctx, 860, 260, 120, '#fff1a0');
  sea(ctx, t, 1300); ship(ctx, 520, 1420, 0.9, t);
  const melt = K.seg(t, 0.5, S.dur * 0.8, 'lin');
  iceBlock(ctx, 400, 1830, 260, 260, melt);
  for (let i = 0; i < 4; i++) { const dy = ((t * 300 + i * 90) % 220); K.ellipse(ctx, 440 + i * 50, 1760 + dy, 10, 16, '#7fd0ff', 0); }
  numCard(ctx, '4', 840, 760, K.seg(t, 0.3, 0.7, 'back'), { size: 150, fill: '#fff' });
  qmark(ctx, 200, 700, K.seg(t, S.dur * 0.5, S.dur * 0.65, 'back'), t);
}
function s5(ctx, t, S) {
  room2(ctx, '#7a5236', '#5a3a22', 1500);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) { const a = K.seg(t, 0.3 + (r * 3 + k) * 0.25, 0.7 + (r * 3 + k) * 0.25, 'back');
    if (a > 0) K.with(ctx, c => { K.rrect(c, -150, -110, 300, 220, 20, '#c8935a', 7); K.rrect(c, -110, -80, 220, 150, 10, '#cdeeff', 6); }, { x: 220 + k * 320, y: 1720 - r * 240, sx: a }); }
  const r = K.rng(4); for (let i = 0; i < 40; i++) { const y = ((t * 260 + r() * 1800) % 1800); K.circle(ctx, r() * K.W, y, 5 + r() * 5, '#d9a35f', 0); }
  numCard(ctx, '✓', 900, 330, K.seg(t, S.dur * 0.6, S.dur * 0.75, 'back'), { size: 120, fill: C.green });
}
function s6(ctx, t, S) {
  K.sky(ctx, '#2f7fd0', '#a8dcff'); sea(ctx, t, 1250);
  const u = K.seg(t, 0, S.dur, 'lin'); ship(ctx, K.lerp(250, 830, u), 1400, 0.75, t);
  numCard(ctx, '180 t', 540, 520, K.seg(t, S.dur * 0.25, S.dur * 0.4, 'back'), { size: 130 });
  K.speedLines(ctx, 540, 1300, t, 0.25);
}
function s7(ctx, t, S) {
  street(ctx, t); sea(ctx, t, 1500, '#3c8db8');
  ship(ctx, K.lerp(1300, 760, K.seg(t, 0, 1.8, 'out')), 1600, 0.75, t);
  iceBlock(ctx, 120, 1900, 330, 300, 0.25);
  numCard(ctx, '100 t', 300, 560, K.seg(t, 2.1, 2.5, 'back'), { size: 140 });
  if (t > 2.2 && t < 2.5) K.burst(ctx, 300, 1700, 220);
}
function s8(ctx, t, S) {
  street(ctx, t);
  K.box(ctx, 380, 1330, 320, 360, 120, '#f2eadb'); K.path(ctx, c => { c.moveTo(380, 970); c.quadraticCurveTo(540, 760, 700, 970); c.closePath(); }, '#e8dcc8', 7);
  K.rrect(ctx, 400, 1560, 280, 260, 12, '#8a5a34', 8); iceBlock(ctx, 440, 1560, 200, 190);
  [[170, PPL.lady, 0], [910, PPL.boy, 1]].forEach(([x, p, f]) => { const touch = K.seg(t, 0.6 + f * 0.6, 1.2 + f * 0.6);
    K.person(ctx, { ...p, x, y: 1820, s: 0.85, t, flip: !!f, mood: touch > 0.5 ? 'shock' : 'happy', armR: K.lerp(0.2, 1.6, touch), elbowR: -0.2 }); });
  ['1', '2', '3'].forEach((n, i) => numCard(ctx, ['कलकत्ता', 'बंबई', 'मद्रास'][i], 240 + i * 300, 420 + (i % 2) * 90, K.seg(t, S.dur * (0.45 + i * 0.12), S.dur * (0.55 + i * 0.12), 'back'), { size: 80, fill: '#fff' }));
}
function s9(ctx, t, S) {
  plainBg(ctx, '#dff4ff', '#5fb0f0');
  const r = K.rng(8); for (let i = 0; i < 30; i++) { const y = (t * 120 + r() * 1900) % 1900; K.circle(ctx, r() * K.W, y, 4 + r() * 6, '#ffffff', 0); }
  K.person(ctx, { ...TUDOR, hat: null, x: 540, y: 1800, s: 1.15, t, mood: 'smug', armL: 0.3, armR: 2.6, elbowR: 0.3, holdR: c => K.box(c, -50, -40, 100, 90, 30, '#bfe9ff') });
  pop(ctx, K.seg(t, S.dur * 0.35, S.dur * 0.5, 'back'), 540, 1800 - 720 * 1.15, c => { K.poly(c, [[-120, 40], [-140, -90], [-60, -20], [0, -120], [60, -20], [140, -90], [120, 40]], C.gold, 8); [-70, 0, 70].forEach(x => K.circle(c, x, 10, 14, C.red, 4)); });
}
