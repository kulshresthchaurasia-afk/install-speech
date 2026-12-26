import puppeteer from 'puppeteer'; import fs from 'fs'; import http from 'http'; import path from 'path';
const root = path.resolve('.'); const srv = http.createServer((q, s) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': f.endsWith('.js') ? 'text/javascript' : f.endsWith('.html') ? 'text/html' : 'application/octet-stream' }); s.end(d); }); }).listen(8137);
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
const p = await b.newPage(); p.on('console', (m) => console.log('page:', m.text())); p.on('pageerror', (e) => console.log('ERR', e.message));
await p.setViewport({ width: 1024, height: 1024 }); await p.goto('http://localhost:8137/props.html'); await p.waitForFunction('window.ready', { timeout: 60000 });
for (const n of process.argv.slice(2)) { const d = await p.evaluate((n) => window.PROPS[n](), n); fs.writeFileSync(`out/${n}.png`, Buffer.from(d.split(',')[1], 'base64')); console.log('ok', n); }
await b.close(); srv.close();
