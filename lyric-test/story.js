/* 30-second lyric-video test: original Hindi verse (written for Kulmation), original piano track, sunset painted look. */
window.STORY = { title: 'शाम की धूप', lang: 'hi-IN', voiceHints: ['Madhur', 'Hindi'], rate: 1.0, captions: false, style: 'oil',
  shots: [
    { text: "ढलती शाम की धूप में, तेरा नाम लिखा है।", draw: l1, over: lyric(0), cam: { from: { z: 1.0 }, to: { z: 1.08, y: -40 } } },
    { text: "हवा ने चुपके से, मेरा हाल कहा है।", draw: l2, over: lyric(1), cam: { from: { z: 1.04 }, to: { z: 1.12 } } },
    { text: "ये फूल, ये बादल, सब तेरे जैसे हैं।", draw: l3, over: lyric(2), cam: { from: { z: 1.0, y: 20 }, to: { z: 1.1, y: -20 } } },
    { text: "तू पास नहीं, फिर भी, हर तरफ़ तू ही है।", draw: l4, over: lyric(3), cam: { from: { z: 1.1 }, to: { z: 1.0 } } },
    { text: "शाम की धूप... और तू।", draw: l5, over: lyric(4), cam: { push: false } },
  ] };

const LINES = [['ढलती शाम की धूप में,', 'तेरा नाम लिखा है'], ['हवा ने चुपके से,', 'मेरा हाल कहा है'], ['ये फूल, ये बादल,', 'सब तेरे जैसे हैं'], ['तू पास नहीं, फिर भी,', 'हर तरफ़ तू ही है'], ['शाम की धूप...', 'और तू']];
const LF = '"FreeSerif","Noto Serif Devanagari",serif';
const HER = { skin: '#f2c6a0', body: '#7fb0e0', legs: '#7fb0e0', hair: '#2a1a14' };
const HIM = { skin: '#d9a47c', body: '#5a4a6a', legs: '#2b3550', hair: '#3a2418' };

/* lyric overlay: words fade up one by one, timed to the voice; title card on the first line */
function lyric(n) { return (ctx, t, S) => {
  const [a, b] = LINES[n], words = (a + ' ' + b).split(' '), nA = a.split(' ').length;
  const speak = Math.max(1, S.dur - 1.4), per = speak / words.length, out = K.seg(t, S.dur - 0.5, S.dur);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const y0 = 560;
  [[a, 0], [b, 1]].forEach(([line, row]) => {
    ctx.font = `700 ${row ? 96 : 74}px ${LF}`;
    const ws = line.split(' '), widths = ws.map(w => ctx.measureText(w + ' ').width), total = widths.reduce((x, y) => x + y, 0);
    let x = K.W / 2 - total / 2;
    ws.forEach((w, k) => { const idx = row ? nA + k : k, u = K.seg(t, 0.15 + idx * per, 0.15 + idx * per + 0.6) * (1 - out);
      if (u > 0) { ctx.save(); ctx.globalAlpha = u; ctx.shadowColor = 'rgba(120,40,0,0.75)'; ctx.shadowBlur = 24; ctx.fillStyle = row ? '#fff4d6' : '#ffffff';
        ctx.fillText(w, x + widths[k] / 2, y0 + row * 120 + (1 - u) * 24); ctx.restore(); }
      x += widths[k]; });
  });
  if (n === 0) { const ti = K.seg(t, 0, 0.8) * (1 - K.seg(t, 3.2, 4)); if (ti > 0) { ctx.save(); ctx.globalAlpha = ti; ctx.font = `700 120px ${LF}`; ctx.shadowColor = 'rgba(120,40,0,0.8)'; ctx.shadowBlur = 30; ctx.fillStyle = '#ffffff'; ctx.fillText('शाम की धूप', K.W / 2, 330); ctx.restore(); } }
}; }

/* painted sunset sky shared by all scenes */
function sky(ctx, t, { sunY = 1180, sunR = 120, warm = 0 } = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, K.H); g.addColorStop(0, K.mix('#3c5a9a', '#5a4f9a', warm)); g.addColorStop(0.35, '#d98aa0'); g.addColorStop(0.6, '#ffb070'); g.addColorStop(0.8, '#ffd59a'); g.addColorStop(1, '#ff9a5a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H);
  const sg = ctx.createRadialGradient(540, sunY, 10, 540, sunY, sunR * 6); sg.addColorStop(0, 'rgba(255,250,220,1)'); sg.addColorStop(0.15, 'rgba(255,230,160,0.9)'); sg.addColorStop(1, 'rgba(255,180,100,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 0, K.W, K.H);
  K.circle(ctx, 540, sunY, sunR, '#fff6d8', 0);
  K.blur(ctx, 14, c => { const r = K.rng(7); for (let i = 0; i < 9; i++) { const x = ((r() * 1400 + t * (12 + r() * 18)) % 1500) - 200, y = 140 + r() * 760, w = 260 + r() * 340;
    c.globalAlpha = 0.55; K.ellipse(c, x, y, w, 60 + r() * 50, i % 2 ? '#ffd6c8' : '#f7a7a0', 0); K.ellipse(c, x + 60, y - 30, w * 0.6, 50, '#fff0e0', 0); } c.globalAlpha = 1; });
}
function specks(ctx, t, n = 40, seed = 3) { const r = K.rng(seed); for (let i = 0; i < n; i++) { const x = (r() * K.W + K.wave(t, 0.2, 40, i)) % K.W, y = (r() * K.H - t * (20 + r() * 30) + K.H * 3) % K.H, a = 0.3 + 0.5 * Math.abs(Math.sin(t * 1.3 + i));
  ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = '#fff5c0'; ctx.shadowBlur = 16; K.circle(ctx, x, y, 3 + r() * 5, '#fff8dc', 0); ctx.restore(); } }
function petals(ctx, t, n = 14, seed = 5) { const r = K.rng(seed); for (let i = 0; i < n; i++) { const x = ((r() * K.W + t * (60 + r() * 60)) % (K.W + 200)) - 100, y = (r() * K.H * 0.8 + t * 40 + K.wave(t, 0.5, 60, i)) % K.H;
  K.with(ctx, c => K.ellipse(c, 0, 0, 16, 9, '#ffc0d0', 0), { x, y, rot: t * 2 + i }); } }
function grass(ctx, t, y = 1700, col = '#3a2430') {
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, K.H); ctx.lineTo(0, y);
  for (let x = 0; x <= K.W; x += 18) { const h = 60 + ((x * 37) % 90), sw = K.wave(t, 0.6, 14, x * 0.02); ctx.lineTo(x + sw, y - h); ctx.lineTo(x + 9, y); }
  ctx.lineTo(K.W, K.H); ctx.closePath(); ctx.fill();
}
function hill(ctx, y = 1600, col = '#5a3a4a') { K.path(ctx, p => { p.moveTo(-50, K.H); p.lineTo(-50, y + 60); p.quadraticCurveTo(540, y - 120, 1130, y + 80); p.lineTo(1130, K.H); p.closePath(); }, col, 0); }
function flower(c, open = 1) { K.stroke(c, [[0, 0], [0, -260]], 8, '#5a8a5a'); K.with(c, cc => { for (let i = 0; i < 5; i++) { cc.save(); cc.rotate(i * 1.256 + open * 0.2); K.ellipse(cc, 0, -38 * open - 10, 24, 44 * open + 10, '#ffb6cc', 5); cc.restore(); } K.circle(cc, 0, 0, 16, '#ffe08a', 4); }, { x: 0, y: -280 }); }

