import { chromium } from 'playwright';
import fs from 'fs';
fs.mkdirSync('reference', { recursive: true });
const browser = await chromium.launch();
const out = {};
for (const width of [390, 1440]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto('https://www.skinlaundry.com/', { waitUntil: 'load', timeout: 90000 });
  await page.waitForTimeout(6000);
  for (let i = 0; i < 20; i++) { await page.mouse.wheel(0, 700); await page.waitForTimeout(400); }
  await page.screenshot({ path: `reference/${width}.png`, fullPage: true });
  out[width] = await page.evaluate(() => {
    const pick = (sel) => [...document.querySelectorAll(sel)].slice(0, 12).map((el) => {
      const s = getComputedStyle(el), r = el.getBoundingClientRect();
      return { font: s.fontFamily, size: s.fontSize, weight: s.fontWeight, line: s.lineHeight,
        spacing: s.letterSpacing, transform: s.textTransform, color: s.color, bg: s.backgroundColor,
        radius: s.borderRadius, padding: s.padding, w: Math.round(r.width), h: Math.round(r.height) };
    });
    return Object.fromEntries(['body', 'h1', 'h2', 'h3', 'p', 'a', 'button', 'section', 'img'].map((k) => [k, pick(k)]));
  });
  await page.close();
}
fs.writeFileSync('reference/styles.json', JSON.stringify(out, null, 2));
await browser.close();
