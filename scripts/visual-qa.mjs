import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const out = 'C:/Users/DOOLDAAN/AppData/Local/Temp/opencode/dune-qa';
await mkdir(out, { recursive: true });

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
const page = await context.newPage();
const routes = ['inicio', 'universo', 'facciones', 'cronologia', 'historia', 'conceptos', 'paul'];

for (const route of routes) {
  const errors = [];
  const onError = (error) => errors.push(error.message);
  page.on('pageerror', onError);
  await page.goto(`http://localhost:4174/#/${route}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${out}/${route}-desktop.png`, fullPage: true });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(`${route}: desktop overflow=${overflow}, errors=${errors.length}`);
  page.off('pageerror', onError);
}

await page.setViewportSize({ width: 390, height: 844 });
for (const route of routes) {
  const errors = [];
  const onError = (error) => errors.push(error.message);
  page.on('pageerror', onError);
  await page.goto(`http://localhost:4174/#/${route}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${out}/${route}-mobile.png`, fullPage: true });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(`${route}: mobile overflow=${overflow}, errors=${errors.length}`);
  page.off('pageerror', onError);
}

await browser.close();
console.log(`Capturas guardadas en ${out}`);
