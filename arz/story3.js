/* "One continuous camera": no cuts. Every picture keeps gliding while the next dissolves in on top of it, moving the same way. */
const DUR = (window.BAKED && BAKED.total) || 32.5;
window.STORY = { title: 'Arz Kiya Hai', lang: 'hi-IN', captions: false, style: 'flat', shots: [{ text: 't', draw: frame, over: ov, cam: { push: false } }] };
const LYR = [];
const LF = '"FreeSerif","Noto Serif Devanagari",serif', W = 1080, H = 1920, XF = 1.1;
const SEG = [0, 4.0, 8.6, 13.4, 18.0, 23.0, 27.8, DUR];
/* pan a->b across each picture (0 = left edge, 1 = right edge), zoom z0->z1, plus band height */
const MOVE = [{ a: 0.62, b: 0.48, z0: 1.0, z1: 1.05 }, { a: 0.3, b: 0.52, z0: 1.0, z1: 1.04 }, { a: 0.12, b: 0.3, z0: 1.03, z1: 1.08 }, { a: 0.42, b: 0.6, z0: 1.0, z1: 1.05 },
  { a: 0.2, b: 0.36, z0: 1.04, z1: 1.09 }, { a: 0.44, b: 0.56, z0: 1.0, z1: 1.06 }, { a: 0.1, b: 0.42, z0: 1.0, z1: 1.04 }];
const IMG = IMGS.map(src => { const i = new Image(); i.src = src; return i; });
const BLUR = []; let BAND = null;
function blurOf(n) { if (BLUR[n]) return BLUR[n]; const im = IMG[n], c = document.createElement('canvas'); c.width = 270; c.height = 480; const x = c.getContext('2d');
  const s = Math.max(270 / im.width, 480 / im.height); x.filter = 'blur(10px) brightness(0.95) saturate(1.2)'; x.drawImage(im, (270 - im.width * s) / 2, (480 - im.height * s) / 2, im.width * s, im.height * s); return (BLUR[n] = c); }
const smooth = u => u * u * (3 - 2 * u);
function panel(ctx, n, g, alpha) {
  const im = IMG[n]; if (!im.complete || !im.width || alpha <= 0) return;
  // the move runs across the whole time the picture is visible (including both dissolves), at an even speed: a glide, never a stop
  const t0 = SEG[n] - (n ? XF : 0), t1 = SEG[n + 1] + (n < 6 ? XF : 0), u = K.clamp((g - t0) / (t1 - t0)), m = MOVE[n];
  const z = K.lerp(m.z0, m.z1, u), bh = (n === 6 ? 1000 : 1060) * z, bw = im.width * bh / im.height;
  const sway = K.wave(g, 0.11, 6) , bob = K.wave(g, 0.08, 5, 0.3);
  const ox = -(bw - W) * K.lerp(m.a, m.b, u) + sway, oy = 940 - bh / 2 + bob;
  ctx.save(); ctx.globalAlpha = alpha; ctx.drawImage(blurOf(n), -60 + sway * 2, -60, W + 120, H + 120); ctx.restore();
  if (!BAND) { BAND = document.createElement('canvas'); BAND.width = W; BAND.height = H; }
  const b = BAND.getContext('2d'); b.globalCompositeOperation = 'source-over'; b.clearRect(0, 0, W, H);
  b.save(); b.translate(W / 2, 940); b.rotate(K.wave(g, 0.07, 0.004)); b.translate(-W / 2, -940); b.drawImage(im, ox, oy, bw, bh); b.restore();
  const f = b.createLinearGradient(0, oy, 0, oy + bh); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(0.16, 'rgba(0,0,0,1)'); f.addColorStop(0.84, 'rgba(0,0,0,1)'); f.addColorStop(1, 'rgba(0,0,0,0)');
  b.globalCompositeOperation = 'destination-in'; b.fillStyle = f; b.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = alpha; ctx.drawImage(BAND, 0, 0); ctx.restore();
}
function frame(ctx, t, S) {
  const g = t; ctx.fillStyle = '#1a0e14'; ctx.fillRect(0, 0, W, H);
  let n = 0; while (n < 6 && g >= SEG[n + 1]) n++;
  panel(ctx, n, g, 1);
  // dissolve into the next picture during the last XF seconds of this one
  if (n < 6) { const k = smooth(K.clamp((g - (SEG[n + 1] - XF)) / XF)); if (k > 0) panel(ctx, n + 1, g, k); }
  embers(ctx, g);
  const v = ctx.createRadialGradient(W / 2, 940, 300, W / 2, 940, 1200); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.2)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  const fin = K.seg(g, DUR - 1.4, DUR); if (fin > 0) { ctx.save(); ctx.globalAlpha = fin; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  const fin0 = 1 - K.seg(g, 0, 0.8); if (fin0 > 0) { ctx.save(); ctx.globalAlpha = fin0; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
function embers(ctx, t) { const r = K.rng(7); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 40; i++) { const x = (r() * W + K.wave(t, 0.12 + r() * 0.1, 40, r()) + t * (8 + r() * 10)) % W, y = (r() * H - t * (25 + r() * 40) + H * 5) % H, s = 1.5 + r() * 3.5, a = 0.25 + 0.6 * Math.max(0, Math.sin(t * (0.8 + r() * 1.5) + i));
    ctx.fillStyle = `rgba(255,${150 + (r() * 80 | 0)},90,${a})`; ctx.shadowColor = '#ff9040'; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); }
  ctx.restore(); }
let GR = null;
function grain(t) { if (!GR) { GR = []; for (let k = 0; k < 4; k++) { const c = document.createElement('canvas'); c.width = c.height = 360; const x = c.getContext('2d'), d = x.createImageData(360, 360), r = K.rng(k + 1);
  for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (r() - 0.5) * 100; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 24; } x.putImageData(d, 0, 0); GR.push(c); } }
  return GR[Math.floor(t * 12) % 4]; }
function ov(ctx, t) {
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.drawImage(grain(t), 0, 0, W, H); ctx.restore();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const a = K.seg(t, 0.6, 1.8) * (1 - K.seg(t, 3.4, 4.4));
  if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(255,120,60,0.7)'; ctx.shadowBlur = 34; ctx.fillStyle = '#fff1e0';
    ctx.font = `700 130px ${LF}`; ctx.fillText('अर्ज़ किया है', W / 2, 300 - a * 16);
    ctx.shadowBlur = 12; ctx.font = `400 40px ${LF}`; ctx.globalAlpha = a * 0.8; ctx.fillText('Anuv Jain  ×  Lost Stories', W / 2, 1600); ctx.restore(); }
  LYR.forEach(([s, e, line]) => { const u = K.seg(t, s, s + 0.6) * (1 - K.seg(t, e - 0.4, e)); if (u <= 0) return;
    ctx.save(); ctx.globalAlpha = u; ctx.font = `700 72px ${LF}`; ctx.shadowColor = 'rgba(255,110,50,0.75)'; ctx.shadowBlur = 26; ctx.fillStyle = '#fff3e4';
    line.split('\n').forEach((l, k) => ctx.fillText(l, W / 2, 1620 + k * 92 - (1 - u) * 16)); ctx.restore(); });
}
