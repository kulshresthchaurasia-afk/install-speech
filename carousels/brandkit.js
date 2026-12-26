'use strict';
/* Brand explainer carousels: 7 slides, 1080x1350, the creator's own character on every slide, colours from the brand
   being explained (no logos), and a different layout skin per post (poster, shelf, receipt, ...).
   A post is a small html file that sets window.POST = { skin, theme, slides[], sources[], brand } and loads this file.
   window.slide(i) draws slide i and returns a PNG data URL (render.js). */
const c = document.getElementById('c'), g = c.getContext('2d'), W = 1080, H = 1350, P = window.POST, T = P.theme;
const FACES = {}; const FACE_NAMES = ['smile', 'held', 'dazed', 'hovered', 'fedUp', 'pulled', 'shut'];
function rr(x, y, w, h, r, fill, stroke, lw = 6) { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } }
function font(w, s, f = 'Rubik') { g.font = `${w} ${s}px ${f}`; }
function wrap(text, maxW) { const out = []; for (const para of String(text).split('\n')) { let line = ''; for (const w of para.split(' ')) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; } out.push(line); } return out; }
// draws text; **word** segments use the highlight colour
function rich(text, x, y, maxW, size, col, hi, lh = 1.28, align = 'left', weight = 600) {
  font(weight, size); const lines = wrap(text.replace(/\*\*/g, '\u0001'), maxW); let inHi = false;
  for (const ln of lines) { let cx = align === 'center' ? x - g.measureText(ln.replace(/\u0001/g, '')).width / 2 : x;
    for (const part of ln.split(/(\u0001)/)) { if (part === '\u0001') { inHi = !inHi; continue; } g.fillStyle = inHi ? hi : col; g.textAlign = 'left'; g.fillText(part, cx, y); cx += g.measureText(part).width; }
    y += size * lh; }
  return y;
}
function title(text, x, y, maxW, size, col, align = 'left') { font(400, size, 'Anton'); g.textAlign = align; g.fillStyle = col; let yy = y; for (const ln of wrap(text, maxW)) { g.fillText(ln, x, yy); yy += size * 1.08; } return yy; }
function face(name, x, y, s, flip = false) { const im = FACES[name] || FACES.smile; g.save(); g.shadowColor = 'rgba(0,0,0,.28)'; g.shadowBlur = 30; g.shadowOffsetY = 10; if (flip) { g.translate(x + s, y); g.scale(-1, 1); g.drawImage(im, 0, 0, s, s); } else g.drawImage(im, x, y, s, s); g.restore(); }
function bubble(text, x, y, maxW, tailX, tailY, bg = '#ffffff', fg = '#1d1d1f') { font(700, 36); const lines = wrap(text, maxW - 56), w = Math.min(maxW, Math.max(...lines.map((l) => g.measureText(l).width)) + 56), h = lines.length * 44 + 36;
  g.save(); g.shadowColor = 'rgba(0,0,0,.22)'; g.shadowBlur = 18; g.shadowOffsetY = 6; rr(x, y, w, h, 30, bg); g.beginPath(); g.moveTo(Math.min(Math.max(tailX - 22, x + 30), x + w - 70), y + h - 2); g.lineTo(tailX, tailY); g.lineTo(Math.min(Math.max(tailX + 22, x + 60), x + w - 30), y + h - 2); g.fillStyle = bg; g.fill(); g.restore();
  g.fillStyle = fg; g.textAlign = 'left'; lines.forEach((l, i) => g.fillText(l, x + 28, y + 52 + i * 44)); }
function chrome(i, n, fg, accent) { font(700, 30); g.textAlign = 'left'; g.fillStyle = fg; g.fillText('@kulmation', 60, 70); g.textAlign = 'right'; g.fillText(`${i + 1}/${n}`, W - 60, 70);
  if (i < n - 1) { font(800, 30); g.fillStyle = accent; g.fillText('SWIPE  >', W - 60, H - 40); } }