function l1(ctx, t, S) { sky(ctx, t); hill(ctx, 1640); grass(ctx, t, 1820);
  K.person(ctx, { ...HIM, x: 500, y: 1560, s: 0.28, t, mood: 'happy', armR: 0.6 }); K.person(ctx, { ...HER, x: 570, y: 1560, s: 0.26, t, flip: true, mood: 'happy', armL: 0.6 });
  specks(ctx, t); }
function l2(ctx, t, S) { sky(ctx, t, { sunY: 1260, sunR: 140 }); hill(ctx, 1500, '#6a4458');
  K.person(ctx, { ...HIM, x: 440, y: 1640, s: 0.62, t, mood: 'happy', eyesClosed: true, armR: 0.5, lean: 0.06 });
  K.person(ctx, { ...HER, x: 640, y: 1640, s: 0.58, t, flip: true, mood: 'happy', eyesClosed: true, lean: -0.08 + K.wave(t, 0.4, 0.02) });
  for (let i = 0; i < 5; i++) { const off = (t * 220 + i * 260) % 1400 - 200; ctx.save(); ctx.globalAlpha = 0.45; K.path(ctx, p => { p.moveTo(off, 1000 + i * 90); p.quadraticCurveTo(off + 120, 960 + i * 90, off + 260, 1000 + i * 90); }, null, 6); ctx.restore(); }
  grass(ctx, t, 1860); petals(ctx, t, 16); specks(ctx, t, 30); }
function l3(ctx, t, S) { sky(ctx, t, { sunY: 1350, sunR: 110 }); grass(ctx, t, 1780, '#4a2a3a');
  const open = K.seg(t, 0.4, 2.2, 'out');
  K.with(ctx, c => { K.path(c, p => { p.moveTo(-200, 260); p.quadraticCurveTo(-60, 120, 0, 40); p.lineTo(70, 60); p.quadraticCurveTo(40, 200, 120, 260); p.closePath(); }, '#9fc4e8', 7);
    flower(c, open); K.ellipse(c, 10, 10, 70, 58, '#f2c6a0', 7); [-22, 4, 30].forEach(y => K.path(c, p => { p.moveTo(-40, y); p.quadraticCurveTo(0, y + 14, 40, y); }, null, 5)); K.ellipse(c, -30, -38, 26, 18, '#f2c6a0', 6); }, { x: 600, y: 1700, rot: -0.15 + K.wave(t, 0.5, 0.03), sx: 1.4 });
  petals(ctx, t, 22, 9); specks(ctx, t, 30, 4); }
function l4(ctx, t, S) { const g = K.seg(t, 0, S.dur); sky(ctx, t, { sunY: K.lerp(1300, 1380, g), sunR: K.lerp(130, 170, g), warm: g });
  hill(ctx, 1560, '#4a2c3e'); grass(ctx, t, 1840, '#2e1a26');
  K.person(ctx, { ...HER, x: 540, y: 1680, s: 0.75, t, mood: 'sad', eyesClosed: true, armL: 0.25, armR: 0.25 });
  specks(ctx, t, 50, 8); petals(ctx, t, 10, 2);
}
function l5(ctx, t, S) { sky(ctx, t, { sunY: 1420, sunR: 180, warm: 1 }); hill(ctx, 1620, '#3e2434'); grass(ctx, t, 1860, '#2a1622');
  K.person(ctx, { ...HIM, x: 500, y: 1640, s: 0.3, t, mood: 'happy' }); K.person(ctx, { ...HER, x: 570, y: 1640, s: 0.28, t, flip: true, mood: 'happy' });
  specks(ctx, t, 60, 11); petals(ctx, t, 12, 6);
  ctx.save(); ctx.globalAlpha = K.seg(t, S.dur - 1.5, S.dur); ctx.fillStyle = '#1a0f18'; ctx.fillRect(0, 0, K.W, K.H); ctx.restore(); }
