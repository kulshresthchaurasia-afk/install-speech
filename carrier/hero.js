const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://127.0.0.1:8766/index.html'); await p.waitForFunction(() => window.ready);
  const shots = JSON.parse(process.argv[2]);
  for (const [name, t, cp, ct, fov] of shots) { const d = await p.evaluate(([t, cp, ct, fov]) => { window.setFov(fov); window.CAMOVR = [window.V(...cp), window.V(...ct)]; return window.frame(t, 0.95); }, [t, cp, ct, fov]);
    fs.writeFileSync(`snap/${name}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
  await b.close(); })();
