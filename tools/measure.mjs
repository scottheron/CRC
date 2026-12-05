import { chromium } from 'playwright-core';
const [,, path, ...sels] = process.argv;
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
await p.goto('http://localhost:8811/' + path, { waitUntil: 'load' }); await p.waitForTimeout(800);
for (const s of sels) {
  const r = await p.$$eval(s, els => els.slice(0, 12).map(e => { const r = e.getBoundingClientRect(); return `${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}`; }));
  console.log(s, '=>', r.join(' | '));
}
await b.close();
