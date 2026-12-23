/* Example story for the code-cartoon engine: Delhi's Iron Pillar.
   TRUE: ~7 m tall, ~6 tonnes, ~1,600 years old, barely rusted; its iron is high in phosphorus, which helps grow a thin protective film.
   INVENTED: the rival smith, his joke and his pot. */
window.STORY = {
  title: "The Pillar That Refuses to Rust",
  lang: "en-IN",
  voiceHints: ["Neerja", "Prabhat", "Rishi", "Heera", "India"],
  rate: 1.0,
  captions: false,
  shots: [
    { text: "Ancient smiths hammer out a single iron pillar, seven metres tall and six tonnes heavy.", draw: forge },
    { text: "In the next village, a rival smith laughs: \"Iron left in the rain? Rust by spring!\"", draw: rival },
    { text: "The smiths just shrug, and stand their pillar up under the open sky.", draw: raise },
    { text: "Then the monsoons come, again and again, for sixteen hundred years.", draw: monsoon, cam: { from: { z: 1.08 }, to: { z: 1 } } },
    { text: "Swords rust. Gates rust. The rival's proud iron pot crumbles into orange flakes.", draw: rusting },
    { text: "But the pillar only darkens, and the rain slides straight off.", draw: closeup, cam: { from: { z: 1 }, to: { z: 1.12, y: 60 } } },
    { text: "You see, its iron is rich in phosphorus, which grows a thin shield that keeps rust out.", draw: shield, cam: { push: false } },
    { text: "Today the rival's pot is dust, and tourists still line up to photograph the pillar.", draw: today },
  ],
};

/* ---------- fixed characters ---------- */
const SMITH = { skin: '#b5764a', body: '#f08a24', hat: 'turban', hatColor: '#f6c234', moustache: true, hair: '#2a1d17', dhoti: true };
const HELPER = { skin: '#8d5a3b', body: '#3fa56b', hat: 'topi', hatColor: '#fafafa', hair: '#1d1410', dhoti: true };
const RIVAL = { skin: '#c48a63', body: '#7d4cc2', hat: 'turban', hatColor: '#4b2a86', moustache: true, hair: '#1c1420', legs: '#3b2a55' };
const TOURIST = { skin: '#e2b08a', body: '#2f86e0', hat: 'cap', hatColor: '#e23d3d', hair: '#5a3a22', legs: '#3b4a66' };
const IRON = '#4a4a52', RUST = '#c4562a';

/* ---------- props ---------- */
function pillar(ctx, x, y, h, { rot = 0, hot = 0, gleam = -1, dark = 0 } = {}) {
  K.with(ctx, c => {
    const w = 92, top = -h;
    const g = c.createLinearGradient(-w / 2, 0, w / 2, 0);
    const base = K.mix(K.mix('#6b6670', '#2e2c33', dark), '#ff7a1a', hot);
    g.addColorStop(0, K.shade(base, -0.35)); g.addColorStop(0.35, K.shade(base, 0.35)); g.addColorStop(1, K.shade(base, -0.45));
    K.path(c, p => { p.moveTo(-w / 2, 0); p.lineTo(-w * 0.42, top + 120); p.lineTo(w * 0.42, top + 120); p.lineTo(w / 2, 0); p.closePath(); }, g);
    // bell capital
    K.path(c, p => { p.moveTo(-w * 0.42, top + 120); p.bezierCurveTo(-w * 0.9, top + 80, -w * 0.5, top + 30, -w * 0.62, top + 10);
      p.lineTo(w * 0.62, top + 10); p.bezierCurveTo(w * 0.5, top + 30, w * 0.9, top + 80, w * 0.42, top + 120); p.closePath(); }, K.shade(base, -0.1));
    K.rrect(c, -w * 0.7, top - 40, w * 1.4, 52, 10, K.shade(base, 0.05));
    if (gleam >= 0 && gleam <= 1) { c.save(); c.beginPath(); c.rect(-w / 2, top, w, h); c.clip();
      const gy = top + gleam * (h + 300) - 150; const gg = c.createLinearGradient(0, gy - 80, 0, gy + 80);
      gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(0.5, 'rgba(255,255,255,.55)'); gg.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = gg; c.fillRect(-w, gy - 80, w * 2, 160); c.restore(); }
  }, { x, y, rot });
}
function hammer(c) { K.rrect(c, -10, -150, 20, 170, 8, '#9a6a3c', 7); K.rrect(c, -50, -190, 100, 56, 10, '#5a5a66', 7); }
function tongs(c) { K.stroke(c, [[0, 0], [-20, 150]], 14); K.stroke(c, [[0, 0], [20, 150]], 14); }
function pot(c, rust = 0, crack = 0) {
  const col = K.mix('#55555f', RUST, rust);
  K.path(c, p => { p.moveTo(-90, -30); p.bezierCurveTo(-120, 80, 120, 80, 90, -30); p.closePath(); }, col);
  K.rrect(c, -100, -50, 200, 30, 12, K.shade(col, 0.15));
  if (crack > 0) K.stroke(c, [[-20, -20], [0, 10 * crack + 5], [-25, 30 * crack + 10], [5, 55 * crack]], 7);
}
function camera(c) { K.rrect(c, -46, -80, 92, 62, 10, '#2b2b33', 7); K.circle(c, 0, -49, 20, '#7fc3ff', 6); }
function fence(ctx, x, y, w) { for (let i = 0; i <= 8; i++) K.rrect(ctx, x + (i * w) / 8 - 8, y - 150, 16, 150, 6, '#3d3a44', 5); K.rrect(ctx, x - 10, y - 140, w + 20, 18, 8, '#3d3a44', 5); K.rrect(ctx, x - 10, y - 60, w + 20, 18, 8, '#3d3a44', 5); }

