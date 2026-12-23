const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1000 }, deviceScaleFactor: 1 });
  await p.goto('file:///home/user/install-speech/carrier/board/board.html'); await p.waitForTimeout(800); await p.screenshot({ path: '/home/user/install-speech/carrier/board/storyboard.png', fullPage: true }); await b.close(); })();
