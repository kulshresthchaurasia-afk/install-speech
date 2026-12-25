const { chromium } = require('playwright'); const { spawn } = require('child_process');
(async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://127.0.0.1:8770/dosti/reel.html'); await p.waitForFunction(() => window.ready, null, { timeout: 60000 });
  const K = [[0,0],[5.3,3.0],[13.8,10.0],[21.4,16.0],[28.4,21.5],[32.5,24.6],[35.2,28.4],[37.4,31.6],[40.0,35.0],[43.6,40.0],[50.5,46.0]];
  const W = tau => { for (let k = 1; k < K.length; k++) if (tau <= K[k][0]) return K[k-1][1] + (K[k][1]-K[k-1][1]) * (tau-K[k-1][0]) / (K[k][0]-K[k-1][0]); return 46; };
  const fps = 30, n = Math.round(50.5 * fps);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19', '-preset', 'medium', './dosti_video_vo.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) { const d = await p.evaluate(t => window.frame(t, 0.92), Math.min(45.98, W(i / fps))); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); if (i % 150 === 0) console.log(i, '/', n); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('done'); })();
