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
