import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'fs';
const base = 'https://childandwellnesscare.com/';
const pages = ['', 'pediatric-services-in-newtown-kolkata/', 'child-vaccination-centre-in-newtown-kolkata/',
  'endocrine-and-other/', 'best-child-specialist-in-kolkata/', 'gallery/'];
// Starting ratios. Replace with the ones measured in DESIGN.md.
const sizes = { hero: [1920, 1080], heroMobile: [900, 1200], card: [800, 1000], wide: [1200, 800] };
fs.mkdirSync('public/images/original', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
const urls = new Set();
for (const p of pages) {
  await page.goto(base + p, { waitUntil: 'load', timeout: 90000 });
  (await page.$$eval('img', (els) => els.map((e) => e.currentSrc || e.src)))
    .filter((u) => u.includes('/wp-content/uploads/')).forEach((u) => urls.add(u));
}
await browser.close();
const report = [];
for (const url of urls) {
  const res = await fetch(url);
  if (!res.ok) continue;
  const buf = Buffer.from(await res.arrayBuffer());
  const name = decodeURIComponent(url.split('/').pop()).replace(/\.\w+$/, '').replace(/[^\w-]+/g, '-');
  fs.writeFileSync(`public/images/original/${name}.${url.split('.').pop()}`, buf);
  const { width, height } = await sharp(buf).metadata();
  for (const [key, [w, h]] of Object.entries(sizes)) {
    const tooSmall = width < w || height < h;
    if (!tooSmall) await sharp(buf).resize(w, h, { fit: 'cover', position: 'attention' })
      .webp({ quality: 82 }).toFile(`public/images/${name}-${key}.webp`);
    report.push({ name, key, source: `${width}x${height}`, made: !tooSmall });
  }
}
fs.writeFileSync('public/images/report.json', JSON.stringify(report, null, 2));
