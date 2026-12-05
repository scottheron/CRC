import { chromium } from 'playwright-core';
const [,, w, path, ...sels] = process.argv;
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: +w, height: 900 } });
await p.goto('http://localhost:8811/' + path, { waitUntil: 'load' }); await p.waitForTimeout(800);
console.log(w, path, 'scrollW', await p.evaluate(()=>document.documentElement.scrollWidth), 'H', await p.evaluate(()=>document.documentElement.scrollHeight));
for (const s of sels) console.log(' ', s, '=>', (await p.$$eval(s, els => els.slice(0,6).map(e => { const r = e.getBoundingClientRect(); return `${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}` + (getComputedStyle(e).display=='none'?' (hidden)':''); }))).join(' | '));
await p.screenshot({ path: `/workspace/crc-src/m_${w}_${(path||'home').replace(/\//g,'_')}.png`, fullPage: true });
await b.close();
