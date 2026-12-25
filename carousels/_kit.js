'use strict';
const c = document.getElementById('c'), g = c.getContext('2d'), W = 1080, H = 1350;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), seg = (t, a, b) => clamp((t - a) / (b - a)), lerp = (a, b, k) => a + (b - a) * k;
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, eo = x => 1 - Math.pow(1 - x, 3);
const back = x => { const s = 1.7; return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
const hash = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
function rng(seed) { let s = (seed >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const hashStr = s => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const mk = (w, h) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return e; };
const hex2rgb = h => { const n = parseInt(h.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const mix = (a, b, k) => { const A = hex2rgb(a), B = hex2rgb(b); return '#' + [0, 1, 2].map(i => Math.round(lerp(A[i], B[i], k)).toString(16).padStart(2, '0')).join(''); };
const shadeOf = col => mix(col, '#3b2840', .42), lightOf = col => mix(col, '#fff9ea', .5);
const INK = '#3a2e2b';
const DM = (a, b) => new DOMMatrix([1, 0, 0, 1, a, b]);

/* ---------- pencil kit ---------- */
const PATS = new Map();
function hatch(col, x, dens = 1) {
  let m = PATS.get(x); if (!m) { m = new Map(); PATS.set(x, m); }
  const key = col + dens; if (m.has(key)) return m.get(key);
  const S = 180, tc = mk(S, S), tx = tc.getContext('2d'), r = rng(hashStr(col) + Math.round(dens * 977));
  tx.strokeStyle = col; tx.lineCap = 'round';
  for (let i = 0, n = Math.round(230 * dens); i < n; i++) {
    const px = r() * S, py = r() * S, L = 12 + r() * 30, a = -1 + (r() - .5) * .32, al = .28 + r() * .6, lw = 1.2 + r() * 2;
    tx.globalAlpha = al; tx.lineWidth = lw;
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { tx.beginPath(); tx.moveTo(px + ox, py + oy); tx.lineTo(px + ox + Math.cos(a) * L, py + oy + Math.sin(a) * L); tx.stroke(); }
  }
  const p = x.createPattern(tc, 'repeat'); m.set(key, p); return p;
}
let SKN = 0, BOIL = 0;
function sk(x, p, fill, o = {}) {
  const id = ++SKN, r = rng(id * 7919 + BOIL * 104729 + 13), A0 = x.globalAlpha, al = o.alpha ?? 1;
  if (fill) {
    x.save(); x.globalAlpha = A0 * al; x.fillStyle = fill; x.fill(p);
    if (o.tex !== false || o.shade !== false) {
      x.clip(p); const ox = r() * 180, oy = r() * 180;
      if (o.tex !== false) { const pt = hatch(o.texCol || lightOf(fill), x, .9); pt.setTransform(DM(ox, oy)); x.globalAlpha = A0 * al * (o.ta ?? .32); x.fillStyle = pt; x.fill(p); }
      if (o.shade !== false) { const q = new Path2D(); q.rect(-30000, -30000, 60000, 60000); q.addPath(p, DM(o.sx ?? -16, o.sy ?? -12)); const pt = hatch(o.shadeCol || shadeOf(fill), x, 1.2); pt.setTransform(DM(oy, ox)); x.globalAlpha = A0 * al * (o.sa ?? .55); x.fillStyle = pt; x.fill(q, 'evenodd'); }
    }
    x.restore();
  }
  const lw = o.lw ?? 5;
  if (lw > 0) { const j = o.j ?? 1.5; x.save(); x.strokeStyle = o.ink || INK; x.lineJoin = 'round'; x.lineCap = 'round';
    x.translate((r() - .5) * 2 * j, (r() - .5) * 2 * j); x.lineWidth = lw; x.globalAlpha = A0 * (o.la ?? .92); x.stroke(p);
    x.translate((r() - .5) * 2 * j, (r() - .5) * 2 * j); x.lineWidth = lw * .5; x.globalAlpha = A0 * (o.la ?? .92) * .5; x.stroke(p); x.restore(); }
}
function line(x, pts, lw = 4, col = INK, al = .85, curve = false) {
  const r = rng(++SKN * 7919 + BOIL * 104729 + 3), A0 = x.globalAlpha; x.save(); x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; x.globalAlpha = A0 * al;
  x.translate((r() - .5) * 2.4, (r() - .5) * 2.4); x.beginPath(); x.moveTo(pts[0][0], pts[0][1]);
  if (curve && pts.length === 3) x.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]); else for (let i = 1; i < pts.length; i++) x.lineTo(pts[i][0], pts[i][1]);
  x.stroke(); x.restore();
}
function limb(x, pts, w, col) {
  const r = rng(++SKN * 7919 + BOIL * 104729 + 5), path = () => { x.beginPath(); x.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) x.lineTo(pts[i][0], pts[i][1]); };
  x.save(); x.lineCap = 'round'; x.lineJoin = 'round';
  x.save(); x.translate((r() - .5) * 3, (r() - .5) * 3); x.strokeStyle = INK; x.globalAlpha *= .92; x.lineWidth = w + 9; path(); x.stroke(); x.restore();
  x.strokeStyle = col; x.lineWidth = w; path(); x.stroke();
  x.globalAlpha *= .3; x.strokeStyle = shadeOf(col); x.lineWidth = w * .35; x.translate(w * .2, w * .1); path(); x.stroke();
  x.restore();
}
const E = (cx, cy, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(cx, cy, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); return p; };
const RR = (x0, y0, w, h, r) => { const p = new Path2D(); p.roundRect(x0, y0, w, h, r); return p; };
const POLY = (pts, close = true) => { const p = new Path2D(); p.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) p.lineTo(pts[i][0], pts[i][1]); if (close) p.closePath(); return p; };
const tearDrop = (cx, cy, r) => { const p = new Path2D(); p.moveTo(cx, cy - r * 2); p.quadraticCurveTo(cx + r * 1.25, cy - r * .1, cx, cy + r); p.quadraticCurveTo(cx - r * 1.25, cy - r * .1, cx, cy - r * 2); p.closePath(); return p; };
function star(x, cx, cy, r, col) { const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } sk(x, POLY(pts), col, { lw: 3, shade: false, tex: false }); }

