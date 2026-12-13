// 2026-12: în modul cu culori forțate, fila activă și barele de progres rămân vizibile (Highlight); clasamentul se distinge prin stilul liniei.
// Rulare: node tests/forced-colors.test.mjs  (Playwright; rețea blocată)
import path from 'node:path'; import {fileURLToPath} from 'node:url'; import {createRequire} from 'node:module';
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0; const check = (n, c, x) => { if (c) { ok++; console.log('  ok   ' + n); } else { bad++; console.log('  FAIL ' + n, x ?? ''); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
async function probe(forced) {
  const ctx = await b.newContext({forcedColors: forced ? 'active' : 'none', viewport: {width: 1100, height: 900}}); await ctx.route(/^https?:/, r => r.abort());
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(FILE); await p.waitForTimeout(800);
  const r = await p.evaluate(() => {
    const a = document.querySelector('nav.tabs button.active'), i = document.querySelector('nav.tabs button:not(.active)');
    const sheets = [...document.styleSheets].flatMap(s => { try { return [...s.cssRules]; } catch (e) { return []; } });
    const fc = sheets.find(r => r.conditionText && /forced-colors/.test(r.conditionText));
    return a && i ? {act: getComputedStyle(a).backgroundColor, idle: getComputedStyle(i).backgroundColor, fc: matchMedia('(forced-colors: active)').matches, rules: fc ? fc.cssRules.length : 0} : null;
  });
  await ctx.close(); return {r, errs};
}
const f = await probe(true), n = await probe(false);
check('emulare culori forțate activă', f.r && f.r.fc, f.r);
check('fila activă diferă de cele inactive în culori forțate', f.r && f.r.act !== f.r.idle, f.r);
check('regulile forced-colors există în foaia de stil', f.r && f.r.rules >= 4, f.r);
check('aspectul normal neschimbat (fila activă rămâne accent)', n.r && n.r.act !== n.r.idle, n.r);
check('fără erori de pagină', !f.errs.length && !n.errs.length, [f.errs, n.errs]);
await b.close(); console.log(`${ok} reușite, ${bad} eșuate`); process.exit(bad ? 1 : 0);
