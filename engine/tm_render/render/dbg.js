const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: +(process.env.FW || 1080), height: +(process.env.FH || 1920) } });
 p.on('console', m => console.log('CONSOLE', m.text())); p.on('pageerror', e => console.log('PAGEERR', e.message));
 await p.goto('file://' + path.resolve('index.html')); await p.evaluate(async () => { await document.fonts.ready; });
 const T = await p.evaluate(() => window.TOTAL); for (let t = 0; t < T; t += 3.7) await p.evaluate(t => render(t), t);
 const s = await p.evaluate(() => JSON.stringify(window.SFX)); fs.writeFileSync('../sfx_events.json', s); console.log('sfx', JSON.parse(s).length, 'total', T.toFixed(2));
 await b.close(); })();