/* ---------- paper and textures ---------- */
let PAPER, TOOTH, STROKES, BG, STAGE; const BGF = 1.35;
function makePaper() {
  PAPER = mk(W, H); const x = PAPER.getContext('2d'), r = rng(7); x.fillStyle = '#f4e9d3'; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 300; i++) { const px = r() * W, py = r() * H, rad = 40 + r() * 170, gr = x.createRadialGradient(px, py, 0, px, py, rad), d = r() < .5;
    gr.addColorStop(0, d ? 'rgba(170,135,95,0.06)' : 'rgba(255,255,248,0.08)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(px - rad, py - rad, rad * 2, rad * 2); }
  x.lineCap = 'round'; for (let i = 0; i < 3000; i++) { const px = r() * W, py = r() * H, L = 4 + r() * 16, a = r() * 6.283; x.strokeStyle = `rgba(120,95,70,${.04 + r() * .07})`; x.lineWidth = .6 + r(); x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L); x.stroke(); }
}
function makeTex() {
  TOOTH = mk(W + 120, H + 120); let x = TOOTH.getContext('2d'), r = rng(11);
  for (let i = 0; i < 70000; i++) { const s = .8 + r() * 1.9; x.fillStyle = `rgba(250,244,230,${.2 + r() * .38})`; x.fillRect(r() * (W + 120), r() * (H + 120), s, s * .7); }
  x.lineCap = 'round'; for (let i = 0; i < 4000; i++) { const px = r() * (W + 120), py = r() * (H + 120), L = 20 + r() * 50, a = -1 + (r() - .5) * .35; x.strokeStyle = `rgba(255,250,236,${.05 + r() * .08})`; x.lineWidth = 1 + r() * 2; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L); x.stroke(); }
  STROKES = mk(W + 120, H + 120); x = STROKES.getContext('2d'); r = rng(23); x.fillStyle = '#ffffff'; x.fillRect(0, 0, W + 120, H + 120); x.lineCap = 'round';
  for (let i = 0; i < 7000; i++) { const px = r() * (W + 120), py = r() * (H + 120), L = 20 + r() * 60, a = -1 + (r() - .5) * .35; x.strokeStyle = `rgba(90,60,45,${.03 + r() * .06})`; x.lineWidth = 1 + r() * 2.4; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L); x.stroke(); }
}

