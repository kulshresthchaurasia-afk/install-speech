const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/install-speech/kulmation-brand/brand.html');await p.waitForTimeout(800);
for(const id of ['logo1','logo2','cover']){const d=await p.evaluate(i=>document.getElementById(i).toDataURL('image/png'),id);require('fs').writeFileSync(`/home/user/install-speech/kulmation-brand/${id}.png`,Buffer.from(d.split(',')[1],'base64'));}
console.log('errors',errs);await b.close();})();
