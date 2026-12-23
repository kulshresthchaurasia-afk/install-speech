/* Dark-tone lyric reel built from the user's 7 pictures (graded), timed to the song clip. LYR gets the lyrics once supplied. */
window.STORY = { title: 'Arz Kiya Hai', lang: 'hi-IN', captions: false, style: 'flat',
  shots: [0, 1, 2, 3, 4, 5, 6].map(n => ({ text: 't', draw: (c, t, S) => scene(c, t, S, n), over: ov, cam: { push: false } })) };
const LYR = [];
const LF = '"FreeSerif","Noto Serif Devanagari",serif', W = 1080, H = 1920;
/* per shot: pan from a to b (0 = left edge, 1 = right edge), zoom from z0 to z1, band height */
const MOVE = [{ a: 0.75, b: 0.5, z0: 1.0, z1: 1.08 }, { a: 0.2, b: 0.55, z0: 1.0, z1: 1.06 }, { a: 0.05, b: 0.3, z0: 1.04, z1: 1.12 }, { a: 0.6, b: 0.45, z0: 1.0, z1: 1.1 },
  { a: 0.25, b: 0.4, z0: 1.06, z1: 1.14 }, { a: 0.55, b: 0.5, z0: 1.0, z1: 1.1 }, { a: 0.05, b: 0.55, z0: 1.0, z1: 1.05 }];
var BAND = null;
const IMG = IMGS.map(src => { const i = new Image(); i.src = src; return i; });
const BLUR = [];
function blurOf(n) { if (BLUR[n]) return BLUR[n]; const im = IMG[n], c = document.createElement('canvas'); c.width = 270; c.height = 480; const x = c.getContext('2d');
  const s = Math.max(270 / im.width, 480 / im.height); x.filter = 'blur(10px) brightness(0.95) saturate(1.2)'; x.drawImage(im, (270 - im.width * s) / 2, (480 - im.height * s) / 2, im.width * s, im.height * s); return (BLUR[n] = c); }
function scene(ctx, t, S, n) {
  const im = IMG[n]; if (!im.complete || !im.width) return;
  ctx.fillStyle = '#07060a'; ctx.fillRect(0, 0, W, H);
  ctx.drawImage(blurOf(n), -40, -40, W + 80, H + 80);
  const m = MOVE[n], u = K.seg(t, 0, S.dur, 'inOut'), z = K.lerp(m.z0, m.z1, u);
  const bh = (n === 6 ? 1000 : 1060) * z, bw = im.width * bh / im.height, ox = -(bw - W) * K.lerp(m.a, m.b, u), oy = 940 - bh / 2;
  if (!window.BAND) { BAND = document.createElement('canvas'); BAND.width = W; BAND.height = H; }
  const b = BAND.getContext('2d'); b.globalCompositeOperation = 'source-over'; b.clearRect(0, 0, W, H); b.drawImage(im, ox, oy, bw, bh);
  const f = b.createLinearGradient(0, oy, 0, oy + bh); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(0.16, 'rgba(0,0,0,1)'); f.addColorStop(0.84, 'rgba(0,0,0,1)'); f.addColorStop(1, 'rgba(0,0,0,0)');
  b.globalCompositeOperation = 'destination-in'; b.fillStyle = f; b.fillRect(0, 0, W, H); ctx.drawImage(BAND, 0, 0);
  embers(ctx, t, n);
  // slow breathing light, like a flickering sun
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = 0.08 + 0.06 * Math.sin(t * 1.7 + n); ctx.fillStyle = '#ff9a50'; ctx.fillRect(0, 0, W, H); ctx.restore();
  const v = ctx.createRadialGradient(W / 2, 940, 300, W / 2, 940, 1200); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.2)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  if (n === 6) { ctx.save(); ctx.globalAlpha = K.seg(t, S.dur - 1.3, S.dur); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
function embers(ctx, t, seed) { const r = K.rng(seed + 3); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 34; i++) { const x = (r() * W + K.wave(t, 0.12 + r() * 0.1, 40, r()) + t * (8 + r() * 10)) % W, y = (r() * H - t * (25 + r() * 40) + H * 5) % H, s = 1.5 + r() * 3.5, a = 0.25 + 0.6 * Math.max(0, Math.sin(t * (0.8 + r() * 1.5) + i));
    ctx.fillStyle = `rgba(255,${150 + (r() * 80 | 0)},90,${a})`; ctx.shadowColor = '#ff9040'; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); }
  ctx.restore(); }
let GR = null;
function grain(t) { if (!GR) { GR = []; for (let k = 0; k < 4; k++) { const c = document.createElement('canvas'); c.width = c.height = 360; const x = c.getContext('2d'), d = x.createImageData(360, 360), r = K.rng(k + 1);
  for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (r() - 0.5) * 120; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 30; } x.putImageData(d, 0, 0); GR.push(c); } }
  return GR[Math.floor(t * 12) % 4]; }
function ov(ctx, t, { i, dur }) {
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.imageSmoothingEnabled = false; ctx.drawImage(grain(t), 0, 0, W, H); ctx.restore();
  if (i > 0) { const a = 1 - K.seg(t, 0, 0.5); if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (i === 0) { const a = K.seg(t, 0.4, 1.6) * (1 - K.seg(t, dur - 0.6, dur));
    ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(255,120,60,0.7)'; ctx.shadowBlur = 34; ctx.fillStyle = '#fff1e0';
    ctx.font = `700 130px ${LF}`; ctx.fillText('अर्ज़ किया है', W / 2, 300 + (1 - a) * 20);
    ctx.shadowBlur = 12; ctx.font = `400 40px ${LF}`; ctx.globalAlpha = a * 0.8; ctx.fillText('Anuv Jain  ×  Lost Stories', W / 2, 1600); ctx.restore(); }
  const g = (window.BAKED ? BAKED.starts[i] : 0) + t;
  LYR.forEach(([a, b, line]) => { const u = K.seg(g, a, a + 0.6) * (1 - K.seg(g, b - 0.4, b)); if (u <= 0) return;
    ctx.save(); ctx.globalAlpha = u; ctx.font = `700 72px ${LF}`; ctx.shadowColor = 'rgba(255,110,50,0.75)'; ctx.shadowBlur = 26; ctx.fillStyle = '#fff3e4';
    line.split('\n').forEach((l, k) => ctx.fillText(l, W / 2, 1620 + k * 92 - (1 - u) * 16)); ctx.restore(); });
}
