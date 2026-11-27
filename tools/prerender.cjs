#!/usr/bin/env node
/**
 * Saves the rendered home page into index.html so crawlers that do not run
 * JavaScript can read the course details.
 *
 * Run after changing home page content:
 *   npm run build && node tools/prerender.cjs && npm run build
 *
 * Needs Playwright with Chromium available (npx playwright install chromium).
 */
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const PORT = 4391;
const ORIGIN = `http://127.0.0.1:${PORT}`;
const OPEN = '<!-- prerender:root -->';
const CLOSE = '<!-- /prerender:root -->';

(async () => {
  const server = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'], { cwd: ROOT, stdio: 'ignore' });
  try {
    for (let i = 0; ; i++) {
      try { await fetch(ORIGIN); break; } catch (e) {
        if (i > 60) throw new Error('Preview server did not start');
        await new Promise((r) => setTimeout(r, 500));
      }
    }
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    // 'load', not 'networkidle': the page keeps background connections open.
    await page.goto(ORIGIN + '/', { waitUntil: 'load' });
    await page.waitForSelector('#root h1');
    // Scroll through once so sections that render on scroll are in the saved HTML.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(2500);
    const root = await page.evaluate(() => document.getElementById('root').innerHTML);
    await browser.close();

    const indexPath = path.join(ROOT, 'index.html');
    const html = fs.readFileSync(indexPath, 'utf8');
    const i = html.indexOf(OPEN);
    const j = html.indexOf(CLOSE);
    if (i < 0 || j < 0) throw new Error('Missing prerender markers in index.html');
    fs.writeFileSync(indexPath, html.slice(0, i + OPEN.length) + `<div data-prerender="/">${root}</div>` + html.slice(j));
    console.log(`Saved the home page (${root.length} chars) into index.html`);
  } finally {
    server.kill();
  }
})().catch((err) => { console.error(err); process.exit(1); });
