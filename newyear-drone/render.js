// Renders reel.html to frames: node render.js <outdir> [from] [to]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => {
  const out = process.argv[2], a = +(process.argv[3] || 0), b = +(process.argv[4] || 239); fs.mkdirSync(out, { recursive: true });
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(__dirname, process.env.PAGE || 'reel.html')); await p.waitForFunction(() => window.ready, null, { timeout: 60000 });
  for (let n = a; n <= b; n++) { const d = await p.evaluate(n => window.frame(n), n); fs.writeFileSync(`${out}/f${String(n).padStart(3, '0')}.png`, Buffer.from(d.split(',')[1], 'base64')); }
  await br.close(); console.log('done');
})();
