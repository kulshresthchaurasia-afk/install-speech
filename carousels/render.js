const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => console.log('LOG', m.text()));
  await p.goto('file://' + require('path').resolve(__dirname, process.argv[3] || '31dec.html')); await p.waitForFunction(() => window.ready, null, { timeout: 60000 });
  for (let i = 0; i < 7; i++) { const d = await p.evaluate(i => window.slide(i), i); fs.writeFileSync(`${process.argv[2]}/slide${i + 1}.png`, Buffer.from(d.split(',')[1], 'base64')); }
  await b.close(); console.log('done'); })();
