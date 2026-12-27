// End-to-end check of the built app (dist/) in headless Chromium:
// search, category, favourites + localStorage persistence, empty state, clear all.
// Also captures desktop/mobile screenshots. Run after `npm run build`:
//   node scripts/verify.mjs
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';

const ROOT = new URL('../dist/', import.meta.url).pathname;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  const path = normalize(join(ROOT, req.url === '/' ? 'index.html' : req.url.split('?')[0]));
  try {
    const body = await readFile(path);
    res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404); res.end('not found');
  }
});
await new Promise((r) => server.listen(4173, r));

const executablePath =
  process.env.CHROMIUM_PATH ||
  `${process.env.HOME}/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome`;
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

let failures = 0;
function check(name, ok, extra = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' — ' + extra : ''}`);
  if (!ok) failures++;
}
const cards = () => page.locator('.card').count();
const countText = () => page.locator('.result-count').innerText();

await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
check('initial render: 8 cards', (await cards()) === 8, await countText());

await page.fill('#recipe-search', 'pasta');
check('search "pasta" -> 1 card', (await cards()) === 1, await countText());

await page.click('.filter-bar .clear-all');
check('clear all -> 8 cards, search emptied', (await cards()) === 8 && (await page.inputValue('#recipe-search')) === '');

await page.click('button.chip:has-text("Mains")');
check('category Mains -> 3 cards', (await cards()) === 3, await countText());
await page.fill('#recipe-search', 'chicken');
check('Mains + search "chicken" -> 1 card', (await cards()) === 1);

await page.fill('#recipe-search', 'zzz-no-match');
check('empty state shown', await page.locator('.empty-state h2').isVisible(), await page.locator('.empty-state h2').innerText());
await page.click('.empty-state .clear-all');
check('empty-state clear -> 8 cards', (await cards()) === 8);

// Favourite two recipes, then reload: hearts must persist via localStorage.
await page.click('button[aria-label="Add Garlic Tomato Pasta to favourites"]');
await page.click('button[aria-label="Add Iced Matcha Latte to favourites"]');
const stored = await page.evaluate(() => window.localStorage.getItem('recipebox:favourites:v1'));
check('localStorage written', stored === JSON.stringify(['tomato-pasta', 'matcha-latte']), stored);

await page.reload({ waitUntil: 'networkidle' });
const pressed = await page.locator('.fav-button[aria-pressed="true"]').count();
check('favourites persist after reload (2 hearts)', pressed === 2, `pressed=${pressed}`);

await page.check('.fav-switch input');
check('favourites only -> 2 cards', (await cards()) === 2, await countText());
await page.click('.filter-bar .clear-all');
check('clear all -> 8 cards, favourites kept', (await cards()) === 8 && (await page.locator('.fav-button[aria-pressed="true"]').count()) === 2);

await page.screenshot({ path: new URL('../screenshots/desktop.png', import.meta.url).pathname, fullPage: true });
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
await mobile.screenshot({ path: new URL('../screenshots/mobile.png', import.meta.url).pathname, fullPage: true });
console.log('screenshots: screenshots/desktop.png, screenshots/mobile.png');

await browser.close();
server.close();
process.exit(failures ? 1 : 0);
