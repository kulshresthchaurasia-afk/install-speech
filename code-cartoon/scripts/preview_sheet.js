#!/usr/bin/env node
// Contact sheet of every shot (frame at 60% of each shot) + any page errors. For checking your own work.
// usage: node preview_sheet.js IN.html OUT.png [--at 0.6] [--style NAME]
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [inp, out] = process.argv.slice(2); const i = process.argv.indexOf('--at'); const at = i > 0 ? +process.argv[i + 1] : 0.6;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 540, height: 960 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const si = process.argv.indexOf('--style'); const sty = si > 0 ? '&style=' + process.argv[si + 1] : '';
  await p.goto('file://' + path.resolve(inp) + '?record' + sty); await p.waitForFunction(() => window.__cartoon);
  const tl = await p.evaluate(() => window.__cartoon.timeline()); const imgs = [];
  for (let k = 0; k < tl.starts.length; k++) imgs.push(await p.evaluate(t => { window.__cartoon.draw(t); return window.__cartoon.canvas.toDataURL('image/jpeg', 0.8); }, tl.starts[k] + tl.durs[k] * at));
  await p.setViewportSize({ width: 1096, height: 600 });
  await p.setContent(`<body style="margin:0;background:#222;display:grid;grid-template-columns:repeat(4,270px);gap:4px">${imgs.map(s => `<img src="${s}" style="width:270px">`).join('')}</body>`);
  await p.screenshot({ path: path.resolve(out), fullPage: true });
  console.log(JSON.stringify({ shots: tl.starts.length, total: +tl.total.toFixed(1), errors: errs })); await b.close(); })();