function rows(list, x, y, w, size, col, hi, dash) { for (const [a, b, strong] of list) { font(strong ? 800 : 600, size); g.textAlign = 'left'; g.fillStyle = strong ? hi : col; g.fillText(a, x, y); g.textAlign = 'right'; g.fillText(b, x + w, y); if (dash) { g.save(); g.setLineDash([10, 10]); g.strokeStyle = dash; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y + 22); g.lineTo(x + w, y + 22); g.stroke(); g.restore(); } y += size * 1.9; } return y; }
function sources(y, col) { font(500, 22); g.fillStyle = col; g.textAlign = 'left'; let yy = y; for (const s of wrap('Sources: ' + P.sources.join(' | '), 470)) { g.fillText(s, 60, yy); yy += 28; } font(600, 22); for (const s of wrap(P.disclaimer || `${P.brand} se koi judav nahi. Brand ke rang sirf samjhane ke liye.`, 470)) { yy += 28; g.fillText(s, 60, yy); } }

/* ---------- skins ---------- */
const SKINS = {
  // Amul-style: cream poster, polka dots, red title band, white card with a red border
  poster(s, i, n) {
    g.fillStyle = T.bg; g.fillRect(0, 0, W, H); g.fillStyle = T.dot; for (let y = 0; y < H + 60; y += 70) for (let x = (y / 70) % 2 ? 35 : 0; x < W + 60; x += 70) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }
    chrome(i, n, T.ink, T.main);
    if (s.cover) { rr(50, 120, W - 100, 610, 40, T.main); g.fillStyle = T.on; rich(s.kicker || '', 100, 205, W - 200, 40, T.on, T.hi, 1.3, 'left', 700); title(s.title, 100, 330, W - 200, 116, T.on); face(s.face, 430, 700, 650); bubble(s.say, 70, 820, 460, 400, 1010); return; }
    rr(50, 110, W - 100, 170, 34, T.main); title(s.title, 90, 225, W - 180, 76, T.on);
    rr(50, 310, W - 100, 560, 36, '#ffffff', T.main, 8); let y = 400;
    if (s.big) { font(400, 120, 'Anton'); g.fillStyle = T.main; g.textAlign = 'left'; g.fillText(s.big, 100, 440); y = 520; }
    if (s.rows) y = rows(s.rows, 100, y, W - 200, 46, T.ink, T.main, '#f0c9c9'); if (s.body) rich(s.body, 100, y, W - 200, 50, T.ink, T.main);
    face(s.face, 560, 840, 520, true); bubble(s.say, 60, s.last ? 900 : 930, 520, 600, s.last ? 1050 : 1130, T.hi, T.ink);
    if (s.last) sources(1150, T.ink);
  },
  // D-Mart-style: green aisle, yellow price-tag cards hanging from a shelf rail
  shelf(s, i, n) {
    g.fillStyle = T.bg; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.06)'; for (let x = 0; x < W; x += 120) g.fillRect(x, 0, 6, H);
    for (const y of [470, 900]) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, y, W, 26); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(0, y, W, 6); }
    chrome(i, n, T.on, T.hi);
    if (s.cover) { title(s.title, 70, 260, W - 140, 128, T.on); rich(s.kicker || '', 70, 560, 600, 44, T.on, T.hi, 1.3, 'left', 700); face(s.face, 460, 620, 640); bubble(s.say, 60, 760, 460, 470, 980); return; }
    font(800, 34); g.fillStyle = T.hi; g.textAlign = 'left'; g.fillText(s.tag || '', 70, 150); title(s.title, 70, 240, W - 140, 74, T.on);
    // the tag
    const tx = 70, ty = 420, tw = W - 140, th = 470; g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 4; g.beginPath(); g.moveTo(W / 2, 380); g.lineTo(W / 2, ty + 30); g.stroke();
    g.save(); g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 24; g.shadowOffsetY = 10; rr(tx, ty, tw, th, 28, T.card); g.restore(); g.beginPath(); g.arc(W / 2, ty + 34, 14, 0, 7); g.fillStyle = T.bg; g.fill();
    let y = ty + 120; if (s.big) { font(400, 110, 'Anton'); g.fillStyle = T.bg; g.textAlign = 'left'; g.fillText(s.big, tx + 50, y + 20); y += 100; }
    if (s.rows) y = rows(s.rows, tx + 50, y, tw - 100, 46, T.ink, T.bg, 'rgba(0,0,0,.25)'); if (s.body) rich(s.body, tx + 50, y, tw - 100, 48, T.ink, T.bg);
    if (s.last) { face(s.face, 560, 880, 480, true); bubble(s.say, 60, 920, 520, 620, 1060, '#ffffff', T.ink); } else { face(s.face, -40, 880, 480); bubble(s.say, 400, 960, 620, 400, 1110, '#ffffff', T.ink); }
    if (s.last) sources(1150, T.on);
  },
  // Zomato-style: red table, a white bill with a zig-zag edge
  receipt(s, i, n) {
    g.fillStyle = T.bg; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.07)'; for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(hashX(k), hashY(k), 60 + k * 9, 0, 7); g.fill(); }
    chrome(i, n, T.on, T.hi);
    if (s.cover) { title(s.title, 70, 250, W - 140, 120, T.on); rich(s.kicker || '', 70, 600, 560, 44, T.on, T.hi, 1.3, 'left', 700); face(s.face, 470, 640, 620); bubble(s.say, 60, 780, 460, 500, 990); return; }
    title(s.title, 70, 200, W - 140, 72, T.on);
    const bx = 90, by = 300, bw = W - 180, bh = 560; g.save(); g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 26; g.shadowOffsetY = 12; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + bw, by); g.lineTo(bx + bw, by + bh);
    for (let x = bx + bw; x > bx; x -= 30) { g.lineTo(x - 15, by + bh + 18); g.lineTo(x - 30, by + bh); } g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.restore();
    font(800, 30); g.fillStyle = T.main; g.textAlign = 'center'; g.fillText(s.tag || 'BILL', W / 2, by + 60); g.save(); g.setLineDash([12, 10]); g.strokeStyle = '#d9d9d9'; g.lineWidth = 3; g.beginPath(); g.moveTo(bx + 40, by + 85); g.lineTo(bx + bw - 40, by + 85); g.stroke(); g.restore();
    let y = by + 150; if (s.big) { font(400, 110, 'Anton'); g.fillStyle = T.main; g.textAlign = 'center'; g.fillText(s.big, W / 2, y + 30); y += 110; }
    if (s.rows) y = rows(s.rows, bx + 50, y, bw - 100, 44, T.ink, T.main, '#ececec'); if (s.body) rich(s.body, bx + 50, y, bw - 100, 46, T.ink, T.main);
    face(s.face, 560, 860, 500, true); bubble(s.say, 60, s.last ? 900 : 930, 540, 620, s.last ? 1050 : 1120, '#ffffff', T.ink);
    if (s.last) sources(1150, T.on);
  },
};
const hashX = (k) => (Math.sin(k * 91.7) * 0.5 + 0.5) * W, hashY = (k) => (Math.sin(k * 37.3 + 2) * 0.5 + 0.5) * H;
window.slide = (i) => { const n = P.slides.length; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); SKINS[P.skin](P.slides[i], i, n); return c.toDataURL('image/png'); };
Promise.all([...FACE_NAMES.map((f) => new Promise((ok) => { const im = new Image(); im.onload = () => { FACES[f] = im; ok(); }; im.onerror = ok; im.src = `char/${f}.webp`; })),
  ...['400 40px Anton', '600 40px Rubik', '800 40px Rubik'].map((f) => document.fonts.load(f, 'A₹'))]).then(() => { window.ready = true; });