/* ---------- shots ---------- */
function forge(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, K.H); g.addColorStop(0, '#2b1a2e'); g.addColorStop(1, '#7a3d27'); ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H);
  K.blur(ctx, 18, c => { K.circle(c, 820, 760, 260 + K.wave(t, 3, 12), '#ff8a2a', 0); K.circle(c, 820, 760, 150, '#ffd36a', 0); K.box(c, 100, 980, 380, 420, 120, '#5a3640'); });
  K.ground(ctx, 1420, '#5b3a2c');
  // pillar lying on two anvils, glowing hot
  [260, 820].forEach(x => K.rrect(ctx, x - 70, 1330, 140, 90, 14, '#3e3c46'));
  pillar(ctx, 120, 1300, 880, { rot: Math.PI / 2, hot: 0.85 - 0.1 * K.wave(t, 2, 1) });
  // smiths
  const cyc = (t % 0.7) / 0.7, down = cyc < 0.35 ? K.ease.in(cyc / 0.35) : 1 - K.ease.out((cyc - 0.35) / 0.65);
  K.person(ctx, { ...SMITH, x: 760, y: 1640, s: 0.92, t, flip: true, mood: 'determined', armR: K.lerp(2.9, 1.15, down), elbowR: 0.2, armL: 0.5, holdR: hammer, look: -0.6 });
  K.person(ctx, { ...HELPER, x: 300, y: 1660, s: 0.82, t, mood: 'happy', armR: 0.9, elbowR: -0.5, holdR: tongs, look: 0.6 });
  const hitT = t - (t % 0.7) + 0.245; K.sparks(ctx, 640, 1250, hitT, t, Math.floor(t / 0.7) + 3, 18);
  // numbers on props: a measuring cord and a weight tag
  const a = K.seg(t, 0.8, 1.4, 'back'), b = K.seg(t, 1.6, 2.2, 'back');
  if (a > 0) { K.stroke(ctx, [[130, 1180], [130 + 880 * a, 1180]], 8, '#f4e3b5'); K.label(ctx, '7 m', 570, 1110, { size: 80 * a + 1, fill: '#f4e3b5' }); }
  if (b > 0) { K.stroke(ctx, [[990, 1300], [990, 1420]], 7); K.label(ctx, '6 t', 990, 1470, { size: 70 * b + 1, fill: '#ffd36a' }); }
  K.vignette(ctx, 0.5);
}
function village(ctx, t, rain = 0) {
  K.sky(ctx, K.mix('#7cc6ff', '#5d6b82', rain), K.mix('#ffe7c2', '#9aa3b4', rain));
  K.sun(ctx, 820, 360, 100, rain ? '#e6e9f0' : '#fff3b0');
  K.clouds(ctx, t, 4, 4, 140, 600, rain ? '#c9ced8' : '#ffffff');
  K.blur(ctx, 7, c => { K.hills(c, 1050, '#86b36a', 2, 80); K.house(c, 70, 1250, 220, 200); K.house(c, 720, 1230, 240, 230, '#f0c98f', '#a5442f'); K.tree(c, 520, 1240, 0.8); });
  K.ground(ctx, 1260, '#d4ad73');
}
function rival(ctx, t) {
  village(ctx, t);
  const bob = Math.abs(K.wave(t, 2.2, 22));
  K.person(ctx, { ...RIVAL, x: 560, y: 1700 - bob, s: 1.05, t, mood: 'laugh', armL: 2.6, elbowL: 0.3, holdL: c => K.with(c, cc => pot(cc), { y: 40, sx: 0.8 }), armR: 1.35, elbowR: 0.15, look: -0.5, lean: -0.05 + K.wave(t, 2.2, 0.03) });
  K.person(ctx, { skin: '#d39b70', body: '#d9534f', hat: 'topi', hatColor: '#fff', hair: '#222', x: 210, y: 1640, s: 0.72, t, mood: 'laugh', armL: 0.4, armR: 0.5, elbowR: 1.8, lean: 0.06 * Math.sin(t * 12) });
  K.person(ctx, { skin: '#a8714d', body: '#e0a526', hair: '#222', x: 900, y: 1620, s: 0.66, t, mood: 'laugh', flip: true, armR: 0.5, elbowR: 1.9, lean: 0.06 * Math.sin(t * 11) });
  // the cloud he is joking about
  K.with(ctx, c => { K.cloud(c, 0, 0, 0.9, '#9aa3b4'); K.rain(c, t, 0); for (let i = 0; i < 6; i++) K.stroke(c, [[-80 + i * 32, 60 + ((t * 600 + i * 40) % 90)], [-88 + i * 32, 90 + ((t * 600 + i * 40) % 90)]], 7, '#7fc3ff'); }, { x: 250, y: 520 });
}
function raise(ctx, t, S) {
  K.sky(ctx, '#6fbdf7', '#ffe3b3'); K.sun(ctx, 230, 330, 95); K.clouds(ctx, t, 8, 3, 200, 500);
  K.blur(ctx, 8, c => K.hills(c, 1120, '#8bbf6c', 6, 90)); K.ground(ctx, 1300, '#d9b27a');
  const up = K.seg(t, 0.4, Math.min(3.2, S.dur * 0.6), 'back');
  pillar(ctx, 560, 1560, 1050, { rot: K.lerp(-1.42, 0, up) });
  K.puff(ctx, 560, 1560, t - Math.min(3.2, S.dur * 0.6) + 0.35, 1.6);
  const done = K.seg(t, Math.min(3.4, S.dur * 0.65), Math.min(4.0, S.dur * 0.8));
  K.person(ctx, { ...SMITH, x: 260, y: 1740, s: 0.82, t, mood: done ? 'smug' : 'determined', armL: K.lerp(2.2, 1.2, done), armR: K.lerp(2.0, 1.25, done), elbowL: K.lerp(0.4, -0.6, done), elbowR: K.lerp(0.4, -0.6, done), look: 0.4, lean: K.lerp(0.25, 0, done) });
  K.person(ctx, { ...HELPER, x: 860, y: 1760, s: 0.74, t, flip: true, mood: done ? 'happy' : 'determined', armR: K.lerp(2.2, 0.2, done), armL: K.lerp(2.0, 0.2, done), look: -0.4, lean: K.lerp(0.2, 0, done) });
}
function monsoon(ctx, t, S) {
  const night = 0.5 + 0.5 * K.wave(t, 0.6, 1);
  K.sky(ctx, K.mix('#5a7aa0', '#141a33', night), K.mix('#a7b6c9', '#30385a', night));
  K.clouds(ctx, t * 4, 12, 6, 80, 520, K.mix('#9aa5b5', '#3c4560', night));
  K.blur(ctx, 8, c => K.hills(c, 1150, K.mix('#5f8f57', '#253a2b', night), 6, 90));
  K.ground(ctx, 1320, K.mix('#8f7a5a', '#3a3328', night));
  pillar(ctx, 540, 1600, 1050, { dark: 0.3 + 0.4 * K.seg(t, 0, S.dur) });
  K.rain(ctx, t, 220, 0.6);
  if ((t % 2.3) < 0.08) K.tint(ctx, '#ffffff', 0.55);
  // stone year counter
  const yrs = Math.round(K.lerp(1, 1600, K.seg(t, 0.3, S.dur * 0.9, 'in')));
  K.rrect(ctx, 650, 1500, 330, 230, 26, '#b9b2a4'); K.label(ctx, String(yrs), 815, 1615, { size: 110, bg: false, color: '#3a3328' });
}
function rusting(ctx, t, S) {
  village(ctx, t, 0.6); K.rain(ctx, t, 90, 0.4, 4);
  const r1 = K.seg(t, 0.2, 1.5), r2 = K.seg(t, 1.2, 2.6), r3 = K.seg(t, 2.6, S.dur * 0.85);
  // sword in a rack and an iron gate, going orange
  K.with(ctx, c => { K.rrect(c, -14, -360, 28, 360, 8, K.mix('#c9cdd6', RUST, r1)); K.rrect(c, -60, 0, 120, 26, 8, '#6b4a2b'); K.rrect(c, -14, 26, 28, 90, 8, '#6b4a2b'); }, { x: 160, y: 1160, rot: -0.15 });
  K.with(ctx, c => { for (let i = 0; i < 6; i++) K.rrect(c, i * 52, -330, 18, 330, 6, K.mix('#3d3d46', RUST, r2), 6); K.rrect(c, -10, -300, 290, 20, 6, K.mix('#3d3d46', RUST, r2), 6); K.rrect(c, -10, -80, 290, 20, 6, K.mix('#3d3d46', RUST, r2), 6); }, { x: 700, y: 1330 });
  // rival, older now, holding the crumbling pot
  K.person(ctx, { ...RIVAL, hair: '#d9d9d9', x: 520, y: 1760, s: 1, t, mood: r3 > 0.3 ? 'shock' : 'sad', armL: 0.9, armR: 0.9, elbowL: 1.0, elbowR: 1.0, look: 0, lean: 0 });
  K.with(ctx, c => pot(c, r3, r3), { x: 520, y: 1430, sx: 1.1 });
  const r = K.rng(31); for (let i = 0; i < 26; i++) { const st = 2.7 + r() * 2.4, age = t - st; if (age > 0) K.circle(ctx, 440 + r() * 160 + age * 40 * (r() - 0.5), 1450 + age * age * 900, 7 + r() * 8, RUST, 0); }
  if (r3 > 0.3) K.sweat(ctx, 650, 1150);
}
function closeup(ctx, t, S) {
  K.sky(ctx, '#4f6688', '#8b97ad'); K.blur(ctx, 14, c => { K.hills(c, 1300, '#4d6e4d', 3, 120); K.rain(c, t, 120, 0.5); });
  K.with(ctx, c => pillar(c, 0, 0, 700, { dark: 0.75, gleam: K.seg(t, 1.0, S.dur * 0.9) }), { x: 540, y: 2350, sx: 4 });
  // a raindrop runs down the smooth surface and drips off
  const dy = K.seg(t, 0.3, S.dur * 0.8, 'in'); const y = K.lerp(300, 1500, dy);
  K.path(ctx, c => { c.moveTo(560, y - 60); c.quadraticCurveTo(600, y, 560, y + 24); c.quadraticCurveTo(520, y, 560, y - 60); }, '#bfe6ff', 6);
  ctx.save(); ctx.globalAlpha = 0.35; K.stroke(ctx, [[560, 300], [560, y - 60]], 10, '#bfe6ff'); ctx.restore();
  K.rain(ctx, t, 60, 0.35, 21);
}
function shield(ctx, t, S) {
  const g = ctx.createLinearGradient(0, 0, 0, K.H); g.addColorStop(0, '#0f2240'); g.addColorStop(1, '#1d3d66'); ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H);
  // iron block, studded with phosphorus atoms
  const ig = ctx.createLinearGradient(0, 1150, 0, K.H); ig.addColorStop(0, '#77757f'); ig.addColorStop(1, '#3b3a42'); ctx.fillStyle = ig; ctx.fillRect(0, 1150, K.W, K.H);
  const r = K.rng(5); for (let i = 0; i < 40; i++) K.circle(ctx, r() * K.W, 1220 + r() * 650, 16, i % 3 ? '#8c8a94' : '#ffd54a', i % 3 ? 0 : 5);
  // the shield grows across the surface
  const grow = K.seg(t, 0.6, S.dur * 0.55);
  ctx.save(); ctx.shadowColor = '#5ff2e0'; ctx.shadowBlur = 40; K.rrect(ctx, 0, 1110, K.W * grow, 46, 20, '#5ff2e0', 6); ctx.restore();
  // raindrops and rust bits fall; once shielded, they bounce off
  const rr = K.rng(12);
  for (let i = 0; i < 16; i++) {
    const x = 60 + rr() * 960, ph = rr(), per = 1.3, age = ((t + ph * per) % per) / per;
    const blocked = x < K.W * grow; const isRust = i % 3 === 0;
    let y = K.lerp(-80, 1090, Math.min(age * 1.6, 1)), xx = x;
    if (age > 0.625) { const b = (age - 0.625) / 0.375; if (blocked) { y = 1090 - Math.sin(b * Math.PI) * 260; xx = x + b * 120 * (i % 2 ? 1 : -1); } else y = 1090 + b * 80; }
    if (isRust) K.rrect(ctx, xx - 16, y - 16, 32, 32, 6, RUST, 5); else K.path(ctx, c => { c.moveTo(xx, y - 34); c.quadraticCurveTo(xx + 20, y, xx, y + 14); c.quadraticCurveTo(xx - 20, y, xx, y - 34); }, '#9fdcff', 5);
  }
  K.vignette(ctx, 0.4);
}
function today(ctx, t, S) {
  K.sky(ctx, '#62b8ff', '#fff0cf'); K.sun(ctx, 860, 300, 100); K.clouds(ctx, t, 15, 3, 180, 520);
  // a tall red-sandstone tower far behind, out of focus
  K.blur(ctx, 9, c => { K.path(c, p => { p.moveTo(130, 1250); p.lineTo(175, 380); p.lineTo(255, 380); p.lineTo(300, 1250); p.closePath(); }, '#c46a4a', 0);
    for (let i = 1; i < 5; i++) K.rrect(c, 140 + i * 4, 380 + i * 170, 150 - i * 8, 22, 8, '#e2a07a', 0); K.hills(c, 1200, '#7fb36a', 9, 50); K.tree(c, 900, 1260, 0.9); });
  K.ground(ctx, 1300, '#e2c391');
  pillar(ctx, 560, 1520, 900, { dark: 0.7, gleam: K.seg(t, 0.5, 2.5) });
  fence(ctx, 380, 1560, 360);
  // tourists line up and photograph it
  const flash = ((t + 0.3) % 1.4) < 0.12, flash2 = ((t + 0.9) % 1.7) < 0.12;
  K.person(ctx, { ...TOURIST, x: 800, y: 1820, s: 0.74, t, flip: true, mood: 'happy', armR: 1.9, armL: 1.9, elbowR: 0.9, elbowL: 0.9, holdR: camera, look: -0.7 });
  if (flash) K.burst(ctx, 705, 1300, 70, '#fffbe0');
  K.person(ctx, { skin: '#b87a52', body: '#ec4f8c', hair: '#151018', x: 960, y: 1760, s: 0.6, t, flip: true, mood: 'happy', armR: 2.0, elbowR: 0.8, holdR: camera, look: -0.7 });
  if (flash2) K.burst(ctx, 880, 1350, 55, '#fffbe0');
  // the rival's pot: a little heap of orange dust, blowing away
  const r = K.rng(44); K.path(ctx, c => { c.moveTo(80, 1800); c.quadraticCurveTo(200, 1700 + 60 * K.seg(t, 0, S.dur), 320, 1800); c.closePath(); }, RUST, 6);
  for (let i = 0; i < 14; i++) { const age = ((t * 0.8 + r()) % 1); K.circle(ctx, 200 + age * 300 + r() * 40, 1760 - age * 160 - r() * 40, 6 + r() * 6, RUST, 0); }
}
