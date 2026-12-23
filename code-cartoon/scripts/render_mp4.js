#!/usr/bin/env node
// Render a built cartoon HTML to a 1080x1920 MP4 (with its baked voiceover, if any).
// usage: node render_mp4.js IN.html OUT.mp4 [--fps 30] [--style NAME] [--seconds N (preview only)]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
(async () => {
  const pos = []; for (let i = 2; i < process.argv.length; i++) { if (process.argv[i].startsWith('--')) i++; else pos.push(process.argv[i]); } const [inp, out] = pos;
  const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? +process.argv[i + 1] : d; };
  const fps = arg('--fps', 30), limit = arg('--seconds', 0);
  if (!inp || !out) { console.error('usage: node render_mp4.js IN.html OUT.mp4 [--fps 30]'); process.exit(1); }
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 540, height: 960 } });
  const sty = (() => { const i = process.argv.indexOf('--style'); return i > 0 ? '&style=' + process.argv[i + 1] : ''; })();
  await pg.goto('file://' + path.resolve(inp) + '?record' + sty);
  await pg.waitForFunction(() => window.__cartoon);
  const tl = await pg.evaluate(() => window.__cartoon.timeline());
  const total = limit ? Math.min(limit, tl.total) : tl.total + 0.6;
  let audioFile = null;
  if (tl.baked) { const b64 = await pg.evaluate(() => window.BAKED.src.split(',')[1]);
    audioFile = path.join(os.tmpdir(), 'cartoon-voice-' + process.pid + '.mp3'); fs.writeFileSync(audioFile, Buffer.from(b64, 'base64')); }
  const args = ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-'];
  if (audioFile) args.push('-i', audioFile);
  args.push('-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(fps));
  if (audioFile) args.push('-c:a', 'aac', '-b:a', '160k', '-shortest');
  args.push('-movflags', '+faststart', out);
  const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
  let ffDone = false; const ffClosed = new Promise(r => ff.on('close', () => { ffDone = true; r(); }));
  ff.stdin.on('error', () => {}); // ffmpeg may stop early at the end of the audio (-shortest)
  const n = Math.ceil(total * fps);
  for (let f = 0; f < n && !ffDone; f++) {
    const b64 = await pg.evaluate(t => { window.__cartoon.draw(t); return window.__cartoon.canvas.toDataURL('image/jpeg', 0.92).split(',')[1]; }, Math.min(f / fps, tl.total - 0.001));
    if (!ff.stdin.write(Buffer.from(b64, 'base64'))) await Promise.race([new Promise(r => ff.stdin.once('drain', r)), ffClosed]);
    if (f % (fps * 5) === 0) process.stderr.write(`frame ${f}/${n}\n`);
  }
  if (!ffDone) ff.stdin.end(); await ffClosed; await b.close();
  if (audioFile) fs.unlinkSync(audioFile);
  console.error(`wrote ${out} (${total.toFixed(1)} s, ${fps} fps${tl.baked ? ', with voice' : ', silent'})`);
})();
