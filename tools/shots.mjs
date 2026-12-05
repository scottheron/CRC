import { chromium } from 'playwright-core';
import fs from 'fs';
const [,, outdir, ...paths] = process.argv; fs.mkdirSync(outdir, { recursive: true });
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
for (const path of paths) {
  await p.goto('http://localhost:8811/' + path, { waitUntil: 'load' }).catch(()=>{}); await p.waitForTimeout(600);
  await p.screenshot({ path: `${outdir}/${(path || 'home').replace(/\/$/,'').replace(/\//g,'_')}.png`, fullPage: true });
}
await b.close();
