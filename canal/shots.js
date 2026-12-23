const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('console', m => console.log('console:', m.text())); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://127.0.0.1:8765/index.html'); await p.waitForFunction(() => window.ready, null, { timeout: 60000 });
  const ts = process.argv.slice(2).map(Number); const t0 = Date.now();
  for (const t of ts) { const d = await p.evaluate(t => window.frame(t, 0.8), t); fs.writeFileSync(`snap/${t}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
  console.log('ms/frame', (Date.now() - t0) / ts.length); await b.close(); })();
